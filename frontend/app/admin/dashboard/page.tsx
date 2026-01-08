'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'
import { getDashboardStats, getOrders } from '@/lib/api'
import { useAuth } from '@/app/providers'
import { FiUsers, FiPackage, FiDollarSign, FiAlertTriangle, FiTrendingUp } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
  const router = useRouter()
  const { user } = useAuth()
  const [stats, setStats] = useState<any>(null)
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/')
    } else if (user) {
      fetchData()
    }
  }, [user, router])

  const fetchData = async () => {
    try {
      const [statsResponse, ordersResponse] = await Promise.all([
        getDashboardStats(),
        getOrders(),
      ])
      setStats(statsResponse)
      setOrders(ordersResponse || [])
    } catch (error: any) {
      console.error('Error fetching stats:', error)
      if (error.message?.includes('Token') || error.message?.includes('401')) {
        toast.error('Session expired. Please login again.')
        window.location.href = '/login'
      }
    } finally {
      setLoading(false)
    }
  }

  // Calculate recent orders (last 7 days)
  const recentOrders = orders.filter((order: any) => {
    const orderDate = new Date(order.createdAt)
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    return orderDate >= sevenDaysAgo
  })

  // Calculate orders by status
  const ordersByStatus = {
    pending: orders.filter((o: any) => o.status === 'pending').length,
    processing: orders.filter((o: any) => o.status === 'processing').length,
    shipped: orders.filter((o: any) => o.status === 'shipped').length,
    completed: orders.filter((o: any) => o.status === 'completed').length,
    cancelled: orders.filter((o: any) => o.status === 'cancelled').length,
  }

  // Calculate sales by day (last 7 days)
  const salesByDay = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    const dayOrders = orders.filter((order: any) => {
      const orderDate = new Date(order.createdAt)
      return orderDate.toDateString() === date.toDateString()
    })
    const daySales = dayOrders.reduce((sum: number, order: any) => sum + (order.totalAmount || 0), 0)
    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      sales: daySales,
    }
  })

  const maxSales = Math.max(...salesByDay.map((d) => d.sales), 1)

  if (!user || user.role !== 'admin') {
    return null
  }

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <div className="bg-white p-3 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs">Total Users</p>
              <p className="text-xl font-bold">{stats?.totalUsers || 0}</p>
            </div>
            <FiUsers className="text-2xl text-blue-600" />
          </div>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs">Total Products</p>
              <p className="text-xl font-bold">{stats?.totalProducts || 0}</p>
            </div>
            <FiPackage className="text-2xl text-green-600" />
          </div>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs">Total Sales</p>
              <p className="text-xl font-bold">৳{stats?.totalSales?.toFixed(2) || '0.00'}</p>
            </div>
            <FiDollarSign className="text-2xl text-yellow-600" />
          </div>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs">Total Orders</p>
              <p className="text-xl font-bold">{stats?.totalOrders || 0}</p>
            </div>
            <FiPackage className="text-2xl text-purple-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Sales Chart */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-base font-bold mb-3 flex items-center space-x-2">
            <FiTrendingUp className="text-sm" />
            <span className="text-sm">Sales Trend (Last 7 Days)</span>
          </h2>
          <div className="h-48 flex items-end justify-between space-x-1">
            {salesByDay.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full bg-gray-200 rounded-t relative" style={{ height: '150px' }}>
                  <div
                    className="bg-blue-600 rounded-t w-full absolute bottom-0 transition-all"
                    style={{
                      height: `${(day.sales / maxSales) * 100}%`,
                      minHeight: day.sales > 0 ? '4px' : '0',
                    }}
                    title={`৳${day.sales.toFixed(2)}`}
                  ></div>
                </div>
                <p className="text-xs mt-1 text-gray-600">{day.day}</p>
                <p className="text-xs font-semibold">৳{day.sales.toFixed(0)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Orders by Status */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-base font-bold mb-3">Orders by Status</h2>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                <span className="text-sm">Pending</span>
              </div>
              <span className="font-bold text-sm">{ordersByStatus.pending}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span className="text-sm">Processing</span>
              </div>
              <span className="font-bold text-sm">{ordersByStatus.processing}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded"></div>
                <span className="text-sm">Shipped</span>
              </div>
              <span className="font-bold text-sm">{ordersByStatus.shipped}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-sm">Completed</span>
              </div>
              <span className="font-bold text-sm">{ordersByStatus.completed}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span className="text-sm">Cancelled</span>
              </div>
              <span className="font-bold text-sm">{ordersByStatus.cancelled}</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm">Recent Orders (7 days)</span>
              <span className="text-lg font-bold text-blue-600">{recentOrders.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Low Stock Alert */}
      {stats?.lowStockProducts && stats.lowStockProducts.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
          <div className="flex items-center space-x-2 mb-3">
            <FiAlertTriangle className="text-yellow-600 text-lg" />
            <h2 className="text-base font-bold text-yellow-800">Low Stock Alert</h2>
          </div>
          <div className="space-y-1">
            {stats.lowStockProducts.map((product: any) => (
              <div key={product._id} className="flex justify-between items-center text-sm">
                <span className="font-semibold">{product.name}</span>
                <span className="text-red-600">Stock: {product.stock}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
