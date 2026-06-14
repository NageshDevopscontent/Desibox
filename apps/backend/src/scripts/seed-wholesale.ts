import { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils"
import { createPriceListsWorkflow } from "@medusajs/medusa/core-flows"
import { CATALOGUE } from "./seed"

export default async function seedWholesale({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const customerModuleService = container.resolve(Modules.CUSTOMER)

  // 1. Trade customer group (reuse if it exists)
  let tradeGroup: any
  const existing = await customerModuleService.listCustomerGroups({ name: "Trade" })
  if (existing.length) {
    tradeGroup = existing[0]
  } else {
    const created = await customerModuleService.createCustomerGroups([{ name: "Trade" }])
    tradeGroup = Array.isArray(created) ? created[0] : created
  }
  logger.info("Trade customer group ready: " + tradeGroup.id)

  // 2. Map SKU -> variant id
  const { data: variants } = await query.graph({
    entity: "product_variant",
    fields: ["id", "sku"],
  })
  const variantIdBySku = new Map<string, string>()
  for (const v of variants) {
    if (v.sku) variantIdBySku.set(v.sku, v.id)
  }

  // 3. Trade prices = 15% off retail (from the catalogue data)
  const prices: { variant_id: string; amount: number; currency_code: string }[] = []
  for (const p of CATALOGUE) {
    for (const v of p.variants) {
      const variantId = variantIdBySku.get(v.sku)
      if (!variantId) continue
      const trade = Math.round(v.price * 0.85 * 100) / 100
      prices.push({ variant_id: variantId, amount: trade, currency_code: "gbp" })
    }
  }
  logger.info("Creating trade price list for " + prices.length + " variants...")

  // 4. Create the trade price list, scoped to the Trade group
  await createPriceListsWorkflow(container).run({
    input: {
      price_lists_data: [
        {
          title: "DesiBox Trade Pricing",
          description: "Wholesale prices for approved trade customers (15% off retail).",
          type: "override",
          status: "active",
          rules: { "customer.groups.id": [tradeGroup.id] },
          prices,
        },
      ],
    },
  })

  logger.info("Done. Assign customers to the 'Trade' group in the admin for wholesale pricing.")
}
