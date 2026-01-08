'use client'

import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCart } from '@/contexts/CartContext'
import { FiX, FiMinus, FiPlus, FiShoppingCart, FiTrash2 } from 'react-icons/fi'

export default function SideCart() {
  const router = useRouter()
  const { cartItems, isOpen, setIsOpen, removeFromCart, updateQuantity, getTotal, clearCart } = useCart()

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Side Cart */}
      <div className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold flex items-center space-x-2">
            <FiShoppingCart />
            <span>Shopping Cart</span>
            {cartItems.length > 0 && (
              <span className="bg-blue-600 text-white text-sm px-2 py-1 rounded-full">
                {cartItems.length}
              </span>
            )}
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <FiShoppingCart className="text-5xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.productId} className="flex items-center space-x-4 bg-gray-50 p-4 rounded-lg">
                  <div className="relative w-20 h-20">
                    <Image
                      src={item.image || 'https://via.placeholder.com/100x100'}
                      alt={item.name}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm">{item.name}</h3>
                    <p className="text-green-600 font-bold">৳{item.price}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="p-1 border border-gray-300 rounded hover:bg-gray-200"
                      >
                        <FiMinus className="text-xs" />
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="p-1 border border-gray-300 rounded hover:bg-gray-200"
                      >
                        <FiPlus className="text-xs" />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t p-4 space-y-4">
            <div className="flex justify-between items-center border-t pt-2">
              <span className="font-bold text-xl">Subtotal:</span>
              <span className="font-bold text-xl text-green-600">৳{getTotal().toFixed(2)}</span>
            </div>
            <button
              onClick={() => {
                setIsOpen(false)
                router.push('/checkout')
              }}
              className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Checkout
            </button>
            <button
              onClick={() => {
                setIsOpen(false)
                router.push('/cart')
              }}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold transition"
            >
              View Cart
            </button>
          </div>
        )}
      </div>
    </>
  )
}

