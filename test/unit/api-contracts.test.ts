import { beforeEach, describe, expect, it, vi } from "vitest";
import contracts from "../fixtures/api-contracts.json";
import { services } from "../fixtures/services";
const capture = vi.hoisted(() => ({ method: "", args: [] as unknown[] }));
vi.mock("@/lib/http", () => ({
  default: Object.fromEntries(
    ["get", "post", "patch", "put", "delete"].map((method) => [
      method,
      (...args: unknown[]) => {
        capture.method = method;
        capture.args = args;
        return Promise.resolve({ data: { data: {} } });
      },
    ]),
  ),
}));
const sample = { name: "contract", ids: ["a1"] };
const params = { page: 2, limit: 20, skills: ["one", "two"] };
beforeEach(() => {
  capture.method = "";
  capture.args = [];
});
describe("request parity with the pre-migration services", () => {
  for (const contract of contracts) {
    it(`${contract.module}.${contract.operation}${contract.parameters.includes("isAdmin") ? ` admin=${contract.admin}` : ""}`, async () => {
      const service = services[contract.module as keyof typeof services];
      const operation = Reflect.get(service, contract.operation);
      if (typeof operation !== "function")
        throw new Error(`Missing operation ${contract.operation}`);
      const args = contract.parameters.map((parameter) =>
        parameter === "params"
          ? params
          : parameter === "data"
            ? sample
            : parameter === "isAdmin"
              ? contract.admin
              : parameter === "file"
                ? new File(["x"], "image.png", { type: "image/png" })
                : parameter === "files"
                  ? [new File(["x"], "image.png", { type: "image/png" })]
                  : "507f1f77bcf86cd799439011",
      );
      await Reflect.apply(operation, service, args);
      expect(capture.method).toBe(contract.expected.method);
      expect(capture.args[0]).toBe(contract.expected.args[0]);
      if (capture.args[1] instanceof FormData) {
        expect({
          multipart: [...capture.args[1].entries()].map(([key, file]) => ({
            key,
            name: (file as File).name,
            type: (file as File).type,
          })),
        }).toEqual(contract.expected.args[1]);
      } else
        expect(capture.args.slice(1)).toEqual(contract.expected.args.slice(1));
    });
  }
  it("retains every operation rather than only the methods used by current screens", () => {
    const actual = Object.values(services).reduce(
      (count, service) => count + Object.keys(service).length,
      0,
    );
    expect(actual).toBe(93);
  });
});
