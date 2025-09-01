import { Mail, Phone, MapPin, Github, Linkedin, Twitter, ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const services = [
    "Desarrollo de Software",
    "Aplicaciones Móviles",
    "Sistemas Empresariales",
    "Páginas Web",
    "Automatizaciones",
    "Chatbots e IA"
  ]

  const company = [
    "Sobre Nosotros",
    "Nuestro Equipo",
    "Casos de Éxito",
    "Blog",
    "Carreras",
    "Contacto"
  ]

  const resources = [
    "Documentación",
    "Guías Técnicas",
    "Preguntas Frecuentes",
    "Soporte",
    "Estado del Servicio",
    "Términos de Servicio"
  ]

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Daeonix Systems
              </span>
            </div>
            <p className="text-muted-foreground mb-6 text-sm">
              Transformamos ideas en soluciones tecnológicas innovadoras. 
              Tu socio de confianza en desarrollo de software y automatización.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <Mail size={16} className="text-primary" />
                <span className="text-muted-foreground">contacto@daeonixsystems.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Phone size={16} className="text-primary" />
                <span className="text-muted-foreground">+52 (55) 1234-5678</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <MapPin size={16} className="text-primary" />
                <span className="text-muted-foreground">Ciudad de México, México</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Servicios</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Empresa</h3>
            <ul className="space-y-2">
              {company.map((item, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Recursos</h3>
            <ul className="space-y-2">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {resource}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 mb-12 border border-primary/20">
          <div className="text-center">
            <h3 className="text-xl font-bold mb-2">Mantente Actualizado</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Suscríbete a nuestro newsletter y recibe las últimas tendencias en tecnología, 
              casos de estudio y tips de desarrollo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
              />
              <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold px-6 py-3 rounded-lg">
                Suscribirse
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <div className="text-muted-foreground text-sm mb-4 md:mb-0">
              © 2025 Daeonix Systems. Todos los derechos reservados.
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <a 
                href="#" 
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Github size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Twitter size={18} />
              </a>
            </div>

            {/* Back to Top */}
            <Button
              variant="outline"
              size="icon"
              onClick={scrollToTop}
              className="border-primary/30 text-primary hover:bg-primary hover:text-white"
            >
              <ArrowUp size={18} />
            </Button>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-6 pt-6 border-t border-border">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-xs">
              Política de Privacidad
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-xs">
              Términos de Servicio
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-xs">
              Política de Cookies
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-xs">
              Aviso Legal
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

