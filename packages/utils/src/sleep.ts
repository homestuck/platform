/**
 * Asynchronous wrapper function around `setTimeout()`.
 *
 * @param ms The `setTimeout()` delay duration, in milliseconds.
 */
export const sleep = async (ms: number): Promise<void> => {
  await new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}
