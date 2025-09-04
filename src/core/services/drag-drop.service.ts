import { IFormField } from '../interfaces/form.interface'
import { IDragDropService } from '../interfaces/drag-drop.interface'

export class DragDropService implements IDragDropService {
  private activeField: IFormField | null = null

  handleDragStart(field: IFormField): void {
    this.activeField = field
  }

  handleDragEnd(activeId: string, overId: string): IFormField | null {
    if (!this.activeField || overId !== 'form-canvas') {
      this.activeField = null
      return null
    }

    const newField: IFormField = {
      ...this.activeField,
      id: `${this.activeField.type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      label: this.activeField.label,
    }

    this.activeField = null
    return newField
  }

  handleDragOver(event: DragEvent): void {
    event.preventDefault()
  }

  getActiveField(): IFormField | null {
    return this.activeField
  }

  clearActiveField(): void {
    this.activeField = null
  }
}
