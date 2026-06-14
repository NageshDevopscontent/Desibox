const items = [
  { title: "Nationwide UK delivery", desc: "From a single jar to a full pallet, delivered to your door." },
  { title: "Authentic & fresh", desc: "Spices, pulses, and provisions sourced for flavour and quality." },
  { title: "Retail & wholesale", desc: "Shop for home, or open a trade account for wholesale pricing." },
]

export default function ValueProps() {
  return (
    <section className="bg-white border-y border-desibox-green/10">
      <div className="content-container py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {items.map((it) => (
          <div key={it.title} className="text-center sm:text-left">
            <h3 className="text-base font-semibold text-desibox-green">{it.title}</h3>
            <p className="mt-1 text-sm text-desibox-green/70">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
