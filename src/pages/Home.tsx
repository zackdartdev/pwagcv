import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Users, 
  Home as HomeIcon, 
  Car, 
  GraduationCap, 
  Plane,
  ChevronRight,
  Star
} from 'lucide-react';

const Home: React.FC = () => {
  const services = [
    {
      icon: Heart,
      title: 'Saúde Com Você',
      description: 'Cuidados médicos especializados com foco no seu bem-estar integral.',
      path: '/saude',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Social Com Você',
      description: 'Projetos sociais que transformam comunidades e impactam vidas.',
      path: '/social',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: HomeIcon,
      title: 'Imóvel Com Você',
      description: 'Encontre o lar perfeito para sua família com nossa consultoria especializada.',
      path: '/imovel',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      icon: Car,
      title: 'Carros Com Você',
      description: 'Parcerias automotivas que conectam você ao veículo dos seus sonhos.',
      path: '/carros',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: GraduationCap,
      title: 'Educação Com Você',
      description: 'Conhecimento transformador através de cursos e capacitações.',
      path: '/educacao',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Plane,
      title: 'Turismo Com Você',
      description: 'Experiências de viagem únicas e roteiros personalizados.',
      path: '/turismo',
      color: 'from-teal-500 to-cyan-500'
    }
  ];

  const testimonials = [
    {
      name: 'Maria Silva',
      text: 'O atendimento médico foi excepcional. Senti-me realmente cuidada.',
      rating: 5,
      service: 'Saúde Com Você'
    },
    {
      name: 'João Santos',
      text: 'Encontrei minha casa dos sonhos com o apoio da equipe especializada.',
      rating: 5,
      service: 'Imóvel Com Você'
    },
    {
      name: 'Ana Costa',
      text: 'Os cursos transformaram minha carreira profissional completamente.',
      rating: 5,
      service: 'Educação Com Você'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 px-4"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Com você, em todas as áreas da vida.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto"
          >
            Um ecossistema que integra saúde, educação, moradia e mais, com propósito.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link
              to="/saude"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              Agende sua Consulta
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-20 px-4 bg-gray-50"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Integrando, Simplificando e Transformando Vidas
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            No Grupo Com Você, acreditamos que a vida é feita de conexões. Por isso, criamos um
            ecossistema integrado que une saúde, educação, moradia, mobilidade e experiências em
            uma única plataforma. Nossa missão é estar com você em cada momento importante,
            oferecendo soluções que simplificam sua jornada e potencializam seus sonhos.
          </p>
        </div>
      </motion.section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Braços
            </h2>
            <p className="text-lg text-gray-600">
              Conheça cada vertente do Grupo Com Você
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.path}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <Link to={service.path}>
                    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 h-full border border-gray-100">
                      <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="text-white" size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {service.description}
                      </p>
                      <div className="flex items-center text-blue-600 group-hover:text-blue-700 transition-colors duration-200">
                        <span className="font-medium">Saiba mais</span>
                        <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Digital Solution Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              A Plataforma Digital: Conectividade e Eficiência
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                API-First: A Ponte Digital
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Nossa arquitetura API-first conecta todos os serviços de forma seamless,
                permitindo integração total entre as diferentes áreas do ecossistema.
                Isso significa que seus dados, preferências e histórico estão sempre
                sincronizados, proporcionando uma experiência única e personalizada.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Progressive Web App: Um App na Palma da Sua Mão
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Acesse todos os nossos serviços através de uma interface moderna e
                responsiva que funciona perfeitamente em qualquer dispositivo.
                Sem necessidade de downloads, com performance de aplicativo nativo
                e sempre atualizado com as últimas funcionalidades.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              O Que Dizem Nossos Clientes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={16} />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-blue-600 text-sm">{testimonial.service}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para Simplificar?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Junte-se a milhares de pessoas que já descobriram a conveniência de ter
            tudo integrado em um só lugar.
          </p>
          <Link
            to="/contato"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Fale Conosco
          </Link>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;