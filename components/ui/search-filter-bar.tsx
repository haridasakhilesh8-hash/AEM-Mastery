"use client";

interface SearchFilterBarProps {
  search: string;
  selectedLevel: string;
  selectedRole: string;
  selectedCategory: string;
  levelOptions: readonly string[];
  roleOptions: readonly string[];
  categoryOptions: readonly string[];
  onSearchChange: (value: string) => void;
  onLevelChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

export function SearchFilterBar({
  search,
  selectedLevel,
  selectedRole,
  selectedCategory,
  levelOptions,
  roleOptions,
  categoryOptions,
  onSearchChange,
  onLevelChange,
  onRoleChange,
  onCategoryChange
}: SearchFilterBarProps) {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          Search topics
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search AEM architecture, fragments, GraphQL..."
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          />
        </label>

        <SelectField
          label="Level"
          value={selectedLevel}
          options={levelOptions}
          onChange={onLevelChange}
        />
        <SelectField label="Role" value={selectedRole} options={roleOptions} onChange={onRoleChange} />
        <SelectField
          label="Category"
          value={selectedCategory}
          options={categoryOptions}
          onChange={onCategoryChange}
        />
      </div>
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}

function SelectField({ label, value, options, onChange }: SelectFieldProps) {
  return (
    <label className="space-y-2 text-sm font-medium text-slate-700">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
