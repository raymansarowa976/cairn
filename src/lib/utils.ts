export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100)
}

export function formatWeight(grams: number): string {
  if (grams >= 1000) {
    return `${(grams / 1000).toFixed(1)} kg`
  }
  return `${grams} g`
}

export function formatCapacity(liters: number | null): string {
  if (liters === null) return 'N/A'
  return `${liters} L`
}

export function getStockStatus(availableStock: number): { label: string; className: string } {
  if (availableStock === 0) {
    return { label: 'Out of Stock', className: 'text-red-600 bg-red-50 border-red-200' }
  }
  if (availableStock <= 3) {
    return { label: `Low Stock — ${availableStock} left`, className: 'text-amber-700 bg-amber-50 border-amber-200' }
  }
  return { label: 'In Stock', className: 'text-green-700 bg-green-50 border-green-200' }
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}