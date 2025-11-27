import axios from 'axios'
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export const User = {
  async me(){
    try {
      const r = await axios.get(`${API_BASE}/api/user/me`)
      return r.data
    } catch (error) {
      // Return null if user is not authenticated
      return null
    }
  }
}

export default User
