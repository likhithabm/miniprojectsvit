import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export async function InvokeLLM(payload){
  try {
    const res = await axios.post(`${API_BASE}/api/llm`, payload)
    return res.data
  } catch (error) {
    console.error('LLM API Error:', error)
    // Return a fallback response structure
    if (error.response?.data) {
      return error.response.data
    }
    throw error
  }
}

export default { InvokeLLM }
