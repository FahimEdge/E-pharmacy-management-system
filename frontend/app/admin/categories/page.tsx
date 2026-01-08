'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'
import { getCategories, createCategory, updateCategory, deleteCategory } from '@/lib/api'
import { useAuth } from '@/app/providers'
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi'
import toast from 'react-hot-toast'
import ConfirmModal from '@/components/ConfirmModal'

export default function AdminCategories() {
  const router = useRouter()
  const { user } = useAuth()
  const [categories, setCategories] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingCategory, setEditingCategory] = useState<any>(null)
  const [formData, setFormData] = useState({ name: '' })
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [categoryToDelete, setCategoryToDelete] = useState<any>(null)

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/')
    } else if (user) {
      fetchCategories()
    }
  }, [user, router])

  const fetchCategories = async () => {
    try {
      const response = await getCategories()
      setCategories(response || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editingCategory) {
        const categoryId = typeof editingCategory._id === 'string' 
          ? editingCategory._id 
          : editingCategory._id?.toString() || editingCategory._id
        if (!categoryId) {
          toast.error('Error: Category ID is missing')
          return
        }
        const finalId = String(categoryId)
        console.log('Updating category with ID:', finalId, 'Length:', finalId.length) // Debug log
        if (finalId.length !== 24) {
          console.error('ERROR: Category ID length is not 24!', finalId)
          toast.error(`Error: Invalid category ID format. Expected 24 characters, got ${finalId.length}`)
          return
        }
        await updateCategory(finalId, formData)
        toast.success('Category updated successfully!')
      } else {
        await createCategory(formData)
        toast.success('Category created successfully!')
      }
      fetchCategories()
      setShowForm(false)
      setEditingCategory(null)
      setFormData({ name: '' })
    } catch (error: any) {
      console.error('Error saving category:', error)
      toast.error(error.message || 'Failed to save category')
    }
  }

  const handleDelete = (id: any) => {
    setCategoryToDelete(id)
    setShowDeleteModal(true)
  }

  const confirmDelete = async () => {
    if (!categoryToDelete) return

    try {
      const categoryId = typeof categoryToDelete === 'string' ? categoryToDelete : categoryToDelete?.toString() || categoryToDelete
      if (!categoryId) {
        toast.error('Error: Category ID is missing')
        return
      }
      await deleteCategory(categoryId)
      toast.success('Category deleted successfully!')
      fetchCategories()
      setCategoryToDelete(null)
    } catch (error: any) {
      console.error('Error deleting category:', error)
      toast.error(error.message || 'Failed to delete category')
    }
  }

  const handleEdit = (category: any) => {
    setEditingCategory(category)
    setFormData({ name: category.name })
    setShowForm(true)
  }

  if (!user || user.role !== 'admin') {
    return null
  }

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Categories</h1>
          <button
            onClick={() => {
              setShowForm(true)
              setEditingCategory(null)
              setFormData({ name: '' })
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center space-x-2"
          >
            <FiPlus />
            <span>Add Category</span>
          </button>
        </div>

        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-xl font-bold mb-4">
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-semibold mb-2">Category Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false)
                    setEditingCategory(null)
                    setFormData({ name: '' })
                  }}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category._id} className="border-t">
                  <td className="px-6 py-4 font-semibold">{category.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(category)}
                        className="p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition"
                      >
                        <FiEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(category._id)}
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
          setCategoryToDelete(null)
        }}
        onConfirm={confirmDelete}
        title="Delete Category"
        message="Are you sure you want to delete this category?"
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </AdminLayout>
  )
}
