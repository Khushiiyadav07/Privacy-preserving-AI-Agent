import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAppDispatch } from '@/app/hooks'
import { setMobileMenuOpen } from '@/app/uiSlice'

/**
 * Navigates to the landing page if needed and smoothly scrolls to a target section.
 */
export function useScrollToSection() {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  return useCallback(
    (sectionId) => {
      dispatch(setMobileMenuOpen(false))

      const scrollToTarget = () => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
          return
        }
        const element = document.getElementById(sectionId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }

      if (location.pathname !== '/') {
        navigate('/')
        window.setTimeout(scrollToTarget, 80)
        return
      }

      scrollToTarget()
    },
    [dispatch, location.pathname, navigate],
  )
}
