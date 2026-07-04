import { TriangleAlert } from 'lucide-react'

interface ErrorCardProps {
  message: string
}

export const ErrorCard = ({ message }: ErrorCardProps) => {
  return (
    <section className="rounded-xl border border-rose-200 bg-gradient-to-br from-rose-50 to-pink-50 p-6 shadow-sm">
      <div className="flex items-start gap-3">
        <TriangleAlert size={18} className="mt-0.5 text-rose-600" />
        <div>
          <h3 className="text-sm font-semibold text-rose-700">Couldn&apos;t generate your plan</h3>
          <p className="mt-1 text-sm text-rose-600">{message}</p>
        </div>
      </div>
    </section>
  )
}
