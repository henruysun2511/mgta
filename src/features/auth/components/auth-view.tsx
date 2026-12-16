"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { EntityForm, type Field } from "@/components/common/entity-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  loginSchema,
  registerSchema,
} from "@/features/auth/schemas/auth.schema";
import { useLogin, useLogout } from "../queries/use-auth-query";
import { useAuthStore } from "../store/useAuthStore";
import { isAdminRole } from "@/config/roles";
import { useOperation } from "@/features/shared/queries/use-resource-query";
import { LoadingState } from "@/components/common/states";
import auth from "../services/auth.service";
export type AuthScreen =
  "login" | "register" | "forgotPassword" | "otp" | "resetPassword" | "logout";
const fields: Field[] = [
  { name: "username", label: "Tên đăng nhập", required: true },
  { name: "password", label: "Mật khẩu", kind: "password", required: true },
];
const registerFields: Field[] = [
  ...fields,
  {
    name: "confirmPassword",
    label: "Nhập lại mật khẩu",
    kind: "password",
    required: true,
  },
  { name: "email", label: "Email tài khoản", kind: "email", required: true },
  { name: "name", label: "Họ tên học sinh", required: true },
  { name: "school", label: "Trường", required: true },
  { name: "class", label: "Lớp", required: true },
  { name: "phone", label: "Số điện thoại" },
  { name: "address", label: "Địa chỉ", required: true },
  {
    name: "previousEnglishScore",
    label: "Điểm tiếng Anh trước đây",
    kind: "number",
    required: true,
  },
  { name: "parentName", label: "Họ tên phụ huynh", required: true },
  { name: "parentPhone", label: "Số điện thoại phụ huynh", required: true },
  { name: "parentEmail", label: "Email phụ huynh", kind: "email" },
];
const emailSchema = z.object({ email: z.string().email("Email không hợp lệ") });
const otpSchema = z.object({
  email: z.string().email(),
  otp: z.string().min(1, "Vui lòng nhập mã OTP"),
});
const resetSchema = z
  .object({
    newPassword: z.string().min(6),
    passwordConfirm: z.string().min(1),
  })
  .refine((value) => value.newPassword === value.passwordConfirm, {
    path: ["passwordConfirm"],
    message: "Mật khẩu xác nhận không khớp",
  });
export function AuthView({ screen }: { screen: AuthScreen }) {
  const router = useRouter();
  const session = useAuthStore();
  const login = useLogin();
  const [email] = useState(() =>
    typeof window === "undefined"
      ? ""
      : sessionStorage.getItem("reset-email") || "",
  );
  const registration = useOperation(
    auth.register,
    "Đăng ký thành công. Vui lòng chờ tài khoản được kích hoạt.",
  );
  const forgot = useOperation(auth.forgotPassword, "Đã gửi mã xác nhận");
  const otp = useOperation(auth.confirmPassword, "Xác nhận thành công");
  const reset = useOperation(auth.resetPassword, "Đã đặt lại mật khẩu");
  useEffect(() => {
    if (session.hydrated && session.accessToken && screen !== "logout")
      router.replace(
        isAdminRole(session.user?.roleId) ? "/admin/overview" : "/",
      );
  }, [
    session.hydrated,
    session.accessToken,
    session.user?.roleId,
    screen,
    router,
  ]);
  if (screen === "logout") return <LogoutAction />;
  const titles = {
    login: "Đăng nhập",
    register: "Đăng ký học",
    forgotPassword: "Quên mật khẩu",
    otp: "Xác nhận OTP",
    resetPassword: "Đặt lại mật khẩu",
  };
  return (
    <div className="mx-auto max-w-xl px-5 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{titles[screen]}</CardTitle>
        </CardHeader>
        <CardContent>
          {screen === "login" && (
            <EntityForm
              schema={loginSchema}
              fields={fields}
              initial={{ username: "", password: "" }}
              pending={login.isPending}
              submitLabel="Đăng nhập"
              onSubmit={async (values) => {
                await login.mutateAsync(values).catch(() => {});
              }}
            />
          )}
          {screen === "register" && (
            <EntityForm
              schema={registerSchema}
              fields={registerFields}
              initial={{
                username: "",
                password: "",
                confirmPassword: "",
                email: "",
                name: "",
                school: "",
                class: "",
                phone: "",
                address: "",
                previousEnglishScore: 0,
                parentName: "",
                parentPhone: "",
                parentEmail: "",
              }}
              pending={registration.isPending}
              submitLabel="Đăng ký"
              onSubmit={async (values) => {
                try {
                  const {
                    username,
                    password,
                    email: accountEmail,
                    ...student
                  } = values;
                  await registration.mutateAsync({
                    account: { username, password, email: accountEmail },
                    student: {
                      name: student.name,
                      school: student.school,
                      class: student.class,
                      address: student.address,
                      previousEnglishScore: student.previousEnglishScore,
                      parentName: student.parentName,
                      parentPhone: student.parentPhone,
                      phone: student.phone || undefined,
                      parentEmail: student.parentEmail || undefined,
                    },
                  });
                  router.push("/auth/login");
                } catch {
                  /* server errors stay in the form */
                }
              }}
            />
          )}
          {screen === "forgotPassword" && (
            <EntityForm
              schema={emailSchema}
              fields={[
                {
                  name: "email",
                  label: "Email tài khoản",
                  kind: "email",
                  required: true,
                },
              ]}
              initial={{ email }}
              onSubmit={async (values) => {
                try {
                  await forgot.mutateAsync(values);
                  sessionStorage.setItem("reset-email", values.email);
                  router.push("/auth/otp");
                } catch {}
              }}
              submitLabel="Gửi mã OTP"
            />
          )}
          {screen === "otp" && (
            <EntityForm
              schema={otpSchema}
              fields={[
                {
                  name: "email",
                  label: "Email",
                  kind: "email",
                  required: true,
                },
                { name: "otp", label: "Mã OTP", required: true },
              ]}
              initial={{ email, otp: "" }}
              onSubmit={async (values) => {
                try {
                  await otp.mutateAsync(values);
                  router.push("/auth/resetPassword");
                } catch {}
              }}
              submitLabel="Xác nhận"
            />
          )}
          {screen === "resetPassword" && (
            <EntityForm
              schema={resetSchema}
              fields={[
                {
                  name: "newPassword",
                  label: "Mật khẩu mới",
                  kind: "password",
                  required: true,
                },
                {
                  name: "passwordConfirm",
                  label: "Nhập lại mật khẩu",
                  kind: "password",
                  required: true,
                },
              ]}
              initial={{ newPassword: "", passwordConfirm: "" }}
              onSubmit={async (values) => {
                try {
                  await reset.mutateAsync(values);
                  sessionStorage.removeItem("reset-email");
                  router.push("/auth/login");
                } catch {}
              }}
              submitLabel="Lưu mật khẩu"
            />
          )}
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-primary">
            <Link href="/auth/login">Đăng nhập</Link>
            <Link href="/auth/register">Đăng ký</Link>
            <Link href="/auth/forgotPassword">Quên mật khẩu?</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
function LogoutAction() {
  const logout = useLogout();
  const started = useRef(false);
  const { mutate } = logout;
  useEffect(() => {
    if (!started.current) {
      started.current = true;
      mutate();
    }
  }, [mutate]);
  return <LoadingState label="Đang đăng xuất…" />;
}
