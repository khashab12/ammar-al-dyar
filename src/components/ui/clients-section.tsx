import { LogoCloud, type ClientLogo } from '@/components/ui/logo-cloud'

/**
 * Client logos read from `public/logos/`.
 *
 * Files are now uniformly named `client-N.svg`, so every path here is the
 * plain `/logos/client-N.svg` form.
 *
 * All ids 1-17 are present.
 * Add entries as you drop more files in; the reveal sequence derives its
 * timing from the array length, so nothing else needs changing.
 *
 * `scale` must be a literal class name so Tailwind can see it at build time -
 * `scale-140`, not a computed string.
 */
const clients: ClientLogo[] = [
  { id: 1, name: 'Bank AlJazira', logo: '/logos/client-1.svg', scale: 'scale-140' },
  { id: 2, name: 'Riyad Bank', logo: '/logos/client-2.svg', scale: 'scale-135' },
  { id: 3, name: 'Al Rajhi Bank', logo: '/logos/client-3.svg', scale: 'scale-140' },
  { id: 4, name: 'Alinma Bank', logo: '/logos/client-4.svg', scale: 'scale-130' },
  { id: 5, name: 'The Saudi Investment Bank', logo: '/logos/client-5.svg' },
  { id: 6, name: 'Alawwal Bank', logo: '/logos/client-6.svg' },
  { id: 7, name: 'Bank Albilad', logo: '/logos/client-7.svg' },
  { id: 8, name: 'Arab National Bank (anb)', logo: '/logos/client-8.svg' },
  { id: 9, name: 'Saudi National Bank', logo: '/logos/client-9.svg' },
  { id: 10, name: 'Barakat Optical', logo: '/logos/client-10.svg' },
  { id: 11, name: 'Othaim', logo: '/logos/client-11.svg' },
  { id: 12, name: 'Aldrees', logo: '/logos/client-12.svg' },
  { id: 13, name: 'KFC', logo: '/logos/client-13.svg', scale: 'scale-150' },
  { id: 14, name: 'Derb', logo: '/logos/client-14.svg' },
  { id: 15, name: 'SASCO', logo: '/logos/client-15.svg', scale: 'scale-125' },
  { id: 16, name: 'Jada', logo: '/logos/client-16.svg', scale: 'scale-125' },
  { id: 17, name: 'SAR - Saudi Arabia Railways', logo: '/logos/client-17.svg', scale: 'scale-135' },
]

export function ClientsSection() {
  return <LogoCloud logos={clients} title="Our Clients" />
}

export default ClientsSection
