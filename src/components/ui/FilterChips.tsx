type FilterChipsProps<T extends string> = {
  label: string;
  options: readonly { value: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
};

export function FilterChips<T extends string>({ label, options, value, onChange }: FilterChipsProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`flex min-h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors max-md:min-h-11 ${
              active
                ? "border-gold bg-gold text-ink"
                : "border-line bg-surface text-cream hover:border-gold/40 hover:bg-surface-raised"
            }`}
          >
            {option.label}
            {option.count !== undefined && (
              <span className={`text-note tabular-nums ${active ? "text-ink/80" : "text-sand"}`}>{option.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
