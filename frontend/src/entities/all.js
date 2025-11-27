import axios from 'axios'
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export async function getEntityList(){
  try {
    const r = await axios.get(`${API_BASE}/api/entities`)
    return r.data
  } catch (error) {
    console.error('Error fetching entity list:', error)
    return []
  }
}

export async function getEntity(name){
  try {
    const r = await axios.get(`${API_BASE}/api/entities/${name}`)
    return r.data
  } catch (error) {
    console.error(`Error fetching entity ${name}:`, error)
    return null
  }
}

export default { getEntity, getEntityList }
