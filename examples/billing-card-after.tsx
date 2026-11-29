// AFTER: Refactored with `anti-ai-slop-ui` rules
// - Single card level (`rounded-[28px]`) + soft layered shadow (no-nested-cards, soft-shadow)
// - Concentric inner radius: outer 28px - 8px inset padding = inner 20px (concentric-radius)
// - Whitespace & subtle surface tint instead of borders everywhere (space-not-lines, row-gap)
// - One hero KPI + tabular-nums + 3-step text contrast ladder (hero-number, tabular-numbers, muted-support)
// - Single primary CTA + one brand accent colour (one-primary, one-accent)

export function BillingCardAfter() {
  return (
    <section
      className="max-w-lg rounded-[28px] bg-white p-2 text-zinc-950"
      style={{
        boxShadow:
          "0 0 0 1px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px -4px rgba(0, 0, 0, 0.06)",
      }}
    >
      {/* Inner inset surface: 28px outer radius - 8px (p-2) = 20px concentric radius */}
      <div className="rounded-[20px] bg-zinc-50 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold leading-6 text-zinc-950">
            Billing overview
          </h2>
          <span className="rounded-full bg-zinc-200/70 px-2.5 py-0.5 text-[13px] font-medium text-zinc-700">
            Pro plan
          </span>
        </div>

        {/* One hero metric with baseline-aligned unit & tabular digits */}
        <div className="mt-5 flex items-baseline gap-2">
          <span className="text-[32px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-zinc-950">
            $1,284.50
          </span>
          <span className="text-[14px] text-zinc-500">/ month</span>
        </div>
        <p className="mt-1.5 text-[13px] leading-5 text-zinc-500">
          Projected <span className="font-medium tabular-nums text-zinc-700">$1,640.00</span>{" "}
          · <span className="font-medium tabular-nums text-zinc-700">14 / 20</span> seats active
        </p>

        {/* Quiet supporting rows separated by whitespace, not borders */}
        <dl className="mt-6 space-y-3 text-[14px] leading-[22px]">
          <div className="flex items-center justify-between">
            <dt className="text-zinc-500">API requests</dt>
            <dd className="font-medium tabular-nums text-zinc-900">412,890</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-zinc-500">Storage used</dt>
            <dd className="font-medium tabular-nums text-zinc-900">68.4 GB</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-zinc-500">Next invoice</dt>
            <dd className="font-medium tabular-nums text-zinc-900">Dec 1, 2026</dd>
          </div>
        </dl>
      </div>

      {/* One primary accent CTA; secondary actions demoted */}
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="min-h-11 rounded-xl bg-zinc-100 px-3.5 text-[14px] font-medium text-zinc-800 transition-colors hover:bg-zinc-200/80"
          >
            Manage seats
          </button>
          <button
            type="button"
            className="min-h-11 rounded-xl px-3 text-[14px] font-medium text-zinc-600 transition-colors hover:text-zinc-950"
          >
            Download PDF
          </button>
        </div>

        <button
          type="button"
          className="min-h-11 rounded-xl bg-blue-600 px-4 text-[14px] font-medium text-white transition-colors hover:bg-blue-700"
        >
          Upgrade plan
        </button>
      </div>
    </section>
  );
}
