import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, Star, Camera, Compass, Plane } from 'lucide-react';
import BackButton from '../../components/BackButton';

const Tourism: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Todos os Destinos' },
    { id: 'national', label: 'Nacional' },
    { id: 'international', label: 'Internacional' },
    { id: 'adventure', label: 'Aventura' },
    { id: 'relax', label: 'Relaxamento' }
  ];

  const packages = [
    {
      id: 1,
      title: 'Chapada Diamantina - Bahia',
      category: 'national',
      location: 'Lençóis, BA',
      duration: '5 dias / 4 noites',
      price: 1200,
      people: 'Até 8 pessoas',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/2132126/pexels-photo-2132126.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Explore cachoeiras cristalinas, grutas misteriosas e paisagens de tirar o fôlego na Chapada Diamantina.',
      highlights: ['Cachoeira da Fumaça', 'Gruta Azul', 'Vale do Pati', 'Poço Encantado'],
      includes: ['Hospedagem', 'Guia local', 'Transporte', 'Café da manhã'],
      difficulty: 'Moderada'
    },
    {
      id: 2,
      title: 'Torres del Paine - Chile',
      category: 'international',
      location: 'Patagônia, Chile',
      duration: '7 dias / 6 noites',
      price: 2800,
      people: 'Até 6 pessoas',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Aventura épica na Patagônia chilena, com trekkings inesquecíveis e paisagens selvagens.',
      highlights: ['Torres del Paine', 'Glaciar Grey', 'Lago Pehoé', 'Cuernos del Paine'],
      includes: ['Hospedagem', 'Guia especializado', 'Equipamentos', 'Todas as refeições'],
      difficulty: 'Desafiadora'
    },
    {
      id: 3,
      title: 'Fernando de Noronha',
      category: 'relax',
      location: 'Pernambuco, Brasil',
      duration: '4 dias / 3 noites',
      price: 2200,
      people: 'Até 4 pessoas',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Paraíso tropical com praias paradisíacas e vida marinha exuberante.',
      highlights: ['Baía dos Porcos', 'Dois Irmãos', 'Projeto Tamar', 'Mergulho com golfinhos'],
      includes: ['Hospedagem', 'Taxa ambiental', 'Passeios marítimos', 'Mergulho'],
      difficulty: 'Leve'
    },
    {
      id: 4,
      title: 'Machu Picchu Express',
      category: 'adventure',
      location: 'Cusco, Peru',
      duration: '6 dias / 5 noites',
      price: 1800,
      people: 'Até 10 pessoas',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Descubra a majestosa cidadela inca e a rica cultura andina em uma jornada inesquecível.',
      highlights: ['Machu Picchu', 'Vale Sagrado', 'Pisac', 'Ollantaytambo'],
      includes: ['Hospedagem', 'Guia em português', 'Trem para Machu Picchu', 'Todas as entradas'],
      difficulty: 'Moderada'
    }
  ];

  const customTrips = [
    {
      id: 1,
      title: 'Lua de Mel Tropical',
      description: 'Roteiros românticos personalizados para casais',
      image: 'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Aventura em Família',
      description: 'Experiências seguras e divertidas para toda família',
      image: 'https://images.pexels.com/photos/2982449/pexels-photo-2982449.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Expedições Fotográficas',
      description: 'Destinos únicos para capturar imagens incríveis',
      image: 'https://images.pexels.com/photos/1619301/pexels-photo-1619301.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
    }
  ];

  const filteredPackages = selectedCategory === 'all' 
    ? packages 
    : packages.filter(pkg => pkg.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Leve':
        return 'text-green-600 bg-green-100';
      case 'Moderada':
        return 'text-yellow-600 bg-yellow-100';
      case 'Desafiadora':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <BackButton />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Sua Próxima Aventura Espera
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubra destinos incríveis e crie memórias inesquecíveis com nossos
            roteiros exclusivos e experiências personalizadas.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16"
        >
          {[
            { icon: MapPin, label: 'Destinos', value: '50+' },
            { icon: Users, label: 'Viajantes Felizes', value: '2.3k+' },
            { icon: Compass, label: 'Roteiros Exclusivos', value: '120+' },
            { icon: Star, label: 'Avaliação Média', value: '4.9' }
          ].map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="text-teal-600" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </motion.div>

        {/* Categories Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-12 border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Nossos Pacotes</h2>
          
          <div className="flex flex-wrap gap-3 mb-6">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {filteredPackages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-3 py-1 rounded-full">
                  <div className="flex items-center gap-1">
                    <Star className="text-yellow-400 fill-current" size={16} />
                    <span className="text-sm font-medium">{pkg.rating}</span>
                  </div>
                </div>
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(pkg.difficulty)}`}>
                  {pkg.difficulty}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {pkg.title}
                </h3>
                
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    <span>{pkg.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{pkg.people}</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {pkg.description}
                </p>

                {/* Highlights */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Principais Atrações:</h4>
                  <div className="flex flex-wrap gap-2">
                    {pkg.highlights.slice(0, 3).map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-teal-100 text-teal-700 text-xs rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                    {pkg.highlights.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        +{pkg.highlights.length - 3} mais
                      </span>
                    )}
                  </div>
                </div>

                {/* Includes */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Incluso no Pacote:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                    {pkg.includes.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-teal-600 rounded-full" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-gray-600">A partir de</p>
                    <p className="text-2xl font-bold text-gray-900">
                      R$ {pkg.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500">por pessoa</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-gradient-to-r from-teal-600 to-teal-700 text-white py-3 rounded-lg font-semibold hover:from-teal-700 hover:to-teal-800 transition-all duration-200">
                    Reservar Agora
                  </button>
                  
                  <button className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-teal-600 hover:text-teal-600 transition-colors duration-200">
                    Detalhes
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom Trips Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Roteiros Personalizados
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {customTrips.map((trip, index) => (
              <motion.div
                key={trip.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
              >
                <img
                  src={trip.image}
                  alt={trip.title}
                  className="w-full h-40 object-cover"
                />
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {trip.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {trip.description}
                  </p>
                  <button className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors duration-200">
                    Solicitar Orçamento
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-teal-600 to-teal-800 rounded-xl text-white p-12 text-center"
        >
          <div className="flex items-center justify-center mb-6">
            <Plane className="text-white" size={48} />
          </div>
          <h2 className="text-3xl font-bold mb-4">
            Pronto para sua Próxima Aventura?
          </h2>
          <p className="text-xl mb-8 text-teal-100">
            Entre em contato conosco e vamos criar o roteiro perfeito para você
          </p>
          <button className="bg-white text-teal-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200">
            Planejar Minha Viagem
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Tourism;