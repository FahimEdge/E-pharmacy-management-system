'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FiShoppingBag, FiTruck, FiHeadphones, FiHeart } from 'react-icons/fi'
import { getBanners, getServices, getProducts } from '@/lib/api'
import ProductCard from './ProductCard'

export default function HomePage() {
  const router = useRouter()
  const [heroBanner, setHeroBanner] = useState<any>(null)
  const [adBanners, setAdBanners] = useState<any[]>([])
  const [services, setServices] = useState<any[]>([])
  const [newArrivals, setNewArrivals] = useState<any[]>([])
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([])

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Fetch banners
      const bannersRes = await getBanners()
      const banners = bannersRes || []
      const hero = banners.find((b: any) => b.type === 'hero')
      const ads = banners.filter((b: any) => b.type === 'ad')
      setHeroBanner(hero)
      setAdBanners(ads)

      // Fetch services
      const servicesRes = await getServices()
      setServices(servicesRes || [])

      // Fetch new arrivals (latest products)
      const newArrivalsRes = await getProducts({ limit: 8, sort: 'newest' })
      setNewArrivals(newArrivalsRes.products || [])

      // Fetch featured products
      const featuredRes = await getProducts({ featured: 'true', limit: 8 })
      setFeaturedProducts(featuredRes.products || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  const defaultServices = [
    { name: 'Online Ordering', icon: FiShoppingBag, description: 'Order medicines online' },
    { name: 'Medicine Sales', icon: FiHeart, description: 'Quality medicines' },
    { name: 'Home Delivery', icon: FiTruck, description: 'Fast delivery' },
    { name: 'Customer Support', icon: FiHeadphones, description: '24/7 support' },
  ]

  const displayServices = services.length > 0 ? services : defaultServices

  return (
    <div>
      {/* Hero Banner */}
      <section
        className="relative bg-cover bg-center h-[500px] flex items-center"
        style={{
          backgroundImage: heroBanner?.image
            ? `url(${heroBanner.image})`
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        }}
      >
        <div className="w-11/12 mx-auto px-4 z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold text-white mb-4">
              {heroBanner?.title || 'Welcome to PharmaCare'}
            </h1>
            <p className="text-xl text-white mb-8">
              {heroBanner?.subtitle || 'Your trusted online pharmacy for quality medicines'}
            </p>
            <button
              onClick={() => router.push('/shop')}
              className="bg-green-400  hover:bg-green-700 text-black uppercase px-8 py-3 rounded-lg text-md font-semibold transition"
            >
              Start Shopping
            </button>
          </div>
        </div>
        <div className="absolute inset-0 bg-black opacity-30"></div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="w-11/12 mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayServices.map((service, index) => {
              const Icon = typeof service.icon === 'string' ? defaultServices[index]?.icon : service.icon || defaultServices[index]?.icon
              return (
                <Link
                  key={index}
                  href="/shop"
                  className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition text-center cursor-pointer"
                >
                  {Icon && <Icon className="text-4xl text-green-600 mx-auto mb-4" />}
                  <h3 className="text-xl font-semibold mb-2">{service.name || service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-gray-200">
        <div className="w-11/12 mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">New Arrivals</h2>
            <Link
              href="/shop"
              className="text-green-600 hover:text-blue-800 font-semibold"
            >
              See More →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
            {newArrivals.slice(0, 4).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Ad Banners (Double) */}
      {adBanners.filter((b: any) => b.position === 'double').length >= 2 && (
        <section className="py-8 bg-white">
          <div className="w-11/12 mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {adBanners
                .filter((b: any) => b.position === 'double')
                .slice(0, 2)
                .map((banner: any, index: number) => (
                  <Link
                    key={index}
                    href={banner.link || '/shop'}
                    className="relative overflow-hidden rounded-lg hover:opacity-90 transition bg-gray-100"
                  >
                    <img
                      src={banner.image || 'https://via.placeholder.com/600x300'}
                      alt={banner.title}
                      className="w-full h-64 object-fill"
                    />
                  </Link>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="w-11/12 mx-auto px-4">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">Featured Products</h2>
              <Link
                href="/shop?featured=true"
                className="text-blue-600 hover:text-blue-800 font-semibold"
              >
                See More →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 4).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Single Ad Banner */}
      {adBanners.find((b: any) => b.position === 'single') && (
        <section className="py-8 bg-gray-50">
          <div className="w-11/12 mx-auto px-4">
            <Link
              href={adBanners.find((b: any) => b.position === 'single')?.link || '/shop'}
              className="block relative overflow-hidden rounded-lg hover:opacity-90 transition bg-gray-100"
            >
              <img
                src={
                  adBanners.find((b: any) => b.position === 'single')?.image ||
                  'https://via.placeholder.com/1200x300'
                }
                alt="Banner"
                className="w-full h-full object-fill"
              />
            </Link>
          </div>
        </section>
      )}

      {/* Shop With Us / Contact Form */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-green-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-emerald-200 rounded-full opacity-20 blur-3xl"></div>
        </div>
        
        <div className="w-11/12 mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            {/* Left Side - Title and Description */}
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
                Shop With Us
              </h2>
              <p className="text-md text-gray-600 leading-relaxed">
                Experience the convenience of online pharmacy shopping with PharmaCare. 
                Get quality medicines delivered right to your doorstep with our trusted 
                and reliable service.
              </p>
              <div className="space-y-4 pt-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Fast & Secure Delivery</h3>
                    <p className="text-gray-600 text-sm">Get your medicines delivered safely and on time</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">24/7 Customer Support</h3>
                    <p className="text-gray-600 text-sm">Our team is always ready to assist you</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Authentic Medicines</h3>
                    <p className="text-gray-600 text-sm">100% genuine products from verified suppliers</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Glassmorphic Form */}
            <div className="relative">
              <div className="backdrop-blur-xl bg-green-300 rounded-2xl shadow-2xl border border-white/20 p-8 md:p-10">
                <form className="space-y-5">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3.5 bg-white/60 backdrop-blur-sm border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder-gray-500 text-gray-800 transition-all"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-4 py-3.5 bg-white/60 backdrop-blur-sm border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder-gray-500 text-gray-800 transition-all"
                    />
                  </div>
                  <div>
                    <textarea
                      placeholder="Your Message"
                      rows={5}
                      className="w-full px-4 py-3.5 bg-white/60 backdrop-blur-sm border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder-gray-500 text-gray-800 resize-none transition-all"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-2 rounded-xl text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

