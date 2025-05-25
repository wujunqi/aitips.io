import { clsx } from 'clsx'
import { Container } from '~/components/ui/container'
import { Link } from '~/components/ui/link'
import { GrowingUnderline } from '~/components/ui/growing-underline'
import { FooterBottom } from './footer-bottom'

export function Footer() {
  return (
    <Container as="footer" className="mb-4 mt-8 md:mt-16">
      <FooterBottom />
    </Container>
  )
}
