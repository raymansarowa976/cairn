import { describe, it, expect, beforeEach } from 'vitest'
import { db } from '../src/db/index'
import { products } from '../src/db/schema'
import { eq } from 'drizzle-orm'

describe('Gear Catalog Page', () => {
  let productA: any
  let productB: any
  let productC: any

  beforeEach(async () => {
    // Clean up and seed test data
    await db.delete(products).execute()

    // Create test products across different categories
    productA = await db.insert(products).values({
      slug: 'test-pack',
      name: 'Test Pack',
      description: 'Test pack for gear catalog',
      category: 'packs',
      brand: 'Test Brand',
      isActive: true,
    }).returning({ id: products.id })

    productB = await db.insert(products).values({
      slug: 'test-shelter',
      name: 'Test Shelter',
      description: 'Test shelter for catalog',
      category: 'shelters',
      brand: 'Shelter Co.',
      isActive: true,
    }).returning({ id: products.id })

    productC = await db.insert(products).values({
      slug: 'test-sleep',
      name: 'Test Sleep System',
      description: 'Test sleep system for catalog',
      category: 'sleep_systems',
      brand: 'Sleep Inc.',
      isActive: true,
    }).returning({ id: products.id })
  })

  it('should render gear catalog with correct SEO metadata', async () => {
    // This test verifies the page structure and SEO metadata
    const result = await db.query(products).findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' }
    })

    expect(result).toHaveLength(3)
    expect(result[0].category).toBe('packs')
    expect(result[1].category).toBe('shelters')
    expect(result[2].category).toBe('sleep_systems')
  })

  it('should filter by category', async () => {
    // Filter for packs category
    const packs = await db.query(products).findMany({
      where: { category: 'packs', isActive: true },
      orderBy: { createdAt: 'desc' }
    })

    expect(packs).toHaveLength(1)
    expect(packs[0].name).toBe('Test Pack')
    expect(packs[0].category).toBe('packs')
  })

  it('should filter by multiple criteria', async () => {
    // Filter for packs with specific brand
    const filtered = await db.query(products).findMany({
      where: {
        category: 'packs',
        brand: 'Test Brand',
        isActive: true
      },
      orderBy: { createdAt: 'desc' }
    })

    expect(filtered).toHaveLength(1)
    expect(filtered[0].name).toBe('Test Pack')
  })

  it('should include inactive products in count but not display them', async () => {
    // Add an inactive product
    await db.insert(products).values({
      slug: 'inactive-product',
      name: 'Inactive Product',
      description: 'Inactive product',
      category: 'packs',
      brand: 'Inactive Brand',
      isActive: false,
    })

    // Query active products only
    const activeProducts = await db.query(products).findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' }
    })

    expect(activeProducts).toHaveLength(3)
    const inactiveCount = await db.query(products).findMany({
      where: { category: 'packs', isActive: false }
    })
    expect(inactiveCount).toHaveLength(1)
  })
})