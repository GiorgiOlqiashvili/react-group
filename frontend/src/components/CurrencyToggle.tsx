import React from 'react'
import styled from 'styled-components'
import { useCurrency } from '../context/CurrencyContext'

const Wrap = styled.div`display:flex;align-items:center;gap:8px;`
const Select = styled.select`padding:6px;border-radius:6px;border:1px solid #ddd;`

export default function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency()
  return (
    <Wrap>
      <label>Currency</label>
      <Select value={currency} onChange={e => setCurrency(e.target.value)}>
        <option value="GEL">GEL</option>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
      </Select>
    </Wrap>
  )
}
