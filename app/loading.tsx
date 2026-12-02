export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading page content"
      className="min-h-[65vh] bg-[#FAF8F2] px-5 py-10 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl animate-pulse">
        <span className="sr-only">Loading page content…</span>
        <div className="h-3 w-32 rounded bg-[#E8DCCB]" />
        <div className="mt-4 h-9 w-2/3 max-w-lg rounded-lg bg-[#E8DCCB]" />
        <div className="mt-3 h-4 w-full max-w-xl rounded bg-[#E8DCCB]/80" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="rounded-2xl border border-[#E5DED2] bg-white p-5">
              <div className="h-40 rounded-xl bg-[#F1EBDD]" />
              <div className="mt-5 h-5 w-3/4 rounded bg-[#E8DCCB]" />
              <div className="mt-3 h-3 w-full rounded bg-[#F1EBDD]" />
              <div className="mt-2 h-3 w-2/3 rounded bg-[#F1EBDD]" />
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
