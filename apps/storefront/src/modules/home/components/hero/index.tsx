import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <div className="relative w-full border-b border-ui-border-base bg-desibox-cream">
      <div className="content-container flex flex-col items-center justify-center text-center gap-6 py-24 small:py-32">
        <span className="inline-block rounded-full bg-desibox-green/10 px-4 py-1 text-sm font-medium text-desibox-green">
          from a pinch to a pallet
        </span>
        <h1 className="text-4xl small:text-6xl font-bold tracking-tight text-desibox-green max-w-3xl leading-tight">
          Indian groceries, delivered to your door
        </h1>
        <p className="text-lg text-ui-fg-subtle max-w-xl">
          Pulses, rice, spices, frozen favourites and more — everyday staples and
          wholesale packs, fresh to your kitchen across the UK.
        </p>
        <LocalizedClientLink
          href="/store"
          className="mt-2 rounded-full bg-desibox-gold px-8 py-3 text-base font-semibold text-white hover:bg-desibox-gold-deep transition-colors"
        >
          Shop the range
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default Hero
