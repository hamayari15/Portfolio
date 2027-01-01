import type { ReactNode } from 'react'

/** A line icon drawn on a 24x24 grid, in the current text colour. */
export function Icon({
  children,
  size = 18,
  width = 2,
  className,
}: {
  children: ReactNode
  size?: number
  width?: number
  className?: string
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}
