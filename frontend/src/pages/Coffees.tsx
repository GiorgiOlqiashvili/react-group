import React from 'react'
import useResource from '../hooks/useResource'
import { getCoffees, getIngredients } from '../api'
import CoffeeCard from '../components/CoffeeCard'
import { useCurrency } from '../context/CurrencyContext'

export default function Coffees() {
  const { data: coffees, loading: l1 } = useResource(() => getCoffees())
  const { data: ingredients, loading: l2 } = useResource(() => getIngredients())
  const { convert, currency } = useCurrency()
  if (l1 || l2) return <p>Loading...</p>

  function computePrice(ids: number[]) {
    const sum = ids.reduce((acc, id) => acc + (ingredients.find((i: any) => i.id === id)?.price || 0), 0)
    return convert(2 + sum)
  }

  return (
    <div>
      <h2>Coffees</h2>
      {coffees?.map((c: any) => (
        <CoffeeCard key={c.id} coffee={c} ingredients={ingredients} computePrice={(ids: number[]) => computePrice(ids)} currencyLabel={currency} />
      ))}
    </div>
  )
}
