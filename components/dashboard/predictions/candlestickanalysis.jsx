import React, { useState } from 'react'

export default function CandlestickAnalysis(){
  const [symbol, setSymbol] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)

  const onAnalyze = async () => {
    if(!symbol.trim()) return
    setLoading(true)
    try{
      const r = await fetch('/api/llm', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ prompt: `Analyze candlestick patterns for ${symbol}` }) })
      const json = await r.json()
      setAnalysis(json.result || json)
    }catch(e){ console.error(e) }
    setLoading(false)
  }

  return (
    <div style={{background:'#0b1221', padding:12, borderRadius:8}}>
      <h3 style={{margin:0}}>Candlestick Analysis</h3>
      <div style={{display:'flex', gap:8, marginTop:8}}>
        <input value={symbol} onChange={e=>setSymbol(e.target.value.toUpperCase())} placeholder='REL' style={{padding:8, flex:1}} />
        <button onClick={onAnalyze} disabled={loading} style={{padding:'8px 12px'}}>{loading ? 'Analyzing...' : 'Analyze'}</button>
      </div>
      {analysis && (
        <pre style={{whiteSpace:'pre-wrap', marginTop:12}}>{typeof analysis === 'string' ? analysis : JSON.stringify(analysis,null,2)}</pre>
      )}
    </div>
  )
}
 