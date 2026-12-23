import { createServer } from "node:http";
import { Server } from "socket.io";
const id = "507f1f77bcf86cd799439011";
const accountId = "507f1f77bcf86cd799439012";
const classId = "507f1f77bcf86cd799439013";
const roleId = "68ada708a19888b3462e7a6f";
const skill = { _id: "507f1f77bcf86cd799439014", skillName: "Reading" };
const permission = {
  _id: "507f1f77bcf86cd799439015",
  name: "Quyền thử nghiệm",
  method: "GET",
  apiPath: "/api/v1/student/profile",
  module: "student",
};
const role = {
  _id: roleId,
  name: "Quản trị",
  description: "Vai trò thử nghiệm",
  isActive: true,
  permissions: [permission],
};
const classroom = { _id: classId, className: "Lớp 6A" };
const account = {
  _id: accountId,
  username: "student",
  email: "student@example.test",
  roleId: role,
  status: "active",
  deletedBy: [{ deletedAt: "2026-12-15T00:00:00Z" }],
};
const student = {
  _id: "507f1f77bcf86cd799439016",
  name: "Học sinh thử nghiệm",
  school: "Trường A",
  class: "6",
  address: "Hà Nội",
  phone: "0901234567",
  parentName: "Phụ huynh A",
  parentPhone: "0901234567",
  parentEmail: "parent@example.test",
  image: "/assets/images/gv.webp",
  accountId: account,
  classId: classroom,
};
const exercise = {
  _id: id,
  title: "Unit 1 Reading",
  unit: 1,
  skillId: [skill],
  duration: 30,
  totalQuestion: 2,
  images: ["/assets/images/gv.webp"],
  questions: [
    { index: 1, answer: "A", options: ["A", "B", "C", "D"] },
    { index: 2, answer: "hello", options: [] },
  ],
};
const session = {
  _id: "507f1f77bcf86cd799439017",
  classSessionName: "Ca sáng",
  startTime: 570,
  endTime: 660,
};
const schedule = {
  _id: "507f1f77bcf86cd799439018",
  classId: classroom,
  classSessionId: session,
  schedule: new Date().toISOString().slice(0, 10),
  linkZoom: "https://example.test/zoom",
};
const assignment = {
  _id: "507f1f77bcf86cd799439019",
  classId: classroom,
  exerciseId: exercise,
  due_date: "2027-01-01",
};
const blog = {
  _id: id,
  title: "Phương pháp học tiếng Anh",
  publishedAt: "2026-12-15",
  images: ["/assets/images/gv.webp"],
  content:
    "<h2>Học mỗi ngày</h2><p>Nội dung được render từ máy chủ.</p><h4>Reading</h4>",
  deletedBy: [{ deletedAt: "2026-12-15" }],
};
const result = {
  _id: id,
  exerciseId: exercise,
  studentId: student,
  score: 3.3333333333333335,
  isLate: true,
  duration: 2,
  correctCount: 1,
  incorrectCount: 1,
  endTime: new Date().toISOString(),
  answers: [
    { index: 1, studentAnswer: "A", correctAnswer: "A", isCorrect: true },
    { index: 2, studentAnswer: "", correctAnswer: "hello", isCorrect: false },
  ],
};
const setting = {
  _id: id,
  webName: "MGTA",
  logo: "/assets/images/logoNoBackground.png",
  phone: "0399978686",
  email: "mgtahanoi@gmail.com",
  hotline: "0399978686",
  fb: "MGTA",
};
const roleIds: Record<string, string> = {
  admin: roleId,
  student: "68a29c2aedfc0eb3a39c37ac",
  teacher: "507f1f77bcf86cd799439022",
};
const token = (name = "student") =>
  `e30.${Buffer.from(JSON.stringify({ accountId, roleId: roleIds[name] ?? roleIds.student })).toString("base64url")}.signature`;
const teacherPermissions = [
  "GET /api/v1/admin/account/accounts",
  "PATCH /api/v1/admin/account/change-password/:accountId",
  "GET /api/v1/admin/class/classes",
  "PATCH /api/v1/admin/class/:id",
];
type Row = Record<string, unknown>;
const collections: Record<string, Row[]> = {
  account: [account],
  student: [student],
  class: [classroom],
  skill: [skill],
  "class-session": [session],
  "class-schedule": [schedule],
  "exercise-class": [assignment],
  blog: [blog],
  exercise: [exercise],
  permission: [permission],
  role: [role],
};
const requests: { method: string; path: string; body: unknown }[] = [];
let attempt: Row | undefined;
const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", "http://localhost:4401");
  const path = url.pathname.replace(/^\/api\/v1\/?/, "");
  res.setHeader(
    "Access-Control-Allow-Origin",
    req.headers.origin || "http://127.0.0.1:3100",
  );
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Headers", "Authorization,Content-Type");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET,POST,PATCH,DELETE,OPTIONS",
  );
  if (req.method === "OPTIONS") {
    res.writeHead(204).end();
    return;
  }
  const buffers: Buffer[] = [];
  for await (const chunk of req) buffers.push(Buffer.from(chunk));
  const raw = Buffer.concat(buffers).toString();
  let body: Row = {};
  try {
    body = raw ? (JSON.parse(raw) as Row) : {};
  } catch {}
  const send = (data: unknown, status = 200) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        statusCode: status,
        message: status < 400 ? "Thành công" : "Không tìm thấy dữ liệu",
        data,
      }),
    );
  };
  if (path === "__requests") {
    send(requests);
    return;
  }
  if (path === "__clients") {
    send(io.of("/").sockets.size);
    return;
  }
  // Token đang dùng hết hạn rồi kết nối bị rớt
  if (path === "__drop") {
    for (const socket of io.of("/").sockets.values()) {
      expired.add(socket.handshake.auth.token);
      socket.conn.close();
    }
    send(null);
    return;
  }
  if (path === "__emit" && typeof body.event === "string") {
    io.emit(body.event, { message: "Thông báo realtime thử nghiệm" });
    send(null);
    return;
  }
  requests.push({ method: req.method || "GET", path, body });
  if (path === "health") {
    send("ok");
    return;
  }
  if (path === "auth/login") {
    res.setHeader(
      "Set-Cookie",
      `mockRole=${body.username}; Path=/; HttpOnly; SameSite=Lax`,
    );
    send({
      accessToken: token(String(body.username)),
      username: body.username,
    });
    return;
  }
  if (path === "auth/me") {
    const claims = req.headers.authorization?.split(".")[1] ?? "";
    const teacher = Buffer.from(claims, "base64url")
      .toString()
      .includes(roleIds.teacher);
    send({
      username: teacher ? "teacher" : "student",
      ...(teacher && { permissions: teacherPermissions }),
    });
    return;
  }
  if (path === "auth/refresh-token") {
    send({
      accessToken: `${token(req.headers.cookie?.match(/mockRole=(\w+)/)?.[1])}${Date.now()}`,
    });
    return;
  }
  if (path.startsWith("auth/")) {
    send(null, path === "auth/register" ? 201 : 200);
    return;
  }
  if (path === "upload" || path === "upload/uploads") {
    send(
      path.endsWith("uploads")
        ? { urls: ["/assets/images/gv.webp"] }
        : "/assets/images/gv.webp",
      path.endsWith("uploads") ? 201 : 200,
    );
    return;
  }
  const page = <T>(items: T[]) => {
    const currentPage = Number(url.searchParams.get("page") || 1);
    const limit = Number(url.searchParams.get("limit") || 10);
    return {
      items: items.slice((currentPage - 1) * limit, currentPage * limit),
      pagination: {
        currentPage,
        limit,
        count: items.length,
        totalPage: Math.ceil(items.length / limit),
      },
    };
  };
  if (req.method === "GET") {
    const listings: Record<string, unknown> = {
      "admin/account/accounts": page(collections.account),
      "admin/account/accounts-deleted": page([account]),
      "admin/student/students": { students: page(collections.student) },
      "admin/class/classes": { classes: page(collections.class) },
      "class/classes": { classes: collections.class },
      "admin/skill/skills": collections.skill,
      "skill/skills": { skills: collections.skill },
      "admin/class-session/class-sessions": collections["class-session"],
      "admin/class-schedule/class-schedules": {
        classSchedules: page(collections["class-schedule"]),
      },
      "admin/exercise/exercises": { exercises: page(collections.exercise) },
      "admin/exercise/results": { results: page([result]) },
      "exercise/results": { results: page([result]) },
      "admin/blog/blogs": { blogActives: page(collections.blog) },
      "admin/blog/deletedBlogs": { deletedBlogs: page([blog]) },
      "blog/blogs": { blogs: page(collections.blog) },
      "admin/permission/permissions": {
        permissions: page(collections.permission),
      },
      "admin/role/roles": collections.role,
      setting,
      "student/profile": student,
      "student/class": { classId: classroom },
      "notification/notifications": {
        notifications: page([
          {
            _id: id,
            title: "Lịch học mới",
            message: "Bạn có lịch học mới.",
            type: "UPLOAD_SCHEDULE",
          },
        ]),
      },
    };
    if (path in listings) {
      send(listings[path]);
      return;
    }
    if (/^admin\/account\/account-detail\//.test(path)) {
      send({ account });
      return;
    }
    if (/^admin\/student\/student-detail\//.test(path)) {
      send(student);
      return;
    }
    if (/^admin\/blog\/blog-detail\//.test(path)) {
      send(blog);
      return;
    }
    if (/^blog\//.test(path)) {
      send({ blog });
      return;
    }
    if (
      /^admin\/exercise-class\//.test(path) ||
      /^exercise-class\/exercises\//.test(path)
    ) {
      send(page(collections["exercise-class"]));
      return;
    }
    if (/^class-schedule\/class-schedules\//.test(path)) {
      send(page(collections["class-schedule"]));
      return;
    }
    if (/^exercise\/ranking\//.test(path)) {
      send([result]);
      return;
    }
    if (/^exercise\/result\//.test(path)) {
      send(result);
      return;
    }
    if (/^exercise\//.test(path)) {
      // The real API never reveals answers to students.
      send({
        ...exercise,
        images: undefined,
        questions: exercise.questions.map(({ index, options }) => ({
          index,
          isMultipleChoice: options.length > 0,
          options,
        })),
      });
      return;
    }
    if (/^admin\/exercise\//.test(path)) {
      send({ exercise });
      return;
    }
    if (/^comment\/(comments|reply-comment)\//.test(path)) {
      send({ comments: [] });
      return;
    }
    send(null, 404);
    return;
  }
  if (/^exercise\/start\//.test(path)) {
    attempt ??= {
      _id: "507f1f77bcf86cd799439020",
      startTime: new Date().toISOString(),
      duration: 30,
      totalQuestion: 2,
      images: exercise.images,
      answers: [],
      exerciseId: id,
      accountId,
    };
    send(attempt, 201);
    return;
  }
  if (/^exercise\/draft\//.test(path)) {
    if (attempt) attempt.answers = body.answers;
    send(null);
    return;
  }
  if (/^exercise\/submit\//.test(path)) {
    send(result, 201);
    return;
  }
  if (path === "student") {
    Object.assign(student, body);
    send(student);
    return;
  }
  if (path === "admin/setting") {
    Object.assign(setting, body);
    send(setting);
    return;
  }
  const parts = path.split("/");
  const resourceName = parts[0] === "admin" ? parts[1] : parts[0];
  const records = collections[resourceName];
  if (req.method === "POST") {
    const created = { ...body, _id: "507f1f77bcf86cd799439021" };
    records?.push(created);
    send(created, 201);
    return;
  }
  if (req.method === "PATCH") {
    const match = records?.find((row) => row._id === parts.at(-1));
    if (match) Object.assign(match, body);
    send(match || body);
    return;
  }
  if (req.method === "DELETE") {
    send({ deletedCount: 1 });
    return;
  }
  send(null, 404);
});
const io = new Server(server, {
  cors: { origin: "http://127.0.0.1:3100", credentials: true },
});
const expired = new Set<unknown>();
io.use((socket, next) =>
  next(
    expired.has(socket.handshake.auth.token)
      ? new Error("Authentication error")
      : undefined,
  ),
);
server.listen(4401, "127.0.0.1", () =>
  console.log("Mock API ready on 4401 (test data only)"),
);
