export const getQuery = (query: any) => {
  const processedQuery = Object.assign({}, query)
  processedQuery.filter = []

  if ('filter' in query) {
    Object.entries(query.filter).forEach(([field, condition]) => {
      if (field in query && query[field] !== undefined && query[field] !== '') {
        // Special handling for $in operator
        if (condition === '$in') {
          processedQuery.filter.push(
            `${field}||${condition}||${query[field]}` // No quotes for $in values
          )
        }
        // Standard field handling
        else {
          const fieldName = field.includes('_') ? field.split('_')[0] : field
          processedQuery.filter.push(
            `${fieldName}||${condition}||"${query[field]}"` // Keep quotes for others
          )
        }
        delete processedQuery[field]
      }
    })
  }

  return processedQuery
}
