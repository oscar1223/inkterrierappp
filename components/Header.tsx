'use client'

import Link from 'next/link'
import Logo from './Logo'
import { usePathname } from 'next/navigation'

type HeaderProps = {
  userEmail?: string
  onLogout?: () => void
}

export default function Header({ userEmail, onLogout }: HeaderProps) {
  const pathname = usePathname()

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Logo variant="full" size="md" />
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            {pathname?.startsWith('/dashboard') && (
              <>
                <Link
                  href="/dashboard"
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    pathname === '/dashboard'
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  href="/dashboard/profile"
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    pathname === '/dashboard/profile'
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Perfil
                </Link>
              </>
            )}
            {pathname?.startsWith('/crm') && (
              <Link
                href="/crm"
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  pathname === '/crm'
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                CRM
              </Link>
            )}
          </nav>

          {/* User Menu */}
          {userEmail && (
            <div className="flex items-center space-x-4">
              <span className="hidden sm:block text-sm text-gray-700">
                {userEmail}
              </span>
              {onLogout && (
                <button
                  onClick={onLogout}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md"
                >
                  Cerrar Sesión
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

