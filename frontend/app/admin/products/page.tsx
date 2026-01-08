'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import AdminLayout from '@/components/AdminLayout'
import { getProducts, deleteProduct } from '@/lib/api'
import { useAuth } from '@/app/providers'
import { FiEdit, FiTrash2, FiPlus, FiAlertTriangle } from 'react-icons/fi'
import toast from 'react-hot-toast'
import ConfirmModal from '@/components/ConfirmModal'

export default function AdminProducts() {
  const router = useRouter()
  const { user } = useAuth()
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [productToDelete, setProductToDelete] = useState<any>(null)

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/')
    } else if (user) {
      fetchProducts()
    }
  }, [user, router])

  const fetchProducts = async () => {
    try {
      const response = await getProducts({ limit: 1000 })
      const productsList = response.products || []
      // Log product IDs to verify they're complete
      if (productsList.length > 0) {
        console.log('Fetched products - Sample IDs:', productsList.slice(0, 3).map(p => ({
          id: p._id,
          idType: typeof p._id,
          idString: String(p._id),
          length: String(p._id).length
        })))
      }
      setProducts(productsList)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = (id: any) => {
    setProductToDelete(id)
    setShowDeleteModal(true)
  }

  const confirmDelete = async () => {
    if (!productToDelete) return

    try {
      const productId = typeof productToDelete === 'string' ? productToDelete : productToDelete?.toString() || productToDelete
      if (!productId) {
        toast.error('Error: Product ID is missing')
        return
      }
      await deleteProduct(productId)
      toast.success('Product deleted successfully!')
      fetchProducts()
      setProductToDelete(null)
    } catch (error: any) {
      console.error('Error deleting product:', error)
      toast.error(error.message || 'Failed to delete product')
    }
  }

  if (!user || user.role !== 'admin') {
    return null
  }

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Products</h1>
          <Link
            href="/admin/products/new"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center space-x-2"
          >
            <FiPlus />
            <span>Add Product</span>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left">Image</th>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Category</th>
                <th className="px-6 py-3 text-left">Price</th>
                <th className="px-6 py-3 text-left">Stock</th>
                <th className="px-6 py-3 text-left">Featured</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-t">
                  <td className="px-6 py-4">
                    <img
                      src={product.image || 'https://via.placeholder.com/50x50'}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                  </td>
                  <td className="px-6 py-4 font-semibold">{product.name}</td>
                  <td className="px-6 py-4">{product.category}</td>
                  <td className="px-6 py-4">৳{product.price}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <span className={product.stock < 10 ? 'text-red-600 font-bold' : ''}>
                        {product.stock}
                      </span>
                      {product.stock < 10 && <FiAlertTriangle className="text-red-600" />}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {product.featured ? (
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded">Yes</span>
                    ) : (
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded">No</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <Link
                        href={`/admin/products/${product._id}`}
                        className="p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition"
                      >
                        <FiEdit />
                      </Link>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false)
          setProductToDelete(null)
        }}
        onConfirm={confirmDelete}
        title="Delete Product"
        message="Are you sure you want to delete this product?"
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </AdminLayout>
  )
}

