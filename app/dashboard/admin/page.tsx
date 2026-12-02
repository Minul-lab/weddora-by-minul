import Link from "next/link"
import {
  ArrowRight,
  BriefcaseBusiness,
  CircleDollarSign,
  ClipboardCheck,
  UsersRound,
} from "lucide-react"
import { getAdminServices, getAdminTransactions } from "@/lib/actions/admin"
import { getUsers } from "@/lib/api/users"

type OverviewService = {
  status?: string
  approvalStatus?: string
}

type OverviewUser = {
  accountType?: string
  role?: string
  isBlocked?: boolean
  banned?: boolean
}

type OverviewTransaction = {
  _id: string | { $oid?: string }
  vendorName?: string
  vendorEmail?: string
  plan?: string
  amount?: number
  currency?: string
  status?: string
  createdAt?: string | Date | null
}

function OverviewCard({
  icon: Icon,
  title,
  value,
  detail,
}: {
  icon: typeof UsersRound
  title: string
  value: string | number
  detail: string
}) {
  return (
    <article className="rounded-2xl border border-[#E5DED2] bg-white p-5 shadow-sm sm:p-6">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F0E5] text-[#A98542]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <p className="mt-5 text-sm font-medium text-[#6F8778]">{title}</p>
      <p className="mt-1 text-3xl font-bold text-[#123D30]">{value}</p>
      <p className="mt-2 text-xs leading-5 text-[#8C918A]">{detail}</p>
    </article>
  )
}

const getTransactionId = (value: OverviewTransaction["_id"]) =>
  typeof value === "string" ? value : value?.$oid || ""

const getServiceStatus = (service: OverviewService) =>
  (service.status || service.approvalStatus || "pending").toLowerCase()

const formatDate = (value?: string | Date | null) => {
  if (!value) return "Not available"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "Not available"
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date)
}

export default async function AdminDashboardPage() {
  const [usersResult, servicesResult, transactionsResult] = await Promise.all([
    getUsers().catch(() => null),
    getAdminServices().catch(() => null),
    getAdminTransactions().catch(() => null),
  ])

  const users = (usersResult?.users || []) as OverviewUser[]
  const services = Array.isArray(servicesResult)
    ? (servicesResult as OverviewService[])
    : []
  const transactions: OverviewTransaction[] = Array.isArray(transactionsResult)
    ? transactionsResult
    : []

  const vendors = users.filter((user) => (user.accountType || user.role) === "vendor")
  const customers = users.filter((user) => (user.accountType || user.role) === "customer")
  const blockedUsers = users.filter((user) => user.isBlocked || user.banned).length
  const pendingServices = services.filter((service) => getServiceStatus(service) === "pending").length
  const approvedServices = services.filter((service) => getServiceStatus(service) === "approved").length
  const completedTransactions = transactions.filter(
    (transaction) => transaction.status === "completed" || transaction.status === "complete"
  )
  const totalRevenue = completedTransactions.reduce(
    (total, transaction) => total + Number(transaction.amount || 0),
    0
  )
  const recentTransactions = [...transactions]
    .sort((first, second) => {
      const firstDate = first.createdAt ? new Date(first.createdAt).getTime() : 0
      const secondDate = second.createdAt ? new Date(second.createdAt).getTime() : 0
      return secondDate - firstDate
    })
    .slice(0, 5)

  return (
    <main className="min-h-full px-4 py-8 text-[#302D29] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold tracking-[0.18em] text-[#A98542] uppercase">
          Weddora administration
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#123D30]">Admin overview</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6F8778]">
          Review platform activity, keep vendor services moving, and manage accounts and payments.
        </p>

        {(usersResult === null || servicesResult === null || transactionsResult === null) && (
          <p role="status" className="mt-5 rounded-xl border border-[#E8DCCB] bg-white px-4 py-3 text-sm text-[#6F8778]">
            Some overview numbers could not be loaded. You can still open each management page to try again.
          </p>
        )}

        <section aria-label="Platform overview" className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <OverviewCard
            icon={UsersRound}
            title="Registered accounts"
            value={usersResult ? usersResult.total : "—"}
            detail={`${vendors.length} vendors · ${customers.length} customers · ${blockedUsers} blocked`}
          />
          <OverviewCard
            icon={BriefcaseBusiness}
            title="Approved services"
            value={servicesResult === null ? "—" : approvedServices}
            detail={`${servicesResult === null ? "—" : pendingServices} waiting for review`}
          />
          <OverviewCard
            icon={ClipboardCheck}
            title="Pending service reviews"
            value={servicesResult === null ? "—" : pendingServices}
            detail="New services need an admin decision"
          />
          <OverviewCard
            icon={CircleDollarSign}
            title="Completed payments"
            value={transactionsResult === null ? "—" : completedTransactions.length}
            detail={transactionsResult === null ? "Payment totals unavailable" : `Recorded total: $${totalRevenue.toFixed(2)}`}
          />
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-2xl bg-[#123D30] p-6 text-white sm:p-7">
            <p className="text-sm font-semibold text-[#D6B771]">Needs attention</p>
            <h2 className="mt-2 font-serif text-2xl">{servicesResult === null ? "Service reviews" : `${pendingServices} services to review`}</h2>
            <p className="mt-2 text-sm leading-6 text-white/75">
              Approve services that meet the platform standards or reject submissions that need changes.
            </p>
            <Link
              href="/dashboard/admin/services"
              className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#C6A15B] px-4 text-sm font-bold text-[#123D30] hover:bg-[#D8B96F]"
            >
              Review services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E5DED2] bg-white">
            <div className="flex items-center justify-between gap-4 border-b border-[#E5DED2] px-5 py-4">
              <div>
                <h2 className="font-semibold text-[#123D30]">Recent transactions</h2>
                <p className="mt-1 text-xs text-[#8C918A]">Latest subscription payment records</p>
              </div>
              <Link href="/dashboard/admin/transactions" className="shrink-0 text-sm font-semibold text-[#123D30] hover:text-[#A98542]">
                View all
              </Link>
            </div>

            {transactionsResult === null ? (
              <p className="px-5 py-8 text-sm text-[#6F8778]">Transactions are unavailable right now.</p>
            ) : recentTransactions.length === 0 ? (
              <p className="px-5 py-8 text-sm text-[#6F8778]">No transactions have been recorded yet.</p>
            ) : (
              <ul className="divide-y divide-[#EFEAE0]">
                {recentTransactions.map((transaction) => (
                  <li key={getTransactionId(transaction._id)} className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#123D30]">{transaction.vendorName || "Vendor"}</p>
                      <p className="mt-1 text-xs text-[#8C918A]">{formatDate(transaction.createdAt)} · {transaction.plan || "Premium"}</p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-[#52665A]">
                      {transaction.amount === undefined
                        ? "—"
                        : `${(transaction.currency || "USD").toUpperCase()} ${Number(transaction.amount).toFixed(2)}`}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section aria-label="Admin shortcuts" className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link href="/dashboard/admin/users" className="rounded-xl border border-[#E5DED2] bg-white p-4 text-sm font-semibold text-[#123D30] transition hover:border-[#C6A15B]">
            Manage user accounts <ArrowRight className="ml-2 inline h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/dashboard/admin/services" className="rounded-xl border border-[#E5DED2] bg-white p-4 text-sm font-semibold text-[#123D30] transition hover:border-[#C6A15B]">
            Manage vendor services <ArrowRight className="ml-2 inline h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  )
}
