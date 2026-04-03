const cache = new Map()

export const clearUserMonthlyTrendsCache = (userId) => {
  for (let key of cache.keys()) {
    if (key.startsWith(`monthlyTrends:${userId}`)) {
      cache.delete(key)
    }
  }
}

export const setCache = (key, data, ttl = 60) => {
  const expiry = Date.now() + ttl * 1000

  cache.set(key, {
    data,
    expiry
  })
}

export const getCache = (key) => {
  const cached = cache.get(key)

  if (!cached) return null

  // check expiry
  if (Date.now() > cached.expiry) {
    cache.delete(key)
    return null
  }

  return cached.data
}

export const deleteCache = (key) => {
  cache.delete(key)
}