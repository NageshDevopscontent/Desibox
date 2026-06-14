import { Metadata } from "next"

export const metadata: Metadata = { title: "Contact — DesiBox", description: "Get in touch with DesiBox." }

export default function ContactPage() {
  return (
    <div className="content-container py-16 max-w-3xl">
      <h1 className="text-3xl font-bold text-desibox-green">Contact us</h1>
      <div className="mt-6 space-y-4 text-desibox-green/80 leading-relaxed">
        <p>We are happy to help with orders, products, or trade enquiries.</p>
        <ul className="space-y-1">
          <li><span className="font-semibold text-desibox-green">Email:</span> hello@desibox.co.uk</li>
          <li><span className="font-semibold text-desibox-green">Trade enquiries:</span> trade@desibox.co.uk</li>
          <li><span className="font-semibold text-desibox-green">Hours:</span> Mon–Fri, 9am–5pm</li>
        </ul>
        <p className="text-sm text-desibox-green/60">(Update these details with your friend's real contact info.)</p>
      </div>
    </div>
  )
}
