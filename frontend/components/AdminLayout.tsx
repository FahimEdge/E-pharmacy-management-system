'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { FiPackage, FiTag, FiImage, FiShoppingBag, FiLayout, FiUser } from 'react-icons/fi'

interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname()

  const menuItems = [
    {
      title: 'Dashboard',
      href: '/admin/dashboard',
      icon: FiLayout,
    },
    {
      title: 'Manage Users',
      href: '/admin/users',
      icon: FiUser,
    },
    {
      title: 'Manage Products',
      href: '/admin/products',
      icon: FiPackage,
    },
    {
      title: 'Manage Categories',
      href: '/admin/categories',
      icon: FiTag,
    },
    {
      title: 'Manage Banners',
      href: '/admin/banners',
      icon: FiImage,
    },
    {
      title: 'Manage Orders',
      href: '/admin/orders',
      icon: FiShoppingBag,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex relative">
        {/* Main Content Area (Left) */}
        <div className="flex-1 min-h-screen pr-64 lg:pr-64 md:pr-0">
          <div className="container mx-auto px-4 py-8 max-w-7xl">
            {children}
          </div>
        </div>

        {/* Sidebar (Right) - Fixed */}
        <div className="hidden lg:block w-64 bg-white border-l border-gray-200 shadow-lg fixed right-0 top-16 h-[calc(100vh-4rem)] overflow-y-auto z-10">
          <div className="p-4">
            <h2 className="text-lg font-bold mb-4 text-gray-800">Admin Panel</h2>
            <nav className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="text-xl" />
                    <span className="font-medium">{item.title}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Mobile Sidebar Toggle (Optional - can be added later) */}
        <div className="lg:hidden fixed bottom-4 right-4 z-20">
          <div className="bg-blue-600 text-white p-3 rounded-full shadow-lg">
            <span className="text-sm font-semibold">Menu</span>
          </div>
        </div>
      </div>
    </div>
  )
}

