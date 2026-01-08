'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import AdminLayout from '@/components/AdminLayout'
import { getProduct, createProduct, updateProduct, getCategories } from '@/lib/api'
import { useAuth } from '@/app/providers'
import toast from 'react-hot-toast'

export default function AdminProductEdit() {
  const router = useRouter()
  const params = useParams()
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    image: '',
    featured: false,
    specifications: {},
    slug: '',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [productId, setProductId] = useState<string | null>(null) // Store the actual product ID
  const [categories, setCategories] = useState<any[]>([])

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/')
    } else if (user) {
      fetchCategories()
      if (params.id !== 'new') {
        fetchProduct()
      } else {
        setLoading(false)
      }
    }
  }, [user, router, params.id])

  const fetchCategories = async () => {
    try {
      const response = await getCategories()
      setCategories(response || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const fetchProduct = async () => {
    try {
      console.log('Fetching product with params.id:', params.id, 'Type:', typeof params.id, 'Length:', String(params.id).length)
      const response = await getProduct(params.id as string)
      const product = response
      console.log('Fetched product response:', {
        _id: product._id,
        _idType: typeof product._id,
        _idString: String(product._id),
        _idLength: String(product._id).length,
        name: product.name
      })
      // Store the actual product ID from the response (not from URL)
      if (product._id) {
        const id = typeof product._id === 'string' ? product._id : String(product._id)
        setProductId(id)
        console.log('Stored product ID:', id, 'Length:', id.length, 'Matches params.id:', id === String(params.id)) // Debug log
        if (id.length !== 24) {
          console.error('WARNING: Product ID length is not 24!', id)
        }
      } else {
        console.error('ERROR: Product response has no _id field!', product)
      }
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price || '',
        category: product.category || '',
        stock: product.stock || '',
        image: product.image || '',
        featured: product.featured || false,
        specifications: product.specifications || {},
        slug: product.slug || '',
      })
    } catch (error) {
      console.error('Error fetching product:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
      }

      if (params.id === 'new') {
        await createProduct(data)
      } else {
        // Use the stored product ID from the fetched product, not from URL params
        const idToUse = productId || params.id
        if (!idToUse) {
          toast.error('Error: Product ID is missing')
          return
        }
        const finalId = typeof idToUse === 'string' ? idToUse : String(idToUse)
        console.log('Updating product with ID:', finalId, 'Length:', finalId.length) // Debug log
        if (finalId.length !== 24) {
          console.error('ERROR: Product ID length is not 24!', finalId)
          toast.error(`Error: Invalid product ID format. Expected 24 characters, got ${finalId.length}`)
          return
        }
        await updateProduct(finalId, data)
        toast.success('Product updated successfully!')
      } else {
        await createProduct(data)
        toast.success('Product created successfully!')
      }

      router.push('/admin/products')
    } catch (error: any) {
      console.error('Error saving product:', error)
      toast.error(error.message || 'Failed to save product')
    } finally {
      setSaving(false)
    }
  }

  if (!user || user.role !== 'admin' || loading) {
    return null
  }

  return (
    <AdminLayout>
      <Link
        href="/admin/products"
        className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
      >
        ← Back to Products
      </Link>
      <h1 className="text-3xl font-bold mb-8">
        {params.id === 'new' ? 'Add New Product' : 'Edit Product'}
      </h1>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
          <div>
            <label className="block font-semibold mb-2">Product Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Description</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-2">Price</label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block font-semibold mb-2">Stock</label>
              <input
                type="number"
                required
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-2">Category</label>
            <select
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category._id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Image URL</label>
            <input
              type="url"
              required
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Slug (URL-friendly name)</label>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-5 h-5"
              />
              <span className="font-semibold">Featured Product</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : 'Save Product'}
          </button>
        </form>
    </AdminLayout>
  )
}

