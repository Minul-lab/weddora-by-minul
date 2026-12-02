import { getAdminTransactions } from "@/lib/actions/admin"

type AdminTransaction = {
  _id: string | { $oid?: string }
  vendorName?: string
  vendorEmail?: string
  plan?: string
  amount?: number
  currency?: string
  status?: string
  createdAt?: string | Date | null
}

const transactionId = (value: AdminTransaction["_id"]) =>
  typeof value === "string" ? value : value.$oid || ""

const formatDate = (value?: string | Date | null) => {
  if (!value) return "Not available"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "Not available"
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
}

export default async function AdminTransactionsPage() {
  let transactions: AdminTransaction[] = []
  let error = ""

  try {
    transactions = await getAdminTransactions()
  } catch {
    error = "Could not load transactions. Please refresh and try again."
  }

  return (
    <main className="min-h-full px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold tracking-[0.18em] text-[#A98542] uppercase">
          Admin dashboard
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#123D30]">Transactions</h1>
        <p className="mt-2 text-sm text-[#6F8778]">
          Read-only record of vendor subscription payments.
        </p>

        {error ? (
          <div role="alert" className="mt-7 rounded-2xl border border-red-200 bg-white p-5 text-sm text-red-700">
            {error}
          </div>
        ) : transactions.length === 0 ? (
          <div className="mt-7 rounded-2xl border border-dashed border-[#D9CFBC] bg-white p-12 text-center text-[#6F8778]">
            No transactions have been recorded yet.
          </div>
        ) : (
          <div className="mt-7 overflow-x-auto rounded-2xl border border-[#E5DED2] bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-[#FAF8F2] text-xs uppercase tracking-wide text-[#6F8778]">
                <tr>
                  <th className="px-5 py-4 font-semibold">Vendor</th>
                  <th className="px-5 py-4 font-semibold">Plan</th>
                  <th className="px-5 py-4 font-semibold">Amount</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEAE0]">
                {transactions.map((transaction) => {
                  const status = transaction.status === "complete" ? "completed" : transaction.status || "pending"
                  const amount = transaction.amount === undefined
                    ? "Not recorded"
                    : `${(transaction.currency || "USD").toUpperCase()} ${Number(transaction.amount).toFixed(2)}`

                  return (
                    <tr key={transactionId(transaction._id)}>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#123D30]">{transaction.vendorName || "Vendor"}</p>
                        <p className="mt-1 text-xs text-[#8C918A]">{transaction.vendorEmail || "Email not available"}</p>
                      </td>
                      <td className="px-5 py-4 capitalize text-[#52665A]">{transaction.plan || "Premium"}</td>
                      <td className="px-5 py-4 text-[#52665A]">{amount}</td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-[#E8F0EB] px-3 py-1 text-xs font-semibold capitalize text-[#315E45]">
                          {status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[#6F8778]">{formatDate(transaction.createdAt)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}
