import Link from 'next/link'
import Logo from '@/components/Logo'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12">
            <div className="flex justify-center mb-6">
              <Logo variant="full" size="xl" className="filter brightness-0 invert" />
            </div>
            <p className="text-xl md:text-2xl text-purple-200 mb-4">
              Plataforma CRM para Estudios de Tatuajes
            </p>
            <p className="text-lg text-purple-300">
              Gestiona tu estudio, citas y clientes en un solo lugar
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Tatuador Card */}
            <Link
              href="/login?role=artist"
              className="group relative bg-white/10 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-8 hover:bg-white/20 hover:border-purple-400/50 transition-all duration-300 hover:scale-105"
            >
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Soy Tatuador
                </h2>
                <p className="text-purple-200">
                  Accede a tu portafolio, agenda tus citas y gestiona tus clientes
                </p>
                <div className="pt-4">
                  <span className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-shadow">
                    Comenzar →
                  </span>
                </div>
              </div>
            </Link>

            {/* Estudio Card */}
            <Link
              href="/login?role=studio"
              className="group relative bg-white/10 backdrop-blur-sm border border-blue-400/30 rounded-2xl p-8 hover:bg-white/20 hover:border-blue-400/50 transition-all duration-300 hover:scale-105"
            >
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Soy Estudio
                </h2>
                <p className="text-blue-200">
                  Administra tu equipo, coordina citas y optimiza tu negocio
                </p>
                <div className="pt-4">
                  <span className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-shadow">
                    Comenzar →
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Footer */}
          <div className="mt-16 text-purple-300 text-sm">
            <p>¿Ya tienes cuenta? Los botones te llevarán al inicio de sesión</p>
          </div>
        </div>
      </div>
    </main>
  )
}
