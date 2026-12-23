import { describe, it, expect, beforeEach } from 'vitest'
import { db } from '../src/db/index'
import { products } from '../src/db/schema'
import { eq } from 'drizzle-orm'

describe('Search Functionality', () => {
  let productA: any
  let productB: any
  let productC: any

  beforeEach(async () => {
    // Clean up and seed test data
    await db.delete(products).execute()

    // Create test products with various names and descriptions
    productA = await db.insert(products).values({
      slug: 'test-pack',
      name: 'Test Pack',
      description: 'Ultralight backpacking pack for the Pacific Northwest',
      category: 'packs',
      brand: 'Test Brand',
      isActive: true,
    }).returning({ id: products.id })

    productB = await db.insert(products).values({
      slug: 'test-shelter',
      name: 'Test Shelter',
      description: 'Ultralight tarp shelter for backpacking',
      category: 'shelters',
      brand: 'Shelter Co.',
      isActive: true,
    }).returning({ id: products.id })

    productC = await db.insert(products).values({
      slug: 'test-sleep',
      name: 'Test Sleep System',
      description: 'Ultralight quilt for cold weather camping',
      category: 'sleep_systems',
      brand: 'Sleep Inc.',
      isActive: true,
    }).returning({ id: products.id })
  })

  it('should return empty results for empty query', async () => {
    const result = await db.query(products).findMany({
      where: { isActive: true }
    })

    expect(result).toHaveLength(3)
  })

  it('should search by name', async () => {
    const result = await db.query(products).findMany({
      where: {
        isActive: true,
        name: { contains: 'Pack', mode: 'insensitive' }
      }
    })

    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Test Pack')
  })

  it('should search by description', async () => {
    const result = await db.query(products).findMany({
      where: {
        isActive: true,
        description: { contains: 'backpacking', mode: 'insensitive' }
      }
    })

    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Test Pack')
  })

  it('should search by combined criteria', async () => {
    const result = await db.query(products).findMany({
      where: {
        isActive: true,
        name: { contains: 'Test', mode: 'insensitive' }
      }
    })

    expect(result).toHaveLength(2)
    const names = result.map(p => p.name)
    expect(names).toContain('Test Pack')
    expect(names).toContain('Test Shelter')
  })

  it('should perform case-insensitive search', async () => {
    const result = await db.query(products).findMany({
      where: {
        isActive: true,
        name: { contains: 'PACK', mode: 'insensitive' }
      }
    })

    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Test Pack')
  })

  it('should handle partial matches', async () => {
    const result = await db.query(products).findMany({
      where: {
        isActive: true,
        description: { contains: 'back', mode: 'insensitive' }
      }
    })

    expect(result).toHaveLength(2)
    const names = result.map(p => p.name)
    expect(names).toContain('Test Pack')
    expect(names).toContain('Test Shelter')
  })
})