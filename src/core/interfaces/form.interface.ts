export interface IFormField {
  id: string
  type: 'text' | 'email' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox'
  label: string
  placeholder?: string
  required: boolean
  options?: string[]
  validation?: {
    min?: number
    max?: number
    pattern?: string
    message?: string
  }
}

export interface IForm {
  id?: string
  title: string
  description?: string
  fields: IFormField[]
  isPublished?: boolean
  createdAt?: string
  updatedAt?: string
}

export interface IFormResponse {
  id: string
  formId: string
  data: Record<string, string | number | boolean | string[]>
  createdAt: string
  ipAddress?: string
  userAgent?: string
}

export interface IFormService {
  createForm(form: Omit<IForm, 'id'>): Promise<IForm>
  updateForm(id: string, form: Partial<IForm>): Promise<IForm>
  deleteForm(id: string): Promise<void>
  getForm(id: string): Promise<IForm | null>
  getUserForms(userId: string): Promise<IForm[]>
  publishForm(id: string): Promise<void>
  unpublishForm(id: string): Promise<void>
}

export interface IFormResponseService {
  submitResponse(formId: string, data: Record<string, string | number | boolean | string[]>): Promise<IFormResponse>
  getResponses(formId: string, page?: number, limit?: number): Promise<{ responses: IFormResponse[], total: number }>
  exportResponses(formId: string): Promise<string>
}
