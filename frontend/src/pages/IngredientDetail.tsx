import React from 'react'
import { useParams } from 'react-router-dom'
import useResource from '../hooks/useResource'
import { getIngredient } from '../api'
import { useCurrency } from '../context/CurrencyContext'

export default function IngredientDetail() {
  const { id } = useParams()
  const { data: ingredient, loading } = useResource(() => getIngredient(id!))
  const { convert, currency } = useCurrency()
  if (loading || !ingredient) return <p>Loading...</p>
  return (
    <div>
      <h2>{ingredient.name}</h2>
      <div>Price: {convert(ingredient.price)} {currency}</div>
      <p>{ingredient.description}</p>
      <div>{ingredient.isInStock ? 'In stock' : 'Out of stock'}</div>
    </div>
  )
}
