import React, { useState, useEffect } from 'react'

export default function LiveChart({ stockData }){
  const [currentPrice, setCurrentPrice] = useState(stockData?.current_price || 0)

  useEffect(()=>{
    if(!stockData) return
    // simple simulation of price movement
    const id = setInterval(()=>{
      setCurrentPrice(p => Math.max(0, (p || stockData.current_price) + (Math.random() - 0.5) * 3))
    }, 2000)
    return () => clearInterval(id)
  }, [stockData])

  if(!stockData) return null

  return (
    <div style={{background:'#0b1221', padding:12, borderRadius:8}}>
      <div style={{display:'flex', justifyContent:'space-between'}}>
        <div>
          <h4 style={{margin:0}}>{stockData.symbol}</h4>
          <div style={{opacity:0.75}}>{stockData.company_name}</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontWeight:700}}>₹{currentPrice.toFixed(2)}</div>
          <div style={{opacity:0.75}}>LIVE</div>
        </div>
      </div>
      <div style={{height:120, marginTop:12, background:'#08121a', borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center'}}>Simple price chart</div>
    </div>
  )
 
 