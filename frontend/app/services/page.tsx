'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Footer from '@/components/Footer'
import { getServices } from '@/lib/api'
import { FiShoppingBag, FiTruck, FiHeadphones, FiHeart } from 'react-icons/fi'

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([])

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const response = await getServices()
      setServices(response || [])
    } catch (error) {
      console.error('Error fetching services:', error)
    }
  }

  const defaultServices = [
    {
      name: 'Online Ordering',
      icon: FiShoppingBag,
      description: 'Order medicines and healthcare products online with ease. Browse our extensive catalog and place orders 24/7.',
    },
    {
      name: 'Medicine Sales',
      icon: FiHeart,
      description: 'Quality medicines from trusted manufacturers. We ensure all products meet the highest standards.',
    },
    {
      name: 'Home Delivery',
      icon: FiTruck,
      description: 'Fast and reliable home delivery service. Get your medicines delivered right to your doorstep.',
    },
    {
      name: 'Customer Support',
      icon: FiHeadphones,
      description: '24/7 customer support to assist you with any queries or concerns about your orders.',
    },
  ]

  const displayServices = services.length > 0 ? services : defaultServices

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-12">Our Services</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayServices.map((service, index) => {
            const Icon =
              typeof service.icon === 'string'
                ? defaultServices[index]?.icon
                : service.icon || defaultServices[index]?.icon
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition"
              >
                {Icon && <Icon className="text-5xl text-green-600 mb-4" />}
                <h2 className="text-2xl font-bold mb-4">{service.name || service.title}</h2>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link
                  href="/shop"
                  className="text-blue-600 hover:text-blue-800 font-semibold"
                >
                  Shop Now →
                </Link>
              </div>
            )
          })}
        </div>
      </main>
      <Footer />
    </div>
  )
}

