import { client } from './client'

export async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
  timeoutMs = 8000
): Promise<T> {
  const signal = AbortSignal.timeout(timeoutMs)
  return client.fetch<T>(query, params, { signal })
}
