// CRUD for the "Our house designs" section via MockLab.
// Resource fields: { id, img, fullname, description } – plus `category`, which the app adds itself
// (MockLab stores any extra field sent on write). Records without a category show under "garden".
//
// The URL can be overridden in .env with VITE_API_URL.
export const API_URL = (
  import.meta.env.VITE_API_URL || 'https://mocklab.kavsaracademy.tj/m/9ik29ey9735s/user'
).replace(/\/+$/, '')

const toApi = (house) => ({
  img: house.image,
  fullname: house.name,
  description: house.desc,
  category: house.category,
})

const fromApi = (r) => ({
  id: String(r.id),
  category: r.category === 'modular' ? 'modular' : 'garden',
  image: r.img ?? '',
  name: r.fullname ?? '',
  desc: r.description ?? '',
})

async function request(path = '', options = {}, retried = false) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
  })

  // MockLab allows 60 requests/minute per project – wait once and retry if we hit the limit.
  if (res.status === 429 && !retried) {
    const wait = Number(res.headers.get('Retry-After')) || 2
    await new Promise((r) => setTimeout(r, wait * 1000))
    return request(path, options, true)
  }
  if (!res.ok) throw new Error(`API ${res.status}`)
  return res.status === 204 ? null : res.json()
}

// READ – GET /user?limit=100 (plain array)
export async function getHouses() {
  const records = await request('?limit=100')
  return records.map(fromApi)
}

// CREATE – POST /user, server assigns the id (201)
export async function createHouse(data) {
  return fromApi(await request('', { method: 'POST', body: JSON.stringify(toApi(data)) }))
}

// UPDATE – PUT /user/:id replaces the whole record
export async function updateHouse(id, data) {
  return fromApi(await request(`/${id}`, { method: 'PUT', body: JSON.stringify(toApi(data)) }))
}

// DELETE – DELETE /user/:id (204, no body)
export async function deleteHouse(id) {
  await request(`/${id}`, { method: 'DELETE' })
}
