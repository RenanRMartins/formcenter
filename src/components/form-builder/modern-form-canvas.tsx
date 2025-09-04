'use client'

import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { IForm, IFormField } from '@/core/interfaces/form.interface'
import { SortableFormField } from './sortable-form-field'
import { 
  Plus, 
  FileText, 
  Sparkles, 
  Droplets,
  Zap
} from 'lucide-react'

interface ModernFormCanvasProps {
  form: IForm
  onFieldSelect: (field: IFormField | null) => void
  onFieldDelete: (fieldId: string) => void
  selectedField: IFormField | null
}

export function ModernFormCanvas({
  form,
  onFieldSelect,
  onFieldDelete,
  selectedField,
}: ModernFormCanvasProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: 'form-canvas',
  })

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 overflow-hidden flex flex-col min-h-[600px]">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200/50 p-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-sm">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {form.title || 'Formulário sem título'}
            </h2>
            {form.description && (
              <p className="text-sm text-gray-600 mt-1">{form.description}</p>
            )}
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div
        ref={setNodeRef}
        className={`flex-1 p-6 transition-all duration-200 ${
          isOver 
            ? 'bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-dashed border-blue-400' 
            : 'bg-white'
        }`}
      >
        {form.fields.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mb-6">
              <Droplets className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Seu formulário está vazio
            </h3>
            <p className="text-gray-600 mb-6 max-w-sm">
              Arraste campos da paleta lateral para começar a construir seu formulário
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Zap className="w-4 h-4" />
              <span>Dica: Comece com um campo de texto</span>
            </div>
          </div>
        ) : (
          <SortableContext items={form.fields.map(f => f.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-4">
              {form.fields.map((field) => (
                <SortableFormField
                  key={field.id}
                  field={field}
                  isSelected={selectedField?.id === field.id}
                  onSelect={() => onFieldSelect(field)}
                  onDelete={onFieldDelete}
                />
              ))}
            </div>
          </SortableContext>
        )}

        {/* Drop zone indicator */}
        {isOver && (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-2xl flex items-center justify-center">
            <div className="bg-white rounded-xl shadow-lg border-2 border-blue-500 p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Plus className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm font-medium text-gray-900">
                Solte o campo aqui
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gray-50 border-t border-gray-200/50 p-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4" />
            <span>{form.fields.length} campo{form.fields.length !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span>Pronto para usar</span>
          </div>
        </div>
      </div>
    </div>
  )
}
