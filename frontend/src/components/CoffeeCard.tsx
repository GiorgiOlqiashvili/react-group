import React from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'

const Card = styled.div`
  border: 1px solid #eee;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 12px;
`
const Title = styled.h3`margin:0 0 8px 0;`
const Price = styled.div`font-weight:600;`

export default function CoffeeCard({ coffee, ingredients, computePrice, currencyLabel }: any) {
  return (
    <Card>
      <Title>
        <Link to={`/coffees/${coffee.id}`}>{coffee.title}</Link>
      </Title>
      <div>{coffee.description}</div>
      <div>Ingredients: {coffee.ingredients.map((id: number) => ingredients.find((i: any) => i.id === id)?.name).filter(Boolean).join(', ')}</div>
      <Price>{computePrice(coffee.ingredients)} {currencyLabel}</Price>
    </Card>
  )
}
