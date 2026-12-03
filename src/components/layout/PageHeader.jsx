// Shared top area for inner pages: glow + grid background behind the heading.
export default function PageHeader({ children }) {
  return (
    <div className="relative isolate overflow-hidden pt-32 pb-12 md:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 opacity-70" />
        <div className="absolute -top-48 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent-2/20 blur-[120px]" />
      </div>
      <div className="container-x">{children}</div>
    </div>
  );
}
