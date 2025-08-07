import type { SnotifyService } from 'vue3-notify'

let snotify: SnotifyService

const { showValidationError } = useErrors()

export const initSnotifyHelper = (instance: SnotifyService) => {
  snotify = instance
}

export const showSuccess = (message: string) => {
  snotify?.success(message)
}

export const showErrorMsg = (message: string) => {
  snotify?.error(message)
}

export const showError = (error: any) => {
  if (error.status === 401) {
    return snotify.error('Unauthorized')
  }
  else if (error.status === 404) {
    return snotify.error('Not found')
  }
  else if (error.status === 422) {
    showValidationError(error.data?.errors)

    return snotify.error('Validation error')
  }
  else if (error.status === 500 && error.data?.msg) {
    return snotify.error(error.data?.msg)
  }
  else {
    return snotify.error('Internal server error')
  }
}

export const showInfo = (message: string) => {
  snotify?.info(message)
}
