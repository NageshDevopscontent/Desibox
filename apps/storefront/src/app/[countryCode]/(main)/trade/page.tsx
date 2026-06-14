import { Metadata } from "next"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export const metadata: Metadata = { title: "Trade & Wholesale — DesiBox", description: "Open a wholesale trade account with DesiBox." }

export default function TradePage() {
  return (
    <div className="content-container py-16 max-w-3xl">
      <h1 className="text-3xl font-bold text-desibox-green">Trade &amp; Wholesale</h1>
      <div className="mt-6 space-y-6 text-desibox-green/80 leading-relaxed">
        <p>Restaurants, takeaways, caterers, and retailers can buy from DesiBox at wholesale prices, with bulk pack sizes and delivery across the UK.</p>
        <div>
          <h2 className="text-lg font-semibold text-desibox-green">What you get</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Wholesale pricing across the full range</li>
            <li>Bulk and catering pack sizes</li>
            <li>Nationwide delivery, including pallets</li>
            <li>A dedicated point of contact for your account</li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-desibox-green">How to apply</h2>
          <p className="mt-2">Email <span className="font-semibold text-desibox-green">trade@desibox.co.uk</span> with your business name and what you are looking for, or create an account and request trade pricing. Once approved, wholesale prices show automatically when you are signed in.</p>
        </div>
        <LocalizedClientLink href="/account" className="inline-flex items-center rounded-full bg-desibox-gold px-7 py-3 font-semibold text-desibox-green hover:bg-desibox-gold-deep transition-colors">
          Create an account
        </LocalizedClientLink>
      </div>
    </div>
  )
}
