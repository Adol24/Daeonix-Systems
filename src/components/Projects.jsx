import { useState } from 'react'
import { ExternalLink, Github, ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'web', name: 'Desarrollo Web' },
    { id: 'mobile', name: 'Apps Móviles' },
    { id: 'enterprise', name: 'Sistemas Empresariales' },
    { id: 'automation', name: 'Automatización' }
  ]

  const projects = [
    {
      id: 1,
      title: "E-commerce Avanzado",
      category: "web",
      description: "Plataforma de comercio electrónico con gestión de inventario, pagos integrados y analytics en tiempo real.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
      results: ["300% aumento en ventas", "50% reducción en tiempo de carga", "99.9% uptime"],
      link: "#",
      github: "#"
    },
    {
      id: 2,
      title: "App de Delivery",
      category: "mobile",
      description: "Aplicación móvil para delivery con tracking en tiempo real, pagos digitales y sistema de calificaciones.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
      technologies: ["React Native", "Firebase", "Google Maps", "PayPal"],
      results: ["10K+ descargas", "4.8★ rating", "40% retención usuarios"],
      link: "#",
      github: "#"
    },
    {
      id: 3,
      title: "Sistema ERP Manufacturero",
      category: "enterprise",
      description: "Sistema integral de gestión empresarial para industria manufacturera con módulos de producción, inventario y finanzas.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      technologies: ["Angular", "Java Spring", "Oracle", "Docker"],
      results: ["60% eficiencia operativa", "Reducción 80% errores", "ROI 250%"],
      link: "#",
      github: "#"
    },
    {
      id: 4,
      title: "Automatización de Procesos",
      category: "automation",
      description: "Bot de automatización para procesamiento de documentos y generación de reportes automáticos.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
      technologies: ["Python", "Selenium", "OCR", "AWS"],
      results: ["90% tiempo ahorrado", "Cero errores manuales", "24/7 operación"],
      link: "#",
      github: "#"
    },
    {
      id: 5,
      title: "Portal Corporativo",
      category: "web",
      description: "Portal web corporativo con intranet, gestión de empleados y sistema de comunicación interna.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
      technologies: ["Vue.js", "Laravel", "MySQL", "Redis"],
      results: ["500+ usuarios activos", "70% mejora comunicación", "Adopción 95%"],
      link: "#",
      github: "#"
    },
    {
      id: 6,
      title: "App Fitness Tracker",
      category: "mobile",
      description: "Aplicación de seguimiento de fitness con IA para recomendaciones personalizadas y gamificación.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      technologies: ["Flutter", "TensorFlow", "Firebase", "HealthKit"],
      results: ["50K+ usuarios", "85% engagement", "4.9★ rating"],
      link: "#",
      github: "#"
    }
  ]

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  return (
    <section id="proyectos" className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            <ArrowRight size={16} className="mr-2" />
            Nuestros Proyectos
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Casos de{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Éxito
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Descubre algunos de nuestros proyectos más destacados y los resultados excepcionales 
            que hemos logrado para nuestros clientes.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-full transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-primary to-accent text-white border-0'
                  : 'border-primary/30 text-foreground hover:border-primary hover:text-primary'
              }`}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card 
              key={project.id} 
              className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-border hover:border-primary/50 bg-card"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Overlay buttons */}
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button size="icon" variant="secondary" className="w-8 h-8 bg-white/90 hover:bg-white">
                    <ExternalLink size={16} />
                  </Button>
                  <Button size="icon" variant="secondary" className="w-8 h-8 bg-white/90 hover:bg-white">
                    <Github size={16} />
                  </Button>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Results */}
                <div className="space-y-1 mb-4">
                  {project.results.map((result, index) => (
                    <div key={index} className="flex items-center text-xs text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2"></div>
                      {result}
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  className="w-full border-primary/30 text-primary hover:bg-primary hover:text-white group/btn"
                >
                  Ver Caso de Estudio
                  <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full"
          >
            Ver Más Proyectos
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Projects

