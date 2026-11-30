import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import { router } from '@/app/router'
import { store } from '@/app/store'
import { useThemeEffect } from '@/hooks/useThemeEffect'

function AppShell() {
  useThemeEffect()
  return <RouterProvider router={router} />
}

export function App() {
  return (
    <Provider store={store}>
      <AppShell />
    </Provider>
  )
}

export default App
