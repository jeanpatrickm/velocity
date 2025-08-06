import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Car,
  Zap,
  Shield,
  Award,
  Star,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Gauge,
  Users,
  Trophy,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function VelocityMotorsLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-900/95 backdrop-blur-sm border-b border-blue-800/30">
        <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">
              Velocity Motors
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="#home"
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Início
            </Link>
            <Link
              href="#vehicles"
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Veículos
            </Link>
            <Link
              href="#services"
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Serviços
            </Link>
            <Link
              href="#about"
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Sobre
            </Link>
            <Link
              href="#contact"
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Contato
            </Link>
          </nav>
          <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white text-xs px-3 py-1">
            Agendar teste drive
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-16 min-h-screen flex items-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent z-10"></div>
        <div className="absolute inset-0"></div>
        <div className="container mx-auto px-4 lg:px-6 relative z-20">
          <div className="max-w-3xl">
            <Badge className="mb-6 bg-blue-600/20 text-blue-300 border-blue-500/30">
              Concessionária Premium
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Acelere Seus
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                {" "}
                Sonhos
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Descubra a mais exclusiva coleção de carros esportivos e de luxo.
              Na Velocity Motors, transformamos paixão por velocidade em
              realidade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Updated Link for "Ver Coleção" */}
              <Link href="#vehicles" passHref>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-3"
                >
                  Ver Coleção
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              {/* Updated Link for "Agendar Visita" */}
              <Link href="#contact" passHref>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-3 bg-transparent"
                >
                  Agendar Visita
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-8 right-8 hidden lg:flex space-x-6 z-20">
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 border border-blue-800/30">
            <div className="text-2xl font-bold text-blue-400">500+</div>
            <div className="text-sm text-gray-300">Carros Vendidos</div>
          </div>
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 border border-blue-800/30">
            <div className="text-2xl font-bold text-blue-400">15+</div>
            <div className="text-sm text-gray-300">Anos de Experiência</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-600/20 text-blue-300 border-blue-500/30">
              Nossos Serviços
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Experiência Completa em
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                {" "}
                Automóveis
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Oferecemos muito mais que vendas. Uma experiência completa para
              entusiastas automotivos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 border-blue-800/30 hover:border-blue-600/50 transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Car className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Vendas Premium
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Coleção exclusiva de carros esportivos e de luxo das melhores
                  marcas mundiais.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-800/30 hover:border-blue-600/50 transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Gauge className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Test Drive
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Experimente a potência e performance dos nossos veículos em
                  pista profissional.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-800/30 hover:border-blue-600/50 transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Garantia Total
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Cobertura completa e suporte técnico especializado para sua
                  tranquilidade.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-800/30 hover:border-blue-600/50 transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Financiamento
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Condições especiais e financiamento personalizado para
                  realizar seu sonho.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-800/30 hover:border-blue-600/50 transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Consultoria
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Especialistas dedicados para encontrar o veículo perfeito para
                  você.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-800/30 hover:border-blue-600/50 transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Trophy className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Pós-Venda
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Manutenção especializada e peças originais para manter a
                  performance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section id="vehicles" className="py-20">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-600/20 text-blue-300 border-blue-500/30">
              Coleção Exclusiva
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Veículos em
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                {" "}
                Destaque
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 border-blue-800/30 overflow-hidden group hover:border-blue-600/50 transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/ferrari.webp"
                  alt="Ferrari 488 GTB"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-red-600 text-white">Novo</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Ferrari 488 GTB
                </h3>
                <p className="text-gray-300 mb-4">
                  V8 Turbo • 670 HP • 0-100 km/h em 3.0s
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-blue-400">
                    R$ 2.890.000
                  </span>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Ver Detalhes
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-800/30 overflow-hidden group hover:border-blue-600/50 transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/lambo.webp"
                  alt="Lamborghini Huracán"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-orange-600 text-white">Destaque</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Lamborghini Huracán
                </h3>
                <p className="text-gray-300 mb-4">
                  V10 • 640 HP • 0-100 km/h em 3.2s
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-blue-400">
                    R$ 3.200.000
                  </span>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Ver Detalhes
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-800/30 overflow-hidden group hover:border-blue-600/50 transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/porsche.jpg"
                  alt="Porsche 911 Turbo S"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-blue-600 text-white">Premium</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Porsche 911 Turbo S
                </h3>
                <p className="text-gray-300 mb-4">
                  H6 Turbo • 650 HP • 0-100 km/h em 2.7s
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-blue-400">
                    R$ 1.890.000
                  </span>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Ver Detalhes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            {/* Updated Link for "Ver Todos os Veículos" */}
            <Link href="#vehicles" passHref>
              <Button
                size="lg"
                variant="outline"
                className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white bg-transparent"
              >
                Ver Todos os Veículos
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section (Placeholder) */}
      <section id="about" className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-4 lg:px-6 text-center">
          <Badge className="mb-4 bg-blue-600/20 text-blue-300 border-blue-500/30">
            Sobre Nós
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nossa
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              {" "}
              História
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Na Velocity Motors, somos apaixonados por carros de luxo e
            esportivos. Com mais de 15 anos de experiência, construímos uma
            reputação de excelência, confiança e um atendimento ao cliente
            incomparável. Nosso objetivo é proporcionar uma experiência única na
            aquisição do seu veículo dos sonhos.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-600/20 text-blue-300 border-blue-500/30">
              Depoimentos
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              O Que Nossos
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                {" "}
                Clientes Dizem
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 border-blue-800/30">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">
                  &quot;Experiência incrível! A equipe da Velocity Motors é
                  extremamente profissional e me ajudou a encontrar o carro dos
                  meus sonhos.&quot;
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">RC</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">
                      Ricardo Costa
                    </div>
                    <div className="text-gray-400 text-sm">Empresário</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-800/30">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">
                  &quot;Atendimento excepcional e carros impecáveis. O test
                  drive foi uma experiência única que me convenceu na
                  hora.&quot;
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">MS</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">Marina Silva</div>
                    <div className="text-gray-400 text-sm">Advogada</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-800/30">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">
                  &quot;Comprei meu terceiro carro aqui. A confiança e qualidade
                  da Velocity Motors são incomparáveis no mercado.&quot;
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">AF</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">
                      André Ferreira
                    </div>
                    <div className="text-gray-400 text-sm">Médico</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="bg-gradient-to-r from-blue-900 to-slate-800 rounded-3xl p-12 text-center border border-blue-800/30">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Pronto Para Acelerar?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Entre em contato conosco e descubra como podemos tornar seu sonho
              automotivo realidade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Input
                placeholder="Seu melhor e-mail"
                className="bg-slate-800 border-blue-700 text-white placeholder-gray-400"
              />
              <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8">
                Contatar Agora
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 border-t border-blue-800/30">
        <div className="container mx-auto px-4 lg:px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-white">
                  Velocity Motors
                </span>
              </div>
              <p className="text-gray-300 mb-6">
                A concessionária premium que transforma paixão por velocidade em
                realidade.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <span className="text-white text-sm font-bold">f</span>
                </div>
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <span className="text-white text-sm font-bold">ig</span>
                </div>
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <span className="text-white text-sm font-bold">yt</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-6">Navegação</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="#home"
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    Início
                  </Link>
                </li>
                <li>
                  <Link
                    href="#vehicles"
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    Veículos
                  </Link>
                </li>
                <li>
                  <Link
                    href="#services"
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    Serviços
                  </Link>
                </li>
                <li>
                  <Link
                    href="#about"
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    Sobre Nós
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-6">Serviços</h3>
              <ul className="space-y-3">
                <li>
                  <span className="text-gray-300">Vendas Premium</span>
                </li>
                <li>
                  <span className="text-gray-300">Test Drive</span>
                </li>
                <li>
                  <span className="text-gray-300">Financiamento</span>
                </li>
                <li>
                  <span className="text-gray-300">Pós-Venda</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-6">Contato</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-blue-400" />
                  <span className="text-gray-300">(11) 9999-8888</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-blue-400" />
                  <span className="text-gray-300">
                    contato@velocitymotors.com
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-blue-400" />
                  <span className="text-gray-300">
                    Av. Paulista, 1000 - São Paulo
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-blue-800/30 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Velocity Motors. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
