"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiShoppingCart } from 'react-icons/fi'
import { useCart } from '../context/CartContext'

export default function Header(){
  const { cart } = useCart()
  const pathname = usePathname() || '/'

  const linkClass = (path: string) => {
    // root exact match, others startsWith
    if(path === '/') return pathname === '/' ? 'font-semibold' : ''
    return pathname.startsWith(path) ? 'font-semibold' : ''
  }

  return (
    <header className="bg-white shadow">
      <div className="container flex items-center justify-between py-4">
        <nav className="flex items-center gap-6">
          <Link href="/" className={linkClass('/')}>Website</Link>
          <Link href="/shop" className={linkClass('/shop') + ' text-gray-700'}>Shop</Link>
          <a className={linkClass('/placeholder1') + ' text-gray-600'}>Placeholder</a>
          <a className={linkClass('/placeholder2') + ' text-gray-600'}>Placeholder</a>
          <a className={linkClass('/placeholder3') + ' text-gray-600'}>Placeholder</a>
        </nav>

        <div className="flex-1 max-w-md mx-6">
          <input aria-label="Search" placeholder="Search" className="w-full border rounded px-3 py-2" />
        </div>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative">
            <FiShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">{cart.reduce((s, i) => s + i.quantity, 0)}</span>
            )}
          </Link>
          <button className="px-4 py-2 border rounded">Login</button>
        </div>
      </div>
    </header>
  )
}
