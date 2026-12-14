"use client"

import * as React from "react"

import type { ToastActionElement, ToastProps } from "@/components/ui/toast"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1_000_000

type Toast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
}

type ToastAction =
  | { type: "ADD_TOAST"; toast: Toast }
  | { type: "UPDATE_TOAST"; toast: Partial<Toast> & Pick<Toast, "id"> }
  | { type: "DISMISS_TOAST"; toastId?: Toast["id"] }
  | { type: "REMOVE_TOAST"; toastId?: Toast["id"] }

interface ToastState {
  toasts: Toast[]
}

const removalTimers = new Map<string, ReturnType<typeof setTimeout>>()
let state: ToastState = { toasts: [] }
const listeners = new Set<(state: ToastState) => void>()

function dispatch(action: ToastAction) {
  switch (action.type) {
    case "ADD_TOAST":
      state = { toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT) }
      break
    case "UPDATE_TOAST":
      state = {
        toasts: state.toasts.map((toast) =>
          toast.id === action.toast.id ? { ...toast, ...action.toast } : toast,
        ),
      }
      break
    case "DISMISS_TOAST":
      state = {
        toasts: state.toasts.map((toast) =>
          action.toastId === undefined || toast.id === action.toastId
            ? { ...toast, open: false }
            : toast,
        ),
      }
      for (const toast of state.toasts) {
        if (action.toastId === undefined || toast.id === action.toastId) {
          if (!removalTimers.has(toast.id)) {
            removalTimers.set(
              toast.id,
              setTimeout(() => {
                removalTimers.delete(toast.id)
                dispatch({ type: "REMOVE_TOAST", toastId: toast.id })
              }, TOAST_REMOVE_DELAY),
            )
          }
        }
      }
      break
    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        state = { toasts: [] }
      } else {
        state = { toasts: state.toasts.filter((toast) => toast.id !== action.toastId) }
      }
      break
  }

  listeners.forEach((listener) => listener(state))
}

let count = 0
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

function toast({ ...props }: Omit<Toast, "id">) {
  const id = genId()
  const update = (nextProps: Partial<Toast>) =>
    dispatch({ type: "UPDATE_TOAST", toast: { ...nextProps, id } })
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id })

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss()
      },
    },
  })

  return { id, dismiss, update }
}

function useToast() {
  const [snapshot, setSnapshot] = React.useState(state)

  React.useEffect(() => {
    listeners.add(setSnapshot)
    return () => {
      listeners.delete(setSnapshot)
    }
  }, [])

  return {
    ...snapshot,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: "DISMISS_TOAST", toastId }),
  }
}

export { toast, useToast }
