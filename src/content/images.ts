/**
 * All images use the Unsplash CDN so they load without files in /public.
 * To use your own photos: put them in public/images/ and set paths like '/images/hero.jpg' here.
 */
function unsplash(photoId: string, width: number) {
  return `https://images.unsplash.com/${photoId}?ixlib=rb-4.0.3&auto=format&fit=crop&w=${width}&q=80`
}

/** Used when any remote image fails to load. */
export const IMAGE_FALLBACK = unsplash('photo-1571902943202-507ec2618e8f', 1600)

export const IMAGES = {
  hero: unsplash('photo-1571902943202-507ec2618e8f', 2400),
  socialStrip: unsplash('photo-1581009146145-b5ef050c2e1e', 2000),
  programs: unsplash('photo-1517836357463-d25dfeac3438', 1800),
  programsSecondary: unsplash('photo-1540497077202-7c8a3999166f', 1800),
  ctaBand: unsplash('photo-1534438327276-14e5300c3a48', 2000),
} as const

export const TRAINER_PHOTOS: Record<string, string> = {
  'Emeka Okafor': unsplash('photo-1633956319625-df645828880d', 1200),
  'Adaeze Nwosu': unsplash('photo-1571019613454-1cb2f99b2d8b', 1200),
  'Kola Adeyemi': unsplash('photo-1677280953786-456bb8a71038', 1200),
}

/** If a trainer name is missing from TRAINER_PHOTOS, use this. */
export const TRAINER_PHOTO_FALLBACK = unsplash(
  'photo-1534438327276-14e5300c3a48',
  900,
)
