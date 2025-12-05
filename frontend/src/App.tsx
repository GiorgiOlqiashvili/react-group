import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Ingredients from './pages/Ingredients'
import IngredientDetail from './pages/IngredientDetail'
import Coffees from './pages/Coffees'
import CoffeeDetail from './pages/CoffeeDetail'
import CurrencyToggle from './components/CurrencyToggle'
import styled from 'styled-components'

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
  font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto;
`
const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
`
const Nav = styled.nav`
  a {
    margin-right: 12px;
    color: #333;
    text-decoration: none;
  }
`

export default function App() {
  return (
    <Container>
      <Header>
        <div>
          <h1>Craft Coffee</h1>
          <Nav>
            <Link to="/ingredients">Ingredients</Link>
            <Link to="/coffees">Coffees</Link>
          </Nav>
        </div>
        <CurrencyToggle />
      </Header>

      <Routes>
        <Route path="/" element={<Ingredients />} />
        <Route path="/ingredients" element={<Ingredients />} />
        <Route path="/ingredients/:id" element={<IngredientDetail />} />
        <Route path="/coffees" element={<Coffees />} />
        <Route path="/coffees/:id" element={<CoffeeDetail />} />
      </Routes>
    </Container>
  )
}
