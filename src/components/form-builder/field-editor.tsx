'use client'

import { useState, useEffect } from 'react'
import { FormField } from '@/types/form'
import { X, Plus, Trash2 } from 'lucide-react'

interface FieldEditorProps {
  field: FormField
  onUpdate: (field: FormField) => void
  onClose: () => void
}

export function FieldEditor({ field, onUpdate, onClose }: FieldEditorProps) {
  const [editedField, setEditedField] = useState<FormField>(field)

  useEffect(() => {
    setEditedField(field)
  }, [field])

  const handleUpdate = () => {
    onUpdate(editedField)
  }

  const handleOptionAdd = () => {
    setEditedField(prev => ({
      ...prev,
      options: [...(prev.options || []), 'Nova opção']
    }))
  }

  const handleOptionUpdate = (index: number, value: string) => {
    setEditedField(prev => ({
      ...prev,
      options: prev.options?.map((option, i) => i === index ? value : option)
    }))
  }

  const handleOptionDelete = (index: number) => {
    setEditedField(prev => ({
      ...prev,
      options: prev.options?.filter((_, i) => i !== index)
    }))
  }

  const hasOptions = ['select', 'radio', 'checkbox'].includes(editedField.type)

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            Configurações do Campo
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Label */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rótulo
          </label>
          <input
            type="text"
            value={editedField.label}
            onChange={(e) => setEditedField(prev => ({ ...prev, label: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Placeholder */}
        {['text', 'textarea', 'email', 'number', 'select'].includes(editedField.type) && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Placeholder
            </label>
            <input
              type="text"
              value={editedField.placeholder || ''}
              onChange={(e) => setEditedField(prev => ({ ...prev, placeholder: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        )}

        {/* Required */}
        <div>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={editedField.required}
              onChange={(e) => setEditedField(prev => ({ ...prev, required: e.target.checked }))}
              className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm font-medium text-gray-700">
              Campo obrigatório
            </span>
          </label>
        </div>

        {/* Options */}
        {hasOptions && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Opções
              </label>
              <button
                onClick={handleOptionAdd}
                className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-700 text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Adicionar</span>
              </button>
            </div>
            <div className="space-y-2">
              {editedField.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionUpdate(index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    onClick={() => handleOptionDelete(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Validation */}
        {['number'].includes(editedField.type) && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700">Validação</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Valor mínimo
                </label>
                <input
                  type="number"
                  value={editedField.validation?.min || ''}
                  onChange={(e) => setEditedField(prev => ({
                    ...prev,
                    validation: {
                      ...prev.validation,
                      min: e.target.value ? Number(e.target.value) : undefined
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Valor máximo
                </label>
                <input
                  type="number"
                  value={editedField.validation?.max || ''}
                  onChange={(e) => setEditedField(prev => ({
                    ...prev,
                    validation: {
                      ...prev.validation,
                      max: e.target.value ? Number(e.target.value) : undefined
                    }
                  }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleUpdate}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 font-medium"
        >
          Salvar Alterações
        </button>
      </div>
    </div>
  )
}
