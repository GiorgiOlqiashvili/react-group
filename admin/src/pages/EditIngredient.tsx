import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ingredientsAPI } from '../api'
import styles from '../styles/Edit.module.css'

export default function EditIngredient() {
  const { id } = useParams()
  const nav = useNavigate()
  const [item, setItem] = useState<any | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!id) return
    ingredientsAPI.get(id).then(res => setItem(res.data))
  }, [id])

  if (!item) return <p>Loading...</p>

  async function onSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await ingredientsAPI.update(id!, { ...item, price: Number(item.price || 0) })
    setSaving(false)
    nav('/ingredients')
  }

  return (
    <div className={styles.page}>
      <h2>Edit Ingredient</h2>
      <form onSubmit={onSave} className={styles.form}>
        <input value={item.name} onChange={e => setItem({ ...item, name: e.target.value })} />
        <input value={item.price} onChange={e => setItem({ ...item, price: e.target.value })} />
        <textarea value={item.description || ''} onChange={e => setItem({ ...item, description: e.target.value })} />
        <label>
          <input type="checkbox" checked={!!item.isInStock} onChange={e => setItem({ ...item, isInStock: e.target.checked })} />
          In stock
        </label>
        <button disabled={saving} type="submit">Save</button>
      </form>
    </div>
  )
}
