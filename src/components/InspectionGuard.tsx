import { useEffect } from 'react'

export function InspectionGuard() {
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      const ctrlOrMeta = e.ctrlKey || e.metaKey

      // Block F11, F12
      if (e.key === 'F11' || e.key === 'F12') {
        e.preventDefault()
        e.stopPropagation()
        return
      }

      // Block Ctrl/Cmd + Shift + I / J / C (DevTools)
      if (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c'].includes(key)) {
        e.preventDefault()
        e.stopPropagation()
        return
      }

      // Block Ctrl/Cmd + U (View Source) and Ctrl/Cmd + S (Save Page)
      if (ctrlOrMeta && ['u', 's'].includes(key)) {
        e.preventDefault()
        e.stopPropagation()
      }
    }

    const handleDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement) {
        e.preventDefault()
      }
    }

    document.addEventListener('contextmenu', handleContextMenu)
    window.addEventListener('keydown', handleKeyDown, { capture: true })
    document.addEventListener('dragstart', handleDragStart)

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu)
      window.removeEventListener('keydown', handleKeyDown, { capture: true })
      document.removeEventListener('dragstart', handleDragStart)
    }
  }, [])

  return null
}
