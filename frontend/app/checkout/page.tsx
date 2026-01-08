'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Footer from '@/components/Footer'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/app/providers'
import { createOrder, processPayment, getCurrentUser } from '@/lib/api'
import Image from 'next/image'
import { FiShoppingBag, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const router = useRouter()
  const { cartItems, getTotal, clearCart, updateQuantity, removeFromCart } = useCart()
  const { user } = useAuth()
  const [deliveryInfo, setDeliveryInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    zipCode: '',
  })
  const [deliveryLocation, setDeliveryLocation] = useState<'inside' | 'outside'>('inside')
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [loading, setLoading] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  // Delivery charges in BDT (৳)
  const deliveryChargeBDT = deliveryLocation === 'inside' ? 60 : 120
  const subtotal = getTotal()
  const grandTotal = subtotal + deliveryChargeBDT

  useEffect(() => {
    if (!user) {
      router.push('/login?redirect=/checkout')
      return
    }
    // Only redirect to cart if cart is empty AND we haven't just placed an order
    if (cartItems.length === 0 && !orderPlaced) {
      router.push('/cart')
      return
    }
    // Fetch user data to get phone number
    if (user) {
      fetchUserData()
    }
  }, [user, cartItems, router, orderPlaced])

  const fetchUserData = async () => {
    try {
      const response = await getCurrentUser()
      const userData = response.user
      setDeliveryInfo((prev) => ({
        ...prev,
        name: userData.name || prev.name,
        email: userData.email || prev.email,
        phone: userData.phone || prev.phone,
      }))
    } catch (error) {
      console.error('Error fetching user data:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setLoading(true)
    try {
      // Create order
      const orderData = {
        items: cartItems.map((item) => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          specifications: item.specifications || {},
        })),
        deliveryInfo: {
          ...deliveryInfo,
          deliveryLocation,
          deliveryCharge: deliveryChargeBDT,
        },
        paymentMethod,
        totalAmount: grandTotal,
        subtotal,
        deliveryCharge: deliveryChargeBDT,
      }

      const orderResponse = await createOrder(orderData)
      
      if (!orderResponse || !orderResponse._id) {
        throw new Error('Failed to create order - invalid response')
      }

      const orderId = orderResponse._id.toString()

      // Process payment
      await processPayment({
        paymentMethod,
        amount: grandTotal,
        orderId,
      })

      // Set order placed flag to prevent redirect to cart
      setOrderPlaced(true)
      
      toast.success('Order placed successfully!')
      
      // Navigate to success page immediately
      router.push(`/order-success?id=${orderId}`)
      
      // Clear cart after a brief delay to ensure navigation completes
      // This prevents the useEffect from redirecting to cart
      setTimeout(() => {
        clearCart()
      }, 500)
    } catch (error: any) {
      console.error('Error placing order:', error)
      toast.error(error.message || 'Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!user || (cartItems.length === 0 && !orderPlaced)) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Products */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4">Order Items</h2>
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
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-gray-600">
                          ৳{item.price.toFixed(2)} each
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="p-1 border border-gray-300 rounded hover:bg-gray-200"
                          >
                            <FiMinus className="text-xs" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="p-1 border border-gray-300 rounded hover:bg-gray-200"
                          >
                            <FiPlus className="text-xs" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold mb-2">৳{(item.price * item.quantity).toFixed(2)}</p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded transition"
                          title="Remove item"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t mt-4 pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>৳{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charge:</span>
                    <span>৳{deliveryChargeBDT}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>Total:</span>
                    <span className="text-green-600">৳{grandTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4">Delivery Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block font-semibold mb-2">Delivery Location</label>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-600 transition">
                        <input
                          type="radio"
                          name="deliveryLocation"
                          value="inside"
                          checked={deliveryLocation === 'inside'}
                          onChange={(e) => setDeliveryLocation(e.target.value as 'inside' | 'outside')}
                          className="w-5 h-5"
                        />
                        <div>
                          <p className="font-semibold">Inside Dhaka</p>
                          <p className="text-sm text-gray-600">Delivery Charge: ৳60</p>
                        </div>
                      </label>
                      <label className="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-600 transition">
                        <input
                          type="radio"
                          name="deliveryLocation"
                          value="outside"
                          checked={deliveryLocation === 'outside'}
                          onChange={(e) => setDeliveryLocation(e.target.value as 'inside' | 'outside')}
                          className="w-5 h-5"
                        />
                        <div>
                          <p className="font-semibold">Outside Dhaka</p>
                          <p className="text-sm text-gray-600">Delivery Charge: ৳120</p>
                        </div>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={deliveryInfo.name}
                      onChange={(e) =>
                        setDeliveryInfo({ ...deliveryInfo, name: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={deliveryInfo.email}
                      onChange={(e) =>
                        setDeliveryInfo({ ...deliveryInfo, email: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-2">Phone (11 digits)</label>
                    <input
                      type="tel"
                      required
                      value={deliveryInfo.phone}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '') // Remove non-digits
                        if (value.length <= 11) {
                          setDeliveryInfo({ ...deliveryInfo, phone: value })
                        }
                      }}
                      placeholder="01XXXXXXXXX"
                      minLength={11}
                      maxLength={11}
                      pattern="[0-9]{11}"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-2">Address</label>
                    <textarea
                      required
                      value={deliveryInfo.address}
                      onChange={(e) =>
                        setDeliveryInfo({ ...deliveryInfo, address: e.target.value })
                      }
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold mb-2">City</label>
                      <input
                        type="text"
                        required
                        value={deliveryInfo.city}
                        onChange={(e) =>
                          setDeliveryInfo({ ...deliveryInfo, city: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">Zip Code</label>
                      <input
                        type="text"
                        required
                        value={deliveryInfo.zipCode}
                        onChange={(e) =>
                          setDeliveryInfo({ ...deliveryInfo, zipCode: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4">Payment Method</h2>
                <div className="space-y-4">
                  <label className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-600 transition">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5"
                    />
                    <div>
                      <p className="font-semibold">Cash on Delivery</p>
                      <p className="text-sm text-gray-600">Pay when you receive</p>
                    </div>
                  </label>
                  <label className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-600 transition">
                    <input
                      type="radio"
                      name="payment"
                      value="online"
                      checked={paymentMethod === 'online'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5"
                    />
                    <div>
                      <p className="font-semibold">Online Payment</p>
                      <p className="text-sm text-gray-600">Pay with card (Demo)</p>
                    </div>
                  </label>
                </div>
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>৳{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery:</span>
                      <span>৳{deliveryChargeBDT}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2">
                      <span>Total:</span>
                      <span className="text-green-600">৳{grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {loading ? 'Processing...' : 'Place Order'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  )
}
