import { useEffect, useState } from 'react'

export function usePlaces(adapter) {
  const [places, setPlaces] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    adapter()
      .then(setPlaces)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [adapter])

  return { places, loading, error }
}
