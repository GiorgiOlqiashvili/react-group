import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { coffeesAPI, ingredientsAPI } from '../api'
import styles from '../styles/Edit.module.css'

export default function EditCoffee() {
  const { id } = useParams()
  const nav = useNavigate()
  const [coffee, setCoffee] = useState<any | null>(null)
  const [ingredients, setIngredients] = useState<any[]>([])

  useEffect(() => {
    if (!id) return
    Promise.all([coffeesAPI.get(id), ingredientsAPI.list()]).then(([cRes, iRes]) => {
      setCoffee(cRes.data)
      setIngredients(iRes.data)
    })
  }, [id])

  if (!coffee) return <p>Loading...</p>

  function computePrice() {
    const sum = (coffee.ingredients || []).reduce((acc: number, ingId: number) => {
      const ing = ingredients.find(i => i.id === ingId)
      return acc + (ing?.price || 0)
    }, 0)
    return (2 + sum).toFixed(2)
  }

  async function onSave(e: React.FormEvent) {
    e.preventDefault()
    await coffeesAPI.update(id!, { ...coffee, ingredients: coffee.ingredients.map(Number) })
    nav('/coffees')
  }

  return (
    <div className={styles.page}>
      <h2>Edit Coffee</h2>
      <form onSubmit={onSave} className={styles.form}>
        <input value={coffee.title} onChange={e => setCoffee({ ...coffee, title: e.target.value })} />
        <select multiple value={coffee.ingredients.map(String)} onChange={e => {
          const vals = Array.from(e.target.selectedOptions).map(o => Number(o.value))
          setCoffee({ ...coffee, ingredients: vals })
        }}>
          {ingredients.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
        </select>
        <textarea value={coffee.description || ''} onChange={e => setCoffee({ ...coffee, description: e.target.value })} />
        <label>
          <input type="checkbox" checked={!!coffee.isInStock} onChange={e => setCoffee({ ...coffee, isInStock: e.target.checked })} />
          In stock
        </label>

        <div>Computed price: {computePrice()} GEL</div>
        <button type="submit">Save</button>
      </form>
    </div>
  )
}
