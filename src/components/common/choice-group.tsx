import { useId } from "react";
/** One tap answers the question. Native radios keep the arrow keys working. */
export function ChoiceGroup({
  label,
  options,
  value,
  onChange,
  disabled,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const name = useId();
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="flex flex-wrap items-center gap-2"
    >
      {options.map((option) => (
        <label key={option} className="relative">
          <input
            type="radio"
            name={name}
            value={option}
            // Drafts typed before the choices existed may be in lower case.
            checked={value.trim().toLowerCase() === option.toLowerCase()}
            disabled={disabled}
            onChange={() => onChange(option)}
            className="peer absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          />
          <span className="flex h-9 min-w-9 items-center justify-center rounded-full border-2 bg-background px-2 text-sm font-medium peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-hover:border-primary peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/50 peer-disabled:opacity-50">
            {option}
          </span>
        </label>
      ))}
    </div>
  );
}
