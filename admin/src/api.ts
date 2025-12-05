import axios from 'axios'

const BASE = 'http://localhost:4000'
export const api = axios.create({ baseURL: BASE })

export const ingredientsAPI = {
  list: () => api.get('/ingredients'),
  get: (id: number | string) => api.get(`/ingredients/${id}`),
  create: (payload: any) => api.post('/ingredients', payload),
  update: (id: number | string, payload: any) => api.put(`/ingredients/${id}`, payload),
  remove: (id: number | string) => api.delete(`/ingredients/${id}`)
}

export const coffeesAPI = {
  list: () => api.get('/coffees'),
  get: (id: number | string) => api.get(`/coffees/${id}`),
  create: (payload: any) => api.post('/coffees', payload),
  update: (id: number | string, payload: any) => api.put(`/coffees/${id}`, payload),
  remove: (id: number | string) => api.delete(`/coffees/${id}`)
}
