interface TutorialStepListProps {
  steps: string[];
}

export function TutorialStepList({ steps }: TutorialStepListProps) {
  return (
    <ol className="space-y-3">
      {steps.map((step, index) => (
        <li key={`${step}-${index}`} className="grid gap-3 rounded-[1.5rem] bg-slate-50 px-5 py-4 md:grid-cols-[auto_1fr]">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-700">
            {index + 1}
          </span>
          <span className="text-sm leading-7 text-slate-700">{step}</span>
        </li>
      ))}
    </ol>
  );
}
