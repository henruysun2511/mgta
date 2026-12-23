"use client";
import Link from "next/link";
import { useState } from "react";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { isManagerRole } from "@/config/roles";
import { useStudentClass } from "@/features/students/queries/use-student-query";
import { useMyResults } from "@/features/results/queries/use-result-query";
import {
  usePublicClasses,
  useClassSchedules,
  useAssignments,
  usePublicSkills,
} from "../queries/use-classroom-query";
import { idOf, refLabel, type Class, type Exercise } from "@/types/domain";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/common/states";
import { errorMessage } from "@/lib/api-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Pager } from "@/components/common/pagination";
import { arrayPage } from "@/lib/pagination";
import { displayScore } from "@/lib/score";
import { displayDate, inputDate, inputTime } from "@/lib/date";
export function CurriculumView() {
  const session = useAuthStore();
  const publicClasses = usePublicClasses();
  const myClass = useStudentClass();
  const results = useMyResults({ page: 1, limit: 10 });
  const [selected, setSelected] = useState<Class | null>(null);
  const classId = isManagerRole(session.user?.roleId)
    ? (selected?._id ?? "")
    : idOf(myClass.data?.classId);
  return (
    <section className="mx-auto max-w-6xl space-y-8 px-5 py-10">
      <div className="grid items-center gap-6 rounded-2xl bg-cyan-50 p-7 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold">Chương trình học MGTA</h1>
          <p className="mt-4">
            Tiếng Anh online cho học sinh cấp 2 mất gốc, bám sát chương trình
            SGK Global Success. Học theo lớp, luyện tập và theo dõi tiến bộ.
          </p>
          {!session.accessToken && (
            <Button asChild className="mt-5">
              <Link href="/auth/register">Đăng ký học</Link>
            </Button>
          )}
        </div>
        <img
          src="/assets/images/curriculumnBanner.webp"
          width={577}
          height={433}
          alt="Chương trình học MGTA"
          className="max-h-64 w-full object-contain"
        />
      </div>
      {!session.hydrated ? (
        <LoadingState />
      ) : !session.accessToken ? (
        <>
          <p>Đăng nhập để xem lớp học, lịch Zoom và bài tập được giao.</p>
          <Button asChild>
            <Link href="/auth/login?returnTo=%2Fcurriculum">Đăng nhập</Link>
          </Button>
        </>
      ) : (
        <>
          <h2 className="text-2xl font-bold">
            {isManagerRole(session.user?.roleId)
              ? "Chọn lớp học"
              : "Lớp của bạn"}
          </h2>
          {isManagerRole(session.user?.roleId) ? (
            publicClasses.isPending ? (
              <LoadingState />
            ) : publicClasses.error ? (
              <ErrorState
                message={errorMessage(publicClasses.error)}
                retry={() => void publicClasses.refetch()}
              />
            ) : (
              <div className="flex flex-wrap gap-3">
                {publicClasses.data?.map((row) => (
                  <Button
                    key={row._id}
                    variant={row._id === selected?._id ? "default" : "outline"}
                    onClick={() => setSelected(row)}
                  >
                    {row.className}
                  </Button>
                ))}
              </div>
            )
          ) : myClass.isPending ? (
            <LoadingState />
          ) : myClass.error ? (
            <ErrorState
              message={errorMessage(myClass.error)}
              retry={() => void myClass.refetch()}
            />
          ) : (
            <p>
              {myClass.data?.classId
                ? refLabel(myClass.data.classId)
                : "Bạn chưa được xếp lớp. Vui lòng liên hệ MGTA."}
            </p>
          )}
          {classId && <Classroom key={classId} id={classId} />}
          <h2 className="text-2xl font-bold">Bài tập đã hoàn thành</h2>
          {results.isPending ? (
            <LoadingState />
          ) : results.error ? (
            <ErrorState message={errorMessage(results.error)} />
          ) : results.data?.items.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {results.data.items.map((result) => (
                <Link
                  key={result._id}
                  href={`/score/${result._id}`}
                  className="rounded-lg border p-4"
                >
                  {refLabel(result.exerciseId)} · {displayScore(result.score)}
                  /10 · Xem kết quả →
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState message="Bạn chưa hoàn thành bài tập nào" />
          )}
          <Link href="/profile" className="text-primary underline">
            Xem toàn bộ kết quả trong hồ sơ →
          </Link>
        </>
      )}
    </section>
  );
}
function Classroom({ id }: { id: string }) {
  return (
    <Tabs defaultValue="assignments">
      <TabsList>
        <TabsTrigger value="assignments">Bài tập được giao</TabsTrigger>
        <TabsTrigger value="schedule">Lịch học và Zoom</TabsTrigger>
      </TabsList>
      <TabsContent value="assignments">
        <ClassAssignments id={id} />
      </TabsContent>
      <TabsContent value="schedule">
        <ClassCalendar id={id} />
      </TabsContent>
    </Tabs>
  );
}
function ClassAssignments({ id }: { id: string }) {
  const query = useAssignments(id);
  const skills = usePublicSkills();
  const [search, setSearch] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const rows =
    query.data?.filter((row) => {
      const exercise =
        typeof row.exerciseId === "string" ? null : row.exerciseId;
      return (
        exercise &&
        exercise.title.toLowerCase().includes(search.toLowerCase()) &&
        (!selectedSkills.length ||
          exercise.skillId.some((skill) =>
            selectedSkills.includes(idOf(skill)),
          ))
      );
    }) ?? [];
  const data = arrayPage(rows, { page, limit });
  return (
    <div className="space-y-5">
      <Input
        aria-label="Tìm bài tập"
        placeholder="Tìm tên bài tập…"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setPage(1);
        }}
      />
      <div className="flex flex-wrap gap-4">
        {skills.data?.map((skill) => (
          <label key={skill._id} className="flex items-center gap-2">
            <Checkbox
              checked={selectedSkills.includes(skill._id)}
              onCheckedChange={(checked) => {
                setSelectedSkills((values) =>
                  checked
                    ? [...values, skill._id]
                    : values.filter((value) => value !== skill._id),
                );
                setPage(1);
              }}
            />
            {skill.skillName}
          </label>
        ))}
      </div>
      {query.isPending ? (
        <LoadingState />
      ) : query.error ? (
        <ErrorState
          message={errorMessage(query.error)}
          retry={() => void query.refetch()}
        />
      ) : data.items.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {data.items.map((row) => {
            const exercise = row.exerciseId as Exercise;
            return (
              <article
                key={row._id}
                className="space-y-3 rounded-xl border bg-card p-5"
              >
                <h3 className="text-xl font-bold">{exercise.title}</h3>
                <p>
                  Unit {exercise.unit} · {exercise.duration} phút ·{" "}
                  {exercise.totalQuestion} câu
                </p>
                <p className="text-sm text-muted-foreground">
                  {exercise.skillId?.map(refLabel).join(", ")}
                </p>
                <p>Hạn nộp: {displayDate(row.due_date)}</p>
                <Button asChild>
                  <Link href={`/exerciseDetail/${exercise._id}`}>
                    Chi tiết bài tập
                  </Link>
                </Button>
              </article>
            );
          })}
        </div>
      ) : (
        <EmptyState message="Không có bài tập phù hợp" />
      )}
      <Pager
        page={page}
        limit={limit}
        pagination={data.pagination}
        onChange={(next, size) => {
          setPage(next);
          setLimit(size);
        }}
      />
    </div>
  );
}
function ClassCalendar({ id }: { id: string }) {
  const query = useClassSchedules(id);
  const [selected, setSelected] = useState<Date | undefined>(undefined);
  const schedules = selected
    ? query.data?.filter(
        (row) =>
          inputDate(row.schedule) ===
          inputDate(selected.toLocaleDateString("en-CA")),
      )
    : query.data;
  return query.isPending ? (
    <LoadingState />
  ) : query.error ? (
    <ErrorState
      message={errorMessage(query.error)}
      retry={() => void query.refetch()}
    />
  ) : (
    <div className="grid gap-5 md:grid-cols-[auto_1fr]">
      <div>
        <Calendar
          mode="single"
          selected={selected}
          onSelect={setSelected}
          modifiers={{
            scheduled: query.data?.map((row) => new Date(row.schedule)) ?? [],
          }}
          modifiersClassNames={{
            scheduled: "font-bold underline text-primary",
          }}
        />
        <Button variant="ghost" onClick={() => setSelected(undefined)}>
          Xem tất cả ngày
        </Button>
      </div>
      <div className="space-y-3">
        {schedules?.length ? (
          schedules.map((row) => (
            <article key={row._id} className="rounded-xl border p-5">
              <h3 className="font-bold">{displayDate(row.schedule)}</h3>
              <p>
                {refLabel(row.classSessionId)}{" "}
                {typeof row.classSessionId !== "string" &&
                  `· ${inputTime(row.classSessionId.startTime)} – ${inputTime(row.classSessionId.endTime)}`}
              </p>
              {row.linkZoom && (
                <Button asChild className="mt-3">
                  <a href={row.linkZoom} target="_blank" rel="noreferrer">
                    Vào lớp Zoom
                  </a>
                </Button>
              )}
            </article>
          ))
        ) : (
          <EmptyState message="Không có lịch học trong ngày này" />
        )}
      </div>
    </div>
  );
}
