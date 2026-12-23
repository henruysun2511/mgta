import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectDropdown } from "@/components/ui/select";
import type { ExerciseQuestion } from "@/types/domain";
import { ChoiceGroup } from "./choice-group";
export const letters = (count: number) => [..."ABCDEFGH"].slice(0, count);
const LETTERS = "letters";
const WRITTEN = "written";
const wordChoices = [
  ["True", "False"],
  ["True", "False", "Not given"],
  ["Yes", "No", "Not given"],
].map((options) => ({ options, name: options.join(" / ") }));
const types = [
  { value: LETTERS, label: "Trắc nghiệm A, B, C…" },
  ...wordChoices.map(({ name }) => ({ value: name, label: name })),
  { value: WRITTEN, label: "Điền đáp án" },
];
const counts = [2, 3, 4, 5, 6, 7, 8].map((count) => ({
  value: String(count),
  label: `${count} (A–${letters(count).at(-1)})`,
}));
const typeOf = (options: string[]) =>
  !options.length
    ? WRITTEN
    : options[0] === "A"
      ? LETTERS
      : options.join(" / ");
const optionsOf = (type: string) =>
  type === LETTERS
    ? letters(4)
    : (wordChoices.find(({ name }) => name === type)?.options ?? []);
export function QuestionFields({
  value,
  onChange,
  disabled,
}: {
  value: ExerciseQuestion[];
  onChange: (value: ExerciseQuestion[]) => void;
  disabled: boolean;
}) {
  return (
    <div className="space-y-3">
      {value.map((question, position) => {
        const { index, answer, options } = question;
        const type = typeOf(options);
        const change = (next: Partial<ExerciseQuestion>) =>
          onChange(
            value.map((item, other) =>
              other === position ? { ...item, ...next } : item,
            ),
          );
        const changeOptions = (next: string[]) =>
          change({
            options: next,
            answer: next.includes(answer) ? answer : "",
          });
        return (
          <div
            key={position}
            className="flex flex-wrap items-center gap-3 rounded-lg border p-3"
          >
            <Input
              type="number"
              aria-label={`Số câu ${position + 1}`}
              value={index}
              disabled={disabled}
              onChange={(event) =>
                change({ index: Number(event.target.value) })
              }
              className="w-20"
            />
            <div className="w-56">
              <SelectDropdown
                aria-label={`Dạng câu ${index}`}
                value={type}
                options={types}
                disabled={disabled}
                onValueChange={(next) => changeOptions(optionsOf(next))}
              />
            </div>
            {type === LETTERS && (
              <div className="w-28">
                <SelectDropdown
                  aria-label={`Số lựa chọn câu ${index}`}
                  value={String(options.length)}
                  options={counts}
                  disabled={disabled}
                  onValueChange={(next) => changeOptions(letters(Number(next)))}
                />
              </div>
            )}
            <Button
              type="button"
              variant="outline"
              className="ml-auto"
              disabled={disabled}
              onClick={() =>
                onChange(value.filter((_, other) => other !== position))
              }
            >
              Bỏ
            </Button>
            <div className="flex w-full items-center gap-3">
              <span className="shrink-0 text-sm text-muted-foreground">
                Đáp án
              </span>
              {type === WRITTEN ? (
                <Input
                  aria-label={`Đáp án câu ${index}`}
                  value={answer}
                  disabled={disabled}
                  onChange={(event) => change({ answer: event.target.value })}
                />
              ) : (
                <ChoiceGroup
                  label={`Đáp án câu ${index}`}
                  options={options}
                  value={answer}
                  disabled={disabled}
                  onChange={(next) => change({ answer: next })}
                />
              )}
            </div>
          </div>
        );
      })}
      <Button
        type="button"
        variant="outline"
        disabled={disabled}
        onClick={() =>
          onChange([
            ...value,
            {
              index: Math.max(0, ...value.map((item) => item.index)) + 1,
              answer: "",
              options: value.at(-1)?.options ?? letters(4),
            },
          ])
        }
      >
        Thêm câu hỏi
      </Button>
    </div>
  );
}
