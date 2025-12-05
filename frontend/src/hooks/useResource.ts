import { useEffect, useState } from 'react'

export default function useResource<T>(fetcher: () => Promise<{ data: T }>) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetcher()
      .then(res => mounted && setData(res.data))
      .catch(err => mounted && setError(err as Error))
      .finally(() => mounted && setLoading(false))
    return () => {
      mounted = false
    }
  }, [fetcher])

  return { data, loading, error }
}
