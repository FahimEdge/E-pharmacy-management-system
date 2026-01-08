'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Footer from '@/components/Footer'
import { getCurrentUser, updateProfile, getOrders, cancelOrder } from '@/lib/api'
import { useAuth } from '@/app/providers'
import { FiUser, FiPackage, FiEdit2, FiSave, FiX, FiXCircle } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function UserDashboard() {
  const router = useRouter()
  const { user: authUser, login: authLogin } = useAuth()
  const [user, setUser] = useState<any>(null)
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [selectedOrderForCancel, setSelectedOrderForCancel] = useState<any>(null)
  const [cancellationNote, setCancellationNote] = useState('')
  const [cancelling, setCancelling] = useState(false)

  useEffect(() => {
    if (!authUser) {
      router.push('/login?redirect=/dashboard')
    } else if (authUser.role === 'admin') {
      router.push('/admin/dashboard')
    } else {
      fetchData()
    }
  }, [authUser, router])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [userResponse, ordersResponse] = await Promise.all([
        getCurrentUser(),
        getOrders(),
      ])
      setUser(userResponse.user)
      setOrders(ordersResponse || [])
      setFormData({
        name: userResponse.user.name || '',
        phone: userResponse.user.phone || '',
      })
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = () => {
    setEditing(true)
    setError('')
    setSuccess('')
  }

  const handleCancel = () => {
    setEditing(false)
    setFormData({
      name: user?.name || '',
      phone: user?.phone || '',
    })
    setError('')
    setSuccess('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    if (formData.phone.length !== 11) {
      setError('Phone number must be exactly 11 digits')
      setSaving(false)
      return
    }

    try {
      const response = await updateProfile(formData)
      setUser(response.user)
      authLogin(
        // Keep existing token, just update user data
        document.cookie.split('token=')[1]?.split(';')[0] || '',
        response.user
      )
      setEditing(false)
      toast.success('Profile updated successfully!')
      setSuccess('Profile updated successfully!')
      setTimeout(() => setSuccess(''), 3000)
    } catch (error: any) {
      const errorMsg = error.message || 'Failed to update profile'
      setError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setSaving(false)
    }
  }

  const handleCancelOrder = (order: any) => {
    setSelectedOrderForCancel(order)
    setShowCancelModal(true)
    setCancellationNote('')
  }

  const handleConfirmCancel = async () => {
    if (!selectedOrderForCancel) return

    setCancelling(true)
    setError('')
    try {
      await cancelOrder(selectedOrderForCancel._id, cancellationNote)
      toast.success('Order cancelled successfully!')
      setSuccess('Order cancelled successfully!')
      setShowCancelModal(false)
      setSelectedOrderForCancel(null)
      setCancellationNote('')
      fetchData() // Refresh orders
      setTimeout(() => setSuccess(''), 3000)
    } catch (error: any) {
      const errorMsg = error.message || 'Failed to cancel order'
      setError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setCancelling(false)
    }
  }

  if (!authUser || authUser.role === 'admin') {
    return null
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow container mx-auto px-4 py-12 text-center">
          <p>Loading...</p>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Dashboard</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold flex items-center space-x-2">
                  <FiUser />
                  <span>Profile Information</span>
                </h2>
                {!editing && (
                  <button
                    onClick={handleEdit}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                  >
                    <FiEdit2 />
                    <span>Edit Profile</span>
                  </button>
                )}
              </div>

              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                  {success}
                </div>
              )}

              {editing ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      value={user?.email || ''}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Email cannot be changed
                    </p>
                  </div>
                  <div>
                    <label className="block font-semibold mb-2">Phone Number (11 digits)</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '') // Remove non-digits
                        if (value.length <= 11) {
                          setFormData({ ...formData, phone: value })
                        }
                      }}
                      placeholder="01XXXXXXXXX"
                      minLength={11}
                      maxLength={11}
                      pattern="[0-9]{11}"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    <p className="text-sm text-gray-500 mt-1">Enter 11-digit Bangladesh phone number</p>
                  </div>
                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      <FiSave />
                      <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                    >
                      <FiX />
                      <span>Cancel</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                      Full Name
                    </label>
                    <p className="text-lg">{user?.name || 'Not set'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                      Email
                    </label>
                    <p className="text-lg">{user?.email || 'Not set'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                      Phone Number
                    </label>
                    <p className="text-lg">{user?.phone || 'Not set'}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Quick Stats</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-600">Total Orders</p>
                    <p className="text-2xl font-bold">{orders.length}</p>
                  </div>
                  <FiPackage className="text-3xl text-blue-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
              <FiPackage />
              <span>Order History</span>
            </h2>

            {orders.length === 0 ? (
              <div className="text-center py-12">
                <FiPackage className="text-5xl text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">No orders yet</p>
                <button
                  onClick={() => router.push('/shop')}
                  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-6 py-3 text-left">Order Number</th>
                      <th className="px-6 py-3 text-left">Date</th>
                      <th className="px-6 py-3 text-left">Items</th>
                      <th className="px-6 py-3 text-left">Total</th>
                      <th className="px-6 py-3 text-left">Status</th>
                      <th className="px-6 py-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id} className="border-t">
                        <td className="px-6 py-4 font-semibold">
                          {order.orderNumber}
                        </td>
                        <td className="px-6 py-4">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          {order.items?.length || 0} item(s)
                        </td>
                        <td className="px-6 py-4 font-semibold">
                          ৳{order.totalAmount?.toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              order.status === 'completed'
                                ? 'bg-green-100 text-green-800'
                                : order.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : order.status === 'processing'
                                ? 'bg-blue-100 text-blue-800'
                                : order.status === 'shipped'
                                ? 'bg-purple-100 text-purple-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-3">
                            <button
                              onClick={() =>
                                router.push(`/order-success?id=${order._id}`)
                              }
                              className="text-blue-600 hover:text-blue-800 font-semibold"
                            >
                              View Details
                            </button>
                            {order.status === 'pending' && (
                              <button
                                onClick={() => handleCancelOrder(order)}
                                className="text-red-600 hover:text-red-800 font-semibold flex items-center space-x-1"
                              >
                                <FiXCircle />
                                <span>Cancel</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Cancel Order Modal */}
      {showCancelModal && selectedOrderForCancel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Cancel Order</h2>
                <button
                  onClick={() => {
                    setShowCancelModal(false)
                    setSelectedOrderForCancel(null)
                    setCancellationNote('')
                  }}
                  className="p-1 hover:bg-gray-100 rounded-full transition"
                >
                  <FiX className="text-xl" />
                </button>
              </div>
              
              <p className="text-gray-600 mb-4">
                Are you sure you want to cancel order <strong>{selectedOrderForCancel.orderNumber}</strong>?
                This action cannot be undone.
              </p>

              <div className="mb-4">
                <label className="block font-semibold mb-2">
                  Cancellation Note (Optional)
                </label>
                <textarea
                  value={cancellationNote}
                  onChange={(e) => setCancellationNote(e.target.value)}
                  placeholder="Please provide a reason for cancellation..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                  {error}
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={handleConfirmCancel}
                  disabled={cancelling}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {cancelling ? 'Cancelling...' : 'Confirm Cancel'}
                </button>
                <button
                  onClick={() => {
                    setShowCancelModal(false)
                    setSelectedOrderForCancel(null)
                    setCancellationNote('')
                  }}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

