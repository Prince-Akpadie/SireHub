'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import {
  FaGlobe, FaShoppingCart, FaCog,
  FaTimes, FaBars, FaChevronDown,
  FaEnvelope
} from 'react-icons/fa'

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLLIElement | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMobileServicesOpen(false)
    setDesktopServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [mobileOpen])

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setDesktopServicesOpen(true)
  }
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setDesktopServicesOpen(false), 200)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDesktopServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const solutions = [
    {
      title: 'Business Websites',
      description: 'Credible, mobile-friendly sites that represent you online.',
      icon: <FaGlobe className="w-5 h-5 text-[#5BB8F0]" />,
      href: '/contact',
    },
    {
      title: 'E-Commerce',
      description: 'Online stores with cart, checkout, and payment integration.',
      icon: <FaShoppingCart className="w-5 h-5 text-[#5BB8F0]" />,
      href: '/contact',
    },
    {
      title: 'Custom Web Apps',
      description: 'Booking systems, dashboards, member portals.',
      icon: <FaCog className="w-5 h-5 text-[#5BB8F0]" />,
      href: '/contact',
    },
  ]

  const closeAllMenus = () => {
    setMobileOpen(false)
    setMobileServicesOpen(false)
    setDesktopServicesOpen(false)
    document.body.style.overflow = 'unset'
  }

  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen)
    if (!mobileOpen) setMobileServicesOpen(false)
  }

  // Light-blue active/hover states
  const linkClass = (href: string) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
      pathname === href
        ? 'text-[#5BB8F0] font-semibold bg-white/10'
        : 'text-white/85 hover:text-[#5BB8F0] hover:bg-white/10'
    }`

  return (
    <>
      {/* Desktop Header */}
      <header
        className={`w-full fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 hidden md:block ${
          scrolled
            ? 'bg-[#0A1A3F]/90 backdrop-blur-md shadow-lg border-b border-white/10'
            : 'bg-gradient-to-r from-[#0A1A3F] via-[#0D2358] to-[#0A1A3F] shadow-md'
        }`}
      >
        <div className="flex-between w-full max-w-7xl mx-auto px-6 py-4">
          <Link href="/" className="group shrink-0 flex items-center gap-3" onClick={closeAllMenus}>
            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white shadow-md ring-2 ring-[#5BB8F0]/40">
              <Image
                src="/logo.jpg"
                alt="SireHub"
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>
            <span className="font-display text-2xl font-bold text-white group-hover:text-[#5BB8F0] transition-all duration-300">
              SireHub
            </span>
          </Link>

          <nav className="flex-1 flex justify-center">
            <ul className="flex items-center gap-6">
              <li>
                <Link href="/about" className={linkClass('/about')}>About</Link>
              </li>
              <li>
                <Link href="/projects" className={linkClass('/projects')}>Our Work</Link>
              </li>
              
              {/* NEW BLOG LINK */}
              <li>
                <Link href="/blog" className={linkClass('/blog')}>Blog</Link>
              </li>

              {/* Services Dropdown */}
              <li
                className="relative"
                ref={dropdownRef}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                    desktopServicesOpen
                      ? 'text-[#5BB8F0] bg-white/10'
                      : 'text-white/85 hover:text-[#5BB8F0] hover:bg-white/10'
                  }`}
                >
                  <span>Services</span>
                  <FaChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      desktopServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {desktopServicesOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[400px] z-[9999]">
                    <div className="bg-[#0D2358]/95 backdrop-blur-md rounded-2xl shadow-2xl border border-[#5BB8F0]/20 overflow-hidden">
                      <div className="flex flex-col gap-1 p-4">
                        {solutions.map((solution) => (
                          <Link
                            key={solution.title}
                            href={solution.href}
                            onClick={() => setDesktopServicesOpen(false)}
                            className="group flex items-start gap-4 p-3 rounded-xl hover:bg-[#5BB8F0]/10 transition-all duration-200"
                          >
                            <div className="bg-[#5BB8F0]/10 p-2.5 rounded-xl group-hover:scale-110 transition-transform duration-200 shrink-0">
                              {solution.icon}
                            </div>
                            <div className="flex-1 text-left">
                              <h3 className="font-display font-bold text-white text-sm group-hover:text-[#5BB8F0] transition-colors">
                                {solution.title}
                              </h3>
                              <p className="text-xs text-white/60 mt-0.5">
                                {solution.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </li>

              <li>
                <Link href="/contact" className={linkClass('/contact')}>Contact</Link>
              </li>
            </ul>
          </nav>

          <Link href="/contact" className="shrink-0" onClick={closeAllMenus}>
            <button className="px-6 py-2.5 bg-gradient-to-r from-[#219BE4] to-[#5BB8F0] text-white rounded-sm font-medium hover:from-[#5BB8F0] hover:to-[#219BE4] transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-[#5BB8F0]/30 transform hover:-translate-y-0.5 cursor-pointer">
              Discuss Your Project
            </button>
          </Link>
        </div>
      </header>

      {/* Mobile Header */}
      <header
        className={`w-full fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 block md:hidden ${
          scrolled
            ? 'bg-[#0A1A3F]/90 backdrop-blur-md shadow-lg border-b border-white/10'
            : 'bg-gradient-to-r from-[#0A1A3F] via-[#0D2358] to-[#0A1A3F] shadow-md'
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="group shrink-0 flex items-center gap-2" onClick={closeAllMenus}>
            <div className="relative w-8 h-8 rounded-full overflow-hidden bg-white shadow-sm ring-1 ring-[#5BB8F0]/40">
              <Image
                src="/logo.jpg"
                alt="SireHub"
                fill
                className="object-cover"
                sizes="32px"
              />
            </div>
            <span className="font-display text-lg font-bold text-white group-hover:text-[#5BB8F0] transition-all duration-300">
              SireHub
            </span>
          </Link>

          <button
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
            className="p-2 rounded-lg bg-white/10 text-[#5BB8F0] hover:bg-white/20 transition-all duration-200 cursor-pointer"
          >
            {mobileOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            onClick={closeAllMenus}
          />
          <div
            className="fixed left-0 right-0 bottom-0 bg-[#0D2358] z-50 md:hidden overflow-y-auto border-t border-[#5BB8F0]/20"
            style={{ top: '57px' }}
          >
            <div className="flex flex-col h-full">
              <div className="flex-1 px-4 py-4">
                <nav className="flex flex-col space-y-1">
                  <Link href="/about" onClick={closeAllMenus} className={linkClass('/about')}>About</Link>
                  <Link href="/projects" onClick={closeAllMenus} className={linkClass('/projects')}>Our Work</Link>
                  
                  {/* NEW BLOG LINK (Mobile) */}
                  <Link href="/blog" onClick={closeAllMenus} className={linkClass('/blog')}>Blog</Link>

                  <div>
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
                        mobileServicesOpen
                          ? 'text-[#5BB8F0] bg-white/10'
                          : 'text-white/85 hover:text-[#5BB8F0] hover:bg-white/10'
                      }`}
                    >
                      <span>Services</span>
                      <FaChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="mt-2 space-y-1 ml-4">
                        {solutions.map((solution) => (
                          <Link
                            key={solution.title}
                            href={solution.href}
                            onClick={closeAllMenus}
                            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#5BB8F0]/10"
                          >
                            <div className="bg-[#5BB8F0]/10 p-2 rounded-lg">{solution.icon}</div>
                            <div>
                              <p className="font-medium text-white text-sm">{solution.title}</p>
                              <p className="text-xs text-white/60">{solution.description}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link href="/contact" onClick={closeAllMenus} className={linkClass('/contact')}>Contact</Link>
                </nav>
              </div>

              <div className="p-4 border-t border-[#5BB8F0]/20 bg-white/5">
                <Link href="/contact" onClick={closeAllMenus}>
                  <button className="w-full px-6 py-3 bg-gradient-to-r from-[#219BE4] to-[#5BB8F0] text-white rounded-lg font-medium hover:from-[#5BB8F0] hover:to-[#219BE4] transition-all duration-200 cursor-pointer text-sm">
                    <FaEnvelope className="inline mr-2" /> Discuss Your Project
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}

    </>
  )
}

export default Navbar