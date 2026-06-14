import { listCategories } from "@lib/data/categories"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const ACCENTS = [
  "bg-desibox-green",
  "bg-desibox-gold",
  "bg-desibox-green-mid",
  "bg-desibox-gold-deep",
]

export default async function CategoryTiles() {
  const categories = await listCategories()
  const topLevel = (categories || []).filter((c) => !c.parent_category)

  if (!topLevel.length) {
    return null
  }

  return (
    <section className="content-container py-16">
      <h2 className="text-3xl font-bold text-desibox-green mb-2">
        Shop by category
      </h2>
      <p className="text-ui-fg-subtle mb-8">
        Everything for an Indian kitchen, from a pinch to a pallet.
      </p>
      <div className="grid grid-cols-2 small:grid-cols-3 medium:grid-cols-4 gap-4">
        {topLevel.map((category, i) => (
          <LocalizedClientLink
            key={category.id}
            href={`/categories/${category.handle}`}
            className="group relative overflow-hidden rounded-large border border-ui-border-base bg-white p-6 h-32 flex flex-col justify-end transition-shadow hover:shadow-lg"
          >
            <span
              className={`absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-20 transition-transform group-hover:scale-125 ${ACCENTS[i % ACCENTS.length]}`}
            />
            <span className="relative text-lg font-semibold text-desibox-green">
              {category.name}
            </span>
            <span className="relative text-sm text-ui-fg-subtle">
              {category.products?.length ?? 0} products
            </span>
          </LocalizedClientLink>
        ))}
      </div>
    </section>
  )
}
