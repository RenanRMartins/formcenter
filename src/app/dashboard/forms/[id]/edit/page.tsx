'use client'

import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ModernFormBuilder } from '@/components/form-builder/modern-form-builder'
import { FormField } from '@/types/form'

interface Form {
  id: string
  title: string
  description: string | null
  fields: FormField[]
}

export default function EditFormPage({ params }: { params: Promise<{ id: string }> }) {
  const { user, isLoaded } = useUser()
  const router = useRouter()
  const [form, setForm] = useState<Form | null>(null)
  const [loading, setLoading] = useState(true)
  const [, setIsSaving] = useState(false)

  useEffect(() => {
    if (isLoaded && !user) {
      router.push('/sign-in')
    }
  }, [isLoaded, user, router])

  useEffect(() => {
    const loadData = async () => {
      const { id } = await params
      if (id) {
        fetchForm(id)
      }
    }
    loadData()
  }, [])

  const fetchForm = async (id: string) => {
    try {
      const response = await fetch(`/api/forms/${id}`)
      if (response.ok) {
        const formData = await response.json()
        setForm(formData)
      } else {
        router.push('/dashboard')
      }
    } catch (error) {
      console.error('Erro ao buscar formulário:', error)
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (form: { title: string; description?: string; fields: FormField[] }) => {
    setIsSaving(true)
    try {
      const { id } = await params
      const response = await fetch(`/api/forms/${id}`, {
        method: 'PUT',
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
        const updatedForm = await response.json()
        setForm(updatedForm)
      }
    } catch (error) {
      console.error('Erro ao salvar formulário:', error)
    } finally {
      setIsSaving(false)
    }
  }

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (!form) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Formulário não encontrado</h2>
          <p className="text-gray-600 mt-2">O formulário que você está procurando não existe.</p>
        </div>
      </div>
    )
  }

    return (
    <ModernFormBuilder
      initialForm={{
        title: form.title,
        description: form.description || '',
        fields: form.fields
      }}
      onSave={handleSave}
      onCancel={() => router.push('/dashboard')}
    />
  )
}