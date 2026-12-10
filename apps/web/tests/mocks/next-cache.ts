import { vi } from 'vite-plus/test'

export const mockIo = vi.fn<() => Promise<void>>().mockResolvedValue()

export const mockUnstableCache = vi.fn<
  <T extends (...args: readonly unknown[]) => unknown>(fn: T) => T
>((fn) => fn)

vi.mock('next/cache', () => ({
  io: mockIo,
  revalidatePath: vi.fn<() => void>(),
  revalidateTag: vi.fn<() => void>(),
  unstable_cache: mockUnstableCache,
}))
