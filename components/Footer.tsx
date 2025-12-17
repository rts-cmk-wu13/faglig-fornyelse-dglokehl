"use client"
import { useState } from 'react'
import { z } from 'zod'

const newsletterSchema = z.object({ email: z.string().email() })

export default function Footer(){
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const res = newsletterSchema.safeParse({ email })
    if(!res.success) {
      setMsg('Please enter a valid email')
      return
    }
    setMsg('Thanks for subscribing!')
    setEmail('')
  }

  return (
    <footer className="bg-gray-100 mt-10 pt-8">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-6 pb-8">
        <div>
          <h3 className="font-semibold mb-2">Sign up for our newsletter</h3>
          <form onSubmit={submit} className="flex gap-2">
            <input value={email} onChange={e => setEmail(e.target.value)} className="border px-3 py-2 flex-1" placeholder="Email address" />
            <button className="bg-black text-white px-4">Sign up</button>
          </form>
          {msg && <p className="text-sm mt-2">{msg}</p>}
        </div>

        <div className="md:col-span-2 grid grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold">Menu</h4>
            <ul className="mt-2 space-y-1">
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Menu</h4>
            <ul className="mt-2 space-y-1">
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Menu</h4>
            <ul className="mt-2 space-y-1">
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="text-center text-sm py-4">© Webshop</div>
    </footer>
  )
}
