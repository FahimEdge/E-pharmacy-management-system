'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'
import { getOrders, updateOrderStatus } from '@/lib/api'
import { useAuth } from '@/app/providers'
import { FiEye, FiX } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function AdminOrders() {
  const router = useRouter()
  const { user } = useAuth()
  const [orders, setOrders] = useState<any[]>([])
  const [selectedOrder, setSelectedOrder] = useState<any>(null)
  const [showModal, setShowModal] = useState(false)
  const [statusFilter, setStatusFilter] = useState<string>('all')

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/')
    } else if (user) {
      fetchOrders()
    }
  }, [user, router])

  const fetchOrders = async () => {
    try {
      const response = await getOrders()
      setOrders(response || [])
    } catch (error) {
      console.error('Error fetching orders:', error)
    }
  }

  const handleStatusUpdate = async (orderId: any, newStatus: string) => {
    try {
      const id = typeof orderId === 'string' ? orderId : orderId?.toString() || orderId
      if (!id) {
        toast.error('Error: Order ID is missing')
        return
      }
      const finalId = String(id)
      console.log('Updating order with ID:', finalId, 'Length:', finalId.length) // Debug log
      if (finalId.length !== 24) {
        console.error('ERROR: Order ID length is not 24!', finalId)
        toast.error(`Error: Invalid order ID format. Expected 24 characters, got ${finalId.length}`)
        return
      }
      await updateOrderStatus(finalId, newStatus)
      toast.success(`Order status updated to ${newStatus}`)
      fetchOrders()
    } catch (error: any) {
      console.error('Error updating order:', error)
      toast.error(error.message || 'Failed to update order status')
    }
  }

  const handleViewOrder = (order: any) => {
    setSelectedOrder(order)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setSelectedOrder(null)
  }

  if (!user || user.role !== 'admin') {
    return null
  }

  const filteredOrders = statusFilter === 'all' 
    ? orders 
    : orders.filter((o: any) => o.status === statusFilter)

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Orders</h1>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="all">All Orders</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left text-xs font-semibold">Order #</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Customer</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Items</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Total</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Status</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Date</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order._id} className="border-t hover:bg-gray-50">
                  <td className="px-3 py-2 font-semibold text-xs">{order.orderNumber}</td>
                  <td className="px-3 py-2">
                    <div className="text-xs">
                      <div className="font-medium">{order.deliveryInfo?.name}</div>
                      <div className="text-gray-500 text-xs">{order.deliveryInfo?.email}</div>
                    </div>
                  </td>
                  <td className="px-3 py-2 text-xs">
                    {order.items?.length || 0} item(s)
                  </td>
                  <td className="px-3 py-2 font-semibold text-xs">৳{order.totalAmount?.toFixed(2)}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`px-2 py-0.5 rounded text-xs capitalize ${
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
                  <td className="px-3 py-2 text-xs">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex space-x-1">
                      <button
                        onClick={() => handleViewOrder(order)}
                        className="p-1.5 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition text-xs"
                        title="View Details"
                      >
                        <FiEye className="text-sm" />
                      </button>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                        className="px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-600"
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-4 py-3 flex justify-between items-center">
              <h2 className="text-lg font-bold">Order Details - {selectedOrder.orderNumber}</h2>
              <button
                onClick={closeModal}
                className="p-1.5 hover:bg-gray-100 rounded-full transition"
              >
                <FiX className="text-xl" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              {/* Order Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-600 mb-2 text-sm">Order Information</h3>
                  <p className="text-xs mb-1"><strong>Order Number:</strong> {selectedOrder.orderNumber}</p>
                  <p className="text-xs mb-1"><strong>Status:</strong> <span className="capitalize">{selectedOrder.status}</span></p>
                  <p className="text-xs mb-1"><strong>Date:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                  <p className="text-xs mb-1"><strong>Payment Method:</strong> {selectedOrder.paymentMethod || 'N/A'}</p>
                  {selectedOrder.cancellationNote && (
                    <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded">
                      <p className="text-xs font-semibold text-red-800 mb-1">Cancellation Note:</p>
                      <p className="text-xs text-red-700">{selectedOrder.cancellationNote}</p>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-600 mb-2 text-sm">Delivery Information</h3>
                  <p className="text-xs mb-1"><strong>Name:</strong> {selectedOrder.deliveryInfo?.name}</p>
                  <p className="text-xs mb-1"><strong>Email:</strong> {selectedOrder.deliveryInfo?.email}</p>
                  <p className="text-xs mb-1"><strong>Phone:</strong> {selectedOrder.deliveryInfo?.phone}</p>
                  <p className="text-xs mb-1"><strong>Address:</strong> {selectedOrder.deliveryInfo?.address}</p>
                  <p className="text-xs mb-1"><strong>City:</strong> {selectedOrder.deliveryInfo?.city}</p>
                  <p className="text-xs mb-1"><strong>Zip Code:</strong> {selectedOrder.deliveryInfo?.zipCode}</p>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h3 className="font-semibold text-gray-600 mb-3 text-sm">Order Items</h3>
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full text-xs">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-3 py-2 text-left">Product</th>
                        <th className="px-3 py-2 text-left">Qty</th>
                        <th className="px-3 py-2 text-left">Price</th>
                        <th className="px-3 py-2 text-left">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedOrder.items?.map((item: any, index: number) => (
                        <tr key={index} className="border-t">
                          <td className="px-3 py-2">
                            <div className="flex items-center space-x-2">
                              {item.image && (
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-12 h-12 object-cover rounded"
                                />
                              )}
                              <div>
                                <p className="font-semibold text-xs">{item.name}</p>
                                {item.specifications && (
                                  <p className="text-xs text-gray-600">
                                    {Object.entries(item.specifications).map(([key, value]) => (
                                      <span key={key}>{key}: {String(value)} </span>
                                    ))}
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-2">{item.quantity}</td>
                          <td className="px-3 py-2">৳{item.price?.toFixed(2)}</td>
                          <td className="px-3 py-2 font-semibold">
                            ৳{((item.price || 0) * (item.quantity || 0)).toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Order Total */}
              <div className="flex justify-end">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-lg font-bold">
                    Total: ৳{selectedOrder.totalAmount?.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
