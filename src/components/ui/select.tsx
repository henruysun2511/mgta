"use client";

import { forwardRef, useState, useSyncExternalStore } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import styles from "./select.module.css";

export interface SelectOption {
  value: string;
  label: string;
}

const emptyValue = "__mgta_select_empty__";
const subscribe = () => () => {};

export const SelectDropdown = forwardRef<
  HTMLButtonElement | HTMLSelectElement,
  {
    id?: string;
    name?: string;
    value?: string;
    defaultValue?: string;
    options: readonly SelectOption[];
    placeholder?: string;
    disabled?: boolean;
    className?: string;
    onValueChange?: (value: string) => void;
    onBlur?: () => void;
    "aria-label"?: string;
    "aria-required"?: boolean;
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
  }
>(function SelectDropdown(
  {
    id,
    name,
    value,
    defaultValue = "",
    options,
    placeholder = "Chọn…",
    disabled,
    className,
    onValueChange,
    onBlur,
    ...aria
  },
  ref,
) {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  const selected = options.find((option) => option.value === selectedValue);
  const change = (next: string) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  if (!hydrated) {
    return (
      <select
        ref={ref as React.Ref<HTMLSelectElement>}
        id={id}
        name={name}
        value={selectedValue}
        disabled={disabled}
        className={`${styles.native} ${className ?? ""}`}
        onBlur={onBlur}
        onChange={(event) => change(event.target.value)}
        {...aria}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  }

  return (
    <div className={`${styles.root} ${className ?? ""}`}>
      {name && (
        <input
          type="hidden"
          name={name}
          value={selectedValue}
          disabled={disabled}
        />
      )}
      <SelectPrimitive.Root
        value={selectedValue === "" ? emptyValue : selectedValue}
        onValueChange={(next) => change(next === emptyValue ? "" : next)}
        disabled={disabled}
      >
        <SelectPrimitive.Trigger
          ref={ref as React.Ref<HTMLButtonElement>}
          id={id}
          className={styles.trigger}
          onBlur={onBlur}
          {...aria}
        >
          <SelectPrimitive.Value>
            {selected?.label ?? (selectedValue || placeholder)}
          </SelectPrimitive.Value>
          <SelectPrimitive.Icon>
            <ChevronDown className={styles.chevron} aria-hidden="true" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            className={styles.content}
            position="popper"
            sideOffset={8}
          >
            <SelectPrimitive.Viewport className={styles.viewport}>
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value === "" ? emptyValue : option.value}
                  className={styles.item}
                >
                  <SelectPrimitive.ItemText>
                    {option.label}
                  </SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator className={styles.indicator}>
                    <Check aria-hidden="true" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </div>
  );
});
