import {
  useCallback,
  useEffect,
  useState,
  type ImgHTMLAttributes,
  type SyntheticEvent,
} from 'react'
import { IMAGE_FALLBACK } from '../../content/images'

type RemoteImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string
  /** Defaults to a known-good gym photo from `images.ts`. */
  fallbackSrc?: string
}

export function RemoteImage({
  src,
  fallbackSrc = IMAGE_FALLBACK,
  onError,
  ...rest
}: RemoteImageProps) {
  const [current, setCurrent] = useState(src)

  useEffect(() => {
    setCurrent(src)
  }, [src])

  const handleError = useCallback(
    (e: SyntheticEvent<HTMLImageElement>) => {
      setCurrent((prev) => (prev === fallbackSrc ? prev : fallbackSrc))
      onError?.(e)
    },
    [fallbackSrc, onError],
  )

  return <img {...rest} src={current} onError={handleError} />
}
