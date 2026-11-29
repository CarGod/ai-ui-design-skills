// BEFORE: Typical AI-generated SaaS billing card ("AI-slop" anti-patterns)
// - Nested bordered & shadowed cards inside a bordered card (no-nested-cards)
// - Identical corner radius on nested boxes (concentric-radius)
// - 1px borders + row dividers everywhere (space-not-lines)
// - Three competing solid CTA buttons + multiple accent colours (one-primary, one-accent)
// - Proportional digits and flat typography hierarchy (tabular-numbers, hero-number, three-sizes)

export function BillingCardBefore() {
  return (
    <div className="max-w-lg rounded-xl border border-gray-300 bg-white p-3 shadow-md">
      <div className="mb-3 flex items-center justify-between border-b border-gray-200 pb-2">
        <h2 className="text-lg font-bold text-black">Billing Overview</h2>
        <span className="rounded-xl bg-purple-600 px-2.5 py-1 text-xs font-semibold text-white">
          Pro Plan
        </span>
      </div>

      {/* Anti-pattern: bordered + shadowed card nested inside another card with identical radius */}
      <div className="mb-3 rounded-xl border border-gray-200 bg-gray-50 p-3 shadow-sm">
        <div className="mb-2 text-sm font-bold text-black">Monthly Spend</div>
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
            <div className="text-xs font-semibold text-black">Current</div>
            <div className="text-base font-bold text-blue-600">$1,284.50</div>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
            <div className="text-xs font-semibold text-black">Projected</div>
            <div className="text-base font-bold text-green-600">$1,640.00</div>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
            <div className="text-xs font-semibold text-black">Seats</div>
            <div className="text-base font-bold text-orange-500">14 / 20</div>
          </div>
        </div>
      </div>

      {/* Anti-pattern: border on every row */}
      <div className="mb-4 rounded-xl border border-gray-200">
        <div className="flex justify-between border-b border-gray-200 px-3 py-1.5 text-sm text-black">
          <span>API requests</span>
          <span>412,890</span>
        </div>
        <div className="flex justify-between border-b border-gray-200 px-3 py-1.5 text-sm text-black">
          <span>Storage used</span>
          <span>68.4 GB</span>
        </div>
        <div className="flex justify-between px-3 py-1.5 text-sm text-black">
          <span>Next invoice</span>
          <span>Dec 1, 2026</span>
        </div>
      </div>

      {/* Anti-pattern: three solid buttons fighting for attention */}
      <div className="flex gap-2">
        <button className="flex-1 rounded-xl bg-blue-600 px-3 py-2 text-sm font-semibold text-white">
          Upgrade Plan
        </button>
        <button className="flex-1 rounded-xl bg-purple-600 px-3 py-2 text-sm font-semibold text-white">
          Download PDF
        </button>
        <button className="flex-1 rounded-xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white">
          Manage Seats
        </button>
      </div>
    </div>
  );
}
