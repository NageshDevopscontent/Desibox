import { Metadata } from "next"
import Hero from "@modules/home/components/hero"
import CategoryTiles from "@modules/home/components/category-tiles"
import ValueProps from "@modules/home/components/value-props"
import FeaturedProducts from "@modules/home/components/featured-products"
import TradeCallout from "@modules/home/components/trade-callout"

export const metadata: Metadata = {
  title: "DesiBox — Indian groceries delivered across the UK",
  description:
    "Authentic Indian groceries, spices, and provisions delivered nationwide. Retail and wholesale. From a pinch to a pallet.",
}

export default async function Home({
  params,
}: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await params
  return (
    <>
      <Hero />
      <ValueProps />
      <CategoryTiles />
      <FeaturedProducts countryCode={countryCode} />
      <TradeCallout />
    </>
  )
}
