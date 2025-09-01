import { Code, Smartphone, Database, Globe, Zap, Bot } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Desarrollo de Software",
      description: "Aplicaciones de escritorio y web personalizadas con las últimas tecnologías y mejores prácticas de desarrollo.",
      features: ["Arquitectura escalable", "Código limpio", "Testing automatizado", "Documentación completa"]
    },
    {
      icon: Smartphone,
      title: "Aplicaciones Móviles",
      description: "Apps nativas e híbridas para iOS y Android que ofrecen experiencias de usuario excepcionales.",
      features: ["React Native", "Flutter", "UI/UX optimizado", "Performance superior"]
    },
    {
      icon: Database,
      title: "Sistemas Empresariales",
      description: "Soluciones ERP, CRM y sistemas de gestión que optimizan los procesos de tu empresa.",
      features: ["Integración de datos", "Reportes avanzados", "Seguridad robusta", "Escalabilidad"]
    },
    {
      icon: Globe,
      title: "Páginas Web",
      description: "Sitios web modernos, responsivos y optimizados para SEO que convierten visitantes en clientes.",
      features: ["Diseño responsive", "SEO optimizado", "Carga rápida", "CMS personalizado"]
    },
    {
      icon: Zap,
      title: "Automatizaciones",
      description: "Automatización de procesos empresariales para aumentar la eficiencia y reducir costos operativos.",
      features: ["RPA", "APIs personalizadas", "Workflows", "Integración de sistemas"]
    },
    {
      icon: Bot,
      title: "Chatbots e IA",
      description: "Asistentes virtuales inteligentes y soluciones de IA que mejoran la atención al cliente.",
      features: ["NLP avanzado", "Machine Learning", "Integración multicanal", "Analytics detallados"]
    }
  ]

  return (
    <section id="servicios" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            <Zap size={16} className="mr-2" />
            Nuestros Servicios
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Soluciones Tecnológicas{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Integrales
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ofrecemos un amplio rango de servicios de desarrollo de software para cubrir todas las necesidades 
            tecnológicas de tu empresa, desde la conceptualización hasta la implementación y mantenimiento.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 border-border hover:border-primary/50 bg-card/50 backdrop-blur-sm"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent size={24} className="text-white" />
                  </div>
                  <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 md:p-12 border border-primary/20">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              ¿Tienes un proyecto en mente?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Conversemos sobre cómo podemos ayudarte a transformar tu idea en una solución tecnológica exitosa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105">
                Solicitar Cotización Gratuita
              </button>
              <button className="border border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full transition-all duration-300">
                Ver Casos de Estudio
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services

