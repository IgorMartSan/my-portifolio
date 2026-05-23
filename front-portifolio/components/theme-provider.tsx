"use client"

import * as React from "react"

type Theme = "light" | "dark"

type ThemeContextValue = {
  resolvedTheme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null)
const themeListeners = new Set<() => void>()

function getPreferredTheme(): Theme {
  if (typeof window === "undefined") {
    return "dark"
  }

  const storedTheme = window.localStorage.getItem("theme")
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme
  }

  return "dark"
}

function applyTheme(theme: Theme) {
  if (typeof document === "undefined") {
    return
  }

  document.documentElement.classList.toggle("dark", theme === "dark")
}

function subscribe(onStoreChange: () => void) {
  themeListeners.add(onStoreChange)

  if (typeof window === "undefined") {
    return () => {
      themeListeners.delete(onStoreChange)
    }
  }

  function handleStorage(event: StorageEvent) {
    if (event.key === "theme") {
      onStoreChange()
    }
  }

  window.addEventListener("storage", handleStorage)

  return () => {
    themeListeners.delete(onStoreChange)
    window.removeEventListener("storage", handleStorage)
  }
}

function getSnapshot() {
  return getPreferredTheme()
}

function getServerSnapshot(): Theme {
  return "dark"
}

function emitThemeChange() {
  themeListeners.forEach((listener) => listener())
}

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const resolvedTheme = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )

  const setTheme = React.useCallback((theme: Theme) => {
    window.localStorage.setItem("theme", theme)
    applyTheme(theme)
    emitThemeChange()
  }, [])

  React.useEffect(() => {
    applyTheme(resolvedTheme)
  }, [resolvedTheme])

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat) {
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      if (event.key.toLowerCase() !== "d") {
        return
      }

      if (!(event.target instanceof HTMLElement)) {
        return
      }

      if (
        event.target.isContentEditable ||
        event.target.tagName === "INPUT" ||
        event.target.tagName === "TEXTAREA" ||
        event.target.tagName === "SELECT"
      ) {
        return
      }

      setTheme(resolvedTheme === "dark" ? "light" : "dark")
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [resolvedTheme, setTheme])

  return (
    <ThemeContext.Provider value={{ resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

function useTheme() {
  const context = React.useContext(ThemeContext)

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }

  return context
}

export { ThemeProvider, useTheme }
