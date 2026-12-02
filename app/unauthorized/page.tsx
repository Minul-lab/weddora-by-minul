
import Link from "next/link"
import { ArrowLeft, House, ShieldAlert } from "lucide-react"

export default function UnauthorizedPage() {
  return (
    <main className="grid min-h-[65vh] place-items-center bg-[#FAF8F2] px-4 py-12">
      <section className="w-full max-w-xl rounded-3xl border border-[#E5DED2] bg-white p-7 text-center shadow-sm sm:p-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F7EBD5] text-[#8A6221]">
          <ShieldAlert className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#A98542] uppercase">
          Access restricted
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#123D30] sm:text-4xl">
          You can’t access this page
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#6F8778]">
          This page is for a different account role. Sign in with an account that has permission, or return to a public page.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#123D30] px-5 text-sm font-semibold text-white hover:bg-[#1C5140]"
          >
            <House className="h-4 w-4" aria-hidden="true" /> Go home
          </Link>
          <Link
            href="/sign-in"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#E5DED2] px-5 text-sm font-semibold text-[#123D30] hover:bg-[#FAF8F2]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Sign in with another account
          </Link>
        </div>
      </section>
    </main>
  )
}
