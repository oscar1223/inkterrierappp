import { Suspense } from 'react'
import AuthForm from '@/components/AuthForm'

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Suspense fallback={<div className="text-center">Cargando...</div>}>
        <AuthForm />
      </Suspense>
    </main>
  )
}
