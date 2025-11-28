import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export default async function CRMPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900">
          CRM del Estudio
        </h1>
        <p className="mt-4 text-gray-600">
          Usuario: {user.email}
        </p>
      </div>
    </main>
  )
}
