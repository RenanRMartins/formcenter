'use client'

import { useState, useEffect } from 'react'
import { IFormField } from '@/core/interfaces/form.interface'
import { 
  Settings, 
  Type, 
  Mail, 
  Hash, 
  FileText, 
  ChevronDown, 
  Radio, 
  CheckSquare,
  Plus,
  Trash2,
  Palette
} from 'lucide-react'

interface ModernFieldEditorProps {
  field: IFormField | null
  onFieldUpdate: (field: IFormField) => void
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

export function ModernFieldEditor({ field, onFieldUpdate }: ModernFieldEditorProps) {
  const [editedField, setEditedField] = useState<IFormField | null>(null)
  const [newOption, setNewOption] = useState('')

  useEffect(() => {
    setEditedField(field)
  }, [field])

  if (!field || !editedField) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-6 h-fit">
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-gray-400 to-gray-500 rounded-lg flex items-center justify-center">
            <Settings className="w-4 h-4 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Editor</h3>
        </div>
        
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Palette className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-semibold text-gray-900 mb-2">
            Selecione um campo
          </h4>
          <p className="text-gray-600 text-sm">
            Clique em um campo no formulário para editá-lo
          </p>
        </div>
      </div>
    )
  }

  const Icon = fieldIcons[editedField.type]
  const colorClass = fieldColors[editedField.type]

  const handleUpdate = (updates: Partial<IFormField>) => {
    const updated = { ...editedField, ...updates }
    setEditedField(updated)
    onFieldUpdate(updated)
  }

  const handleAddOption = () => {
    if (newOption.trim() && editedField.options) {
      const updated = {
        ...editedField,
        options: [...editedField.options, newOption.trim()]
      }
      setEditedField(updated)
      onFieldUpdate(updated)
      setNewOption('')
    }
  }

  const handleRemoveOption = (index: number) => {
    if (editedField.options) {
      const updated = {
        ...editedField,
        options: editedField.options.filter((_, i) => i !== index)
      }
      setEditedField(updated)
      onFieldUpdate(updated)
    }
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-6 h-fit max-h-[calc(100vh-300px)] overflow-y-auto">
      <div className="flex items-center space-x-2 mb-6">
        <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${colorClass} flex items-center justify-center`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Editor</h3>
      </div>

      <div className="space-y-6">
        {/* Field Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de Campo
          </label>
          <div className="flex items-center space-x-2 px-3 py-2 bg-gray-50 rounded-lg">
            <Icon className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-900 capitalize">{editedField.type}</span>
          </div>
        </div>

        {/* Label */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rótulo
          </label>
          <input
            type="text"
            value={editedField.label}
            onChange={(e) => handleUpdate({ label: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Digite o rótulo do campo"
          />
        </div>

        {/* Placeholder */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Placeholder
          </label>
          <input
            type="text"
            value={editedField.placeholder || ''}
            onChange={(e) => handleUpdate({ placeholder: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Texto de exemplo"
          />
        </div>

        {/* Required */}
        <div className="flex items-center justify-between">
          <div>
            <label className="text-sm font-medium text-gray-700">
              Campo Obrigatório
            </label>
            <p className="text-xs text-gray-500">Usuário deve preencher este campo</p>
          </div>
          <button
            onClick={() => handleUpdate({ required: !editedField.required })}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              editedField.required ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                editedField.required ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Options for select, radio, checkbox */}
        {(editedField.type === 'select' || editedField.type === 'radio' || editedField.type === 'checkbox') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Opções
            </label>
            <div className="space-y-2">
              {editedField.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => {
                      const newOptions = [...(editedField.options || [])]
                      newOptions[index] = e.target.value
                      handleUpdate({ options: newOptions })
                    }}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                  />
                  <button
                    onClick={() => handleRemoveOption(index)}
                    className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newOption}
                  onChange={(e) => setNewOption(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddOption()}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                  placeholder="Nova opção"
                />
                <button
                  onClick={handleAddOption}
                  className="p-1.5 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Validation for number fields */}
        {editedField.type === 'number' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valor Mínimo
              </label>
              <input
                type="number"
                value={editedField.validation?.min || ''}
                onChange={(e) => handleUpdate({ 
                  validation: { 
                    ...editedField.validation, 
                    min: e.target.value ? Number(e.target.value) : undefined 
                  } 
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Ex: 0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valor Máximo
              </label>
              <input
                type="number"
                value={editedField.validation?.max || ''}
                onChange={(e) => handleUpdate({ 
                  validation: { 
                    ...editedField.validation, 
                    max: e.target.value ? Number(e.target.value) : undefined 
                  } 
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Ex: 100"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
