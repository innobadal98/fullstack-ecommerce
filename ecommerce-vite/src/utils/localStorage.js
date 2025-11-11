export const loadState = (key) => {
  try {
    const serialized = localStorage.getItem(key)
    if (!serialized) return undefined
    return JSON.parse(serialized)
  } catch (e) {
    console.warn('Load state error', e)
    return undefined
  }
}
export const saveState = (key, state) => {
  try {
    const serialized = JSON.stringify(state)
    localStorage.setItem(key, serialized)
  } catch (e) {
    console.warn('Save state error', e)
  }
}
