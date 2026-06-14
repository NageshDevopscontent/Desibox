import { Metadata } from "next"

export const metadata: Metadata = { title: "Delivery & Returns — DesiBox", description: "Delivery and returns information." }

export default function DeliveryPage() {
  return (
    <div className="content-container py-16 max-w-3xl">
      <h1 className="text-3xl font-bold text-desibox-green">Delivery &amp; Returns</h1>
      <div className="mt-6 space-y-6 text-desibox-green/80 leading-relaxed">
        <div>
          <h2 className="text-lg font-semibold text-desibox-green">Delivery</h2>
          <p className="mt-2">We deliver across UK mainland. Standard delivery is £3.99 and typically arrives in 2–4 working days. Express delivery is £5.99 for next-working-day dispatch on orders placed before 1pm.</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-desibox-green">Wholesale &amp; pallet orders</h2>
          <p className="mt-2">Trade customers can arrange bulk and pallet delivery — rates are quoted per order based on volume and location. Open a trade account to see wholesale pricing.</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-desibox-green">Returns</h2>
          <p className="mt-2">If something arrives damaged or incorrect, contact us within 48 hours of delivery and we will put it right. For food-safety reasons, perishable and opened items cannot be returned unless faulty.</p>
        </div>
      </div>
    </div>
  )
}
