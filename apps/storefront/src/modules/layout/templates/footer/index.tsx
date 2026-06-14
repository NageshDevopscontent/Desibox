import { listCategories } from "@lib/data/categories"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function Footer() {
  const categories = await listCategories()
  const shopCats = (categories || []).slice(0, 6)

  return (
    <footer className="border-t border-desibox-green/10 bg-desibox-cream">
      <div className="content-container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <span className="text-2xl font-bold tracking-tight">
              <span className="text-desibox-green">Desi</span>
              <span className="text-desibox-gold">Box</span>
            </span>
            <p className="mt-3 text-sm text-desibox-green/70 max-w-xs">
              Authentic Indian groceries delivered across the UK. From a pinch to a pallet.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-desibox-green mb-3">Shop</h4>
            <ul className="space-y-2 text-sm text-desibox-green/70">
              {shopCats.map((c) => (
                <li key={c.id}>
                  <LocalizedClientLink href={`/categories/${c.handle}`} className="hover:text-desibox-gold">
                    {c.name}
                  </LocalizedClientLink>
                </li>
              ))}
              <li>
                <LocalizedClientLink href="/store" className="hover:text-desibox-gold">All products</LocalizedClientLink>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-desibox-green mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-desibox-green/70">
              <li><LocalizedClientLink href="/about" className="hover:text-desibox-gold">About us</LocalizedClientLink></li>
              <li><LocalizedClientLink href="/delivery" className="hover:text-desibox-gold">Delivery &amp; returns</LocalizedClientLink></li>
              <li><LocalizedClientLink href="/contact" className="hover:text-desibox-gold">Contact</LocalizedClientLink></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-desibox-green mb-3">Trade</h4>
            <ul className="space-y-2 text-sm text-desibox-green/70">
              <li><LocalizedClientLink href="/trade" className="hover:text-desibox-gold">Wholesale accounts</LocalizedClientLink></li>
              <li><LocalizedClientLink href="/account" className="hover:text-desibox-gold">My account</LocalizedClientLink></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-desibox-green/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-desibox-green/60">
          <span>© {new Date().getFullYear()} DesiBox. All rights reserved.</span>
          <span>Delivering nationwide across the UK.</span>
        </div>
      </div>
    </footer>
  )
}
