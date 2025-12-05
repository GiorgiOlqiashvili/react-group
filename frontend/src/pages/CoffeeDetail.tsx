import React from 'react'
import { useParams } from 'react-router-dom'
import useResource from '../hooks/useResource'
import { getCoffee, getIngredients } from '../api'
import { useCurrency } from '../context/CurrencyContext'

export default function CoffeeDetail() {
  const { id } = useParams()
  const { data: coffee, loading: l1 } = useResource(() => getCoffee(id!))
  const { data: ingredients, loading: l2 } = useResource(() => getIngredients())
  const { convert, currency } = useCurrency()
  if (l1 || l2 || !coffee) return <p>Loading...</p>

  const sum = (coffee.ingredients || []).reduce((acc: number, iId: number) => {
    const ing = ingredients.find((i: any) => i.id === iId)
    return acc + (ing?.price || 0)
  }, 0)
  const price = convert(2 + sum)

  return (
    <div>
      <h2>{coffee.title}</h2>
      <div>Price: {price} {currency}</div>
      <div>Ingredients: {coffee.ingredients.map((id: number) => ingredients.find((i: any) => i.id === id)?.name).filter(Boolean).join(', ')}</div>
      <p>{coffee.description}</p>
      <div>{coffee.isInStock ? 'In stock' : 'Out of stock'}</div>
    </div>
  )
}
