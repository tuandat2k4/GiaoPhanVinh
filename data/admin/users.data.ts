export type Role = "admin" | "editor" | "author" | "contributor";
export type UserStatus = "active" | "locked" | "pending";

export type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: Role;
  status: UserStatus;
  avatar: string;
  createdAt: string; // dd/mm/yyyy
  lastLogin: string;
};

/* ---------- nhãn hiển thị ---------- */
export const roleLabel: Record<Role, string> = {
  admin: "Quản trị viên",
  editor: "Biên tập viên",
  author: "Tác giả",
  contributor: "Cộng tác viên",
};

export const roleColor: Record<Role, "purple" | "blue" | "green" | "gray"> = {
  admin: "purple",
  editor: "blue",
  author: "green",
  contributor: "gray",
};

export const statusLabel: Record<UserStatus, string> = {
  active: "Đang hoạt động",
  locked: "Đang khóa",
  pending: "Chờ xác nhận",
};

export const statusColor: Record<UserStatus, "green" | "red" | "orange"> = {
  active: "green",
  locked: "red",
  pending: "orange",
};

export const roleOptions = (Object.keys(roleLabel) as Role[]).map((r) => ({
  value: r,
  label: roleLabel[r],
}));

export const statusOptions = (Object.keys(statusLabel) as UserStatus[]).map(
  (s) => ({ value: s, label: statusLabel[s] }),
);

/* ---------- mock data ---------- */

// id tài khoản đang đăng nhập → không cho khóa / xóa
export const currentUserId = 1;

export const users: User[] = [
  {
    id: 1,
    name: "Phan Văn Đạt",
    email: "phanvandat@giaophanvinh.vn",
    phone: "0912 345 678",
    role: "admin",
    status: "active",
    avatar: "",
    createdAt: "05/11/2026",
    lastLogin: "15/11/2026, 08:30",
  },
  {
    id: 2,
    name: "Nguyễn Thị Hồng",
    email: "nguyenthihong@giaophanvinh.vn",
    phone: "0987 654 321",
    role: "editor",
    status: "active",
    avatar: "",
    createdAt: "06/11/2026",
    lastLogin: "14/11/2026, 17:05",
  },
  {
    id: 3,
    name: "Trần Minh Quân",
    email: "tranminhquan@giaophanvinh.vn",
    phone: "0906 111 222",
    role: "admin",
    status: "active",
    avatar: "",
    createdAt: "07/11/2026",
    lastLogin: "13/11/2026, 10:12",
  },
  {
    id: 4,
    name: "Lê Hoàng Nam",
    email: "lehoangnam@giaophanvinh.vn",
    phone: "0938 222 333",
    role: "author",
    status: "active",
    avatar: "",
    createdAt: "08/11/2026",
    lastLogin: "12/11/2026, 21:40",
  },
  {
    id: 5,
    name: "Võ Thị Mai",
    email: "vothimai@giaophanvinh.vn",
    phone: "0977 333 444",
    role: "editor",
    status: "active",
    avatar: "",
    createdAt: "09/11/2026",
    lastLogin: "11/11/2026, 09:15",
  },
  {
    id: 6,
    name: "Đỗ Xuân Thành",
    email: "doxuanthanh@giaophanvinh.vn",
    phone: "0913 444 555",
    role: "author",
    status: "locked",
    avatar: "",
    createdAt: "10/11/2026",
    lastLogin: "02/11/2026, 15:50",
  },
  {
    id: 7,
    name: "Bùi Thanh Hà",
    email: "buithanhha@giaophanvinh.vn",
    phone: "0968 555 666",
    role: "contributor",
    status: "pending",
    avatar: "",
    createdAt: "11/11/2026",
    lastLogin: "Chưa đăng nhập",
  },
  {
    id: 8,
    name: "Hoàng Văn Kiên",
    email: "hoangvankien@giaophanvinh.vn",
    phone: "0925 666 777",
    role: "contributor",
    status: "active",
    avatar: "",
    createdAt: "12/11/2026",
    lastLogin: "10/11/2026, 14:22",
  },
  {
    id: 9,
    name: "Ngô Thị Lan",
    email: "ngothilan@giaophanvinh.vn",
    phone: "0954 777 888",
    role: "author",
    status: "active",
    avatar: "",
    createdAt: "13/11/2026",
    lastLogin: "09/11/2026, 08:05",
  },
  {
    id: 10,
    name: "Trịnh Quốc Bảo",
    email: "trinhquocbao@giaophanvinh.vn",
    phone: "0903 888 999",
    role: "editor",
    status: "active",
    avatar: "",
    createdAt: "14/11/2026",
    lastLogin: "08/11/2026, 19:33",
  },
  {
    id: 11,
    name: "Phạm Thị Hồng Nhung",
    email: "phamthihongnhung@giaophanvinh.vn",
    phone: "0976 999 000",
    role: "contributor",
    status: "active",
    avatar: "",
    createdAt: "15/11/2026",
    lastLogin: "07/11/2026, 11:11",
  },
  {
    id: 12,
    name: "Lương Văn Minh",
    email: "luongvanminh@giaophanvinh.vn",
    phone: "0948 000 111",
    role: "author",
    status: "locked",
    avatar: "",
    createdAt: "16/11/2026",
    lastLogin: "01/11/2026, 16:45",
  },
  {
    id: 13,
    name: "Tạ Thu Hà",
    email: "tathuha@giaophanvinh.vn",
    phone: "0961 111 222",
    role: "contributor",
    status: "pending",
    avatar: "",
    createdAt: "17/11/2026",
    lastLogin: "Chưa đăng nhập",
  },
  {
    id: 14,
    name: "Nguyễn Văn Thắng",
    email: "nguyenvanthang@giaophanvinh.vn",
    phone: "0919 222 333",
    role: "editor",
    status: "active",
    avatar: "",
    createdAt: "18/11/2026",
    lastLogin: "06/11/2026, 13:20",
  },
];

// số liệu minh họa cho thẻ thống kê
export const userStats = {
  total: 48,
  active: 42,
  locked: 3,
  admin: 3,
};

/* ---------- hàm cập nhật mock data ---------- */
export const addUser = (user: User) => {
  users.unshift(user);
};

export const updateUser = (id: number, data: Partial<User>) => {
  const index = users.findIndex((u) => u.id === id);
  if (index >= 0) users[index] = { ...users[index], ...data };
};
