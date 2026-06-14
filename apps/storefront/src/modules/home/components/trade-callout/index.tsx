import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function TradeCallout() {
  return (
    <section className="bg-desibox-green">
      <div className="content-container py-14 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-xl">
          <p className="text-desibox-gold font-semibold tracking-wide uppercase text-sm">For restaurants &amp; retailers</p>
          <h2 className="mt-2 text-2xl md:text-3xl font-bold text-white">Open a DesiBox trade account</h2>
          <p className="mt-3 text-white/80">
            Wholesale pricing on the full range, bulk pack sizes, and delivery across the UK. From a pinch to a pallet.
          </p>
        </div>
        <LocalizedClientLink
          href="/trade"
          className="shrink-0 inline-flex items-center rounded-full bg-desibox-gold px-7 py-3 font-semibold text-desibox-green hover:bg-desibox-gold-deep transition-colors"
        >
          Enquire about trade pricing
        </LocalizedClientLink>
      </div>
    </section>
  )
}
