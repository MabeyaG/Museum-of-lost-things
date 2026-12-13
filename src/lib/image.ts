export async function processSubmissionImage(file: File): Promise<File> {
  if (!['image/webp', 'image/jpeg', 'image/png'].includes(file.type)) {
    throw new Error('Use a WebP, JPEG, or PNG image.')
  }
  if (file.size > 2 * 1024 * 1024) {
    throw new Error('The image must be no larger than 2 MB.')
  }

  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, 1000 / Math.max(bitmap.width, bitmap.height))
  const width = Math.max(1, Math.round(bitmap.width * scale))
  const height = Math.max(1, Math.round(bitmap.height * scale))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) {
    bitmap.close()
    throw new Error('This browser could not prepare the image.')
  }
  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => result ? resolve(result) : reject(new Error('The image could not be prepared.')),
      'image/webp',
      0.86,
    )
  })
  if (blob.size > 2 * 1024 * 1024) {
    throw new Error('The processed image is still larger than 2 MB.')
  }
  return new File([blob], `${crypto.randomUUID()}.webp`, { type: 'image/webp' })
}

export interface ResponsiveImageSources {
  src: string
  srcSet: string
  sizes: string
}

export function getResponsiveImageSources(src: string): ResponsiveImageSources {
  if (!src.includes('-1600.')) {
    return { src, srcSet: src, sizes: '100vw' }
  }

  return {
    src,
    srcSet: `${src.replace('-1600.', '-400.')} 400w, ${src.replace('-1600.', '-800.')} 800w, ${src} 1600w`,
    sizes: '(max-width: 640px) 100vw, (max-width: 1024px) 72vw, 52vw',
  }
}
