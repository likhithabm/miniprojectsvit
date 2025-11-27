const axios = require('axios')

const API_BASE = process.env.API_BASE || 'http://localhost:4000'

async function InvokeLLM(payload){
  const resp = await axios.post(`${API_BASE}/api/llm`, payload)
  return resp.data
}

module.exports = { InvokeLLM }
