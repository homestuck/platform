import { vi } from 'vite-plus/test'

export const mockPush = vi.fn<() => void>()
export const mockReplace = vi.fn<() => void>()

export const mockRouter = {
  back: vi.fn<() => void>(),
  forward: vi.fn<() => void>(),
  prefetch: vi.fn<() => void>(),
  push: mockPush,
  refresh: vi.fn<() => void>(),
  replace: mockReplace,
}

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => mockRouter,
  useSearchParams: () => new URLSearchParams(),
}))
