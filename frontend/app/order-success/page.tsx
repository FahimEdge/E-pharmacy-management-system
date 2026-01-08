'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Footer from '@/components/Footer'
import { getOrder } from '@/lib/api'
import { FiCheckCircle, FiShoppingBag, FiDownload, FiFileText } from 'react-icons/fi'
import Image from 'next/image'

export default function OrderSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const orderId = searchParams.get('id')
    if (orderId) {
      fetchOrder(orderId)
    }
  }, [searchParams])

  const fetchOrder = async (orderId: string) => {
    try {
      const response = await getOrder(orderId)
      setOrder(response)
    } catch (error) {
      console.error('Error fetching order:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateInvoice = () => {
    if (!order) return

    // Create invoice HTML
    const invoiceHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice - ${order.orderNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .header h1 { color: #2563eb; }
            .info-section { display: flex; justify-content: space-between; margin-bottom: 30px; }
            .info-box { flex: 1; }
            .info-box h3 { border-bottom: 2px solid #2563eb; padding-bottom: 5px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
            th { background-color: #2563eb; color: white; }
            .total-section { text-align: right; margin-top: 20px; }
            .total-row { font-size: 18px; font-weight: bold; padding: 10px 0; }
            .footer { margin-top: 40px; text-align: center; color: #666; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>PharmaCare</h1>
            <h2>INVOICE</h2>
          </div>
          
          <div class="info-section">
            <div class="info-box">
              <h3>Order Information</h3>
              <p><strong>Order Number:</strong> ${order.orderNumber}</p>
              <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
              <p><strong>Status:</strong> ${order.status}</p>
              <p><strong>Payment Method:</strong> ${order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</p>
            </div>
            <div class="info-box">
              <h3>Delivery Information</h3>
              <p><strong>Name:</strong> ${order.deliveryInfo?.name}</p>
              <p><strong>Email:</strong> ${order.deliveryInfo?.email}</p>
              <p><strong>Phone:</strong> ${order.deliveryInfo?.phone}</p>
              <p><strong>Address:</strong> ${order.deliveryInfo?.address}</p>
              <p><strong>City:</strong> ${order.deliveryInfo?.city}, ${order.deliveryInfo?.zipCode}</p>
              ${order.deliveryInfo?.deliveryLocation ? `<p><strong>Location:</strong> ${order.deliveryInfo.deliveryLocation === 'inside' ? 'Inside Dhaka' : 'Outside Dhaka'}</p>` : ''}
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${order.items?.map((item: any) => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.quantity}</td>
                  <td>৳{item.price?.toFixed(2)}</td>
                  <td>৳{((item.price || 0) * (item.quantity || 0)).toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="total-section">
            <div class="total-row">
              <span>Subtotal: ৳{(order.subtotal || order.totalAmount || 0).toFixed(2)}</span>
            </div>
            ${order.deliveryCharge ? `
              <div class="total-row">
                <span>Delivery Charge: ৳{order.deliveryCharge}</span>
              </div>
            ` : ''}
            <div class="total-row" style="font-size: 24px; color: #16a34a;">
              <span>Total: ৳{order.totalAmount?.toFixed(2)}</span>
            </div>
          </div>

          <div class="footer">
            <p>Thank you for your order!</p>
            <p>PharmaCare - Your trusted online pharmacy</p>
          </div>
        </body>
      </html>
    `

    // Open invoice in new window for printing
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(invoiceHTML)
      printWindow.document.close()
      printWindow.onload = () => {
        printWindow.print()
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Order not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <FiCheckCircle className="text-6xl text-green-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">Order Placed Successfully!</h1>
            <p className="text-gray-600 mb-8">
              Thank you for your order. We've received your order and will begin processing it right away.
            </p>
          </div>

          {order && (
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Order Details</h2>
                <button
                  onClick={generateInvoice}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  <FiDownload />
                  <span>Generate Invoice</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-semibold text-gray-600 mb-2">Order Information</h3>
                  <div className="space-y-1">
                    <p><strong>Order Number:</strong> {order.orderNumber}</p>
                    <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                    <p><strong>Status:</strong> <span className="capitalize text-green-600">{order.status}</span></p>
                    <p><strong>Payment Method:</strong> {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-600 mb-2">Delivery Information</h3>
                  <div className="space-y-1">
                    <p><strong>Name:</strong> {order.deliveryInfo?.name}</p>
                    <p><strong>Email:</strong> {order.deliveryInfo?.email}</p>
                    <p><strong>Phone:</strong> {order.deliveryInfo?.phone}</p>
                    <p><strong>Address:</strong> {order.deliveryInfo?.address}</p>
                    <p><strong>City:</strong> {order.deliveryInfo?.city}, {order.deliveryInfo?.zipCode}</p>
                    {order.deliveryInfo?.deliveryLocation && (
                      <p><strong>Location:</strong> {order.deliveryInfo.deliveryLocation === 'inside' ? 'Inside Dhaka' : 'Outside Dhaka'}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t pt-6 mb-6">
                <h3 className="font-semibold text-gray-600 mb-4">Order Items</h3>
                <div className="space-y-4">
                  {order.items?.map((item: any, index: number) => (
                    <div key={index} className="flex items-center space-x-4 bg-gray-50 p-4 rounded-lg">
                      {item.image && (
                        <div className="relative w-20 h-20">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover rounded-lg"
                          />
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="font-semibold">{item.name}</p>
                        {item.specifications && Object.keys(item.specifications).length > 0 && (
                          <p className="text-sm text-gray-600">
                            {Object.entries(item.specifications).map(([key, value]) => (
                              <span key={key}>{key}: {String(value)} </span>
                            ))}
                          </p>
                        )}
                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">৳{item.price?.toFixed(2)}</p>
                        <p className="text-sm text-gray-600">৳{((item.price || 0) * (item.quantity || 0)).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <div className="flex justify-end">
                  <div className="w-full md:w-64 space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>৳{(order.subtotal || order.totalAmount || 0).toFixed(2)}</span>
                    </div>
                    {order.deliveryCharge && (
                      <div className="flex justify-between">
                        <span>Delivery Charge:</span>
                        <span>৳{order.deliveryCharge}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-xl border-t pt-2">
                      <span>Total:</span>
                      <span className="text-green-600">৳{order.totalAmount?.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center space-x-2"
            >
              <FiShoppingBag />
              <span>View My Orders</span>
            </button>
            <button
              onClick={() => router.push('/shop')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => router.push('/')}
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Back to Home
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
