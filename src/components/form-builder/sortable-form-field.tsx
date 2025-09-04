'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { IFormField } from '@/core/interfaces/form.interface'
import { 
  GripVertical, 
  Trash2, 
  Edit3, 
  Type, 
  Mail, 
  Hash, 
  FileText, 
  ChevronDown, 
  Radio, 
  CheckSquare,
  Star
} from 'lucide-react'

interface SortableFormFieldProps {
  field: IFormField
  isSelected: boolean
  onSelect: () => void
  onDelete: (fieldId: string) => void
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

export function SortableFormField({
  field,
  isSelected,
  onSelect,
  onDelete,
}: SortableFormFieldProps) {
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

  const Icon = fieldIcons[field.type]
  const colorClass = fieldColors[field.type]

  const handleFieldClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onSelect()
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete(field.id)
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative bg-white rounded-xl border-2 transition-all duration-200 ${
        isSelected 
          ? 'border-blue-500 shadow-lg shadow-blue-500/20' 
          : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
      } ${isDragging ? 'opacity-50 scale-95' : ''}`}
      onClick={handleFieldClick}
    >
      {/* Drag handle */}
      <div
        {...attributes}
        {...listeners}
        className="absolute left-2 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded-md flex items-center justify-center cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <GripVertical className="w-3 h-3 text-gray-600" />
      </div>

      {/* Field content */}
      <div className="p-4 pl-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${colorClass} flex items-center justify-center shadow-sm`}>
              <Icon className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="text-sm font-semibold text-gray-900">
                  {field.label}
                </h4>
                {field.required && (
                  <Star className="w-3 h-3 text-red-500 fill-current" />
                )}
              </div>
              <p className="text-xs text-gray-500">
                {field.placeholder || 'Sem placeholder'}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleFieldClick}
              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
              title="Editar campo"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={handleDelete}
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
              title="Remover campo"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Field preview */}
        <div className="mt-3">
          {field.type === 'text' && (
            <input
              type="text"
              placeholder={field.placeholder}
              disabled
              className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 text-sm"
            />
          )}
          {field.type === 'email' && (
            <input
              type="email"
              placeholder={field.placeholder}
              disabled
              className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 text-sm"
            />
          )}
          {field.type === 'number' && (
            <input
              type="number"
              placeholder={field.placeholder}
              disabled
              className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 text-sm"
            />
          )}
          {field.type === 'textarea' && (
            <textarea
              placeholder={field.placeholder}
              disabled
              rows={3}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 text-sm resize-none"
            />
          )}
          {field.type === 'select' && (
            <select
              disabled
              className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 text-sm"
            >
              <option>{field.placeholder}</option>
              {field.options?.map((option, index) => (
                <option key={index} value={option}>{option}</option>
              ))}
            </select>
          )}
          {field.type === 'radio' && (
            <div className="space-y-2">
              {field.options?.map((option, index) => (
                <label key={index} className="flex items-center space-x-2 text-sm text-gray-500">
                  <input type="radio" disabled className="text-blue-600" />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          )}
          {field.type === 'checkbox' && (
            <div className="space-y-2">
              {field.options?.map((option, index) => (
                <label key={index} className="flex items-center space-x-2 text-sm text-gray-500">
                  <input type="checkbox" disabled className="text-blue-600" />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Selection indicator */}
      {isSelected && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-l-xl" />
      )}
    </div>
  )
}
