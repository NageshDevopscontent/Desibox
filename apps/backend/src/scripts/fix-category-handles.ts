import { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils"

const slugify = (s: string) =>
  (s || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

export default async function fixCategoryHandles({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const productModuleService = container.resolve(Modules.PRODUCT)

  const categories = await productModuleService.listProductCategories(
    {},
    { select: ["id", "name", "handle"], take: 1000 }
  )
  logger.info("Found " + categories.length + " categories.")

  let changed = 0
  for (const c of categories) {
    if (!c.name) continue
    const handle = slugify(c.name)
    if (handle && handle !== c.handle) {
      await productModuleService.updateProductCategories(c.id, { handle })
      logger.info("'" + c.name + "': " + c.handle + " -> " + handle)
      changed++
    }
  }
  logger.info("Updated " + changed + " category handles.")
}
