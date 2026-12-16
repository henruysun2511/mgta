import {
  AxiosError,
  type AxiosAdapter,
  type InternalAxiosRequestConfig,
} from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";
const mock = vi.hoisted(() => ({
  state: {
    accessToken: "old" as string | null,
    revision: 0,
    setAccessToken: vi.fn<(token: string) => void>(),
    logout: vi.fn<() => void>(),
  },
}));
vi.mock("@/features/auth/store/useAuthStore", () => ({
  useAuthStore: { getState: () => mock.state },
}));
import { apiClient as api, refreshApi } from "@/lib/api-client";
const response = <T>(
  config: InternalAxiosRequestConfig,
  data: T,
  status = 200,
) => ({ config, data, status, statusText: "", headers: {} });
const reject = (config: InternalAxiosRequestConfig, status: number) =>
  Promise.reject(
    new AxiosError(
      "Request failed",
      "ERR_BAD_REQUEST",
      config,
      {},
      response(config, {}, status),
    ),
  );
const deferred = () => {
  let resolve!: () => void;
  const promise = new Promise<void>((done) => {
    resolve = done;
  });
  return { promise, resolve };
};
beforeEach(() => {
  mock.state = {
    accessToken: "old",
    revision: 0,
    setAccessToken: vi.fn((token: string) => {
      mock.state.accessToken = token;
    }),
    logout: vi.fn(() => {
      mock.state.revision++;
      mock.state.accessToken = null;
    }),
  };
});
describe("refresh lifecycle", () => {
  it("refreshes once for simultaneous 401s and retries with the new token", async () => {
    const gate = deferred();
    api.defaults.adapter = vi.fn((config: InternalAxiosRequestConfig) =>
      config.headers.Authorization === "Bearer old"
        ? reject(config, 401)
        : Promise.resolve(response(config, "ok")),
    );
    refreshApi.defaults.adapter = vi.fn(
      async (config: InternalAxiosRequestConfig) => {
        await gate.promise;
        return response(config, { data: { accessToken: "new" } });
      },
    );
    const requests = Promise.all([
      api.get("student/profile"),
      api.get("student/class"),
    ]);
    await vi.waitFor(() =>
      expect(refreshApi.defaults.adapter).toHaveBeenCalledTimes(1),
    );
    gate.resolve();
    expect((await requests).map((result) => result.data)).toEqual(["ok", "ok"]);
    expect(refreshApi.defaults.adapter).toHaveBeenCalledTimes(1);
    expect(api.defaults.adapter).toHaveBeenCalledTimes(4);
  });
  it("cannot restore a session after logout during refresh", async () => {
    const gate = deferred();
    api.defaults.adapter = (config) => reject(config, 401);
    refreshApi.defaults.adapter = vi.fn(
      async (config: InternalAxiosRequestConfig) => {
        await gate.promise;
        return response(config, { data: { accessToken: "new" } });
      },
    );
    const pending = api.get("student/profile");
    const assertion = expect(pending).rejects.toThrow(
      "Phiên đăng nhập đã thay đổi",
    );
    await vi.waitFor(() =>
      expect(refreshApi.defaults.adapter).toHaveBeenCalledOnce(),
    );
    mock.state.logout();
    gate.resolve();
    await assertion;
    expect(mock.state.accessToken).toBeNull();
    expect(mock.state.setAccessToken).not.toHaveBeenCalled();
  });
  it.each(["auth/login", "auth/refresh-token", "auth/logout"])(
    "does not recursively refresh %s",
    async (path) => {
      api.defaults.adapter = (config) => reject(config, 401);
      refreshApi.defaults.adapter = vi.fn<AxiosAdapter>();
      await expect(api.post(path)).rejects.toBeInstanceOf(AxiosError);
      expect(refreshApi.defaults.adapter).not.toHaveBeenCalled();
    },
  );
  it("keeps the session on a temporary refresh failure", async () => {
    api.defaults.adapter = (config) => reject(config, 401);
    refreshApi.defaults.adapter = (config) => reject(config, 503);
    await expect(api.get("student/profile")).rejects.toBeInstanceOf(AxiosError);
    expect(mock.state.logout).not.toHaveBeenCalled();
  });
  it("does not refresh forbidden responses", async () => {
    api.defaults.adapter = (config) => reject(config, 403);
    refreshApi.defaults.adapter = vi.fn<AxiosAdapter>();
    await expect(api.get("admin/account/accounts")).rejects.toBeInstanceOf(
      AxiosError,
    );
    expect(refreshApi.defaults.adapter).not.toHaveBeenCalled();
  });
});
