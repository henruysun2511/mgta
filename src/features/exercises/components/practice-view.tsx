"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { toast } from "sonner";
import type { Attempt, ExercisePaper } from "@/types/domain";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import {
  useAttempt,
  useExerciseDetail,
  useSubmitExercise,
} from "../queries/use-exercise-query";
import exerciseService from "../services/exercise.service";
import { useConfirm } from "@/components/common/confirm-dialog";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/common/states";
import { ChoiceGroup } from "@/components/common/choice-group";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAttemptDeadline } from "@/lib/date";
import { errorMessage } from "@/lib/api-error";
import { compressImage } from "@/lib/image-url";
export function PracticeView({ id }: { id: string }) {
  const exercise = useExerciseDetail(id);
  const attempt = useAttempt(id);
  if (exercise.isPending || (exercise.data && attempt.isPending))
    return <LoadingState />;
  if (exercise.error || attempt.error)
    return (
      <ErrorState
        message={errorMessage(exercise.error || attempt.error)}
        retry={() => {
          void exercise.refetch();
          void attempt.refetch();
        }}
      />
    );
  if (!exercise.data || !attempt.data)
    return <EmptyState message="Không tìm thấy lượt làm bài" />;
  return (
    <AttemptWorkspace
      key={attempt.data._id}
      exercise={exercise.data}
      attempt={attempt.data}
    />
  );
}
const draftSchema = z.record(z.string(), z.string());
function AttemptWorkspace({
  exercise,
  attempt,
}: {
  exercise: ExercisePaper;
  attempt: Attempt;
}) {
  const accountId = useAuthStore((state) => state.user?.accountId);
  const key = `mgta:attempt:${accountId}:${exercise._id}:${attempt.startTime}`;
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    const saved = Object.fromEntries(
      (attempt.answers ?? []).map(({ index, answer }) => [index, answer]),
    );
    try {
      return {
        ...saved,
        ...draftSchema.parse(JSON.parse(sessionStorage.getItem(key) || "{}")),
      };
    } catch {
      return saved;
    }
  });
  const answersRef = useRef(answers);
  const locked = useRef(false);
  const completed = useRef(false);
  const timeoutHandled = useRef(false);
  // Closes any open confirmation when time runs out.
  const [dialogs] = useState(() => new AbortController());
  const choices = exercise.questions.filter(({ options }) => options.length);
  const written = exercise.questions.filter(({ options }) => !options.length);
  const [selected, setSelected] = useState(written[0]?.index);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const deadline = getAttemptDeadline(attempt);
  const [remaining, setRemaining] = useState(() =>
    Math.max(0, Math.ceil((deadline - Date.now()) / 1000)),
  );
  const mutation = useSubmitExercise();
  const confirm = useConfirm();
  const router = useRouter();
  useEffect(() => {
    sessionStorage.setItem(key, JSON.stringify(answers));
  }, [answers, key]);
  const answerList = useCallback(
    () =>
      exercise.questions.map((question) => ({
        index: question.index,
        answer: answersRef.current[question.index] || "",
      })),
    [exercise.questions],
  );
  // The server grades the last saved draft if time runs out before a submission.
  const savedAnswers = useRef<Record<string, string> | null>(answers);
  useEffect(() => {
    const save = () => {
      const current = answersRef.current;
      if (
        locked.current ||
        completed.current ||
        savedAnswers.current === current ||
        Date.now() > deadline + 60_000
      )
        return;
      savedAnswers.current = current;
      exerciseService
        .saveDraft(exercise._id, { answers: answerList() })
        .catch(() => {
          savedAnswers.current = null;
        });
    };
    const saveWhenHidden = () => {
      if (document.visibilityState === "hidden") save();
    };
    const timer = window.setInterval(save, 5000);
    document.addEventListener("visibilitychange", saveWhenHidden);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", saveWhenHidden);
      save();
    };
  }, [answerList, deadline, exercise._id]);
  const submit = useCallback(
    async (reason: "manual" | "timeout") => {
      if (locked.current || completed.current) return;
      // The server only accepts late answers for 60 seconds, so a timeout never waits for a click.
      if (
        reason === "manual" &&
        !(await confirm(
          "Xác nhận nộp bài?",
          "Đáp án hiện tại sẽ được gửi để chấm điểm.",
          dialogs.signal,
        ))
      )
        return;
      if (locked.current || completed.current) return;
      locked.current = true;
      setPending(true);
      try {
        const response = await mutation.mutateAsync({
          id: exercise._id,
          data: { answers: answerList() },
        });
        const resultId = response.data.data._id;
        if (!resultId) throw new Error("Máy chủ chưa trả kết quả");
        completed.current = true;
        setDone(true);
        sessionStorage.removeItem(key);
        toast.success("Nộp bài thành công");
        router.replace(`/score/${resultId}`);
      } catch (error) {
        toast.error(errorMessage(error));
      } finally {
        locked.current = false;
        setPending(false);
      }
    },
    [answerList, confirm, dialogs, exercise._id, key, mutation, router],
  );
  useEffect(() => {
    const timer = window.setInterval(
      () =>
        setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000))),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [deadline]);
  useEffect(() => {
    if (remaining === 0 && !timeoutHandled.current) {
      timeoutHandled.current = true;
      dialogs.abort();
      void submit("timeout");
    }
  }, [remaining, submit, dialogs]);
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (!completed.current) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  const answer = (index: number, value: string) => {
    const next = { ...answersRef.current, [index]: value };
    answersRef.current = next;
    setAnswers(next);
  };
  const closed = pending || remaining === 0;
  const clock = `${Math.floor(remaining / 3600)
    .toString()
    .padStart(2, "0")}:${Math.floor((remaining / 60) % 60)
    .toString()
    .padStart(2, "0")}:${(remaining % 60).toString().padStart(2, "0")}`;
  return (
    <section className="mx-auto max-w-7xl px-5 py-8">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{exercise.title}</h1>
        <Button
          variant="outline"
          disabled={pending}
          onClick={async () => {
            if (
              await confirm(
                "Thoát bài làm?",
                "Đáp án đã được lưu. Đồng hồ vẫn chạy, hết giờ hệ thống sẽ tự thu bài.",
                dialogs.signal,
              )
            )
              router.push(`/exerciseDetail/${exercise._id}`);
          }}
        >
          Thoát
        </Button>
      </div>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          {attempt.images?.map((url, index) => (
            <img
              key={`${url}-${index}`}
              src={compressImage(url)}
              alt={`Đề bài · Trang ${index + 1}`}
              className="aspect-[auto_210/297] w-full rounded-lg border"
            />
          ))}
        </div>
        <aside className="flex h-fit flex-col gap-5 rounded-xl border bg-card p-5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)]">
          <p>Thời gian còn lại</p>
          <p
            role="timer"
            className={`font-mono text-4xl font-bold ${remaining === 0 ? "text-destructive" : ""}`}
          >
            {clock}
          </p>
          <Button
            className="w-full"
            disabled={pending || done}
            onClick={() => void submit("manual")}
          >
            {pending ? "Đang nộp…" : "Nộp bài"}
          </Button>
          {remaining === 0 && (
            <p role="status" className="text-sm text-destructive">
              Đã hết giờ. Hệ thống tự thu bài với đáp án đã lưu, xem kết quả
              trong hồ sơ của bạn.
            </p>
          )}
          {/* The questions scroll on their own so the clock stays in view. */}
          <div className="space-y-5 lg:-mx-2 lg:min-h-0 lg:overflow-y-auto lg:px-2 lg:pb-1">
            {choices.length > 0 && (
              <div>
                <h2 className="mb-3 font-bold">Trắc nghiệm</h2>
                <div className="space-y-3">
                  {choices.map(({ index, options }) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="w-14 shrink-0 leading-9 font-semibold">
                        Câu {index}
                      </span>
                      <ChoiceGroup
                        label={`Câu ${index}`}
                        options={options}
                        value={answers[index] ?? ""}
                        disabled={closed}
                        onChange={(value) => answer(index, value)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
            {selected !== undefined && (
              <div className="space-y-3">
                <h2 className="font-bold">Điền đáp án</h2>
                <div className="flex flex-wrap gap-2">
                  {written.map(({ index }) => (
                    <Button
                      key={index}
                      variant={
                        selected === index
                          ? "default"
                          : answers[index]
                            ? "secondary"
                            : "outline"
                      }
                      size="sm"
                      onClick={() => setSelected(index)}
                    >
                      {index}
                      {answers[index] ? " ✓" : ""}
                    </Button>
                  ))}
                </div>
                <label htmlFor="answer" className="block font-semibold">
                  Câu {selected}
                </label>
                <Input
                  id="answer"
                  autoComplete="off"
                  disabled={closed}
                  value={answers[selected] ?? ""}
                  onChange={(event) => answer(selected, event.target.value)}
                />
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
