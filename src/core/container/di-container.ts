import { FormService } from '../services/form.service'
import { DragDropService } from '../services/drag-drop.service'

export class DIContainer {
  private static instance: DIContainer
  private services: Map<string, unknown> = new Map()

  private constructor() {
    this.registerServices()
  }

  public static getInstance(): DIContainer {
    if (!DIContainer.instance) {
      DIContainer.instance = new DIContainer()
    }
    return DIContainer.instance
  }

  private registerServices(): void {
    this.services.set('formService', new FormService())
    this.services.set('dragDropService', new DragDropService())
  }

  public get<T>(serviceName: string): T {
    const service = this.services.get(serviceName)
    if (!service) {
      throw new Error(`Service ${serviceName} not found`)
    }
    return service as T
  }

  public register<T>(serviceName: string, service: T): void {
    this.services.set(serviceName, service)
  }
}

export const container = DIContainer.getInstance()
