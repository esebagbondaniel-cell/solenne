import { useState } from 'react'

interface Props {
  src: string
  alt: string
  caption?: string
  className?: string
  /** Eager only for images in the first screens */
  eager?: boolean
  /** Fill a positioned parent instead of using the image's own proportions */
  fill?: boolean
  imgClassName?: string
}

/** Local image with a calm placeholder if the file is missing. All images are 1400x877. */
export function Figure({ src, alt, caption, className = '', eager, fill, imgClassName = '' }: Props) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className={className}>
      {failed ? (
        <div role="img" aria-label={alt} className={`${fill ? 'absolute inset-0' : 'aspect-[1400/877]'} flex w-full items-center justify-center bg-sand text-xs tracking-[0.2em] text-graphite uppercase`}>
          Image unavailable
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={1400}
          height={877}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`${fill ? 'absolute inset-0' : 'aspect-[1400/877]'} h-full w-full object-cover ${imgClassName}`}
        />
      )}
      {caption && <figcaption className="mt-2 text-xs text-graphite">{caption}</figcaption>}
    </figure>
  )
}
