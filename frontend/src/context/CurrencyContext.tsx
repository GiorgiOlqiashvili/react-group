import React, { createContext, useContext, useEffect, useState } from 'react'
import { fetchExchangeRates } from '../api'

type Rates = Record<string, number>

const CurrencyContext = createContext<any>(null)

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<string>('GEL')
  const [rates, setRates] = useState<Rates>({ GEL: 1, USD: 0.35 })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const key = import.meta.env.VITE_EXCHANGE_API_KEY
    if (!key) return
    setLoading(true)
    fetchExchangeRates('GEL')
      .then(res => {
        setRates(res.data.conversion_rates || {})
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  function convert(valueInGel: number) {
    if (!rates) return valueInGel
    if (currency === 'GEL') return Number(valueInGel.toFixed(2))
    const rate = rates[currency] || 1
    // The API returns rates as 1 GEL to X currency? we assume conversion_rates[currency]
    return Number((valueInGel * rate).toFixed(2))
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, rates, convert, loading }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export const useCurrency = () => useContext(CurrencyContext)
