import './styles/App.css'
import React from 'react'
import Layout from './layout/Layout.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

function App() {
  return (
    <Layout>
      <AppRoutes />
    </Layout>
  )
}

export default App