import { useState } from 'react'
import { Mail, Phone, MapPin, Send, Clock, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí iría la lógica para enviar el formulario
    console.log('Form submitted:', formData)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "contacto@daeonixsystems.com",
      description: "Respuesta en menos de 24 horas"
    },
    {
      icon: Phone,
      title: "Teléfono",
      content: "+52 (55) 1234-5678",
      description: "Lunes a Viernes, 9:00 - 18:00"
    },
    {
      icon: MapPin,
      title: "Oficina",
      content: "Ciudad de México, México",
      description: "Disponible para reuniones presenciales"
    },
    {
      icon: Clock,
      title: "Horario",
      content: "Lun - Vie: 9:00 - 18:00",
      description: "Soporte 24/7 para clientes premium"
    }
  ]

  const services = [
    "Desarrollo de Software",
    "Aplicaciones Móviles",
    "Sistemas Empresariales",
    "Páginas Web",
    "Automatizaciones",
    "Chatbots e IA",
    "Consultoría Tecnológica",
    "Otro"
  ]

  return (
    <section id="contacto" className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            <MessageCircle size={16} className="mr-2" />
            Contacto
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Hablemos de tu{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Proyecto
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            ¿Tienes una idea que quieres convertir en realidad? Estamos aquí para ayudarte. 
            Contáctanos y descubre cómo podemos impulsar tu negocio con tecnología.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">Solicitar Cotización</CardTitle>
              <p className="text-muted-foreground">
                Completa el formulario y te contactaremos en menos de 24 horas.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2">
                    Empresa
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                    placeholder="Nombre de tu empresa"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium mb-2">
                    Servicio de Interés *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  >
                    <option value="">Selecciona un servicio</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background resize-none"
                    placeholder="Cuéntanos sobre tu proyecto, objetivos y cualquier detalle relevante..."
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold py-3 rounded-lg group"
                >
                  Enviar Mensaje
                  <Send size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="grid gap-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon
                return (
                  <Card key={index} className="border-border hover:border-primary/50 transition-colors bg-card/50 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center flex-shrink-0">
                          <IconComponent size={20} className="text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg mb-1">{info.title}</h3>
                          <p className="text-primary font-medium mb-1">{info.content}</p>
                          <p className="text-muted-foreground text-sm">{info.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* CTA Card */}
            <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-bold mb-4">¿Necesitas una respuesta inmediata?</h3>
                <p className="text-muted-foreground mb-6">
                  Para consultas urgentes o proyectos con fechas límite ajustadas, 
                  contáctanos directamente por WhatsApp.
                </p>
                <Button 
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full"
                >
                  <MessageCircle size={18} className="mr-2" />
                  WhatsApp: +52 (55) 1234-5678
                </Button>
              </CardContent>
            </Card>

            {/* FAQ Preview */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg">Preguntas Frecuentes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm mb-1">¿Cuánto tiempo toma un proyecto?</h4>
                  <p className="text-muted-foreground text-xs">
                    Depende de la complejidad, pero típicamente entre 4-12 semanas.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">¿Ofrecen soporte post-lanzamiento?</h4>
                  <p className="text-muted-foreground text-xs">
                    Sí, incluimos 3 meses de soporte gratuito en todos los proyectos.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">¿Trabajan con startups?</h4>
                  <p className="text-muted-foreground text-xs">
                    Absolutamente, tenemos planes especiales para startups y emprendedores.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

