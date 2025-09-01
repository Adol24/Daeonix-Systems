import { useState, useEffect } from 'react'
import { ArrowRight, Code, Smartphone, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Hero = () => {
  const [currentText, setCurrentText] = useState(0)
  
  const texts = [
    "Desarrollo de Software",
    "Aplicaciones Móviles", 
    "Sistemas Empresariales",
    "Automatizaciones",
    "Soluciones de IA"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [texts.length])

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted">
        {/* Geometric shapes */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute top-40 right-20 w-32 h-32 bg-accent/10 rounded-full blur-xl animate-pulse delay-1000" />
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-primary/10 rounded-full blur-xl animate-pulse delay-2000" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,102,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,102,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <Zap size={16} className="mr-2" />
              Innovación Tecnológica
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Transformamos Ideas en{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {texts[currentText]}
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
              En Daeonix Systems creamos soluciones tecnológicas innovadoras que impulsan el crecimiento 
              de tu negocio. Desde aplicaciones móviles hasta sistemas empresariales complejos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold px-8 py-4 rounded-full group"
              >
                Ver Nuestros Proyectos
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full"
              >
                Solicitar Consulta
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-border">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-primary">100+</div>
                <div className="text-sm text-muted-foreground">Proyectos Completados</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">Años de Experiencia</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Clientes Satisfechos</div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="relative w-full max-w-lg mx-auto">
              {/* Main container */}
              <div className="relative bg-gradient-to-br from-card to-muted rounded-3xl p-8 shadow-2xl border border-border">
                {/* Floating elements */}
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                  <Code size={24} className="text-white" />
                </div>
                
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center shadow-lg animate-bounce delay-500">
                  <Smartphone size={24} className="text-white" />
                </div>

                {/* Code snippet mockup */}
                <div className="bg-background rounded-xl p-4 font-mono text-sm border border-border">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-primary">const</div>
                    <div className="text-accent ml-4">solution = await</div>
                    <div className="text-foreground ml-8">{'daeonix.create({'}</div>
                    <div className="text-muted-foreground ml-12">innovation: true,</div>
                    <div className="text-muted-foreground ml-12">quality: 'premium',</div>
                    <div className="text-muted-foreground ml-12">results: 'guaranteed'</div>
                    <div className="text-foreground ml-8">{'})'};</div>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute bottom-4 right-4 w-8 h-8 bg-accent/20 rounded-full animate-ping"></div>
                <div className="absolute top-1/2 left-4 w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              </div>

              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl -z-10 scale-110"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero

