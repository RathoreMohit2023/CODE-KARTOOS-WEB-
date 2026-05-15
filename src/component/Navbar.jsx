import React, { useState, useEffect } from 'react'
import logo from '../assets/logo-new.png'

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact Us', href: '#contact' },
]

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [currentHash, setCurrentHash] = useState('#home')

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        const handleHashChange = () => setCurrentHash(window.location.hash || '#home')

        window.addEventListener('scroll', handleScroll)
        window.addEventListener('hashchange', handleHashChange)
        handleHashChange()

        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('hashchange', handleHashChange)
        }
    }, [])

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'shadow-lg shadow-black/40' : ''
                }`}
            style={{ backgroundColor: '#0B1020' }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    <a href="#home" className="flex-shrink-0">
                        <img
                            src={logo}
                            alt="CodeKartoos Technologies"
                            className="h-12 md:h-14 w-auto object-contain"
                        />
                    </a>

                    <div className="hidden md:flex items-center gap-1 lg:gap-2">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className={`relative px-3 lg:px-4 py-2 text-sm font-medium transition-colors duration-200 group ${currentHash === link.href ? 'text-white' : 'text-gray-300 hover:text-white'
                                    }`}
                            >
                                {link.name}
                                <span
                                    className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full transition-transform duration-200 ${currentHash === link.href
                                            ? 'scale-x-100'
                                            : 'scale-x-0 group-hover:scale-x-100'
                                        }`}
                                    style={{ backgroundColor: '#0081FF' }}
                                />
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <a
                            href="#contact"
                            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-95"
                            style={{ backgroundColor: '#0066FF' }}
                        >
                            Get In Touch
                        </a>

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle menu"
                            className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg gap-1.5 transition-colors duration-200"
                            style={{ backgroundColor: isOpen ? '#1E293B' : 'transparent' }}
                        >
                            <span
                                className={`block h-0.5 w-6 rounded transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''
                                    }`}
                                style={{ backgroundColor: '#0081FF' }}
                            />
                            <span
                                className={`block h-0.5 w-6 rounded transition-all duration-300 ${isOpen ? 'opacity-0 scale-x-0' : ''
                                    }`}
                                style={{ backgroundColor: '#0081FF' }}
                            />
                            <span
                                className={`block h-0.5 w-6 rounded transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''
                                    }`}
                                style={{ backgroundColor: '#0081FF' }}
                            />
                        </button>
                    </div>
                </div>
            </div>

            <div
                className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                style={{ backgroundColor: '#111B27' }}
            >
                <div className="px-4 pt-2 pb-4 flex flex-col gap-1">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${currentHash === link.href
                                    ? 'text-white bg-white/5'
                                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <span
                                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                style={{ backgroundColor: currentHash === link.href ? '#0081FF' : '#1E293B' }}
                            />
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="#contact"
                        onClick={() => setIsOpen(false)}
                        className="mt-2 flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-95"
                        style={{ backgroundColor: '#0066FF' }}
                    >
                        Get In Touch
                    </a>
                </div>
            </div>

            <div
                className="h-px w-full"
                style={{ background: 'linear-gradient(90deg, transparent, #0081FF55, #0066FF55, transparent)' }}
            />
        </nav>
    )
}