'use client'

import { useDraggable } from '@dnd-kit/core'
import { IFormField } from '@/core/interfaces/form.interface'
import { 
  Type, 
  Mail, 
  Hash, 
  FileText, 
  ChevronDown, 
  Radio, 
  CheckSquare,
  GripVertical,
  Sparkles
} from 'lucide-react'

interface ModernFieldPaletteProps {
  fields: IFormField[]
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

function DraggableField({ field }: { field: IFormField }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: field.id,
    data: {
      type: 'field',
      field,
    },
  })

  const Icon = fieldIcons[field.type]
  const colorClass = fieldColors[field.type]

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`group relative bg-white rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-200 cursor-grab active:cursor-grabbing ${
        isDragging ? 'opacity-50 scale-95' : 'hover:scale-105 hover:shadow-lg'
      }`}
    >
      <div className="p-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${colorClass} flex items-center justify-center shadow-sm`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-gray-900 truncate">
              {field.label}
            </h4>
            <p className="text-xs text-gray-500 truncate">
              {field.type === 'text' && 'Texto simples'}
              {field.type === 'email' && 'Endereço de email'}
              {field.type === 'number' && 'Número'}
              {field.type === 'textarea' && 'Texto longo'}
              {field.type === 'select' && 'Lista suspensa'}
              {field.type === 'radio' && 'Escolha única'}
              {field.type === 'checkbox' && 'Múltipla escolha'}
            </p>
          </div>
          <GripVertical className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
        </div>
      </div>
      
      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
    </div>
  )
}

export function ModernFieldPalette({ fields }: ModernFieldPaletteProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-6 h-fit max-h-[calc(100vh-300px)] overflow-y-auto">
      <div className="flex items-center space-x-2 mb-6">
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Campos</h3>
      </div>
      
      <div className="space-y-3">
        <p className="text-sm text-gray-600 mb-4">
          Arraste os campos para o formulário
        </p>
        
        {fields.map((field) => (
          <DraggableField key={field.id} field={field} />
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200/50">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          <p className="text-xs text-blue-700 font-medium">
            Dica: Arraste e solte para adicionar campos
          </p>
        </div>
      </div>
    </div>
  )
}
