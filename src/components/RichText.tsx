/** Renders `backtick` spans in content strings as inline code. */
export function RichText({ text }: { text: string }) {
  return text.split(/(`[^`]+`)/).map((part, i) =>
    part.startsWith('`') && part.length > 2 ? (
      <code
        key={i}
        className="rounded-md bg-inset px-1.5 py-0.5 font-mono text-[0.86em] text-ink"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  )
}
