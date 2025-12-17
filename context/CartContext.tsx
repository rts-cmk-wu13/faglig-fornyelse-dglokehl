"use client"
import React, { createContext, useContext, useState, useEffect } from 'react'

type CartItem = { id: number; title: string; price: number; quantity: number; thumbnail?: string }

const CartContext = createContext<any>(null)

export function CartProvider({ children }: { children: React.ReactNode }){
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    try{
      const raw = localStorage.getItem('cart')
      if(raw) setCart(JSON.parse(raw))
    }catch(e){}
  }, [])

  useEffect(() => {
    try{ localStorage.setItem('cart', JSON.stringify(cart)) }catch(e){}
  }, [cart])

  function addToCart(item: CartItem){
    setCart(prev => {
      const found = prev.find(i => i.id === item.id)
      if(found){
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i)
      }
      return [...prev, item]
    })
  }

  function updateQuantity(id: number, q: number){
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: q } : i).filter(i => i.quantity > 0))
  }

  function clear(){ setCart([]) }

  return <CartContext.Provider value={{ cart, addToCart, updateQuantity, clear }}>{children}</CartContext.Provider>
}

export function useCart(){
  const ctx = useContext(CartContext)
  if(!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
