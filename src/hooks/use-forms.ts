'use client'

import { useState, useEffect } from 'react'
import { FormField } from '@/types/form'

interface Form {
  id: string
  title: string
  description?: string
  fields: FormField[]
  isPublished: boolean
  createdAt: string
  updatedAt: string
  userId: string
  _count: {
    responses: number
  }
}

export function useForms() {
  const [forms, setForms] = useState<Form[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchForms = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await fetch('/api/forms')
      if (response.ok) {
        const data = await response.json()
        setForms(data)
      } else {
        setError('Erro ao carregar formulários')
      }
    } catch {
      setError('Erro ao carregar formulários')
    } finally {
      setIsLoading(false)
    }
  }

  const createForm = async (formData: { title: string; description?: string; fields: FormField[] }) => {
    try {
      const response = await fetch('/api/forms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const newForm = await response.json()
        setForms(prev => [newForm, ...prev])
        return newForm
      } else {
        const error = await response.json()
        throw new Error(error.message || 'Erro ao criar formulário')
      }
    } catch (err) {
      throw err
    }
  }

  const updateForm = async (formId: string, formData: Partial<Form>) => {
    try {
      const response = await fetch(`/api/forms/${formId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const updatedForm = await response.json()
        setForms(prev => prev.map(form => 
          form.id === formId ? { ...form, ...updatedForm } : form
        ))
        return updatedForm
      } else {
        const error = await response.json()
        throw new Error(error.message || 'Erro ao atualizar formulário')
      }
    } catch (err) {
      throw err
    }
  }

  const deleteForm = async (formId: string) => {
    try {
      const response = await fetch(`/api/forms/${formId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setForms(prev => prev.filter(form => form.id !== formId))
      } else {
        const error = await response.json()
        throw new Error(error.message || 'Erro ao deletar formulário')
      }
    } catch (err) {
      throw err
    }
  }

  const togglePublish = async (formId: string, isPublished: boolean) => {
    return updateForm(formId, { isPublished: !isPublished })
  }

  useEffect(() => {
    fetchForms()
  }, [])

  return {
    forms,
    isLoading,
    error,
    fetchForms,
    createForm,
    updateForm,
    deleteForm,
    togglePublish,
  }
}
