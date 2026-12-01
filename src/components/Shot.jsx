// A screenshot inside a minimal browser frame.
export default function Shot({ src, alt, className = '', eager = false }) {
  return (
    <figure className={`flex flex-col overflow-hidden rounded-xl bg-white ring-1 ring-black/10 ${className}`}>
      <div className="flex h-5 shrink-0 items-center gap-1 bg-ink px-2.5 md:h-6" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-paper/40" />
        <span className="h-1.5 w-1.5 rounded-full bg-paper/40" />
        <span className="h-1.5 w-1.5 rounded-full bg-paper/40" />
      </div>
      <img
        src={src}
        alt={alt}
        width="1440"
        height="900"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="min-h-0 w-full flex-1 object-cover object-top"
      />
    </figure>
  )
}
