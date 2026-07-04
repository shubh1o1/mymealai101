interface SubstitutionCardProps {
  substitutions: string[]
}

export const SubstitutionCard = ({ substitutions }: SubstitutionCardProps) => {
  return (
    <section className="rounded-xl border border-emerald-100 bg-gradient-to-br from-emerald-50/85 to-teal-50/85 p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <h3 className="text-base font-semibold tracking-tight text-emerald-900">Substitutions</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {substitutions.map((substitution) => (
          <span
            key={substitution}
            className="rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-sm text-emerald-800"
          >
            {substitution}
          </span>
        ))}
      </div>
    </section>
  )
}
