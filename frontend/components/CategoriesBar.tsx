'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { getCategories } from '@/lib/api'

export default function CategoriesBar() {
  const [categories, setCategories] = useState<any[]>([])

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await getCategories()
      setCategories(response || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  return (
    <div className="bg-gray-100 border-b">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center space-x-6 overflow-x-auto">
          <Link
            href="/shop"
            className="whitespace-nowrap text-gray-700 hover:text-blue-600 font-medium transition"
          >
            All Products
          </Link>
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/shop?category=${category.name}`}
              className="whitespace-nowrap text-gray-700 hover:text-blue-600 font-medium transition"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

