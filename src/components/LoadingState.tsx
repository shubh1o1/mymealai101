export const LoadingState = () => {
  return (
    <section className="rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-8 text-center shadow-sm">
      <p className="text-base font-medium text-indigo-900">
        🤖 Planning your meals
        <span className="inline-flex w-8 justify-start">
          <span className="animate-[pulse_1.2s_infinite]">.</span>
          <span className="animate-[pulse_1.2s_infinite_0.2s]">.</span>
          <span className="animate-[pulse_1.2s_infinite_0.4s]">.</span>
        </span>
      </p>
    </section>
  )
}
