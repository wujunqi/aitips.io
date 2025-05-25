import { Container } from '~/components/ui/container'
import { FooterBottom } from './footer-bottom'

export function Footer() {
  return (
    <Container as="footer" className="mb-4 mt-8 md:mt-16">
      <FooterBottom />
    </Container>
  )
}
