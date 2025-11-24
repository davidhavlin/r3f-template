import { getImageDimensions } from '@sanity/asset-utils'
import { urlForImage } from '~/features/sanity/utils/image'
import {
  TheImage,
  type TheImageProps,
} from '~/shared/components/common/TheImage'

interface SanityImageProps extends Omit<TheImageProps, 'src' | 'aspectRatio'> {
  image: {
    asset: {
      _ref: string
      _type: 'reference'
    }
    alt?: string
    hotspot?: object
    crop?: object
  }
  maxWidth?: number
}

export function SanityImage({
  image,
  maxWidth = 1920,
  alt,
  ...props
}: SanityImageProps) {
  if (!image?.asset) return null

  const { width, height } = getImageDimensions(image.asset)
  const aspectRatio = width / height

  return (
    <TheImage
      src={urlForImage(image).width(maxWidth).url()}
      alt={alt || image.alt || ''}
      aspectRatio={aspectRatio}
      {...props}
    />
  )
}
