'use client'

import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowLeft, Download, Eye, EyeOff } from 'lucide-react'
import { FormField } from '@/types/form'

interface Form {
  id: string
  title: string
  description: string | null
  fields: FormField[]
}

interface Response {
  id: string
  data: Record<string, string | number | boolean>
  createdAt: string
  ipAddress: string | null
  userAgent: string | null
}

export default function FormResponsesPage({ params }: { params: Promise<{ id: string }> }) {
  const { user, isLoaded } = useUser()
  const router = useRouter()
  const [form, setForm] = useState<Form | null>(null)
  const [responses, setResponses] = useState<Response[]>([])
  const [loading, setLoading] = useState(true)
  const [showSensitiveData, setShowSensitiveData] = useState(false)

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
        fetchResponses(id)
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
    }
  }

  const fetchResponses = async (id: string) => {
    try {
      const response = await fetch(`/api/forms/${id}/responses`)
      if (response.ok) {
        const data = await response.json()
        setResponses(data)
      }
    } catch (error) {
      console.error('Erro ao buscar respostas:', error)
    } finally {
      setLoading(false)
    }
  }

  const exportToCSV = () => {
    if (!form || !responses.length) return

    const headers = form.fields.map(field => field.label).join(',')
    const rows = responses.map(response => 
      form.fields.map(field => {
        const value = response.data[field.id] || ''
        return `"${String(value).replace(/"/g, '""')}"`
      }).join(',')
    )

    const csvContent = [headers, ...rows].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `${form.title}-respostas.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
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
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-6">
            <button
              onClick={() => router.back()}
              className="flex items-center text-indigo-600 hover:text-indigo-900 mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </button>
            
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{form.title}</h1>
                {form.description && (
                  <p className="text-gray-600 mt-1">{form.description}</p>
                )}
                <p className="text-sm text-gray-500 mt-2">
                  {responses.length} resposta{responses.length !== 1 ? 's' : ''}
                </p>
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowSensitiveData(!showSensitiveData)}
                  className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  {showSensitiveData ? (
                    <>
                      <EyeOff className="w-4 h-4 mr-2" />
                      Ocultar Dados Sensíveis
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4 mr-2" />
                      Mostrar Dados Sensíveis
                    </>
                  )}
                </button>
                
                <button
                  onClick={exportToCSV}
                  disabled={!responses.length}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Exportar CSV
                </button>
              </div>
            </div>
          </div>

          {responses.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma resposta ainda</h3>
              <p className="text-gray-500">As respostas aparecerão aqui quando alguém preencher seu formulário.</p>
            </div>
          ) : (
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {responses.map((response, index) => (
                  <li key={response.id} className="px-6 py-4">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-sm font-medium text-gray-900">
                        Resposta #{index + 1}
                      </h3>
                      <div className="text-xs text-gray-500">
                        {new Date(response.createdAt).toLocaleString('pt-BR')}
                      </div>
                    </div>
                    
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {form.fields.map((field) => (
                        <div key={field.id} className="text-sm">
                          <dt className="font-medium text-gray-900">{field.label}</dt>
                          <dd className="mt-1 text-gray-600">
                            {response.data[field.id] || '-'}
                          </dd>
                        </div>
                      ))}
                    </div>
                    
                    {showSensitiveData && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="grid gap-2 sm:grid-cols-2 text-xs text-gray-500">
                          <div>
                            <span className="font-medium">IP:</span> {response.ipAddress || 'N/A'}
                          </div>
                          <div>
                            <span className="font-medium">User Agent:</span> {response.userAgent || 'N/A'}
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}