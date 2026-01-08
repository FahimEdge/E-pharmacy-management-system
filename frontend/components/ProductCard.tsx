'use client'

import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCart } from '@/contexts/CartContext'
import { FiShoppingCart } from 'react-icons/fi'

interface ProductCardProps {
  product: any
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter()
  const { addToCart, setIsOpen } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      slug: product.slug,
      specifications: product.specifications || {},
    })
  }

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation()
    // Add to cart and go directly to checkout
    addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      slug: product.slug,
      specifications: product.specifications || {},
    })
    setIsOpen(false) // Close sidecart if open
    router.push('/checkout')
  }

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden flex flex-col h-full">
      <div
        className="relative h-44 cursor-pointer flex-shrink-0"
        onClick={() => router.push(`/product/${product.slug || product._id}`)}
      >
        <Image
          src={product.image || 'https://via.placeholder.com/300x300'}
          alt={product.name}
          fill
          className="object-cover p-2"
        />
        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white text-xs font-bold">Out of Stock</span>
          </div>
        )}
      </div>
      <div className="p-2.5 flex flex-col flex-grow">
        <h3
          className="font-semibold text-lg mb-1 cursor-pointer hover:text-blue-600 line-clamp-2 leading-tight"
          onClick={() => router.push(`/product/${product.slug || product._id}`)}
        >
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2 leading-tight">{product.description}</p>
        <div className="flex items-center justify-between mb-2 mt-auto">
          <span className="text-xl font-bold text-green-600">৳{product.price}</span>
          {product.stock > 0 && (
            <span className="text-xs text-green-500">In Stock</span>
          )}
        </div>
        <div className="flex flex-row  gap-1">
          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-2 py-2 rounded text-xs transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-1"
          >
            <FiShoppingCart className="text-xs" />
            <span>Add to Cart</span>
          </button>
          <button
            onClick={handleBuyNow}
            disabled={product.stock <= 0}
            className="w-full bg-green-600 hover:bg-green-700 text-white px-2 py-2 rounded text-xs transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  )
}

