import { IForm, IFormService } from '../interfaces/form.interface'

export class FormService implements IFormService {
  constructor(private baseUrl: string = '/api/forms') {}

  async createForm(form: Omit<IForm, 'id'>): Promise<IForm> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form),
    })

    if (!response.ok) {
      throw new Error('Erro ao criar formulário')
    }

    return response.json()
  }

  async updateForm(id: string, form: Partial<IForm>): Promise<IForm> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form),
    })

    if (!response.ok) {
      throw new Error('Erro ao atualizar formulário')
    }

    return response.json()
  }

  async deleteForm(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error('Erro ao deletar formulário')
    }
  }

  async getForm(id: string): Promise<IForm | null> {
    const response = await fetch(`${this.baseUrl}/${id}`)
    
    if (!response.ok) {
      return null
    }

    return response.json()
  }

  async getUserForms(): Promise<IForm[]> {
    const response = await fetch(this.baseUrl)
    
    if (!response.ok) {
      return []
    }

    return response.json()
  }

  async publishForm(id: string): Promise<void> {
    await this.updateForm(id, { isPublished: true })
  }

  async unpublishForm(id: string): Promise<void> {
    await this.updateForm(id, { isPublished: false })
  }
}
