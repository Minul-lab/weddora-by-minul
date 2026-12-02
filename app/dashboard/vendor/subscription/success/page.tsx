import Link from "next/link"
import { stripe } from "@/lib/stripe"
import { redirect } from "next/navigation"
import { getServerSession } from "@/lib/core/getsession"

export default async function Success({ searchParams }: {searchParams: Promise<{ session_id?: string }>}) {
  const { session_id } = await searchParams

  if (!session_id) redirect("/dashboard/vendor/subscription")

  const checkoutSession = await stripe.checkout.sessions.retrieve(session_id)
  const userSession = await getServerSession()

  if (checkoutSession.metadata?.userId !== userSession?.user.id) {
    redirect("/dashboard/vendor/subscription")
  }

  const paymentComplete =
    checkoutSession.status === "complete" &&
    checkoutSession.payment_status === "paid"

  return (
    <main className="grid min-h-[65vh] place-items-center bg-[#FAF8F2] px-4 py-12">
      <section className="w-full max-w-xl rounded-3xl border border-[#E5DED2] bg-white p-7 text-center shadow-sm sm:p-10">
        <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold ${paymentComplete ? "bg-[#E8F0EB] text-[#315E45]" : "bg-[#F7EBD5] text-[#7B5A1F]"}`}>
          {paymentComplete ? "✓" : "…"}
        </div>
        <h1 className="mt-5 font-serif text-3xl font-semibold text-[#123D30]">
          {paymentComplete ? "Payment received" : "Payment not completed"}
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#52665A]">
          {paymentComplete
            ? "Thank you for your payment. Stripe is confirming your Premium plan. Your Premium badge will appear in the vendor dashboard as soon as confirmation is complete."
            : "We could not confirm this payment. You can return to the subscription page and try again."}
        </p>
        <Link
          href="/dashboard/vendor"
          className="mt-7 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#123D30] px-5 text-sm font-semibold text-white hover:bg-[#1C5140]"
        >
          Go to vendor dashboard
        </Link>
      </section>
    </main>
  )
}
