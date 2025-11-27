import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import News from './pages/News'
import Portfolio from './pages/Portfolio'
import Predictions from './pages/Predictions'
import Layout from './components/Layout'

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
      <Route path="/predictions" element={<Layout><Predictions /></Layout>} />
      <Route path="/portfolio" element={<Layout><Portfolio /></Layout>} />
      <Route path="/news" element={<Layout><News /></Layout>} />
    </Routes>
  )
}
