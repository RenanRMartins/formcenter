'use client'

import { useDraggable } from '@dnd-kit/core'
import { FormField } from '@/types/form'
import { 
  Type, 
  FileText, 
  Mail, 
  Hash, 
  ChevronDown, 
  Circle, 
  CheckSquare 
} from 'lucide-react'

interface FieldPaletteProps {
  fields: FormField[]
}

const fieldIcons = {
  text: Type,
  textarea: FileText,
  email: Mail,
  number: Hash,
  select: ChevronDown,
  radio: Circle,
  checkbox: CheckSquare,
}

function DraggableField({ field }: { field: FormField }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: field.id,
  })

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined

  const Icon = fieldIcons[field.type]

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`p-3 border border-gray-200 rounded-lg cursor-grab hover:border-indigo-300 hover:bg-indigo-50 transition-colors ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-center space-x-3">
        <Icon className="w-5 h-5 text-gray-500" />
        <div>
          <div className="text-sm font-medium text-gray-900">
            {field.label}
          </div>
          <div className="text-xs text-gray-500">
            {field.type}
          </div>
        </div>
      </div>
    </div>
  )
}

export function FieldPalette({ fields }: FieldPaletteProps) {
  return (
    <div className="space-y-2">
      {fields.map((field) => (
        <DraggableField key={field.id} field={field} />
      ))}
    </div>
  )
}
