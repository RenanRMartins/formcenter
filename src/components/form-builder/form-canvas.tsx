'use client'

import { useDroppable } from '@dnd-kit/core'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { FormField } from '@/types/form'
import { GripVertical, Trash2 } from 'lucide-react'

interface FormCanvasProps {
  fields: FormField[]
  selectedField: FormField | null
  onFieldSelect: (field: FormField) => void
  onFieldDelete: (fieldId: string) => void
  isPreviewMode: boolean
}

function SortableField({ 
  field, 
  isSelected, 
  onSelect, 
  onDelete, 
  isPreviewMode 
}: { 
  field: FormField
  isSelected: boolean
  onSelect: () => void
  onDelete: () => void
  isPreviewMode: boolean
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const renderField = () => {
    switch (field.type) {
      case 'text':
      case 'email':
      case 'number':
        return (
          <input
            type={field.type}
            placeholder={field.placeholder}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
          />
        )
      case 'textarea':
        return (
          <textarea
            placeholder={field.placeholder}
            disabled
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
          />
        )
      case 'select':
        return (
          <select
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
          >
            <option>{field.placeholder}</option>
            {field.options?.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        )
      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <label key={index} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name={field.id}
                  disabled
                  className="text-indigo-600"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        )
      case 'checkbox':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <label key={index} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  disabled
                  className="text-indigo-600"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`p-4 border-2 rounded-lg transition-colors ${
        isSelected
          ? 'border-indigo-500 bg-indigo-50'
          : 'border-gray-200 hover:border-gray-300'
      } ${isDragging ? 'opacity-50' : ''}`}
      onClick={onSelect}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2">
          {!isPreviewMode && (
            <div
              {...attributes}
              {...listeners}
              className="cursor-grab text-gray-400 hover:text-gray-600"
            >
              <GripVertical className="w-4 h-4" />
            </div>
          )}
          <label className="text-sm font-medium text-gray-900">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        </div>
        {!isPreviewMode && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            className="text-gray-400 hover:text-red-500"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
      {renderField()}
    </div>
  )
}

export function FormCanvas({ 
  fields, 
  selectedField, 
  onFieldSelect, 
  onFieldDelete, 
  isPreviewMode 
}: FormCanvasProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'form-canvas',
  })

  return (
    <div
      ref={setNodeRef}
      className={`min-h-full p-6 ${
        isOver ? 'bg-indigo-50' : 'bg-white'
      } rounded-lg border-2 border-dashed ${
        isOver ? 'border-indigo-300' : 'border-gray-200'
      }`}
    >
      {fields.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg
              className="w-12 h-12 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Seu formulário está vazio
          </h3>
          <p className="text-gray-600">
            Arraste campos da barra lateral para começar a construir seu formulário
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {fields.map((field) => (
            <SortableField
              key={field.id}
              field={field}
              isSelected={selectedField?.id === field.id}
              onSelect={() => onFieldSelect(field)}
              onDelete={() => onFieldDelete(field.id)}
              isPreviewMode={isPreviewMode}
            />
          ))}
        </div>
      )}
    </div>
  )
}
