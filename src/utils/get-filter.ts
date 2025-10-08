export const getFilters = (
  searchParams: Record<string, string | string[]>,
  keys: string[]
): Record<string, string | undefined> => {
  const filters: Record<string, string | undefined> = {}

  keys.forEach(key => {
    const value = searchParams[key]
    if (typeof value === 'string' && value.trim() !== '') {
      filters[key] = value
    }
  })

  return filters
}
