'use client'

import { useState, useCallback } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { FormField } from '@/types/form'
import { FieldPalette } from './field-palette'
import { FormCanvas } from './form-canvas'
import { FieldEditor } from './field-editor'

const defaultFields: FormField[] = [
  {
    id: 'text',
    type: 'text',
    label: 'Campo de Texto',
    placeholder: 'Digite aqui...',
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
    options: ['Opção 1', 'Opção 2', 'Opção 3'],
  },
  {
    id: 'checkbox',
    type: 'checkbox',
    label: 'Múltipla Escolha',
    required: false,
    options: ['Opção 1', 'Opção 2', 'Opção 3'],
  },
]

interface FormBuilderProps {
  initialForm?: {
    title: string
    description?: string
    fields: FormField[]
  }
  onSave: (form: { title: string; description?: string; fields: FormField[] }) => void
  onCancel: () => void
}

export function FormBuilder({ initialForm, onSave, onCancel }: FormBuilderProps) {
  const [form, setForm] = useState({
    title: initialForm?.title || '',
    description: initialForm?.description || '',
    fields: initialForm?.fields || [],
  })
  
  const [selectedField, setSelectedField] = useState<FormField | null>(null)
  const [activeField, setActiveField] = useState<FormField | null>(null)
  const [isPreviewMode, setIsPreviewMode] = useState(false)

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
    }
  }, [])

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event
    setActiveField(null)

    if (!over) return

    const field = defaultFields.find(f => f.id === active.id)
    if (field && over.id === 'form-canvas') {
      const newField: FormField = {
        ...field,
        id: `${field.type}-${Date.now()}`,
        label: field.label,
      }
      setForm(prev => ({
        ...prev,
        fields: [...prev.fields, newField],
      }))
    }
  }, [])

  const handleFieldUpdate = useCallback((updatedField: FormField) => {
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

  const handleFieldSelect = useCallback((field: FormField) => {
    setSelectedField(field)
  }, [])

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Sidebar - Field Palette */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Campos</h2>
          <p className="text-sm text-gray-600">Arraste para adicionar</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <FieldPalette fields={defaultFields} />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <input
                type="text"
                placeholder="Título do formulário"
                value={form.title}
                onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
                className="text-xl font-semibold border-none outline-none bg-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsPreviewMode(!isPreviewMode)}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  isPreviewMode
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {isPreviewMode ? 'Editar' : 'Visualizar'}
              </button>
              <button
                onClick={() => onSave(form)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
              >
                Salvar
              </button>
              <button
                onClick={onCancel}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300"
              >
                Cancelar
              </button>
            </div>
          </div>
          <div className="mt-2">
            <input
              type="text"
              placeholder="Descrição do formulário (opcional)"
              value={form.description}
              onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
              className="text-sm text-gray-600 border-none outline-none bg-transparent w-full"
            />
          </div>
        </div>

        {/* Form Canvas */}
        <div className="flex-1 flex">
          <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <div className="flex-1 p-6">
              <SortableContext
                items={form.fields.map(field => field.id)}
                strategy={verticalListSortingStrategy}
              >
                <FormCanvas
                  fields={form.fields}
                  selectedField={selectedField}
                  onFieldSelect={handleFieldSelect}
                  onFieldDelete={handleFieldDelete}
                  isPreviewMode={isPreviewMode}
                />
              </SortableContext>
            </div>

            <DragOverlay>
              {activeField ? (
                <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                  <div className="text-sm font-medium text-gray-900">
                    {activeField.label}
                  </div>
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>

          {/* Field Editor Sidebar */}
          {selectedField && !isPreviewMode && (
            <div className="w-80 bg-white border-l border-gray-200">
              <FieldEditor
                field={selectedField}
                onUpdate={handleFieldUpdate}
                onClose={() => setSelectedField(null)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
