'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/AdminLayout'
import { getBanners, createBanner, updateBanner, deleteBanner } from '@/lib/api'
import { useAuth } from '@/app/providers'
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi'
import toast from 'react-hot-toast'
import ConfirmModal from '@/components/ConfirmModal'

export default function AdminBanners() {
  const router = useRouter()
  const { user } = useAuth()
  const [banners, setBanners] = useState<any[]>([])
  
  // Separate form states for each banner type
  const [showHeroForm, setShowHeroForm] = useState(false)
  const [showDoubleForm, setShowDoubleForm] = useState(false)
  const [showSingleForm, setShowSingleForm] = useState(false)
  
  const [editingHero, setEditingHero] = useState<any>(null)
  const [editingDouble, setEditingDouble] = useState<any>(null)
  const [editingSingle, setEditingSingle] = useState<any>(null)
  
  const [heroFormData, setHeroFormData] = useState({
    title: '',
    subtitle: '',
    image: '',
    link: '',
  })
  
  const [doubleFormData, setDoubleFormData] = useState({
    title: '',
    image: '',
    link: '',
  })
  
  const [singleFormData, setSingleFormData] = useState({
    title: '',
    image: '',
    link: '',
  })
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [bannerToDelete, setBannerToDelete] = useState<any>(null)
  const [showReplaceModal, setShowReplaceModal] = useState(false)
  const [replaceCallback, setReplaceCallback] = useState<(() => void) | null>(null)

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/')
    } else if (user) {
      fetchBanners()
    }
  }, [user, router])

  const fetchBanners = async () => {
    try {
      const response = await getBanners()
      setBanners(response || [])
    } catch (error) {
      console.error('Error fetching banners:', error)
    }
  }

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const bannerData = {
        ...heroFormData,
        type: 'hero',
        position: 'single',
      }

      if (editingHero) {
        const bannerId = typeof editingHero._id === 'string' 
          ? editingHero._id 
          : editingHero._id?.toString() || editingHero._id
        if (!bannerId) {
          toast.error('Error: Banner ID is missing')
          return
        }
        const finalId = String(bannerId)
        console.log('Updating hero banner with ID:', finalId, 'Length:', finalId.length)
        if (finalId.length !== 24) {
          console.error('ERROR: Banner ID length is not 24!', finalId)
          toast.error(`Error: Invalid banner ID format. Expected 24 characters, got ${finalId.length}`)
          return
        }
        await updateBanner(finalId, bannerData)
        toast.success('Hero banner updated successfully!')
      } else {
        // Check if hero banner already exists
        const existingHero = getBannersByType('hero')[0]
        if (existingHero) {
          setReplaceCallback(() => async () => {
            // Update existing hero banner
            const bannerId = typeof existingHero._id === 'string' 
              ? existingHero._id 
              : existingHero._id?.toString() || existingHero._id
            await updateBanner(String(bannerId), bannerData)
            toast.success('Hero banner updated successfully!')
            fetchBanners()
            setShowHeroForm(false)
            setEditingHero(null)
            resetHeroForm()
          })
          setShowReplaceModal(true)
          return
        }
        await createBanner(bannerData)
        toast.success('Hero banner created successfully!')
      }
      fetchBanners()
      setShowHeroForm(false)
      setEditingHero(null)
      resetHeroForm()
    } catch (error: any) {
      console.error('Error saving hero banner:', error)
      toast.error(error.message || 'Failed to save hero banner')
    }
  }

  const handleDoubleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const bannerData = {
        ...doubleFormData,
        type: 'ad',
        position: 'double',
      }

      if (editingDouble) {
        const bannerId = typeof editingDouble._id === 'string' 
          ? editingDouble._id 
          : editingDouble._id?.toString() || editingDouble._id
        if (!bannerId) {
          toast.error('Error: Banner ID is missing')
          return
        }
        const finalId = String(bannerId)
        console.log('Updating double ad banner with ID:', finalId, 'Length:', finalId.length)
        if (finalId.length !== 24) {
          console.error('ERROR: Banner ID length is not 24!', finalId)
          toast.error(`Error: Invalid banner ID format. Expected 24 characters, got ${finalId.length}`)
          return
        }
        await updateBanner(finalId, bannerData)
        toast.success('Double ad banner updated successfully!')
      } else {
        await createBanner(bannerData)
        toast.success('Double ad banner created successfully!')
      }
      fetchBanners()
      setShowDoubleForm(false)
      setEditingDouble(null)
      resetDoubleForm()
    } catch (error: any) {
      console.error('Error saving double ad banner:', error)
      toast.error(error.message || 'Failed to save double ad banner')
    }
  }

  const handleSingleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const bannerData = {
        ...singleFormData,
        type: 'ad',
        position: 'single',
      }

      if (editingSingle) {
        const bannerId = typeof editingSingle._id === 'string' 
          ? editingSingle._id 
          : editingSingle._id?.toString() || editingSingle._id
        if (!bannerId) {
          toast.error('Error: Banner ID is missing')
          return
        }
        const finalId = String(bannerId)
        console.log('Updating single ad banner with ID:', finalId, 'Length:', finalId.length)
        if (finalId.length !== 24) {
          console.error('ERROR: Banner ID length is not 24!', finalId)
          toast.error(`Error: Invalid banner ID format. Expected 24 characters, got ${finalId.length}`)
          return
        }
        await updateBanner(finalId, bannerData)
        toast.success('Single ad banner updated successfully!')
      } else {
        await createBanner(bannerData)
        toast.success('Single ad banner created successfully!')
      }
      fetchBanners()
      setShowSingleForm(false)
      setEditingSingle(null)
      resetSingleForm()
    } catch (error: any) {
      console.error('Error saving single ad banner:', error)
      toast.error(error.message || 'Failed to save single ad banner')
    }
  }

  const resetHeroForm = () => {
    setHeroFormData({
      title: '',
      subtitle: '',
      image: '',
      link: '',
    })
  }

  const resetDoubleForm = () => {
    setDoubleFormData({
      title: '',
      image: '',
      link: '',
    })
  }

  const resetSingleForm = () => {
    setSingleFormData({
      title: '',
      image: '',
      link: '',
    })
  }

  const handleDelete = (id: any) => {
    setBannerToDelete(id)
    setShowDeleteModal(true)
  }

  const confirmDelete = async () => {
    if (!bannerToDelete) return

    try {
      const bannerId = typeof bannerToDelete === 'string' ? bannerToDelete : bannerToDelete?.toString() || bannerToDelete
      if (!bannerId) {
        toast.error('Error: Banner ID is missing')
        return
      }
      await deleteBanner(bannerId)
      toast.success('Banner deleted successfully!')
      fetchBanners()
      setBannerToDelete(null)
    } catch (error: any) {
      console.error('Error deleting banner:', error)
      toast.error(error.message || 'Failed to delete banner')
    }
  }

  const handleEditHero = (banner: any) => {
    setEditingHero(banner)
    setHeroFormData({
      title: banner.title || '',
      subtitle: banner.subtitle || '',
      image: banner.image || '',
      link: banner.link || '',
    })
    setShowHeroForm(true)
  }

  const handleEditDouble = (banner: any) => {
    setEditingDouble(banner)
    setDoubleFormData({
      title: banner.title || '',
      image: banner.image || '',
      link: banner.link || '',
    })
    setShowDoubleForm(true)
  }

  const handleEditSingle = (banner: any) => {
    setEditingSingle(banner)
    setSingleFormData({
      title: banner.title || '',
      image: banner.image || '',
      link: banner.link || '',
    })
    setShowSingleForm(true)
  }

  const handleAddHero = () => {
    const existingHero = getBannersByType('hero')[0]
    if (existingHero) {
      if (confirm('A hero banner already exists. Do you want to edit it?')) {
        handleEditHero(existingHero)
      }
    } else {
      setEditingHero(null)
      resetHeroForm()
      setShowHeroForm(true)
    }
  }

  const handleAddDouble = () => {
    setEditingDouble(null)
    resetDoubleForm()
    setShowDoubleForm(true)
  }

  const handleAddSingle = () => {
    setEditingSingle(null)
    resetSingleForm()
    setShowSingleForm(true)
  }

  const getBannersByType = (type: 'hero' | 'double' | 'single') => {
    if (type === 'hero') {
      return banners.filter(b => b.type === 'hero')
    } else if (type === 'double') {
      return banners.filter(b => b.type === 'ad' && b.position === 'double')
    } else {
      return banners.filter(b => b.type === 'ad' && b.position === 'single')
    }
  }

  if (!user || user.role !== 'admin') {
    return null
  }

  const heroBanners = getBannersByType('hero')
  const doubleBanners = getBannersByType('double')
  const singleBanners = getBannersByType('single')

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Manage Banners</h1>

      {/* Hero Banner Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Hero Banner</h2>
          <button
            onClick={handleAddHero}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center space-x-2"
            disabled={heroBanners.length > 0 && !editingHero}
          >
            <FiPlus />
            <span>{heroBanners.length > 0 ? 'Edit Hero Banner' : 'Add Hero Banner'}</span>
          </button>
        </div>
        {heroBanners.length > 0 && !showHeroForm && (
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              Only one hero banner is allowed. You can edit the existing one or replace it.
            </p>
          </div>
        )}
        {showHeroForm && (
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h3 className="font-semibold mb-4">{editingHero ? 'Edit Hero Banner' : 'Add Hero Banner'}</h3>
            <form onSubmit={handleHeroSubmit} className="space-y-4">
              <div>
                <label className="block font-semibold mb-2">Title</label>
                <input
                  type="text"
                  value={heroFormData.title}
                  onChange={(e) => setHeroFormData({ ...heroFormData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Subtitle</label>
                <input
                  type="text"
                  value={heroFormData.subtitle}
                  onChange={(e) => setHeroFormData({ ...heroFormData, subtitle: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Image URL</label>
                <input
                  type="url"
                  required
                  value={heroFormData.image}
                  onChange={(e) => setHeroFormData({ ...heroFormData, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Link (optional)</label>
                <input
                  type="url"
                  value={heroFormData.link}
                  onChange={(e) => setHeroFormData({ ...heroFormData, link: e.target.value })}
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
                    setShowHeroForm(false)
                    setEditingHero(null)
                    resetHeroForm()
                  }}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
        <div className="space-y-2">
          {heroBanners.map((banner) => (
            <div key={banner._id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center space-x-4">
                <img
                  src={banner.image || 'https://via.placeholder.com/100x50'}
                  alt={banner.title}
                  className="w-24 h-12 object-cover rounded"
                />
                <div>
                  <p className="font-semibold">{banner.title || 'No title'}</p>
                  <p className="text-sm text-gray-600">{banner.subtitle || 'No subtitle'}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditHero(banner)}
                  className="p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition"
                >
                  <FiEdit />
                </button>
                <button
                  onClick={() => handleDelete(banner._id)}
                  className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
          {heroBanners.length === 0 && !showHeroForm && (
            <p className="text-gray-500 text-center py-4">No hero banner added yet</p>
          )}
        </div>
      </div>

      {/* Double Ad Banner Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Double Ad Banners (Side by Side)</h2>
          <button
            onClick={handleAddDouble}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center space-x-2"
          >
            <FiPlus />
            <span>Add Double Ad</span>
          </button>
        </div>
        {showDoubleForm && (
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h3 className="font-semibold mb-4">{editingDouble ? 'Edit Double Ad Banner' : 'Add Double Ad Banner'}</h3>
            <form onSubmit={handleDoubleSubmit} className="space-y-4">
              <div>
                <label className="block font-semibold mb-2">Title</label>
                <input
                  type="text"
                  value={doubleFormData.title}
                  onChange={(e) => setDoubleFormData({ ...doubleFormData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Image URL</label>
                <input
                  type="url"
                  required
                  value={doubleFormData.image}
                  onChange={(e) => setDoubleFormData({ ...doubleFormData, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Link (optional)</label>
                <input
                  type="url"
                  value={doubleFormData.link}
                  onChange={(e) => setDoubleFormData({ ...doubleFormData, link: e.target.value })}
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
                    setShowDoubleForm(false)
                    setEditingDouble(null)
                    resetDoubleForm()
                  }}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {doubleBanners.map((banner) => (
            <div key={banner._id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center space-x-4">
                <img
                  src={banner.image || 'https://via.placeholder.com/100x50'}
                  alt={banner.title}
                  className="w-24 h-12 object-cover rounded"
                />
                <div>
                  <p className="font-semibold">{banner.title || 'No title'}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditDouble(banner)}
                  className="p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition"
                >
                  <FiEdit />
                </button>
                <button
                  onClick={() => handleDelete(banner._id)}
                  className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
          {doubleBanners.length === 0 && !showDoubleForm && (
            <p className="text-gray-500 text-center py-4 col-span-2">No double ad banners added yet</p>
          )}
        </div>
      </div>

      {/* Single Ad Banner Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Single Ad Banner</h2>
          <button
            onClick={handleAddSingle}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center space-x-2"
          >
            <FiPlus />
            <span>Add Single Ad</span>
          </button>
        </div>
        {showSingleForm && (
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h3 className="font-semibold mb-4">{editingSingle ? 'Edit Single Ad Banner' : 'Add Single Ad Banner'}</h3>
            <form onSubmit={handleSingleSubmit} className="space-y-4">
              <div>
                <label className="block font-semibold mb-2">Title</label>
                <input
                  type="text"
                  value={singleFormData.title}
                  onChange={(e) => setSingleFormData({ ...singleFormData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Image URL</label>
                <input
                  type="url"
                  required
                  value={singleFormData.image}
                  onChange={(e) => setSingleFormData({ ...singleFormData, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Link (optional)</label>
                <input
                  type="url"
                  value={singleFormData.link}
                  onChange={(e) => setSingleFormData({ ...singleFormData, link: e.target.value })}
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
                    setShowSingleForm(false)
                    setEditingSingle(null)
                    resetSingleForm()
                  }}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
        <div className="space-y-2">
          {singleBanners.map((banner) => (
            <div key={banner._id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center space-x-4">
                <img
                  src={banner.image || 'https://via.placeholder.com/100x50'}
                  alt={banner.title}
                  className="w-24 h-12 object-cover rounded"
                />
                <div>
                  <p className="font-semibold">{banner.title || 'No title'}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditSingle(banner)}
                  className="p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition"
                >
                  <FiEdit />
                </button>
                <button
                  onClick={() => handleDelete(banner._id)}
                  className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
          {singleBanners.length === 0 && !showSingleForm && (
            <p className="text-gray-500 text-center py-4">No single ad banner added yet</p>
          )}
        </div>
        </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false)
          setBannerToDelete(null)
        }}
        onConfirm={confirmDelete}
        title="Delete Banner"
        message="Are you sure you want to delete this banner?"
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />

      <ConfirmModal
        isOpen={showReplaceModal}
        onClose={() => {
          setShowReplaceModal(false)
          setReplaceCallback(null)
        }}
        onConfirm={() => {
          if (replaceCallback) {
            replaceCallback()
          }
          setShowReplaceModal(false)
          setReplaceCallback(null)
        }}
        title="Replace Banner"
        message="A hero banner already exists. Do you want to replace it?"
        confirmText="Replace"
        cancelText="Cancel"
        type="warning"
      />
    </AdminLayout>
  )
}
