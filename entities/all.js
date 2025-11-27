const axios = require('axios')
const API_BASE = process.env.API_BASE || 'http://localhost:4000'

async function getEntityList(){
  const r = await axios.get(`${API_BASE}/api/entities`)
  return r.data
}

async function getEntity(name){
  const r = await axios.get(`${API_BASE}/api/entities/${name}`)
  return r.data
}

module.exports = { getEntityList, getEntity }
