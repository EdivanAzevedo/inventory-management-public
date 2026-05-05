import { http } from './http-client.js'
import { productApi } from './product-api.js'

export const stockApi = {
  recordEntry:    (data)       => http.post('/stock/entries', data).then(r => r.data),
  recordExit:     (data)       => http.post('/stock/exits',   data).then(r => r.data),
  cancelMovement: (id, reason) => http.post(`/stock/movements/${id}/cancel`, { reason }).then(r => r.data),
  transfer:       (data)       => http.post('/stock/transfers', data).then(r => r.data),
  getBalance:     (variantId)  => http.get(`/stock/balance/${variantId}`).then(r => r.data),
  getMovements:   (variantId)  => http.get(`/stock/movements/${variantId}`).then(r => r.data),
  getReport:      (params)     => http.get(`/stock/report?${new URLSearchParams(params)}`).then(r => r.data),

  async listVariants() {
    const products = await productApi.list()
    return products.flatMap(p =>
      (p.variants ?? []).map(v => ({
        id:    v.id,
        label: `${v.sku} — ${p.name}${v.color ? ' / ' + v.color : ''}${v.size ? ' / ' + v.size : ''}`,
        sku:   v.sku,
        unit:  v.unit,
        productName: p.name,
      }))
    )
  },
}
