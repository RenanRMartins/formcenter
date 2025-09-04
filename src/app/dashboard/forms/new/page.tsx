'use client'

import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ModernFormBuilder } from '@/components/form-builder/modern-form-builder'
import { FormField } from '@/types/form'

export default function NewFormPage() {
  const { user, isLoaded } = useUser()
  const router = useRouter()
  const [, setIsSaving] = useState(false)

  useEffect(() => {
    if (isLoaded && !user) {
      router.push('/sign-in')
    }
  }, [isLoaded, user, router])

  const handleSave = async (form: { title: string; description?: string; fields: FormField[] }) => {
    setIsSaving(true)
    try {
      const response = await fetch('/api/forms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          fields: form.fields,
        }),
      })

      if (response.ok) {
        const newForm = await response.json()
        router.push(`/dashboard/forms/${newForm.id}/edit`)
      }
    } catch (error) {
      console.error('Erro ao salvar formulário:', error)
    } finally {
      setIsSaving(false)
    }
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

    return (
    <ModernFormBuilder
      onSave={handleSave}
      onCancel={() => router.push('/dashboard')}
    />
  )
}