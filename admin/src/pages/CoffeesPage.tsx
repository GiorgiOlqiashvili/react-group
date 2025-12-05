import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from '../styles/Coffees.module.css'
import { coffeesAPI, ingredientsAPI } from '../api'

type Coffee = {
  id: number
  title: string
  ingredients: number[]
  description?: string
  isInStock: boolean
}

type Ingredient = {
  id: number
  name: string
  price: number
}

export default function CoffeesPage() {
  const [coffees, setCoffees] = useState<Coffee[]>([])
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [form, setForm] = useState({ title: '', ingredients: [] as number[], description: '', isInStock: true })

  useEffect(() => {
    Promise.all([coffeesAPI.list(), ingredientsAPI.list()]).then(([cRes, iRes]) => {
      setCoffees(cRes.data)
      setIngredients(iRes.data)
    })
  }, [])

  function computePrice(ingIds: number[]) {
    const sum = ingIds.reduce((acc, id) => acc + (ingredients.find(i => i.id === id)?.price || 0), 0)
    return (2 + sum).toFixed(2)
  }

  async function onAdd(e: React.FormEvent) {
    e.preventDefault()
    await coffeesAPI.create({ ...form, ingredients: form.ingredients.map(Number) })
    window.location.reload()
  }

  async function onDelete(id: number) {
    if (!confirm('Delete coffee?')) return
    await coffeesAPI.remove(id)
    window.location.reload()
  }

  return (
    <div className={styles.page}>
      <h2>Coffees</h2>

      <form className={styles.form} onSubmit={onAdd}>
        <input required placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <select multiple value={form.ingredients.map(String)} onChange={e => {
          const vals = Array.from(e.target.selectedOptions).map(o => Number(o.value))
          setForm({ ...form, ingredients: vals })
        }}>
          {ingredients.map(i => <option key={i.id} value={i.id}>{i.name} — {i.price} GEL</option>)}
        </select>
        <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <label>
          <input type="checkbox" checked={form.isInStock} onChange={e => setForm({ ...form, isInStock: e.target.checked })} /> In stock
        </label>
        <button type="submit">Add coffee</button>
      </form>

      <ul className={styles.list}>
        {coffees.map(c => (
          <li key={c.id}>
            <div>
              <strong>{c.title}</strong>
              <div>Price: {computePrice(c.ingredients)} GEL</div>
            </div>
            <div className={styles.actions}>
              <Link to={`/coffees/${c.id}`}>Edit</Link>
              <button onClick={() => onDelete(c.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
