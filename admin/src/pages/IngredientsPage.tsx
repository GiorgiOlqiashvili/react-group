import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from '../styles/Ingredients.module.css'
import { ingredientsAPI } from '../api'
import useFetch from '../hooks/useFetch'

type Ingredient = {
  id: number
  name: string
  price: number
  description?: string
  isInStock: boolean
}

export default function IngredientsPage() {
  const { data, loading } = useFetch<Ingredient[]>(() => ingredientsAPI.list())
  const [form, setForm] = useState({ name: '', price: '', description: '', isInStock: true })
  const [saving, setSaving] = useState(false)

  async function onAdd(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const payload = { ...form, price: Number(form.price || 0), isInStock: Boolean(form.isInStock) }
    await ingredientsAPI.create(payload)
    setSaving(false)
    window.location.reload()
  }

  async function onDelete(id: number) {
    if (!confirm('Delete ingredient?')) return
    await ingredientsAPI.remove(id)
    window.location.reload()
  }

  return (
    <div className={styles.page}>
      <h2>Ingredients</h2>

      <form className={styles.form} onSubmit={onAdd}>
        <input required placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input required placeholder="Price (GEL)" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <label className={styles.row}>
          <input type="checkbox" checked={form.isInStock} onChange={e => setForm({ ...form, isInStock: e.target.checked })} />
          In stock
        </label>
        <button disabled={saving} type="submit">Add</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <ul className={styles.list}>
          {data?.map(i => (
            <li key={i.id}>
              <div>
                <strong>{i.name}</strong> — {i.price} GEL
                <div>{i.description}</div>
              </div>
              <div className={styles.actions}>
                <Link to={`/ingredients/${i.id}`}>Edit</Link>
                <button onClick={() => onDelete(i.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
