import { createContext, useContext } from 'react'

export const LenisContext = createContext({
  getLenis: () => null,
})

export function useLenis() {
  return useContext(LenisContext)
}
