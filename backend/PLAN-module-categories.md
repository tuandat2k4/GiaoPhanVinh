# Module Categories — Kết quả review & fix

Đã chạy server thật (port 4000, MongoDB Docker 27018) và test toàn bộ endpoint. Phần lớn code chạy đúng. Có 3 bug cần sửa.

## Trạng thái test

| Endpoint | Kết quả |
|---|---|
| GET /api/health | OK |
| GET /api/categories | OK — có `id`, `parent_name`, `post_count` |
| GET /api/categories?parent_id=null | OK |
| GET /api/categories?parent_id=1 | OK |
| GET /api/categories?show_in_menu=false | OK |
| GET /api/categories?status=active&show_in_menu=true | OK |
| GET /api/categories/trash | OK |
| GET /api/categories/:id | OK |
| GET /api/categories/slug/:slug | OK |
| POST /api/categories | OK — id = 1, 2 (số tăng dần) |
| PUT /api/categories/:id (partial) | OK — không ghi đè field khác |
| DELETE /api/categories/:id (soft) | OK |
| POST /api/categories/:id/restore | OK |
| DELETE /api/categories/:id/purge | OK |
| Validation lỗi | OK — trả 400 + danh sách lỗi field |
| Duplicate slug | OK — trả 409 |
| 404 route lạ | OK |

## Bug cần sửa

### Bug 1 — Trash thiếu `parent_name` và `post_count`

`CategoriesTrashPage.tsx` đọc `c.parent_name` và `c.post_count`, nhưng `getTrash()` chỉ gọi `toPlain()` nên không có 2 field này. Frontend sẽ hiện `undefined bài viết` và `—` cho cột cha.

Cách sửa đơn giản nhất (không abstract): tách phần decorate thành hàm dùng chung.

```javascript
// services/category.service.js
const decorate = async (list) => {
  if (list.length === 0) return [];

  const parentIds = list.map((c) => c.parent_id).filter(Boolean);
  const parents = await Category.find({ _id: { $in: parentIds } }).lean();
  const parentMap = new Map(parents.map((p) => [p._id, p.name]));

  const counts = await Post.aggregate([
    { $match: { deleted_at: null, category_id: { $in: list.map((c) => c._id) } } },
    { $group: { _id: "$category_id", total: { $sum: 1 } } },
  ]);
  const countMap = new Map(counts.map((c) => [c._id, c.total]));

  return list.map((c) => ({
    ...c,
    id: c._id,
    parent_name: c.parent_id ? (parentMap.get(c.parent_id) ?? null) : null,
    post_count: countMap.get(c._id) ?? 0,
  }));
};
```

Rồi `getAll` và `getTrash` cùng gọi `decorate(...)`.

### Bug 2 — `update` không chặn trùng slug

`create` có check trùng slug, nhưng `update` thì không. Sửa slug thành giá trị đã có sẽ gây lỗi Mongo (duplicate key) hoặc tạo 2 chuyên mục cùng slug.

Thêm vào `update()`:

```javascript
if (data.slug && data.slug !== current.slug) {
  const existed = await Category.findOne({ slug: data.slug });
  if (existed) {
    throw new ApiError(
      "Slug đã tồn tại, vui lòng chọn slug khác.",
      409,
      RES_CODE.DUPLICATE,
    );
  }
}
```

### Bug 3 — Thiếu `validateParamsDto` cho `:id`

Hiện `GET /api/categories/abc` sẽ chạy vào `Number("abc")` = NaN → trả 404 chứ không phải 400 "ID không hợp lệ". FOOD-NGTA có `validateParamsDto` trong `validate.middleware.js`, GIAOPHANVINH đang thiếu.

Thêm vào `middleware/validate.middleware.js`:

```javascript
export const validateParamsDto = (schema) => async (req, res, next) => {
  try {
    req.params = await schema.parseAsync(req.params);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const errors = error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      return res
        .status(400)
        .json(
          formatResponse(RES_CODE.VALIDATION_ERROR, "Tham số đường dẫn không hợp lệ", { errors }),
        );
    }
    next(error);
  }
};
```

Rồi trong `routes/category.routes.js` thêm vào các route có `:id`:

```javascript
import { validateDto, validateQueryDto, validateParamsDto } from "../middleware/validate.middleware.js";
import { idParamDto } from "../dtos/common.dto.js";

router.get("/:id", validateParamsDto(idParamDto("ID chuyên mục")), controller.getById);
router.put("/:id", validateParamsDto(idParamDto("ID chuyên mục")), validateDto(updateCategoryDto), controller.update);
router.delete("/:id", validateParamsDto(idParamDto("ID chuyên mục")), controller.remove);
router.post("/:id/restore", validateParamsDto(idParamDto("ID chuyên mục")), controller.restore);
router.delete("/:id/purge", validateParamsDto(idParamDto("ID chuyên mục")), controller.purge);
```

`idParamDto` đã có sẵn trong `dtos/common.dto.js`.

## Ghi chú thêm (không bắt buộc sửa)

- Response có cả `_id` và `id`. Frontend chỉ dùng `id` nên vẫn chạy, nhưng nếu muốn sạch thì xoá `_id` trong `decorate`.
- `errorHandler` trả kèm `stack` khi `NODE_ENV=development`. Đây là hành vi đúng để debug, nhưng nhớ đổi `NODE_ENV=production` khi deploy.
- `getAll` sắp xếp bằng `sort_order` rồi `_id`. Frontend `navigation.data.ts` cũng tự sort lại nên không lệch.

## Sau khi sửa

Chạy lại:
```bash
cd backend
npm run dev
```

Test lại:
```bash
curl "http://localhost:4000/api/categories/trash"
```
Phải thấy `parent_name` và `post_count` trong từng item.
