import { Users, Target, Award, Lightbulb } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const About = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovación",
      description: "Utilizamos las tecnologías más avanzadas para crear soluciones que marquen la diferencia."
    },
    {
      icon: Award,
      title: "Calidad",
      description: "Nos comprometemos con la excelencia en cada línea de código y cada proyecto entregado."
    },
    {
      icon: Users,
      title: "Colaboración",
      description: "Trabajamos de la mano con nuestros clientes para entender y superar sus expectativas."
    },
    {
      icon: Target,
      title: "Resultados",
      description: "Nos enfocamos en generar valor real y resultados medibles para tu negocio."
    }
  ]

  const team = [
    {
      name: "Alex Rodriguez",
      role: "CEO & Fundador",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      description: "10+ años en desarrollo de software empresarial"
    },
    {
      name: "Maria González",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      description: "Experta en arquitectura de sistemas y DevOps"
    },
    {
      name: "Carlos Mendez",
      role: "Lead Developer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      description: "Especialista en desarrollo full-stack y móvil"
    },
    {
      name: "Ana Silva",
      role: "UX/UI Designer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      description: "Diseñadora con enfoque en experiencia de usuario"
    }
  ]

  const stats = [
    { number: "100+", label: "Proyectos Completados" },
    { number: "50+", label: "Clientes Satisfechos" },
    { number: "5+", label: "Años de Experiencia" },
    { number: "24/7", label: "Soporte Técnico" }
  ]

  return (
    <section id="nosotros" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            <Users size={16} className="mr-2" />
            Sobre Nosotros
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Conoce a{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Daeonix Systems
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Somos un equipo apasionado de desarrolladores, diseñadores y estrategas tecnológicos 
            comprometidos con transformar ideas en soluciones digitales exitosas.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-primary">Nuestra Misión</h3>
            <p className="text-muted-foreground mb-6">
              Empoderar a las empresas con soluciones tecnológicas innovadoras que impulsen su 
              crecimiento y les permitan destacar en un mundo digital en constante evolución.
            </p>
            <p className="text-muted-foreground">
              Creemos que la tecnología debe ser un catalizador para el éxito empresarial, 
              no una barrera. Por eso, nos enfocamos en crear soluciones intuitivas, 
              escalables y que generen valor real.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4 text-primary">Nuestra Visión</h3>
            <p className="text-muted-foreground mb-6">
              Ser reconocidos como la empresa líder en desarrollo de software personalizado, 
              conocida por nuestra innovación, calidad excepcional y compromiso con el éxito 
              de nuestros clientes.
            </p>
            <p className="text-muted-foreground">
              Aspiramos a ser el socio tecnológico de confianza que las empresas eligen 
              cuando buscan transformar sus operaciones y alcanzar nuevos niveles de eficiencia.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center mb-12">Nuestros Valores</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <Card key={index} className="text-center border-border hover:border-primary/50 transition-colors bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <IconComponent size={28} className="text-white" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2">{value.title}</h4>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center mb-12">Nuestro Equipo</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg bg-card">
                <CardContent className="p-6">
                  <div className="relative mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-primary/20"
                    />
                    <div className="absolute inset-0 w-24 h-24 rounded-full mx-auto bg-gradient-to-br from-primary/20 to-accent/20"></div>
                  </div>
                  <h4 className="text-lg font-semibold mb-1">{member.name}</h4>
                  <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-xs">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 md:p-12 border border-primary/20">
          <h3 className="text-2xl font-bold text-center mb-12">Nuestros Números</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

