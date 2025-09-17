import React, { useEffect, useState } from 'react'
import API from './api'

export default function App(){
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({ sku: '', name: '', description: '', quantity: 0, price: 0 })

  const fetch = async ()=>{
    const res = await API.get('/products')
    setProducts(res.data)
  }
  useEffect(()=>{ fetch() }, [])

  const handleAdd = async (e)=>{
    e.preventDefault()
    const res = await API.post('/products', { ...form, quantity: Number(form.quantity), price: Number(form.price) })
    setProducts(prev => [res.data, ...prev])
  }

  return <div><h1>Inventory</h1></div>
}