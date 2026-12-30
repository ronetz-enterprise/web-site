/** Choix unique présenté en cases côte à côte. */
export function ChoiceGroup<T extends string | number>({
  legend,
  name,
  options,
  value,
  onChange,
  className,
}: {
  legend: string;
  name: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <fieldset className={className}>
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="mt-2 flex gap-1.5">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex h-10 flex-1 cursor-pointer items-center justify-center rounded-md border border-line-strong bg-white px-2 text-sm font-medium whitespace-nowrap tabular-nums transition-colors hover:border-ink has-checked:border-forest has-checked:bg-tint has-checked:text-forest-dark has-checked:inset-ring has-checked:inset-ring-forest has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest"
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
