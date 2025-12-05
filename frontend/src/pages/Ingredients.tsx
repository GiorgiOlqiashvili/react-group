import React from 'react'
import useResource from '../hooks/useResource'
import { getIngredients } from '../api'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { useCurrency } from '../context/CurrencyContext'

const List = styled.div`display:flex;flex-direction:column;gap:8px;`
const Item = styled.div`padding:12px;border:1px solid #eee;border-radius:6px;`

export default function Ingredients() {
  const { data: ingredients, loading } = useResource(() => getIngredients())
  const { convert, currency } = useCurrency()
  if (loading) return <p>Loading...</p>
  return (
    <div>
      <h2>Ingredients</h2>
      <List>
        {ingredients?.map((i: any) => (
          <Item key={i.id}>
            <Link to={`/ingredients/${i.id}`}><strong>{i.name}</strong></Link>
            <div>{convert(i.price)} {currency}</div>
            <div>{i.description}</div>
            <div>{i.isInStock ? 'In stock' : 'Out of stock'}</div>
          </Item>
        ))}
      </List>
    </div>
  )
}
