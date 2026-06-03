import type { ReactNode } from "react"

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="rounded-[24px] border border-dashed border-gray-200 bg-white p-8 text-center">
      <h2 className="text-lg font-bold text-gray-950">{title}</h2>
      {description ? <p className="mt-2 text-sm text-gray-500">{description}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  )
}

