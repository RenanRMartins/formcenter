export interface FormField {
  id: string
  type: 'text' | 'textarea' | 'email' | 'number' | 'select' | 'radio' | 'checkbox'
  label: string
  placeholder?: string
  required: boolean
  options?: string[] // Para select, radio, checkbox
  validation?: {
    min?: number
    max?: number
    pattern?: string
    message?: string
  }
}

export interface Form {
  id: string
  title: string
  description?: string
  fields: FormField[]
  isPublished: boolean
  createdAt: string
  updatedAt: string
  userId: string
}

export interface FormResponse {
  id: string
  formId: string
  data: Record<string, string | string[] | number>
  createdAt: string
  ipAddress?: string
  userAgent?: string
}
