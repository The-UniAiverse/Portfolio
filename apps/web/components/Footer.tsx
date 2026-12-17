import Link from 'next/link'
import SocialIcon from '@/components/SocialIcon'
import { socialLinks } from '@/data/social.data'
import { footerServices, footerCompany, footerAddress } from '@/data/footer.data'
import BrandLogo from '@/components/BrandLogo'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary-dark text-secondary">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 mb-2">
              <BrandLogo size={44} />
            </div>
            <p className="text-secondary/80 text-sm leading-relaxed">
              {footerAddress.line1}<br />
              {footerAddress.line2}<br />
              {footerAddress.line3}<br />
              {footerAddress.line4}
            </p>
            <p className="text-primary-light font-semibold">
              {footerAddress.phone}
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-light">Services</h3>
            <ul className="space-y-2">
              {footerServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-secondary/80 hover:text-primary-light transition-colors duration-300 text-sm"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-light">Company</h3>
            <ul className="space-y-2">
              {footerCompany.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-secondary/80 hover:text-primary-light transition-colors duration-300 text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary-light">Connect With Us</h3>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={`uniAiverse on ${social.name}`}
                  title={`${social.name} · ${social.handle}`}
                  className={`w-10 h-10 bg-primary text-secondary rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:text-white hover:shadow-lg ${social.hover}`}
                >
                  <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="#contact"
                className="inline-block bg-primary hover:bg-primary-light text-secondary px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary-light/50"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-light/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <BrandLogo size={22} wordmark={false} animated={false} />
              <p className="text-secondary/70 text-sm">
                © {currentYear} uniAiverse. All rights reserved.
              </p>
            </div>
            <div className="flex space-x-6">
              <Link
                href="#"
                className="text-secondary/70 hover:text-primary-light text-sm transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-secondary/70 hover:text-primary-light text-sm transition-colors duration-300"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

