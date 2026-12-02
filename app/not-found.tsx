import Link from "next/link"
import { ArrowLeft, SearchX } from "lucide-react"

export default function NotFound() {
  return (
    <main className="grid min-h-[65vh] place-items-center bg-[#FAF8F2] px-4 py-12">
      <section className="w-full max-w-xl rounded-3xl border border-[#E5DED2] bg-white p-7 text-center shadow-sm sm:p-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F0E5] text-[#A98542]">
          <SearchX className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="mt-5 font-serif text-6xl font-bold text-[#C6A15B]">404</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#123D30]">
          We couldn’t find that page
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#6F8778]">
          The link may be old, or the page may have moved. You can go back to the homepage or browse wedding services.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#123D30] px-5 text-sm font-semibold text-white hover:bg-[#1C5140]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
          </Link>
          <Link
            href="/browse-services"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#E5DED2] px-5 text-sm font-semibold text-[#123D30] hover:bg-[#FAF8F2]"
          >
            Browse services
          </Link>
        </div>
      </section>
    </main>
  )
}
