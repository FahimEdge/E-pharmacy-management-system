import Cookies from 'js-cookie'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

// Helper function to get auth token
const getToken = () => Cookies.get('token')

// Helper function to ensure ID is a string
const ensureStringId = (id: any): string => {
  if (!id) {
    console.error('ensureStringId: ID is null or undefined')
    throw new Error('ID is required')
  }
  if (typeof id === 'string') {
    // Log if ID format looks suspicious
    if (id.length !== 24) {
      console.warn('ensureStringId: ID length is not 24:', id, 'Length:', id.length)
    }
    if (!/^[0-9a-fA-F]{24}$/.test(id) && id.length === 24) {
      console.warn('ensureStringId: ID does not match MongoDB ObjectId format:', id)
    }
    return id
  }
  if (id && typeof id === 'object') {
    // Handle MongoDB ObjectId objects
    if (id.toString && typeof id.toString === 'function') {
      const strId = id.toString()
      if (strId.length !== 24) {
        console.warn('ensureStringId: Converted ObjectId length is not 24:', strId, 'Length:', strId.length)
      }
      return strId
    }
    // Handle objects with _id property
    if (id._id) {
      return ensureStringId(id._id)
    }
  }
  const stringId = String(id)
  if (stringId === 'undefined' || stringId === 'null') {
    console.error('ensureStringId: Invalid ID string:', stringId)
    throw new Error('Invalid ID: ' + stringId)
  }
  if (stringId.length !== 24) {
    console.warn('ensureStringId: Stringified ID length is not 24:', stringId, 'Length:', stringId.length)
  }
  return stringId
}

// Helper function to make API requests
const request = async (endpoint: string, options: RequestInit = {}) => {
  const token = getToken()
  
  // Build headers
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }

  // Add authorization header if token exists
  if (token) {
    headers['Authorization'] = `Bearer ${token.trim()}`
  }

  // Prepare request options
  const requestOptions: RequestInit = {
    ...options,
    headers,
  }

  try {
    const fullUrl = `${API_URL}${endpoint}`
    // Extract ID from endpoint for detailed logging
    const idMatch = endpoint.match(/\/([a-f0-9]{24})(?:\/|$)/i)
    if (idMatch) {
      const extractedId = idMatch[1]
      console.log('API Request - Extracted ID from endpoint:', extractedId, 'Length:', extractedId.length)
      console.log('Full endpoint:', endpoint)
    }
    console.log('API Request URL:', fullUrl.substring(0, 100) + (fullUrl.length > 100 ? '...' : ''), '| Full length:', fullUrl.length, '| Method:', options.method || 'GET')
    const response = await fetch(fullUrl, requestOptions)

    if (!response.ok) {
      // Try to get error message from response
      let errorMessage = `Request failed with status ${response.status}`
      try {
        const errorData = await response.json()
        errorMessage = errorData.message || errorMessage
        console.error('API Error Response:', errorData) // Debug log
      } catch {
        // If response is not JSON, use status text
        errorMessage = response.statusText || errorMessage
      }
      throw new Error(errorMessage)
    }

    return response.json()
  } catch (error: any) {
    // Re-throw if it's already an Error with message
    if (error instanceof Error) {
      throw error
    }
    // Otherwise wrap in Error
    throw new Error(error.message || 'Request failed')
  }
}

// Auth
export const register = (data: any) => request('/auth/register', {
  method: 'POST',
  body: JSON.stringify(data),
})

export const login = (data: any) => request('/auth/login', {
  method: 'POST',
  body: JSON.stringify(data),
})

export const getCurrentUser = () => request('/auth/me')

export const updateProfile = (data: any) => request('/auth/profile', {
  method: 'PUT',
  body: JSON.stringify(data),
})

// Products
export const getProducts = async (params?: any) => {
  const queryString = params ? '?' + new URLSearchParams(params).toString() : ''
  return request(`/products${queryString}`)
}

export const getProduct = (id: string) => {
  const cleanId = ensureStringId(id)
  return request(`/products/${encodeURIComponent(cleanId)}`)
}

export const getProductBySlug = (slug: string) => request(`/products/slug/${slug}`)

// Categories
export const getCategories = () => request('/categories')

// Banners
export const getBanners = () => request('/banners')

// Services
export const getServices = () => request('/services')

// Orders
export const createOrder = (data: any) => request('/orders', {
  method: 'POST',
  body: JSON.stringify(data),
})

export const getOrders = () => request('/orders')

export const getOrder = (id: string) => request(`/orders/${id}`)

export const cancelOrder = (id: string, cancellationNote: string) => {
  const cleanId = ensureStringId(id)
  return request(`/orders/${encodeURIComponent(cleanId)}/cancel`, {
    method: 'POST',
    body: JSON.stringify({ cancellationNote }),
  })
}

// Payment
export const processPayment = (data: any) => request('/payment/process', {
  method: 'POST',
  body: JSON.stringify(data),
})

// Admin
export const getDashboardStats = () => request('/admin/dashboard')

// Admin - Products
export const createProduct = (data: any) => request('/products', {
  method: 'POST',
  body: JSON.stringify(data),
})

export const updateProduct = (id: string, data: any) => {
  const cleanId = ensureStringId(id)
  const endpoint = `/products/${encodeURIComponent(cleanId)}`
  console.log('updateProduct - Full ID:', cleanId, 'Length:', cleanId.length, 'Endpoint:', endpoint)
  return request(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export const deleteProduct = (id: string) => {
  const cleanId = ensureStringId(id)
  return request(`/products/${encodeURIComponent(cleanId)}`, {
    method: 'DELETE',
  })
}

// Admin - Categories
export const createCategory = (data: any) => request('/categories', {
  method: 'POST',
  body: JSON.stringify(data),
})

export const updateCategory = (id: string, data: any) => {
  const cleanId = ensureStringId(id)
  const endpoint = `/categories/${encodeURIComponent(cleanId)}`
  console.log('updateCategory - Full ID:', cleanId, 'Length:', cleanId.length, 'Endpoint:', endpoint)
  return request(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export const deleteCategory = (id: string) => {
  const cleanId = ensureStringId(id)
  return request(`/categories/${encodeURIComponent(cleanId)}`, {
    method: 'DELETE',
  })
}

// Admin - Banners
export const createBanner = (data: any) => request('/banners', {
  method: 'POST',
  body: JSON.stringify(data),
})

export const updateBanner = (id: string, data: any) => {
  const cleanId = ensureStringId(id)
  const endpoint = `/banners/${encodeURIComponent(cleanId)}`
  console.log('updateBanner - Full ID:', cleanId, 'Length:', cleanId.length, 'Endpoint:', endpoint)
  return request(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export const deleteBanner = (id: string) => {
  const cleanId = ensureStringId(id)
  return request(`/banners/${encodeURIComponent(cleanId)}`, {
    method: 'DELETE',
  })
}

// Admin - Orders
export const updateOrderStatus = (id: string, status: string) => {
  const cleanId = ensureStringId(id)
  const endpoint = `/orders/${encodeURIComponent(cleanId)}`
  console.log('updateOrderStatus - Full ID:', cleanId, 'Length:', cleanId.length, 'Endpoint:', endpoint)
  return request(endpoint, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  })
}

// Admin - Users
export const getUsers = () => request('/admin/users')

export const updateUser = (id: string, data: any) => {
  const cleanId = ensureStringId(id)
  const endpoint = `/admin/users/${encodeURIComponent(cleanId)}`
  console.log('updateUser - Full ID:', cleanId, 'Length:', cleanId.length, 'Endpoint:', endpoint)
  return request(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export const deleteUser = (id: string) => {
  const cleanId = ensureStringId(id)
  return request(`/admin/users/${encodeURIComponent(cleanId)}`, {
    method: 'DELETE',
  })
}

