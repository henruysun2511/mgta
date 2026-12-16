import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
dayjs.extend(customParseFormat);
export const displayDate = (value?: string) =>
  value && dayjs(value).isValid() ? dayjs(value).format("DD/MM/YYYY") : "—";
export function inputDate(value?: string) {
  if (!value) return "";
  const parsed = dayjs(
    value,
    ["YYYY-MM-DD", "DD/MM/YYYY", "YYYY-MM-DDTHH:mm:ss.SSSZ"],
    true,
  );
  return parsed.isValid()
    ? parsed.format("YYYY-MM-DD")
    : dayjs(value).format("YYYY-MM-DD");
}
export function inputTime(value: string | number) {
  return typeof value === "number"
    ? `${Math.floor(value / 60)
        .toString()
        .padStart(2, "0")}:${(value % 60).toString().padStart(2, "0")}`
    : value;
}
export function getAttemptDeadline(attempt: {
  startTime: string;
  duration: number;
}): number {
  const start = Date.parse(attempt.startTime);
  if (!Number.isFinite(start) || !(attempt.duration > 0))
    throw new Error("Lượt làm bài không hợp lệ");
  return start + attempt.duration * 60_000;
}
