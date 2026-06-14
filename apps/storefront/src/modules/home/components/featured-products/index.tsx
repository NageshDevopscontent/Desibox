import { sdk } from "@lib/config"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "@modules/products/components/thumbnail"

export default async function FeaturedProducts({ countryCode }: { countryCode: string }) {
  try {
    const { regions } = await sdk.client.fetch<{ regions: any[] }>("/store/regions", {
      next: { revalidate: 3600 },
    })
    const region =
      regions?.find((r) => r.countries?.some((c: any) => c.iso_2 === countryCode)) ||
      regions?.[0]
    if (!region) return null

    const { products } = await sdk.client.fetch<{ products: any[] }>("/store/products", {
      query: {
        limit: 8,
        region_id: region.id,
        fields: "id,title,handle,thumbnail,*variants.calculated_price",
      },
      next: { revalidate: 3600 },
    })
    if (!products?.length) return null

    return (
      <section className="content-container py-14">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl font-bold text-desibox-green">Popular right now</h2>
          <LocalizedClientLink
            href="/store"
            className="text-sm font-semibold text-desibox-gold hover:text-desibox-gold-deep"
          >
            View all
          </LocalizedClientLink>
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((p) => {
            const amount = p.variants?.[0]?.calculated_price?.calculated_amount
            return (
              <li key={p.id}>
                <LocalizedClientLink href={`/products/${p.handle}`} className="group block">
                  <Thumbnail thumbnail={p.thumbnail} size="square" />
                  <div className="mt-3">
                    <p className="text-sm text-desibox-green font-medium line-clamp-1">{p.title}</p>
                    {typeof amount === "number" && (
                      <p className="text-desibox-gold font-semibold">£{amount.toFixed(2)}</p>
                    )}
                  </div>
                </LocalizedClientLink>
              </li>
            )
          })}
        </ul>
      </section>
    )
  } catch (e) {
    return null
  }
}
