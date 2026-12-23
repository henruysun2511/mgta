export const publicNavigation = [
  { href: "/curriculum", label: "Chương trình học" },
  { href: "/blog", label: "Blog" },
  { href: "/feedback", label: "Feedback" },
  { href: "/aboutUs", label: "Về chúng tôi" },
];
/** permissions: có một trong các quyền này thì mở được trang */
export const adminNavigation: {
  href: string;
  label: string;
  permissions: string[];
}[] = [
  { href: "/admin/overview", label: "Tổng quan", permissions: [] },
  {
    href: "/admin/permissionMana",
    label: "Vai trò và quyền",
    permissions: ["GET admin/role/roles"],
  },
  {
    href: "/admin/accountMana",
    label: "Tài khoản",
    permissions: ["GET admin/account/accounts"],
  },
  {
    href: "/admin/classMana",
    label: "Lớp học",
    permissions: ["GET admin/class/classes"],
  },
  {
    href: "/admin/classScheduleMana",
    label: "Lịch và ca học",
    permissions: [
      "GET admin/class-schedule/class-schedules",
      "GET admin/class-session/class-sessions",
    ],
  },
  {
    href: "/admin/exerciseMana",
    label: "Bài tập",
    permissions: ["GET admin/exercise/exercises"],
  },
  {
    href: "/admin/skillMana",
    label: "Kỹ năng",
    permissions: [
      "POST admin/skill",
      "PATCH admin/skill/:id",
      "DELETE admin/skill/:id",
    ],
  },
  {
    href: "/admin/scoreMana",
    label: "Điểm số",
    permissions: ["GET admin/exercise/results"],
  },
  {
    href: "/admin/blogMana",
    label: "Bài viết",
    permissions: ["GET admin/blog/blogs"],
  },
  {
    href: "/admin/recycleBin",
    label: "Thùng rác",
    permissions: [
      "GET admin/account/accounts-deleted",
      "GET admin/blog/deletedBlogs",
    ],
  },
];
