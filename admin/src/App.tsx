import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import IngredientsPage from './pages/IngredientsPage'
import EditIngredient from './pages/EditIngredient'
import CoffeesPage from './pages/CoffeesPage'
import EditCoffee from './pages/EditCoffee'
import styles from './styles/App.module.css'

export default function App() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Craft Coffee — Admin</h1>
        <nav>
          <Link to="/ingredients">Ingredients</Link> | <Link to="/coffees">Coffees</Link>
        </nav>
      </header>
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<IngredientsPage />} />
          <Route path="/ingredients" element={<IngredientsPage />} />
          <Route path="/ingredients/:id" element={<EditIngredient />} />
          <Route path="/coffees" element={<CoffeesPage />} />
          <Route path="/coffees/:id" element={<EditCoffee />} />
        </Routes>
      </main>
    </div>
  )
}
