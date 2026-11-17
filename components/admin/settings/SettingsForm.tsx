"use client";

import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import FormField from "@/components/admin/ui/FormField";
import ImageUploader from "@/components/admin/ui/ImageUploader";
import Select from "@/components/admin/ui/Select";
import Switch from "@/components/admin/ui/Switch";
import TextInput from "@/components/admin/ui/TextInput";
import {
  autoLogoutOptions,
  currentSession,
  postStatusOptions,
} from "@/data/admin/settings.data";
import type {
  Appearance,
  NotifySettings,
  PostSettings,
  SecuritySettings,
  SiteInfo,
} from "@/data/admin/settings.data";

/* ================= 1. THÔNG TIN WEBSITE ================= */

export const SiteInfoForm = ({
  data,
  onChange,
}: {
  data: SiteInfo;
  onChange: (patch: Partial<SiteInfo>) => void;
}) => {
  const [error, setError] = useState("");

  const checkEmail = (value: string) => {
    onChange({ email: value });
    if (value.trim() && !/^\S+@\S+\.\S+$/.test(value.trim())) {
      setError("Email không hợp lệ.");
    } else {
      setError("");
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <Card className="p-5">
        <h2 className="mb-4 text-base font-bold text-admin-ink">
          Thông tin cơ bản
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField label="Tên website" required>
            <TextInput
              value={data.siteName}
              onChange={(v) => onChange({ siteName: v })}
              placeholder="Tên website"
            />
          </FormField>

          <FormField label="Tên đơn vị" required>
            <TextInput
              value={data.orgName}
              onChange={(v) => onChange({ orgName: v })}
              placeholder="Tên đơn vị"
            />
          </FormField>

          <FormField label="Website URL" required>
            <TextInput
              value={data.url}
              onChange={(v) => onChange({ url: v })}
              placeholder="https://..."
            />
          </FormField>

          <FormField label="Email liên hệ" required error={error}>
            <TextInput
              type="email"
              value={data.email}
              onChange={checkEmail}
              placeholder="email@domain.com"
              invalid={!!error}
            />
          </FormField>

          <FormField label="Số điện thoại">
            <TextInput
              value={data.phone}
              onChange={(v) => onChange({ phone: v })}
              placeholder="Số điện thoại liên hệ"
            />
          </FormField>

          <FormField label="Địa chỉ">
            <TextInput
              value={data.address}
              onChange={(v) => onChange({ address: v })}
              placeholder="Địa chỉ đơn vị"
            />
          </FormField>
        </div>

        <div className="mt-4">
          <FormField label="Mô tả website">
            <TextInput
              value={data.description}
              onChange={(v) => onChange({ description: v })}
              rows={4}
              placeholder="Mô tả ngắn về website"
            />
          </FormField>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-4 text-base font-bold text-admin-ink">
            Logo website
          </h2>
          <ImageUploader
            image={data.logo}
            onChange={(v) => onChange({ logo: v })}
          />
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 text-base font-bold text-admin-ink">Favicon</h2>
          <ImageUploader
            image={data.favicon}
            onChange={(v) => onChange({ favicon: v })}
          />
        </Card>
      </div>
    </div>
  );
};

/* ================= 2. GIAO DIỆN WEBSITE ================= */

export const AppearanceForm = ({
  data,
  onChange,
}: {
  data: Appearance;
  onChange: (patch: Partial<Appearance>) => void;
}) => (
  <div className="flex flex-col gap-4">
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Card className="p-5">
        <h2 className="mb-4 text-base font-bold text-admin-ink">Logo Header</h2>
        <ImageUploader
          image={data.logoHeader}
          onChange={(v) => onChange({ logoHeader: v })}
        />
      </Card>

      <Card className="p-5">
        <h2 className="mb-4 text-base font-bold text-admin-ink">Logo Footer</h2>
        <ImageUploader
          image={data.logoFooter}
          onChange={(v) => onChange({ logoFooter: v })}
        />
      </Card>

      <Card className="p-5">
        <h2 className="mb-4 text-base font-bold text-admin-ink">
          Ảnh mặc định bài viết
        </h2>
        <ImageUploader
          image={data.defaultPostImage}
          onChange={(v) => onChange({ defaultPostImage: v })}
        />
      </Card>
    </div>

    <Card className="p-5">
      <h2 className="mb-4 text-base font-bold text-admin-ink">
        Hiển thị trên website
      </h2>

      <div className="flex flex-col gap-4">
        <FormField label="Số bài viết hiển thị mỗi trang">
          <TextInput
            type="number"
            value={String(data.postsPerPage)}
            onChange={(v) => onChange({ postsPerPage: Number(v) || 0 })}
            placeholder="10"
          />
        </FormField>

        <div className="flex flex-col gap-3.5">
          <Switch
            checked={data.showFeatured}
            onChange={(v) => onChange({ showFeatured: v })}
            label="Hiển thị bài viết nổi bật"
            desc="Khu vực bài viết nổi bật ở trang chủ."
          />
          <Switch
            checked={data.showLatest}
            onChange={(v) => onChange({ showLatest: v })}
            label="Hiển thị bài viết mới nhất"
            desc="Danh sách bài viết mới nhất ở trang chủ."
          />
          <Switch
            checked={data.showCategories}
            onChange={(v) => onChange({ showCategories: v })}
            label="Hiển thị danh sách chuyên mục"
            desc="Khối chuyên mục nổi bật ở trang chủ."
          />
        </div>
      </div>
    </Card>
  </div>
);

/* ================= 3. BÀI VIẾT ================= */

export const PostSettingsForm = ({
  data,
  onChange,
}: {
  data: PostSettings;
  onChange: (patch: Partial<PostSettings>) => void;
}) => (
  <Card className="p-5">
    <h2 className="mb-4 text-base font-bold text-admin-ink">
      Thiết lập bài viết
    </h2>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <FormField label="Số bài viết mỗi trang">
        <TextInput
          type="number"
          value={String(data.perPage)}
          onChange={(v) => onChange({ perPage: Number(v) || 0 })}
          placeholder="10"
        />
      </FormField>

      <FormField label="Trạng thái mặc định khi tạo bài viết">
        <Select
          value={data.defaultStatus}
          onChange={(v) => onChange({ defaultStatus: v })}
          options={postStatusOptions}
        />
      </FormField>
    </div>

    <div className="mt-5 flex flex-col gap-3.5">
      <Switch
        checked={data.allowComment}
        onChange={(v) => onChange({ allowComment: v })}
        label="Cho phép bình luận"
        desc="Người đọc có thể bình luận dưới bài viết."
      />
      <Switch
        checked={data.showAuthor}
        onChange={(v) => onChange({ showAuthor: v })}
        label="Hiển thị tên tác giả"
        desc="Hiện tên tác giả cùng bài viết."
      />
      <Switch
        checked={data.showDate}
        onChange={(v) => onChange({ showDate: v })}
        label="Hiển thị ngày đăng"
        desc="Hiện ngày đăng cùng bài viết."
      />
      <Switch
        checked={data.requireImage}
        onChange={(v) => onChange({ requireImage: v })}
        label="Yêu cầu ảnh đại diện"
        desc="Không cho đăng bài nếu chưa có ảnh đại diện."
      />
    </div>
  </Card>
);

/* ================= 4. THÔNG BÁO ================= */

export const NotifyForm = ({
  data,
  onChange,
}: {
  data: NotifySettings;
  onChange: (patch: Partial<NotifySettings>) => void;
}) => {
  const items: {
    key: keyof NotifySettings;
    label: string;
    desc: string;
  }[] = [
    {
      key: "newPost",
      label: "Thông báo khi có bài viết mới",
      desc: "Gửi thông báo cho biên tập viên khi có bài viết mới chờ duyệt.",
    },
    {
      key: "approvedPost",
      label: "Thông báo khi bài viết được duyệt",
      desc: "Gửi thông báo cho tác giả khi bài viết được duyệt.",
    },
    {
      key: "rejectedPost",
      label: "Thông báo khi bài viết bị từ chối",
      desc: "Gửi thông báo cho tác giả khi bài viết bị từ chối.",
    },
    {
      key: "newUser",
      label: "Thông báo khi có người dùng mới",
      desc: "Gửi thông báo cho quản trị viên khi có tài khoản mới đăng ký.",
    },
  ];

  return (
    <Card className="p-5">
      <h2 className="mb-4 text-base font-bold text-admin-ink">
        Cài đặt thông báo
      </h2>

      <div className="divide-y divide-gray-100">
        {items.map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
          >
            <div>
              <p className="m-0 text-sm font-semibold text-admin-ink">
                {item.label}
              </p>
              <p className="m-0 text-xs text-admin-muted">{item.desc}</p>
            </div>

            <div className="flex-none">
              <Switch
                checked={data[item.key]}
                onChange={(v) => onChange({ [item.key]: v })}
                label=""
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

/* ================= 5. BẢO MẬT ================= */

export const SecurityForm = ({
  data,
  onChange,
}: {
  data: SecuritySettings;
  onChange: (patch: Partial<SecuritySettings>) => void;
}) => {
  // đổi mật khẩu (chỉ mô phỏng trong giao diện)
  const [current, setCurrent] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const changePassword = () => {
    if (!current || !pass) {
      setError("Vui lòng nhập đầy đủ mật khẩu.");
      return;
    }
    if (pass.length < 6) {
      setError("Mật khẩu mới phải có ít nhất 6 ký tự.");
      return;
    }
    if (pass !== confirm) {
      setError("Hai mật khẩu không khớp.");
      return;
    }
    setError("");
    setCurrent("");
    setPass("");
    setConfirm("");
    setDone(true);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* đổi mật khẩu */}
      <Card className="p-5">
        <h2 className="mb-4 text-base font-bold text-admin-ink">
          Đổi mật khẩu
        </h2>

        {done && (
          <p className="mb-4 rounded-lg border border-teal-100 bg-admin-teal-soft px-4 py-2.5 text-sm font-semibold text-admin-teal-dark">
            Đã đổi mật khẩu thành công (giao diện mô phỏng).
          </p>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField label="Mật khẩu hiện tại" required>
            <div className="relative">
              <TextInput
                type={show ? "text" : "password"}
                value={current}
                onChange={(v) => {
                  setCurrent(v);
                  setError("");
                }}
                placeholder="Nhập mật khẩu hiện tại"
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-admin-teal"
              >
                {show ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </FormField>

          <FormField label="Mật khẩu mới" required error={error}>
            <TextInput
              type={show ? "text" : "password"}
              value={pass}
              onChange={(v) => {
                setPass(v);
                setError("");
              }}
              placeholder="Nhập mật khẩu mới"
              invalid={!!error}
            />
          </FormField>

          <FormField label="Xác nhận mật khẩu mới" required>
            <TextInput
              type={show ? "text" : "password"}
              value={confirm}
              onChange={(v) => {
                setConfirm(v);
                setError("");
              }}
              placeholder="Nhập lại mật khẩu mới"
            />
          </FormField>
        </div>

        <div className="mt-4 flex justify-end">
          <Button onClick={changePassword}>Đổi mật khẩu</Button>
        </div>
      </Card>

      {/* phiên đăng nhập */}
      <Card className="p-5">
        <h2 className="mb-4 text-base font-bold text-admin-ink">
          Phiên đăng nhập hiện tại
        </h2>

        <div className="divide-y divide-gray-100">
          {[
            ["Thiết bị", currentSession.device],
            ["Trình duyệt", currentSession.browser],
            ["Thời gian đăng nhập gần nhất", currentSession.lastLogin],
            ["Trạng thái", currentSession.status],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between py-3 text-sm"
            >
              <span className="text-admin-muted">{label}</span>
              <span className="font-semibold text-admin-ink">{value}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* tùy chọn bảo mật */}
      <Card className="p-5">
        <h2 className="mb-4 text-base font-bold text-admin-ink">
          Tùy chọn bảo mật
        </h2>

        <div className="flex flex-col gap-4">
          <FormField label="Tự động đăng xuất khi không hoạt động">
            <Select
              value={data.autoLogout}
              onChange={(v) => onChange({ autoLogout: v })}
              options={autoLogoutOptions}
            />
          </FormField>

          <Switch
            checked={data.alertNewDevice}
            onChange={(v) => onChange({ alertNewDevice: v })}
            label="Cảnh báo khi đăng nhập từ thiết bị mới"
            desc="Gửi email cảnh báo khi tài khoản đăng nhập trên thiết bị lạ."
          />
        </div>
      </Card>
    </div>
  );
};
