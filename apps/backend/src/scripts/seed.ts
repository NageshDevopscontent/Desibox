import { CreateInventoryLevelInput, ExecArgs } from "@medusajs/framework/types";
import {
  ContainerRegistrationKeys,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils";
import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import {
  createApiKeysWorkflow,
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createShippingProfilesWorkflow,
  createStockLocationsWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
  updateStoresStep,
  updateStoresWorkflow,
} from "@medusajs/medusa/core-flows";

// ---------------------------------------------------------------------------
// CATALOGUE DATA — this is the only part you edit per client / per range.
// Categories, then products. Each product has pack-size variants with GBP prices.
// ---------------------------------------------------------------------------

const CATEGORIES = [
  "Pulses & Lentils",
  "Rice & Flour",
  "Spices & Masala",
  "Tea & Coffee",
  "Frozen",
  "Snacks & Savouries",
];

export type SeedProduct = {
  title: string;
  handle: string;
  category: string;
  description: string;
  variants: { label: string; sku: string; price: number }[];
};

export const CATALOGUE: SeedProduct[] = [
  // ---------------- Pulses & Lentils ----------------
  {
    title: "Toor Dal (Pigeon Peas)",
    handle: "toor-dal",
    category: "Pulses & Lentils",
    description:
      "Premium split pigeon peas — a protein-rich everyday staple. Cleaned, sorted and sealed for freshness.",
    variants: [
      { label: "1 kg", sku: "TOOR-1KG", price: 2.99 },
      { label: "5 kg", sku: "TOOR-5KG", price: 12.99 },
      { label: "Case of 6", sku: "TOOR-CASE6", price: 15.99 },
    ],
  },
  {
    title: "Chana Dal (Split Chickpeas)",
    handle: "chana-dal",
    category: "Pulses & Lentils",
    description:
      "Split, skinned chickpeas with a nutty flavour — ideal for dals, tadka and snacks.",
    variants: [
      { label: "1 kg", sku: "CHANA-1KG", price: 2.79 },
      { label: "5 kg", sku: "CHANA-5KG", price: 12.49 },
    ],
  },
  {
    title: "Moong Dal (Split Mung)",
    handle: "moong-dal",
    category: "Pulses & Lentils",
    description:
      "Light, quick-cooking split yellow mung beans — gentle and easy to digest.",
    variants: [
      { label: "1 kg", sku: "MOONG-1KG", price: 2.89 },
      { label: "5 kg", sku: "MOONG-5KG", price: 12.79 },
    ],
  },
  {
    title: "Masoor Dal (Red Lentils)",
    handle: "masoor-dal",
    category: "Pulses & Lentils",
    description:
      "Fast-cooking red lentils that break down into a creamy, comforting dal.",
    variants: [
      { label: "1 kg", sku: "MASOOR-1KG", price: 2.49 },
      { label: "5 kg", sku: "MASOOR-5KG", price: 10.99 },
    ],
  },
  {
    title: "Urad Dal (Black Gram)",
    handle: "urad-dal",
    category: "Pulses & Lentils",
    description:
      "Skinned, split black gram — the base for dal makhani, idli and dosa batter.",
    variants: [
      { label: "1 kg", sku: "URAD-1KG", price: 2.99 },
      { label: "5 kg", sku: "URAD-5KG", price: 13.49 },
    ],
  },
  {
    title: "Rajma (Red Kidney Beans)",
    handle: "rajma",
    category: "Pulses & Lentils",
    description:
      "Plump red kidney beans for the North Indian classic, rajma chawal.",
    variants: [
      { label: "1 kg", sku: "RAJMA-1KG", price: 3.29 },
      { label: "5 kg", sku: "RAJMA-5KG", price: 14.99 },
    ],
  },
  {
    title: "Kabuli Chana (Chickpeas)",
    handle: "kabuli-chana",
    category: "Pulses & Lentils",
    description:
      "Large, creamy white chickpeas — perfect for chana masala and chaat.",
    variants: [
      { label: "1 kg", sku: "KABULI-1KG", price: 2.69 },
      { label: "5 kg", sku: "KABULI-5KG", price: 11.99 },
    ],
  },

  // ---------------- Rice & Flour ----------------
  {
    title: "Basmati Rice",
    handle: "basmati-rice",
    category: "Rice & Flour",
    description:
      "Long-grain aged basmati with a delicate aroma — perfect for biryani and pulao.",
    variants: [
      { label: "1 kg", sku: "BASM-1KG", price: 3.49 },
      { label: "5 kg", sku: "BASM-5KG", price: 8.49 },
      { label: "10 kg", sku: "BASM-10KG", price: 15.99 },
    ],
  },
  {
    title: "Sona Masoori Rice",
    handle: "sona-masoori-rice",
    category: "Rice & Flour",
    description:
      "Light, aromatic medium-grain rice popular across South India for everyday meals.",
    variants: [
      { label: "1 kg", sku: "SONA-1KG", price: 2.99 },
      { label: "5 kg", sku: "SONA-5KG", price: 12.99 },
    ],
  },
  {
    title: "Chapati Atta (Wholemeal Flour)",
    handle: "chapati-atta",
    category: "Rice & Flour",
    description:
      "Finely milled wholemeal wheat flour for soft, pliable chapatis and rotis.",
    variants: [
      { label: "1 kg", sku: "ATTA-1KG", price: 1.99 },
      { label: "5 kg", sku: "ATTA-5KG", price: 6.99 },
      { label: "10 kg", sku: "ATTA-10KG", price: 12.49 },
    ],
  },
  {
    title: "Besan (Gram Flour)",
    handle: "besan",
    category: "Rice & Flour",
    description:
      "Stone-ground chickpea flour for pakoras, bhajis, kadhi and sweets.",
    variants: [
      { label: "500 g", sku: "BESAN-500", price: 1.79 },
      { label: "1 kg", sku: "BESAN-1KG", price: 2.99 },
    ],
  },
  {
    title: "Rice Flour",
    handle: "rice-flour",
    category: "Rice & Flour",
    description:
      "Fine rice flour for dosa, idiyappam, modak and crispy coatings.",
    variants: [
      { label: "500 g", sku: "RICEFL-500", price: 1.49 },
      { label: "1 kg", sku: "RICEFL-1KG", price: 2.49 },
    ],
  },
  {
    title: "Maida (Plain Flour)",
    handle: "maida",
    category: "Rice & Flour",
    description:
      "Refined plain flour for naan, puris, samosa pastry and bakes.",
    variants: [
      { label: "1 kg", sku: "MAIDA-1KG", price: 1.69 },
      { label: "5 kg", sku: "MAIDA-5KG", price: 6.49 },
    ],
  },

  // ---------------- Spices & Masala ----------------
  {
    title: "Turmeric Powder (Haldi)",
    handle: "turmeric-powder",
    category: "Spices & Masala",
    description:
      "Vibrant, earthy ground turmeric — a base note in almost every Indian dish.",
    variants: [
      { label: "100 g", sku: "TURM-100", price: 1.49 },
      { label: "400 g", sku: "TURM-400", price: 4.99 },
    ],
  },
  {
    title: "Red Chilli Powder",
    handle: "red-chilli-powder",
    category: "Spices & Masala",
    description: "Bright, hot ground red chilli for colour and heat.",
    variants: [
      { label: "100 g", sku: "CHILLI-100", price: 1.59 },
      { label: "400 g", sku: "CHILLI-400", price: 5.49 },
    ],
  },
  {
    title: "Cumin Seeds (Jeera)",
    handle: "cumin-seeds",
    category: "Spices & Masala",
    description:
      "Warm, aromatic whole cumin for tempering and spice blends.",
    variants: [
      { label: "100 g", sku: "CUMIN-100", price: 1.79 },
      { label: "400 g", sku: "CUMIN-400", price: 5.99 },
    ],
  },
  {
    title: "Coriander Powder (Dhania)",
    handle: "coriander-powder",
    category: "Spices & Masala",
    description:
      "Freshly ground coriander seed — mellow, citrusy and versatile.",
    variants: [
      { label: "100 g", sku: "CORIA-100", price: 1.39 },
      { label: "400 g", sku: "CORIA-400", price: 4.79 },
    ],
  },
  {
    title: "Garam Masala",
    handle: "garam-masala",
    category: "Spices & Masala",
    description:
      "A warming blend of roasted whole spices, ground fresh for authentic flavour.",
    variants: [
      { label: "100 g", sku: "GARAM-100", price: 1.99 },
      { label: "400 g", sku: "GARAM-400", price: 6.49 },
    ],
  },
  {
    title: "Mustard Seeds (Rai)",
    handle: "mustard-seeds",
    category: "Spices & Masala",
    description:
      "Small black mustard seeds that pop in hot oil for South Indian tadka.",
    variants: [
      { label: "100 g", sku: "MUST-100", price: 1.29 },
      { label: "400 g", sku: "MUST-400", price: 4.29 },
    ],
  },

  // ---------------- Tea & Coffee ----------------
  {
    title: "Assam Tea",
    handle: "assam-tea",
    category: "Tea & Coffee",
    description:
      "Strong, malty loose-leaf Assam — the classic base for a proper cup of chai.",
    variants: [
      { label: "250 g", sku: "ASSAM-250", price: 3.49 },
      { label: "1 kg", sku: "ASSAM-1KG", price: 11.99 },
    ],
  },
  {
    title: "Masala Chai",
    handle: "masala-chai",
    category: "Tea & Coffee",
    description:
      "Loose-leaf black tea blended with cardamom, ginger and cinnamon.",
    variants: [
      { label: "250 g", sku: "CHAI-250", price: 4.25 },
      { label: "1 kg", sku: "CHAI-1KG", price: 14.99 },
    ],
  },
  {
    title: "Darjeeling Tea",
    handle: "darjeeling-tea",
    category: "Tea & Coffee",
    description:
      "Light, floral first-flush Darjeeling — the champagne of teas.",
    variants: [
      { label: "250 g", sku: "DARJ-250", price: 4.99 },
      { label: "500 g", sku: "DARJ-500", price: 8.99 },
    ],
  },
  {
    title: "South Indian Filter Coffee",
    handle: "filter-coffee",
    category: "Tea & Coffee",
    description:
      "Rich coffee-chicory blend ground for the traditional South Indian filter.",
    variants: [
      { label: "250 g", sku: "FILT-250", price: 4.49 },
      { label: "500 g", sku: "FILT-500", price: 8.49 },
    ],
  },
  {
    title: "Instant Coffee",
    handle: "instant-coffee",
    category: "Tea & Coffee",
    description: "Smooth, quick-dissolving instant coffee granules.",
    variants: [
      { label: "100 g", sku: "INST-100", price: 3.99 },
      { label: "200 g", sku: "INST-200", price: 6.99 },
    ],
  },

  // ---------------- Frozen ----------------
  {
    title: "Aloo Paratha (Frozen)",
    handle: "aloo-paratha",
    category: "Frozen",
    description:
      "Ready-to-cook frozen potato-stuffed flatbreads — on the tava in minutes.",
    variants: [
      { label: "5 pack", sku: "ALOOP-5", price: 3.49 },
      { label: "Case of 6", sku: "ALOOP-CASE6", price: 18.99 },
    ],
  },
  {
    title: "Plain Paratha (Frozen)",
    handle: "plain-paratha",
    category: "Frozen",
    description: "Flaky layered plain parathas, frozen and ready to pan-fry.",
    variants: [
      { label: "5 pack", sku: "PLAINP-5", price: 2.99 },
      { label: "Case of 6", sku: "PLAINP-CASE6", price: 15.99 },
    ],
  },
  {
    title: "Mixed Vegetables (Frozen)",
    handle: "frozen-mixed-veg",
    category: "Frozen",
    description: "A convenient frozen mix of peas, carrots, beans and corn.",
    variants: [
      { label: "1 kg", sku: "FVEG-1KG", price: 2.49 },
      { label: "2.5 kg", sku: "FVEG-2-5KG", price: 5.49 },
    ],
  },
  {
    title: "Green Peas (Frozen)",
    handle: "frozen-peas",
    category: "Frozen",
    description: "Sweet, tender garden peas frozen at their peak.",
    variants: [
      { label: "1 kg", sku: "FPEAS-1KG", price: 1.99 },
      { label: "2.5 kg", sku: "FPEAS-2-5KG", price: 4.49 },
    ],
  },
  {
    title: "King Prawns (Frozen)",
    handle: "frozen-prawns",
    category: "Frozen",
    description: "Raw, peeled and deveined king prawns, individually frozen.",
    variants: [
      { label: "500 g", sku: "FPRAWN-500", price: 6.99 },
      { label: "1 kg", sku: "FPRAWN-1KG", price: 12.99 },
    ],
  },
  {
    title: "Vegetable Samosa (Frozen)",
    handle: "frozen-samosa",
    category: "Frozen",
    description: "Crisp pastry parcels with a spiced potato-and-pea filling.",
    variants: [
      { label: "10 pack", sku: "FSAM-10", price: 3.29 },
      { label: "Case of 4", sku: "FSAM-CASE4", price: 11.99 },
    ],
  },

  // ---------------- Snacks & Savouries ----------------
  {
    title: "Aloo Bhujia",
    handle: "aloo-bhujia",
    category: "Snacks & Savouries",
    description: "Fine, spicy potato-and-gram-flour noodles — the classic namkeen.",
    variants: [
      { label: "200 g", sku: "BHUJIA-200", price: 1.49 },
      { label: "400 g", sku: "BHUJIA-400", price: 2.69 },
    ],
  },
  {
    title: "Bombay Mix",
    handle: "bombay-mix",
    category: "Snacks & Savouries",
    description: "A moreish mix of sev, nuts, lentils and spices.",
    variants: [
      { label: "250 g", sku: "BMIX-250", price: 1.79 },
      { label: "500 g", sku: "BMIX-500", price: 3.19 },
    ],
  },
  {
    title: "Mathri",
    handle: "mathri",
    category: "Snacks & Savouries",
    description: "Flaky, crisp savoury crackers seasoned with carom seeds.",
    variants: [
      { label: "250 g", sku: "MATH-250", price: 2.29 },
      { label: "500 g", sku: "MATH-500", price: 3.99 },
    ],
  },
  {
    title: "Soan Papdi",
    handle: "soan-papdi",
    category: "Snacks & Savouries",
    description: "Light, flaky cardamom-scented Indian sweet — a tea-time favourite.",
    variants: [
      { label: "250 g", sku: "SOAN-250", price: 3.75 },
      { label: "500 g", sku: "SOAN-500", price: 6.5 },
    ],
  },
  {
    title: "Gulab Jamun (Tin)",
    handle: "gulab-jamun",
    category: "Snacks & Savouries",
    description: "Soft milk dumplings in fragrant rose-cardamom syrup.",
    variants: [
      { label: "500 g", sku: "GJAM-500", price: 3.99 },
      { label: "1 kg", sku: "GJAM-1KG", price: 6.99 },
    ],
  },
  {
    title: "Papad (Poppadoms)",
    handle: "papad",
    category: "Snacks & Savouries",
    description: "Thin lentil wafers that crisp up in seconds — roast or fry.",
    variants: [
      { label: "200 g", sku: "PAPAD-200", price: 1.59 },
      { label: "Case of 6", sku: "PAPAD-CASE6", price: 8.49 },
    ],
  },
];

// Helper workflow to set the store's supported currencies.
const updateStoreCurrencies = createWorkflow(
  "update-store-currencies-desibox",
  (input: {
    supported_currencies: { currency_code: string; is_default?: boolean }[];
    store_id: string;
  }) => {
    const normalizedInput = transform({ input }, (data) => {
      return {
        selector: { id: data.input.store_id },
        update: {
          supported_currencies: data.input.supported_currencies.map(
            (currency) => ({
              currency_code: currency.currency_code,
              is_default: currency.is_default ?? false,
            })
          ),
        },
      };
    });
    const stores = updateStoresStep(normalizedInput);
    return new WorkflowResponse(stores);
  }
);

export default async function seedDesibox({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const link = container.resolve(ContainerRegistrationKeys.LINK);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const fulfillmentModuleService = container.resolve(Modules.FULFILLMENT);
  const salesChannelModuleService = container.resolve(Modules.SALES_CHANNEL);
  const storeModuleService = container.resolve(Modules.STORE);

  const countries = ["gb"];

  logger.info("Seeding DesiBox store data...");
  const [store] = await storeModuleService.listStores();

  // 1. Sales channel
  let defaultSalesChannel = await salesChannelModuleService.listSalesChannels({
    name: "Default Sales Channel",
  });
  if (!defaultSalesChannel.length) {
    const { result } = await createSalesChannelsWorkflow(container).run({
      input: { salesChannelsData: [{ name: "Default Sales Channel" }] },
    });
    defaultSalesChannel = result;
  }

  // 2. Store currency (GBP) + default sales channel
  await updateStoreCurrencies(container).run({
    input: {
      store_id: store.id,
      supported_currencies: [{ currency_code: "gbp", is_default: true }],
    },
  });
  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: { default_sales_channel_id: defaultSalesChannel[0].id },
    },
  });

  // 3. Region (United Kingdom / GBP)
  logger.info("Seeding region...");
  const { result: regionResult } = await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: "United Kingdom",
          currency_code: "gbp",
          countries,
          payment_providers: ["pp_system_default"],
        },
      ],
    },
  });
  const region = regionResult[0];

  // 4. Tax region
  await createTaxRegionsWorkflow(container).run({
    input: countries.map((country_code) => ({
      country_code,
      provider_id: "tp_system",
    })),
  });

  // 5. Stock location
  logger.info("Seeding stock location...");
  const { result: stockLocationResult } = await createStockLocationsWorkflow(
    container
  ).run({
    input: {
      locations: [
        {
          name: "DesiBox UK Warehouse",
          address: { city: "London", country_code: "GB", address_1: "" },
        },
      ],
    },
  });
  const stockLocation = stockLocationResult[0];

  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: { default_location_id: stockLocation.id },
    },
  });

  await link.create({
    [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
    [Modules.FULFILLMENT]: { fulfillment_provider_id: "manual_manual" },
  });

  // 6. Fulfilment (shipping profile, fulfilment set, shipping options)
  logger.info("Seeding fulfilment...");
  const shippingProfiles = await fulfillmentModuleService.listShippingProfiles({
    type: "default",
  });
  let shippingProfile = shippingProfiles.length ? shippingProfiles[0] : null;
  if (!shippingProfile) {
    const { result } = await createShippingProfilesWorkflow(container).run({
      input: { data: [{ name: "Default Shipping Profile", type: "default" }] },
    });
    shippingProfile = result[0];
  }

  const fulfillmentSet = await fulfillmentModuleService.createFulfillmentSets({
    name: "UK delivery",
    type: "shipping",
    service_zones: [
      {
        name: "United Kingdom",
        geo_zones: [{ country_code: "gb", type: "country" }],
      },
    ],
  });

  await link.create({
    [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
    [Modules.FULFILLMENT]: { fulfillment_set_id: fulfillmentSet.id },
  });

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: "Standard delivery",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Standard",
          description: "Delivered in 2-3 days.",
          code: "standard",
        },
        prices: [
          { currency_code: "gbp", amount: 3.99 },
          { region_id: region.id, amount: 3.99 },
        ],
        rules: [
          { attribute: "enabled_in_store", value: "true", operator: "eq" },
          { attribute: "is_return", value: "false", operator: "eq" },
        ],
      },
      {
        name: "Express delivery",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Express",
          description: "Next-day delivery.",
          code: "express",
        },
        prices: [
          { currency_code: "gbp", amount: 5.99 },
          { region_id: region.id, amount: 5.99 },
        ],
        rules: [
          { attribute: "enabled_in_store", value: "true", operator: "eq" },
          { attribute: "is_return", value: "false", operator: "eq" },
        ],
      },
    ],
  });

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: { id: stockLocation.id, add: [defaultSalesChannel[0].id] },
  });

  // 7. Publishable API key (reuse if one exists, else create) + link to sales channel
  logger.info("Seeding publishable API key...");
  let publishableApiKey: any = null;
  const { data: existingKeys } = await query.graph({
    entity: "api_key",
    fields: ["id", "token"],
    filters: { type: "publishable" },
  });
  publishableApiKey = existingKeys?.[0];
  if (!publishableApiKey) {
    const {
      result: [createdKey],
    } = await createApiKeysWorkflow(container).run({
      input: {
        api_keys: [
          { title: "DesiBox Storefront", type: "publishable", created_by: "" },
        ],
      },
    });
    publishableApiKey = createdKey;
  }
  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: { id: publishableApiKey.id, add: [defaultSalesChannel[0].id] },
  });
  logger.info("==> Storefront publishable key: " + publishableApiKey.token);

  // 8. Categories (from CATEGORIES)
  logger.info("Seeding categories...");
  const { result: categoryResult } = await createProductCategoriesWorkflow(
    container
  ).run({
    input: {
      product_categories: CATEGORIES.map((name) => ({
        name,
        is_active: true,
      })),
    },
  });
  const catId = (name: string) =>
    categoryResult.find((c) => c.name === name)!.id;

  const sc = [{ id: defaultSalesChannel[0].id }];

  // 9. Products (from CATALOGUE — data mapped into the create workflow)
  logger.info("Seeding " + CATALOGUE.length + " products...");
  await createProductsWorkflow(container).run({
    input: {
      products: CATALOGUE.map((p) => ({
        title: p.title,
        handle: p.handle,
        category_ids: [catId(p.category)],
        status: ProductStatus.PUBLISHED,
        description: p.description,
        shipping_profile_id: shippingProfile.id,
        options: [
          { title: "Pack size", values: p.variants.map((v) => v.label) },
        ],
        variants: p.variants.map((v) => ({
          title: v.label,
          sku: v.sku,
          options: { "Pack size": v.label },
          prices: [{ amount: v.price, currency_code: "gbp" }],
        })),
        sales_channels: sc,
      })),
    },
  });

  // 10. Inventory levels — stock every variant at the warehouse
  logger.info("Seeding inventory levels...");
  const { data: inventoryItems } = await query.graph({
    entity: "inventory_item",
    fields: ["id"],
  });
  const inventoryLevels: CreateInventoryLevelInput[] = [];
  for (const inventoryItem of inventoryItems) {
    inventoryLevels.push({
      location_id: stockLocation.id,
      stocked_quantity: 1000000,
      inventory_item_id: inventoryItem.id,
    });
  }
  await createInventoryLevelsWorkflow(container).run({
    input: { inventory_levels: inventoryLevels },
  });

  logger.info("Finished seeding DesiBox data.");
}
