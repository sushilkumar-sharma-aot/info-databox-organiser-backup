export const hasAccess = (roles?: string[], userRole?: string): boolean =>
  !roles?.length || roles.includes(userRole || '')
