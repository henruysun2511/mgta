"use client";
import { useState } from "react";
import { z } from "zod";
import { refLabel, type Result } from "@/types/domain";
import {
  ResourceView,
  type ResourceDefinition,
} from "@/features/shared/components/resource-view";
import { displayScore } from "@/lib/score";
import { useLookup } from "@/features/shared/queries/use-lookups";
import exercises from "@/features/exercises/services/exercise.service";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ResultDetail } from "./result-detail";
export function ResultsAdminView() {
  const students = useLookup("students");
  const list = useLookup("exercises");
  const [selected, setSelected] = useState<string | null>(null);
  const definition: ResourceDefinition<Result, Record<string, never>> = {
    key: "results",
    api: "admin/exercise/result",
    title: "Điểm số",
    description: "Theo dõi điểm số và kết quả luyện tập của học sinh.",
    schema: z.object({}),
    fields: [],
    initial: () => ({}),
    columns: [
      {
        key: "student",
        title: "Học sinh",
        render: (row) => refLabel(row.studentId),
      },
      {
        key: "exercise",
        title: "Bài tập",
        render: (row) => refLabel(row.exerciseId),
      },
      {
        key: "score",
        title: "Điểm",
        render: (row) =>
          `${displayScore(row.score)}${row.isLate ? " · Nộp muộn" : ""}`,
      },
      { key: "duration", title: "Phút", render: (row) => row.duration },
    ],
    load: async (params) =>
      (await exercises.getResultsAdmin(params)).data.data.results,
    remove: exercises.deleteResultAdmin,
    filters: [
      {
        name: "studentId",
        label: "Học sinh",
        kind: "select",
        options: students.data ?? [],
      },
      {
        name: "exerciseId",
        label: "Bài tập",
        kind: "select",
        options: list.data ?? [],
      },
      { name: "score", label: "Điểm", kind: "number" },
      { name: "duration", label: "Thời lượng", kind: "number" },
      {
        name: "sort",
        label: "Sắp xếp",
        kind: "select",
        options: [
          { value: "score", label: "Điểm tăng dần" },
          { value: "-score", label: "Điểm giảm dần" },
          { value: "duration", label: "Thời gian tăng dần" },
          { value: "-duration", label: "Thời gian giảm dần" },
        ],
      },
    ],
  };
  return (
    <>
      <ResourceView
        definition={definition}
        actions={[
          {
            label: "Chi tiết",
            needs: ["GET exercise/result/:id"],
            run: (row) => setSelected(row._id),
          },
        ]}
      />
      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="admin-dialog max-h-[90dvh] overflow-auto sm:max-w-4xl">
          <DialogHeader>
            <DialogTitle>Chi tiết kết quả</DialogTitle>
            <DialogDescription>Điểm và đáp án từ máy chủ.</DialogDescription>
          </DialogHeader>
          {selected && <ResultDetail id={selected} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
