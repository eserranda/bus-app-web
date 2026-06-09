"use client"

import { Toaster as SonnerToaster } from "sonner"

export function Toaster() {
  return (
    <SonnerToaster
      richColors
      position="top-right"
      closeButton={false}
      duration={3000}
      expand={false}
      visibleToasts={3}
      toastOptions={{
        style: {
          borderRadius: "16px",
          padding: "16px",
        },
        className: "font-sans",
      }}
    />
  )
}