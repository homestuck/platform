import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vite-plus/test'

afterEach(() => {
  cleanup()
})

// Mock next/navigation for Client Components using App Router hooks
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({
    back: vi.fn(),
    prefetch: vi.fn(),
    push: vi.fn(),
    replace: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
}))
