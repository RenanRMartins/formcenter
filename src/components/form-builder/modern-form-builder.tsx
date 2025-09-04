'use client'

import { useState, useCallback } from 'react'
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { IForm, IFormField } from '@/core/interfaces/form.interface'
import { container } from '@/core/container/di-container'
import { IDragDropService } from '@/core/interfaces/drag-drop.interface'
import { ModernFieldPalette } from './modern-field-palette'
import { ModernFormCanvas } from './modern-form-canvas'
import { ModernFieldEditor } from './modern-field-editor'
import { ModernFormPreview } from './modern-form-preview'
import { Save, Eye, Settings, Palette, Layers, Zap } from 'lucide-react'

interface ModernFormBuilderProps {
  initialForm?: {
    title: string
    description?: string
    fields: IFormField[]
  }
  onSave: (form: { title: string; description?: string; fields: IFormField[] }) => void
  onCancel: () => void
}

const defaultFields: IFormField[] = [
  {
    id: 'text',
    type: 'text',
    label: 'Campo de Texto',
    placeholder: 'Digite aqui...',
    required: false,
  },
  {
    id: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'seu@email.com',
    required: false,
  },
  {
    id: 'number',
    type: 'number',
    label: 'Número',
    placeholder: '0',
    required: false,
  },
  {
    id: 'textarea',
    type: 'textarea',
    label: 'Área de Texto',
    placeholder: 'Digite aqui...',
    required: false,
  },
  {
    id: 'select',
    type: 'select',
    label: 'Seleção',
    placeholder: 'Escolha uma opção',
    required: false,
    options: ['Opção 1', 'Opção 2', 'Opção 3'],
  },
  {
    id: 'radio',
    type: 'radio',
    label: 'Escolha Única',
    required: false,
    options: ['Opção A', 'Opção B', 'Opção C'],
  },
  {
    id: 'checkbox',
    type: 'checkbox',
    label: 'Múltipla Escolha',
    required: false,
    options: ['Item 1', 'Item 2', 'Item 3'],
  },
]

export function ModernFormBuilder({ initialForm, onSave, onCancel }: ModernFormBuilderProps) {
  const [form, setForm] = useState<IForm>({
    title: initialForm?.title || '',
    description: initialForm?.description || '',
    fields: initialForm?.fields || [],
  })
  
  const [selectedField, setSelectedField] = useState<IFormField | null>(null)
  const [activeField, setActiveField] = useState<IFormField | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<'build' | 'preview' | 'settings'>('build')

  // Dependency Injection
  const dragDropService = container.get<IDragDropService>('dragDropService')

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const { active } = event
    const field = defaultFields.find(f => f.id === active.id)
    if (field) {
      setActiveField(field)
      dragDropService.handleDragStart(field)
    }
  }, [dragDropService])

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event
    setActiveField(null)

    if (!over) return

    const newField = dragDropService.handleDragEnd(active.id as string, over.id as string)
    if (newField) {
      setForm(prev => ({
        ...prev,
        fields: [...prev.fields, newField],
      }))
    }
  }, [dragDropService])

  const handleFieldUpdate = useCallback((updatedField: IFormField) => {
    setForm(prev => ({
      ...prev,
      fields: prev.fields.map(field =>
        field.id === updatedField.id ? updatedField : field
      ),
    }))
    setSelectedField(updatedField)
  }, [])

  const handleFieldDelete = useCallback((fieldId: string) => {
    setForm(prev => ({
      ...prev,
      fields: prev.fields.filter(field => field.id !== fieldId),
    }))
    if (selectedField?.id === fieldId) {
      setSelectedField(null)
    }
  }, [selectedField])

  const handleSave = async () => {
    if (!form.title.trim()) {
      alert('Por favor, insira um título para o formulário')
      return
    }

    setIsSaving(true)
    try {
      await onSave(form)
    } catch (error) {
      console.error('Erro ao salvar formulário:', error)
      alert('Erro ao salvar formulário')
    } finally {
      setIsSaving(false)
    }
  }

  const handleFormUpdate = (updates: Partial<IForm>) => {
    setForm(prev => ({ ...prev, ...updates }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Layers className="w-4 h-4 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                  Form Builder
                </h1>
              </div>
              
              <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab('build')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeTab === 'build'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Palette className="w-4 h-4 mr-2 inline" />
                  Construir
                </button>
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeTab === 'preview'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Eye className="w-4 h-4 mr-2 inline" />
                  Preview
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    activeTab === 'settings'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Settings className="w-4 h-4 mr-2 inline" />
                  Configurações
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={onCancel}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving || !form.title.trim()}
                className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
              >
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[calc(100vh-200px)]">
            {/* Sidebar - Field Palette */}
            {activeTab === 'build' && (
              <div className="lg:col-span-3 order-1 lg:order-1">
                <ModernFieldPalette fields={defaultFields} />
              </div>
            )}

            {/* Main Content */}
            <div className={activeTab === 'build' ? 'lg:col-span-6 order-2 lg:order-2' : 'lg:col-span-12 order-1'}>
              {activeTab === 'build' && (
                <ModernFormCanvas
                  form={form}
                  onFieldSelect={setSelectedField}
                  onFieldDelete={handleFieldDelete}
                  selectedField={selectedField}
                />
              )}
              
              {activeTab === 'preview' && (
                <ModernFormPreview form={form} />
              )}
              
              {activeTab === 'settings' && (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-8 min-h-[600px]">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Configurações do Formulário</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Título do Formulário
                      </label>
                      <input
                        type="text"
                        value={form.title}
                        onChange={(e) => handleFormUpdate({ title: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="Digite o título do formulário"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Descrição
                      </label>
                      <textarea
                        value={form.description || ''}
                        onChange={(e) => handleFormUpdate({ description: e.target.value })}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="Descreva o propósito do formulário"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar - Field Editor */}
            {activeTab === 'build' && (
              <div className="lg:col-span-3 order-3 lg:order-3">
                <ModernFieldEditor
                  field={selectedField}
                  onFieldUpdate={handleFieldUpdate}
                />
              </div>
            )}
          </div>

          <DragOverlay>
            {activeField ? (
              <div className="bg-white rounded-lg shadow-2xl border-2 border-blue-500 p-4 transform rotate-3">
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium text-gray-900">{activeField.label}</span>
                </div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  )
}
