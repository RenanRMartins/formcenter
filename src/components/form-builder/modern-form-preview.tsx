'use client'

import { useState } from 'react'
import { IForm, IFormField } from '@/core/interfaces/form.interface'
import { 
  Eye, 
  Send, 
  CheckCircle, 
  AlertCircle,
  Type, 
  Mail, 
  Hash, 
  FileText, 
  ChevronDown, 
  Radio, 
  CheckSquare,
  Star
} from 'lucide-react'

interface ModernFormPreviewProps {
  form: IForm
}

const fieldIcons = {
  text: Type,
  email: Mail,
  number: Hash,
  textarea: FileText,
  select: ChevronDown,
  radio: Radio,
  checkbox: CheckSquare,
}

const fieldColors = {
  text: 'from-blue-500 to-blue-600',
  email: 'from-green-500 to-green-600',
  number: 'from-purple-500 to-purple-600',
  textarea: 'from-orange-500 to-orange-600',
  select: 'from-pink-500 to-pink-600',
  radio: 'from-indigo-500 to-indigo-600',
  checkbox: 'from-teal-500 to-teal-600',
}

export function ModernFormPreview({ form }: ModernFormPreviewProps) {
  const [formData, setFormData] = useState<Record<string, string | number | boolean | string[]>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (fieldId: string, value: string | number | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const renderField = (field: IFormField) => {
    const Icon = fieldIcons[field.type]
    const colorClass = fieldColors[field.type]

    return (
      <div key={field.id} className="space-y-2">
        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
          <span>{field.label}</span>
          {field.required && (
            <Star className="w-3 h-3 text-red-500 fill-current" />
          )}
        </label>
        
        <div className="relative">
          {field.type === 'text' && (
            <input
              type="text"
              value={String(formData[field.id] || '')}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
              placeholder={field.placeholder}
              required={field.required}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          )}
          
          {field.type === 'email' && (
            <input
              type="email"
              value={String(formData[field.id] || '')}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
              placeholder={field.placeholder}
              required={field.required}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          )}
          
          {field.type === 'number' && (
            <input
              type="number"
              value={Number(formData[field.id]) || ''}
              onChange={(e) => handleInputChange(field.id, Number(e.target.value))}
              placeholder={field.placeholder}
              required={field.required}
              min={field.validation?.min}
              max={field.validation?.max}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          )}
          
          {field.type === 'textarea' && (
            <textarea
              value={String(formData[field.id] || '')}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
              placeholder={field.placeholder}
              required={field.required}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            />
          )}
          
          {field.type === 'select' && (
            <select
              value={String(formData[field.id] || '')}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
              required={field.required}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">{field.placeholder}</option>
              {field.options?.map((option, index) => (
                <option key={index} value={option}>{option}</option>
              ))}
            </select>
          )}
          
          {field.type === 'radio' && (
            <div className="space-y-3">
              {field.options?.map((option, index) => (
                <label key={index} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name={field.id}
                    value={option}
                    checked={String(formData[field.id]) === option}
                    onChange={(e) => handleInputChange(field.id, e.target.value)}
                    required={field.required}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          )}
          
          {field.type === 'checkbox' && (
            <div className="space-y-3">
              {field.options?.map((option, index) => (
                <label key={index} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    value={option}
                    checked={Array.isArray(formData[field.id]) ? (formData[field.id] as string[]).includes(option) : false}
                    onChange={(e) => {
                      const currentValues = Array.isArray(formData[field.id]) ? (formData[field.id] as string[]) : []
                      const newValues = e.target.checked
                        ? [...currentValues, option]
                        : currentValues.filter((v: string) => v !== option)
                      handleInputChange(field.id, newValues)
                    }}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 rounded"
                  />
                  <span className="text-sm text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          )}
          
          {/* Field type indicator */}
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className={`w-6 h-6 rounded-md bg-gradient-to-r ${colorClass} flex items-center justify-center`}>
              <Icon className="w-3 h-3 text-white" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (isSubmitted) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Formulário Enviado!
          </h3>
          <p className="text-gray-600 mb-6">
            Obrigado por preencher o formulário. Suas respostas foram registradas.
          </p>
          <button
            onClick={() => {
              setIsSubmitted(false)
              setFormData({})
            }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
          >
            <Eye className="w-4 h-4 mr-2" />
            Nova Visualização
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 overflow-hidden min-h-[600px] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200/50 p-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-sm">
            <Eye className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Preview do Formulário
            </h2>
            <p className="text-sm text-gray-600">
              Como o formulário aparecerá para os usuários
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6 flex-1 flex flex-col">
        {form.fields.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum campo adicionado
            </h3>
            <p className="text-gray-600">
              Adicione campos ao formulário para visualizar o preview
            </p>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <div className="space-y-6 flex-1">
              {form.fields.map(renderField)}
            </div>
            
            <div className="pt-6 border-t border-gray-200 mt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Formulário
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
