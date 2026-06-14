import { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils"

const BASE = "https://www.themealdb.com/images/ingredients/"

// title keyword -> ordered candidate ingredient images (first that loads wins)
const RULES: [RegExp, string[]][] = [
  [/basmati|biryani|pilau|pulao/, ["Basmati rice", "Rice"]],
  [/brown rice/, ["Brown Rice", "Rice"]],
  [/poha|idli|sella|sona|\brice\b/, ["Rice", "Basmati rice"]],
  [/besan|gram flour/, ["Gram Flour", "Plain Flour"]],
  [/semolina|sooji|suji|rava/, ["Semolina", "Plain Flour"]],
  [/atta|chapati|chapatti|wheat flour|maida|flour/, ["Plain Flour", "Flour"]],
  [/toor|tuvar|tur|arhar|pigeon/, ["Red Lentils", "Lentils"]],
  [/masoor|red lentil/, ["Red Lentils", "Lentils"]],
  [/moong|mung/, ["Lentils", "Red Lentils"]],
  [/urad|black gram/, ["Lentils"]],
  [/rajma|kidney/, ["Kidney Beans", "Red Kidney Beans", "Lentils"]],
  [/chana|chickpea|chick pea|kabuli/, ["Chickpeas", "Chick Peas"]],
  [/\bdal\b|\bdaal\b|lentil|pulse|bean/, ["Lentils", "Red Lentils"]],
  [/turmeric|haldi/, ["Turmeric"]],
  [/cumin|jeera/, ["Cumin", "Cumin Seeds"]],
  [/coriander|dhania/, ["Coriander", "Ground Coriander"]],
  [/garam masala/, ["Garam Masala"]],
  [/cardamom|elaichi/, ["Cardamom"]],
  [/cinnamon|dalchini/, ["Cinnamon"]],
  [/clove|laung/, ["Cloves"]],
  [/peppercorn|black pepper|kali mirch/, ["Black Pepper", "Peppercorns"]],
  [/chilli|chili|mirch|cayenne|red chil/, ["Cayenne pepper", "Chilli Powder", "Red Chilli"]],
  [/mustard seed|rai\b/, ["Mustard Seeds", "Wholegrain Mustard"]],
  [/fenugreek|methi/, ["Fenugreek"]],
  [/fennel|saunf/, ["Fennel", "Fennel Seeds"]],
  [/saffron|kesar/, ["Saffron"]],
  [/ginger|adrak|sonth/, ["Ginger"]],
  [/garlic|lasun/, ["Garlic"]],
  [/curry leaf|curry powder|madras|curry/, ["Curry Powder", "Garam Masala"]],
  [/\bmasala\b|spice|seasoning|powder/, ["Garam Masala", "Turmeric"]],
  [/ghee/, ["Ghee", "Butter"]],
  [/coconut oil/, ["Coconut Oil", "Vegetable Oil"]],
  [/sunflower oil/, ["Sunflower Oil", "Vegetable Oil"]],
  [/mustard oil|groundnut oil|\boil\b/, ["Vegetable Oil", "Olive Oil"]],
  [/paneer/, ["Paneer", "Cheese"]],
  [/yog|yoghurt|curd|dahi|lassi/, ["Natural Yogurt", "Yogurt"]],
  [/coconut milk/, ["Coconut Milk"]],
  [/coconut/, ["Coconut", "Desiccated Coconut"]],
  [/mango chutney/, ["Mango Chutney"]],
  [/pickle|achar|chutney|paste|\bsauce\b/, ["Mango Chutney", "Tomato Puree"]],
  [/green tea/, ["Green Tea", "Tea"]],
  [/tea|chai/, ["Tea", "Green Tea"]],
  [/coffee/, ["Coffee"]],
  [/matar|\bpeas\b|\bpea\b/, ["Peas", "Garden Peas"]],
  [/spinach|saag|palak/, ["Spinach"]],
  [/okra|bhindi/, ["Okra"]],
  [/potato|aloo/, ["Potatoes", "Potato"]],
  [/onion|pyaz/, ["Onions", "Onion"]],
  [/paratha|naan|roti|flatbread|bread/, ["Naan Bread", "Flatbread", "Plain Flour"]],
  [/samosa|pakora|bhaji|tikki|cutlet|spring roll|frozen/, ["Filo Pastry", "Spring Roll", "Peas"]],
  [/mango/, ["Mango"]],
  [/lime|nimbu/, ["Lime"]],
  [/lemon/, ["Lemon"]],
  [/cashew|kaju/, ["Cashew Nuts", "Cashews"]],
  [/almond|badam/, ["Almonds", "Almond"]],
  [/pistachio|pista/, ["Pistachios", "Pistachio"]],
  [/raisin|sultana|kishmish/, ["Raisins", "Sultanas"]],
  [/peanut|groundnut/, ["Peanuts", "Peanut Butter"]],
  [/sev|bhujia|namkeen|mixture|chivda|crisp|papad|poppadom|snack/, ["Peanuts", "Plain Flour"]],
  [/jaggery|gur\b/, ["Sugar"]],
  [/honey/, ["Honey"]],
  [/sugar/, ["Sugar", "Caster Sugar"]],
  [/gulab|jalebi|laddu|ladoo|barfi|halwa|khoya|kheer|rasgulla|sweet|mithai|dessert/, ["Condensed Milk", "Sugar"]],
  [/juice|sharbat|squash|cola|soda|drink|beverage/, ["Mango", "Orange Juice"]],
]

const CATEGORY_FALLBACK: Record<string, string[]> = {
  "pulses & lentils": ["Lentils", "Red Lentils"],
  "rice & flour": ["Rice", "Plain Flour"],
  "spices & masala": ["Garam Masala", "Turmeric"],
  "oils & ghee": ["Vegetable Oil", "Ghee"],
  "pickles & chutneys": ["Mango Chutney"],
  "tea & coffee": ["Tea", "Coffee"],
  "cooking sauces & pastes": ["Mango Chutney", "Tomato Puree"],
  "frozen": ["Peas", "Spinach"],
  "snacks & namkeen": ["Peanuts"],
  "sweets & desserts": ["Condensed Milk", "Sugar"],
  "drinks & beverages": ["Mango", "Orange Juice"],
}

const urlFor = (name: string) => BASE + encodeURIComponent(name) + ".png"

async function firstWorking(names: string[]): Promise<string | null> {
  for (const n of names) {
    const url = urlFor(n)
    try {
      const res = await fetch(url)
      if (res.ok) return url
    } catch {}
  }
  return null
}

export default async function seedImages({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const productModuleService = container.resolve(Modules.PRODUCT)

  const { data: products } = await query.graph({
    entity: "product",
    fields: ["id", "title", "categories.name"],
  })
  logger.info("Assigning images to " + products.length + " products...")

  const cache = new Map<string, string | null>()
  let done = 0
  let missed = 0

  for (const p of products) {
    const title = (p.title || "").toLowerCase()
    let candidates: string[] | null = null
    for (const [re, names] of RULES) {
      if (re.test(title)) {
        candidates = names
        break
      }
    }
    if (!candidates) {
      const cat = (p.categories?.[0]?.name || "").toLowerCase()
      candidates = CATEGORY_FALLBACK[cat] || null
    }
    if (!candidates) {
      missed++
      continue
    }

    const key = candidates.join("|")
    const url = cache.has(key) ? cache.get(key)! : await firstWorking(candidates)
    cache.set(key, url)
    if (!url) {
      missed++
      continue
    }

    try {
      await productModuleService.updateProducts(p.id, {
        thumbnail: url,
        images: [{ url }],
      })
      done++
    } catch (e) {
      logger.warn("Image update failed for " + p.title + ": " + (e as Error).message)
      missed++
    }
  }

  logger.info("Images set on " + done + " products; " + missed + " kept the placeholder.")
}
