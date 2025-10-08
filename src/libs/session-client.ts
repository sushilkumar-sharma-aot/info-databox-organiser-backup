// lib/session-client.ts
import { getSession } from 'next-auth/react'

let cachedToken: string | null = null

export const getClientAccessToken = async (): Promise<string | null> => {
  if (cachedToken) return cachedToken

  const session: any = await getSession()
  const token = session?.user?.accessToken || null

  cachedToken = token
  return token
}
