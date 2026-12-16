import account from "@/features/accounts/services/account.service";
import auth from "@/features/auth/services/auth.service";
import blog from "@/features/blogs/services/blog.service";
import classes from "@/features/classes/services/class.service";
import classSchedule from "@/features/class-schedules/services/classSchedule.service";
import classSession from "@/features/class-sessions/services/classSession.service";
import comment from "@/features/comments/services/comment.service";
import exercise from "@/features/exercises/services/exercise.service";
import exerciseClass from "@/features/exercise-assignments/services/exerciseClass.service";
import notification from "@/features/notifications/services/notification.service";
import permission from "@/features/permissions/services/permission.service";
import role from "@/features/roles/services/role.service";
import setting from "@/features/settings/services/setting.service";
import skill from "@/features/skills/services/skill.service";
import student from "@/features/students/services/student.service";
import upload from "@/features/uploads/services/upload.service";
export const services = {
  account,
  auth,
  blog,
  class: classes,
  classSchedule,
  classSession,
  comment,
  exercise,
  exerciseClass,
  notification,
  permission,
  role,
  setting,
  skill,
  student,
  upload,
};
