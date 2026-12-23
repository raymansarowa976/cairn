import { db } from './index'
import { products, productVariants } from './schema'
import { eq } from 'drizzle-orm'

async function seed() {
  console.log('🌱 Seeding database with backcountry gear...')

  const gearData = [
    {
      slug: 'ultralight-40l-pack',
      name: 'Ultralight 40L Pack',
      description: 'A minimalist frameless pack designed for fast-and-light backcountry travel. Constructed from 100D Dyneema Composite Fabric with a roll-top closure for weather protection.',
      category: 'packs' as const,
      brand: 'Cairn Gear Co.',
      variants: [
        { sku: 'UL40-S-MOSS', name: 'Small - Moss Green', color: 'Moss Green', size: 'Small', weightGrams: 480, capacityLiters: 40, priceCents: 28900, availableStock: 12, imageUrl: '/images/packs/ul40-moss-small.jpg' },
        { sku: 'UL40-M-MOSS', name: 'Medium - Moss Green', color: 'Moss Green', size: 'Medium', weightGrams: 520, capacityLiters: 40, priceCents: 28900, availableStock: 18, imageUrl: '/images/packs/ul40-moss-medium.jpg' },
        { sku: 'UL40-L-MOSS', name: 'Large - Moss Green', color: 'Moss Green', size: 'Large', weightGrams: 560, capacityLiters: 40, priceCents: 28900, availableStock: 8, imageUrl: '/images/packs/ul40-moss-large.jpg' },
        { sku: 'UL40-S-CHRCL', name: 'Small - Charcoal', color: 'Charcoal', size: 'Small', weightGrams: 480, capacityLiters: 40, priceCents: 28900, availableStock: 15, imageUrl: '/images/packs/ul40-charcoal-small.jpg' },
        { sku: 'UL40-M-CHRCL', name: 'Medium - Charcoal', color: 'Charcoal', size: 'Medium', weightGrams: 520, capacityLiters: 40, priceCents: 28900, availableStock: 22, imageUrl: '/images/packs/ul40-charcoal-medium.jpg' },
        { sku: 'UL40-L-CHRCL', name: 'Large - Charcoal', color: 'Charcoal', size: 'Large', weightGrams: 560, capacityLiters: 40, priceCents: 28900, availableStock: 10, imageUrl: '/images/packs/ul40-charcoal-large.jpg' },
      ],
    },
    {
      slug: 'expedition-65l-pack',
      name: 'Expedition 65L Pack',
      description: 'Full-featured expedition pack with aluminum perimeter frame, adjustable torso length, and removable lid that converts to a daypack. Built for extended trips with heavy loads.',
      category: 'packs' as const,
      brand: 'Cairn Gear Co.',
      variants: [
        { sku: 'EXP65-M-SAND', name: 'Medium - Sandstone', color: 'Sandstone', size: 'Medium', weightGrams: 1850, capacityLiters: 65, priceCents: 42900, availableStock: 6, imageUrl: '/images/packs/exp65-sandstone-medium.jpg' },
        { sku: 'EXP65-L-SAND', name: 'Large - Sandstone', color: 'Sandstone', size: 'Large', weightGrams: 1950, capacityLiters: 65, priceCents: 42900, availableStock: 4, imageUrl: '/images/packs/exp65-sandstone-large.jpg' },
        { sku: 'EXP65-M-SLATE', name: 'Medium - Slate', color: 'Slate', size: 'Medium', weightGrams: 1850, capacityLiters: 65, priceCents: 42900, availableStock: 8, imageUrl: '/images/packs/exp65-slate-medium.jpg' },
        { sku: 'EXP65-L-SLATE', name: 'Large - Slate', color: 'Slate', size: 'Large', weightGrams: 1950, capacityLiters: 65, priceCents: 42900, availableStock: 5, imageUrl: '/images/packs/exp65-slate-large.jpg' },
      ],
    },
    {
      slug: 'daylight-25l-daypack',
      name: 'Daylight 25L Daypack',
      description: 'Versatile daypack with padded laptop sleeve, stretch mesh pockets, and hydration reservoir compatibility. Perfect for day hikes or urban commuting.',
      category: 'packs' as const,
      brand: 'Cairn Gear Co.',
      variants: [
        { sku: 'DAY25-ONE-MOSS', name: 'One Size - Moss Green', color: 'Moss Green', size: 'One Size', weightGrams: 620, capacityLiters: 25, priceCents: 14900, availableStock: 25, imageUrl: '/images/packs/day25-moss.jpg' },
        { sku: 'DAY25-ONE-CHRCL', name: 'One Size - Charcoal', color: 'Charcoal', size: 'One Size', weightGrams: 620, capacityLiters: 25, priceCents: 14900, availableStock: 30, imageUrl: '/images/packs/day25-charcoal.jpg' },
        { sku: 'DAY25-ONE-SAND', name: 'One Size - Sandstone', color: 'Sandstone', size: 'One Size', weightGrams: 620, capacityLiters: 25, priceCents: 14900, availableStock: 18, imageUrl: '/images/packs/day25-sandstone.jpg' },
      ],
    },
    {
      slug: 'ultralight-dcf-tarp',
      name: 'Ultralight DCF Tarp',
      description: 'Minimalist shelter made from 0.51 oz/yd² Dyneema Composite Fabric. Eight tie-out points for versatile pitching configurations. Weighs less than a snack bar.',
      category: 'shelters' as const,
      brand: 'Cairn Gear Co.',
      variants: [
        { sku: 'DCF8X10-GRY', name: '8x10 ft - Gray', color: 'Gray', size: '8x10 ft', weightGrams: 220, capacityLiters: null, priceCents: 24900, availableStock: 10, imageUrl: '/images/shelters/dcf-8x10-gray.jpg' },
        { sku: 'DCF9X9-GRY', name: '9x9 ft - Gray', color: 'Gray', size: '9x9 ft', weightGrams: 255, capacityLiters: null, priceCents: 27900, availableStock: 8, imageUrl: '/images/shelters/dcf-9x9-gray.jpg' },
        { sku: 'DCF10X10-GRY', name: '10x10 ft - Gray', color: 'Gray', size: '10x10 ft', weightGrams: 310, capacityLiters: null, priceCents: 31900, availableStock: 5, imageUrl: '/images/shelters/dcf-10x10-gray.jpg' },
      ],
    },
    {
      slug: 'four-season-dome-tent',
      name: 'Four-Season Dome Tent',
      description: 'Double-wall dome tent with DAC Featherlite NSL poles, full-coverage rainfly, and dual vestibules. Rated for high winds and heavy snow loads.',
      category: 'shelters' as const,
      brand: 'Cairn Gear Co.',
      variants: [
        { sku: '4SDM-2P-ORG', name: '2-Person - Orange', color: 'Orange', size: '2-Person', weightGrams: 2100, capacityLiters: null, priceCents: 54900, availableStock: 4, imageUrl: '/images/shelters/4sdm-2p-orange.jpg' },
        { sku: '4SDM-3P-ORG', name: '3-Person - Orange', color: 'Orange', size: '3-Person', weightGrams: 2650, capacityLiters: null, priceCents: 62900, availableStock: 3, imageUrl: '/images/shelters/4sdm-3p-orange.jpg' },
        { sku: '4SDM-2P-GRN', name: '2-Person - Forest Green', color: 'Forest Green', size: '2-Person', weightGrams: 2100, capacityLiters: null, priceCents: 54900, availableStock: 6, imageUrl: '/images/shelters/4sdm-2p-green.jpg' },
        { sku: '4SDM-3P-GRN', name: '3-Person - Forest Green', color: 'Forest Green', size: '3-Person', weightGrams: 2650, capacityLiters: null, priceCents: 62900, availableStock: 2, imageUrl: '/images/shelters/4sdm-3p-green.jpg' },
      ],
    },
    {
      slug: 'ultralight-quilt-20f',
      name: 'Ultralight Quilt 20°F',
      description: 'Premium 850-fill-power down quilt with differential cut, sewn-through footbox, and adjustable neck collar. Compresses to the size of a water bottle.',
      category: 'sleep_systems' as const,
      brand: 'Cairn Gear Co.',
      variants: [
        { sku: 'UQ20-REG', name: 'Regular (up to 6ft)', color: 'Charcoal', size: 'Regular', weightGrams: 480, capacityLiters: null, priceCents: 32900, availableStock: 12, imageUrl: '/images/sleep/quilt20-regular.jpg' },
        { sku: 'UQ20-LONG', name: 'Long (up to 6ft 6in)', color: 'Charcoal', size: 'Long', weightGrams: 530, capacityLiters: null, priceCents: 34900, availableStock: 8, imageUrl: '/images/sleep/quilt20-long.jpg' },
        { sku: 'UQ20-WIDE', name: 'Wide Regular (extra girth)', color: 'Charcoal', size: 'Wide', weightGrams: 550, capacityLiters: null, priceCents: 35900, availableStock: 5, imageUrl: '/images/sleep/quilt20-wide.jpg' },
      ],
    },
    {
      slug: 'r-value-45-sleeping-pad',
      name: 'R-Value 4.5 Sleeping Pad',
      description: 'Ultralight inflatable pad with horizontal baffles, reflective thermal layer, and micro-adjust valve. Packs down to 4x8 inches.',
      category: 'sleep_systems' as const,
      brand: 'Cairn Gear Co.',
      variants: [
        { sku: 'PAD45-R', name: 'Regular (72x20 in)', color: 'Moss Green', size: 'Regular', weightGrams: 460, capacityLiters: null, priceCents: 18900, availableStock: 15, imageUrl: '/images/sleep/pad45-regular.jpg' },
        { sku: 'PAD45-L', name: 'Long (78x25 in)', color: 'Moss Green', size: 'Long', weightGrams: 540, capacityLiters: null, priceCents: 20900, availableStock: 10, imageUrl: '/images/sleep/pad45-long.jpg' },
        { sku: 'PAD45-RW', name: 'Regular Wide (72x25 in)', color: 'Moss Green', size: 'Regular Wide', weightGrams: 510, capacityLiters: null, priceCents: 20900, availableStock: 7, imageUrl: '/images/sleep/pad45-regular-wide.jpg' },
      ],
    },
    {
      slug: 'titanium-pot-750ml',
      name: 'Titanium Pot 750ml',
      description: 'Ultralight titanium cookpot with fold-flat handles, internal graduations, and snug-fitting lid. Perfect for solo boil-only cooking.',
      category: 'cookware' as const,
      brand: 'Cairn Gear Co.',
      variants: [
        { sku: 'TI750-POT', name: '750ml Pot', color: 'Titanium', size: '750ml', weightGrams: 85, capacityLiters: null, priceCents: 4900, availableStock: 40, imageUrl: '/images/cookware/ti-750ml.jpg' },
        { sku: 'TI750-SET', name: '750ml Pot + Pan Lid', color: 'Titanium', size: '750ml + Pan', weightGrams: 140, capacityLiters: null, priceCents: 6900, availableStock: 25, imageUrl: '/images/cookware/ti-750ml-set.jpg' },
      ],
    },
    {
      slug: 'canister-stove-system',
      name: 'Canister Stove System',
      description: 'Integrated stove system with pressure regulator for consistent output down to 20°F. Includes 1L pot with heat exchanger and canister stand.',
      category: 'cookware' as const,
      brand: 'Cairn Gear Co.',
      variants: [
        { sku: 'CSS-1L', name: '1L System', color: 'Charcoal', size: '1L', weightGrams: 420, capacityLiters: null, priceCents: 13900, availableStock: 18, imageUrl: '/images/cookware/css-1l.jpg' },
        { sku: 'CSS-1L-ORG', name: '1L System - Orange', color: 'Orange', size: '1L', weightGrams: 420, capacityLiters: null, priceCents: 13900, availableStock: 12, imageUrl: '/images/cookware/css-1l-orange.jpg' },
      ],
    },
    {
      slug: 'merino-base-layer-top',
      name: 'Merino Base Layer Top',
      description: '17.5 micron merino wool crew neck with flatlock seams, gusseted underarms, and extended tail. Naturally odor-resistant and temperature-regulating.',
      category: 'apparel' as const,
      brand: 'Cairn Gear Co.',
      variants: [
        { sku: 'MBLT-S-MOSS', name: 'Small - Moss Green', color: 'Moss Green', size: 'Small', weightGrams: 165, capacityLiters: null, priceCents: 8900, availableStock: 30, imageUrl: '/images/apparel/merino-top-moss-small.jpg' },
        { sku: 'MBLT-M-MOSS', name: 'Medium - Moss Green', color: 'Moss Green', size: 'Medium', weightGrams: 180, capacityLiters: null, priceCents: 8900, availableStock: 35, imageUrl: '/images/apparel/merino-top-moss-medium.jpg' },
        { sku: 'MBLT-L-MOSS', name: 'Large - Moss Green', color: 'Moss Green', size: 'Large', weightGrams: 195, capacityLiters: null, priceCents: 8900, availableStock: 28, imageUrl: '/images/apparel/merino-top-moss-large.jpg' },
        { sku: 'MBLT-XL-MOSS', name: 'XL - Moss Green', color: 'Moss Green', size: 'XL', weightGrams: 210, capacityLiters: null, priceCents: 8900, availableStock: 15, imageUrl: '/images/apparel/merino-top-moss-xl.jpg' },
        { sku: 'MBLT-S-CHRCL', name: 'Small - Charcoal', color: 'Charcoal', size: 'Small', weightGrams: 165, capacityLiters: null, priceCents: 8900, availableStock: 25, imageUrl: '/images/apparel/merino-top-charcoal-small.jpg' },
        { sku: 'MBLT-M-CHRCL', name: 'Medium - Charcoal', color: 'Charcoal', size: 'Medium', weightGrams: 180, capacityLiters: null, priceCents: 8900, availableStock: 32, imageUrl: '/images/apparel/merino-top-charcoal-medium.jpg' },
        { sku: 'MBLT-L-CHRCL', name: 'Large - Charcoal', color: 'Charcoal', size: 'Large', weightGrams: 195, capacityLiters: null, priceCents: 8900, availableStock: 22, imageUrl: '/images/apparel/merino-top-charcoal-large.jpg' },
        { sku: 'MBLT-XL-CHRCL', name: 'XL - Charcoal', color: 'Charcoal', size: 'XL', weightGrams: 210, capacityLiters: null, priceCents: 8900, availableStock: 12, imageUrl: '/images/apparel/merino-top-charcoal-xl.jpg' },
      ],
    },
    {
      slug: 'dcf-stuff-sack-set',
      name: 'DCF Stuff Sack Set',
      description: 'Set of three ultralight stuff sacks (2L, 5L, 10L) made from 0.51 oz/yd² Dyneema Composite Fabric with roll-top closure and hypalon reinforcement.',
      category: 'accessories' as const,
      brand: 'Cairn Gear Co.',
      variants: [
        { sku: 'DCF-SS-SET', name: '3-Pack Set (2L/5L/10L)', color: 'Gray', size: 'Set', weightGrams: 45, capacityLiters: null, priceCents: 3900, availableStock: 50, imageUrl: '/images/accessories/dcf-stuff-sack-set.jpg' },
        { sku: 'DCF-SS-2L', name: '2L Individual', color: 'Gray', size: '2L', weightGrams: 10, capacityLiters: null, priceCents: 1500, availableStock: 60, imageUrl: '/images/accessories/dcf-2l.jpg' },
        { sku: 'DCF-SS-5L', name: '5L Individual', color: 'Gray', size: '5L', weightGrams: 15, capacityLiters: null, priceCents: 1800, availableStock: 45, imageUrl: '/images/accessories/dcf-5l.jpg' },
        { sku: 'DCF-SS-10L', name: '10L Individual', color: 'Gray', size: '10L', weightGrams: 20, capacityLiters: null, priceCents: 2200, availableStock: 35, imageUrl: '/images/accessories/dcf-10l.jpg' },
      ],
    },
  ]

  for (const productData of gearData) {
    const { variants, ...product } = productData

    const existingProduct = await db.select().from(products).where(eq(products.slug, product.slug)).limit(1)

    let productId: number

    if (existingProduct.length > 0) {
      productId = existingProduct[0].id
      console.log(`  ↳ Product exists: ${product.name}`)
    } else {
      const [inserted] = await db.insert(products).values(product).returning({ id: products.id })
      productId = inserted.id
      console.log(`  ✓ Created product: ${product.name}`)
    }

    for (const variant of variants) {
      const existingVariant = await db.select().from(productVariants).where(eq(productVariants.sku, variant.sku)).limit(1)

      if (existingVariant.length === 0) {
        await db.insert(productVariants).values({
          ...variant,
          productId,
        })
        console.log(`    ✓ Created variant: ${variant.sku}`)
      } else {
        console.log(`    ↳ Variant exists: ${variant.sku}`)
      }
    }
  }

  console.log('✅ Seeding complete!')
}

seed()
  .catch((err) => {
    console.error('❌ Seeding failed:', err)
    process.exit(1)
  })
  .finally(async () => {
    const { conn } = await import('./index')
    await conn.end()
  })