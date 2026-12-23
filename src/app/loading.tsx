export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-busy="true" aria-live="polite">
      <div className="h-6 w-40 animate-pulse rounded bg-[#e6edf5]" />
      <div className="mt-6 h-10 w-full max-w-2xl animate-pulse rounded bg-[#e6edf5]" />
      <div className="mt-4 h-4 w-full max-w-3xl animate-pulse rounded bg-[#eef3f8]" />
      <div className="mt-2 h-4 w-full max-w-2xl animate-pulse rounded bg-[#eef3f8]" />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="h-64 animate-pulse rounded-3xl bg-white ring-1 ring-border lg:col-span-2" />
        <div className="h-64 animate-pulse rounded-3xl bg-white ring-1 ring-border" />
      </div>
      <p className="sr-only">Loading page content…</p>
    </div>
  );
}
