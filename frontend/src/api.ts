import axios from 'axios'
const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'
export const api = axios.create({ baseURL: BASE })

export const getIngredients = () => api.get('/ingredients')
export const getIngredient = (id: number | string) => api.get(`/ingredients/${id}`)
export const getCoffees = () => api.get('/coffees')
export const getCoffee = (id: number | string) => api.get(`/coffees/${id}`)

export const fetchExchangeRates = (base = 'GEL') => {
  const key = import.meta.env.VITE_EXCHANGE_API_KEY
  return axios.get(`https://v6.exchangerate-api.com/v6/${key}/latest/${base}`)
}
