import { IFormField } from './form.interface'

export interface IDragDropService {
  handleDragStart(field: IFormField): void
  handleDragEnd(activeId: string, overId: string): IFormField | null
  handleDragOver(event: DragEvent): void
}

export interface IDragDropState {
  activeField: IFormField | null
  draggedField: IFormField | null
  dropZone: string | null
}
