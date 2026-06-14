import { Metadata } from "next"

export const metadata: Metadata = { title: "About — DesiBox", description: "About DesiBox." }

export default function AboutPage() {
  return (
    <div className="content-container py-16 max-w-3xl">
      <h1 className="text-3xl font-bold text-desibox-green">About DesiBox</h1>
      <div className="mt-6 space-y-4 text-desibox-green/80 leading-relaxed">
        <p>DesiBox brings the flavours of home to kitchens across the UK. From everyday staples like rice, atta, and lentils to the spices and provisions that make a meal sing, we stock the authentic ingredients you reach for again and again.</p>
        <p>We supply both households and businesses. Whether you need a single jar of pickle or a pallet for your restaurant, you get the same quality and the same care — that is what we mean by "from a pinch to a pallet."</p>
        <p>Everything ships nationwide, packed to arrive in great condition. Questions? We would love to hear from you.</p>
      </div>
    </div>
  )
}
