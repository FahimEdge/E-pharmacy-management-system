'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { FiShoppingCart, FiSearch, FiUser, FiLogOut, FiMenu, FiX } from 'react-icons/fi'
import { useAuth } from '@/app/providers'
import { useCart } from '@/contexts/CartContext'
import { getCategories } from '@/lib/api'
import toast from 'react-hot-toast'
import ConfirmModal from './ConfirmModal'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { cartItems } = useCart()
  const router = useRouter()
  const pathname = usePathname()
  const [searchQuery, setSearchQuery] = useState('')
  const [categories, setCategories] = useState<any[]>([])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    // Close sidebar when route changes
    setSidebarOpen(false)
  }, [pathname])

  const fetchCategories = async () => {
    try {
      const response = await getCategories()
      setCategories(response || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery)}`)
      setMobileMenuOpen(false)
    }
  }

  const handleLogout = () => {
    setShowLogoutModal(true)
  }

  const confirmLogout = () => {
    logout()
    toast.success('Logged out successfully!')
    router.push('/')
    setSidebarOpen(false)
  }

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/shop', label: 'Shop' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <nav className="bg-green-600  text-white shadow-lg sticky top-0 z-50">
        <div className="md:w-11/12 mx-auto ">
          {/* Main Navbar */}
          <div className="flex items-center justify-between h-16">
            {/* Logo and Mobile Menu Button */}
            <div className="flex items-center space-x-4">
              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 hover:bg-blue-700 rounded-lg transition"
                aria-label="Toggle menu"
              >
                {sidebarOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
              </button>

              {/* Logo */}
              <Link href="/" className="text-2xl font-bold flex items-center">
                <span>PharmaCare</span>
              </Link>
            </div>

            {/* Desktop Search Bar */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 justify-end mx-8">
              <div className="relative w-8/12">
                <input
                  type="text"
                  placeholder="Search medicines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pl-10 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                />
                <FiSearch className="absolute left-3 top-3 text-gray-500" />
              </div>
            </form>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-gray-200 transition"
                >
                  {link.label}
                </Link>
              ))}

              {/* Cart Icon */}
              <Link href="/cart" className="relative hover:text-gray-200 transition">
                <FiShoppingCart className="text-2xl" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User/Auth */}
              {user ? (
                <div className="flex items-center space-x-4">
                  {user.role === 'admin' ? (
                    <Link
                      href="/admin/dashboard"
                      className="flex items-center space-x-2 hover:text-gray-200 transition"
                    >
                      <FiUser />
                      <span>Admin</span>
                    </Link>
                  ) : (
                    <Link
                      href="/dashboard"
                      className="flex items-center space-x-2 hover:text-gray-200 transition"
                    >
                      <FiUser />
                      <span>{user.name}</span>
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 hover:text-gray-200 transition"
                  >
                    <FiLogOut />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center space-x-2 hover:text-gray-200 transition"
                >
                  <FiUser />
                  <span>Login</span>
                </Link>
              )}
            </div>

            {/* Mobile Search and Cart */}
            <div className="flex lg:hidden items-center space-x-4">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 hover:bg-blue-700 rounded-lg transition"
                aria-label="Toggle search"
              >
                <FiSearch className="text-xl" />
              </button>
              <Link href="/cart" className="relative p-2 hover:bg-blue-700 rounded-lg transition">
                <FiShoppingCart className="text-xl" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile Search Bar */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-4">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search medicines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pl-10 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                />
                <FiSearch className="absolute left-3 top-3 text-gray-500" />
              </form>
            </div>
          )}
        </div>

        {/* Categories Bar - Desktop */}
        <div className="hidden md:block bg-gray-100 border-t border-gray-200">
          <div className="md:w-11/12 mx-auto px-4 py-3">
            <div className="flex items-center space-x-6 overflow-x-auto">
              
              {categories.map((category) => (
                <Link
                  key={category._id}
                  href={`/shop?category=${category.name}`}
                  className="whitespace-nowrap text-gray-700 hover:text-blue-600 font-medium transition"
                >
                  {category.name}
                </Link>
              ))}
              <Link
                href="/shop"
                className="whitespace-nowrap text-green-700 hover:text-blue-600 font-medium transition"
              >
                All Products
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>

          {/* Sidebar */}
          <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-2xl z-50 lg:hidden flex flex-col">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-4 border-b bg-blue-600 text-white">
              <Link href="/" className="text-xl font-bold">
                <span>PharmaCare</span>
              </Link>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 hover:bg-blue-700 rounded-lg transition"
              >
                <FiX className="text-xl" />
              </button>
            </div>

            {/* Sidebar Navigation */}
            <div className="flex-1 overflow-y-auto p-4">
              <nav className="space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition font-medium"
                    onClick={() => setSidebarOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Categories in Sidebar */}
                <div className="pt-4 border-t mt-4">
                  <p className="px-4 py-2 text-sm font-semibold text-gray-500 uppercase">Categories</p>
                 
                  {categories.map((category) => (
                    <Link
                      key={category._id}
                      href={`/shop?category=${category.name}`}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
                      onClick={() => setSidebarOpen(false)}
                    >
                      {category.name}
                    </Link>
                  ))}
                   <Link
                    href="/shop"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
                    onClick={() => setSidebarOpen(false)}
                  >
                    All Products
                  </Link>
                </div>
              </nav>
            </div>

            {/* Sidebar Footer - Auth */}
            <div className="border-t p-4 space-y-2">
              {user ? (
                <>
                  {user.role === 'admin' ? (
                    <Link
                      href="/admin/dashboard"
                      className="flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition font-medium"
                      onClick={() => setSidebarOpen(false)}
                    >
                      <FiUser />
                      <span>Admin Dashboard</span>
                    </Link>
                  ) : (
                    <Link
                      href="/dashboard"
                      className="flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition font-medium"
                      onClick={() => setSidebarOpen(false)}
                    >
                      <FiUser />
                      <span>{user.name}</span>
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition font-medium"
                  >
                    <FiLogOut />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center space-x-2 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition font-medium"
                  onClick={() => setSidebarOpen(false)}
                >
                  <FiUser />
                  <span>Login</span>
                </Link>
              )}
            </div>
          </div>
        </>
      )}

      {/* Mobile Categories Bar - Below Navbar */}
      <div className="md:hidden bg-gray-100 border-b">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center space-x-4 overflow-x-auto">
            <Link
              href="/shop"
              className="whitespace-nowrap text-sm text-gray-700 hover:text-blue-600 font-medium transition"
            >
              All
            </Link>
            {categories.map((category) => (
              <Link
                key={category._id}
                href={`/shop?category=${category.name}`}
                className="whitespace-nowrap text-sm text-gray-700 hover:text-blue-600 font-medium transition"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={confirmLogout}
        title="Confirm Logout"
        message="Are you sure you want to logout?"
        confirmText="Logout"
        cancelText="Cancel"
        type="warning"
      />
    </>
  )
}
