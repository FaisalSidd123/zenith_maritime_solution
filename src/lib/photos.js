const ALL_WEBPS = import.meta.glob('../assets/photos/*.webp', {
  eager: true,
  import: 'default',
})

export function resolvePhotoSet(prefix) {
  const keys = Object.keys(ALL_WEBPS).filter((k) => k.includes(`/${prefix}-`))
  if (!keys.length) return null
  const pick = (w) => {
    const key = keys.find((k) => k.endsWith(`-${w}.webp`))
    return key ? ALL_WEBPS[key] : null
  }
  const p800 = pick('800')
  const p1400 = pick('1400')
  const p2400 = pick('2400')
  return {
    src: p1400 || p2400 || p800,
    srcSet: [p800 && `${p800} 800w`, p1400 && `${p1400} 1400w`, p2400 && `${p2400} 2400w`]
      .filter(Boolean)
      .join(', '),
  }
}

export function hasPhoto(prefix) {
  return Boolean(resolvePhotoSet(prefix)?.src)
}
