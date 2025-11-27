const axios = require('axios')
const API_BASE = process.env.API_BASE || 'http://localhost:4000'

const User = {
  async me(){
    const r = await axios.get(`${API_BASE}/api/user/me`)
    return r.data
  }
}

module.exports = { User }
