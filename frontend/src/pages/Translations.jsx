import React, { useEffect, useState } from 'react'
import { getEntity } from '../entities/all'

export default function Translations(){
  const [data, setData] = useState(null)
  useEffect(()=>{
    getEntity('prediction').then(d=>setData(d)).catch(()=>{})
  },[])
  return (
    <div className="card">
      <h2>Translations</h2>
      <p>This page demonstrates fetching translation/prediction data from the backend entities.</p>
      <pre style={{whiteSpace:'pre-wrap'}}>{data ? JSON.stringify(data, null, 2) : 'Loading...'}</pre>
    </div>
  )
}
