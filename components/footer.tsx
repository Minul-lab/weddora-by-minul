import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-[#E5DED2] bg-[#123D30] text-[#FAF8F2]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div>
          <Link href="/" className="font-serif text-2xl font-semibold text-[#D6B771]">
            Weddora
          </Link>
          <p className="mt-1 text-sm text-white/70">
            Thoughtful planning for the day you will always remember.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <Link href="/" className="text-white/80 transition hover:text-[#D6B771]">
            Home
          </Link>
          <Link href="/browse-services" className="text-white/80 transition hover:text-[#D6B771]">
            Browse services
          </Link>
          <Link href="/sign-up" className="text-white/80 transition hover:text-[#D6B771]">
            Join Weddora
          </Link>
        </nav>
      </div>
      <div className="border-t border-white/15 px-5 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Weddora. Made for the moments that matter.
      </div>
    </footer>
  )
}
