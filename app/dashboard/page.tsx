import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import Header from '@/components/Header'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <>
      <Header userEmail={user.email} />
      <main className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900">
            Bienvenido Tatuador/Estudio
          </h1>
          <p className="mt-4 text-gray-600">
            Usuario: {user.email}
          </p>
        </div>
      </main>
    </>
  )
}
