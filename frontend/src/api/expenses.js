import { withAuth } from './client'

export const makeExpenseApi = (token) => {
  const authed = withAuth(token)
  return {
    list: () => authed.get('/expenses'),
    create: (payload) => authed.post('/expenses', payload),
    update: (id, payload) => authed.put(`/expenses/${id}`, payload),
    remove: (id) => authed.delete(`/expenses/${id}`),
    report: (params) => authed.get('/expenses/report', { params })
  }
}
