import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Target, Calendar, MapPin, DollarSign } from 'lucide-react';
import BackButton from '../../components/BackButton';

const Social: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Todas as Causas' },
    { id: 'education', label: 'Educação' },
    { id: 'health', label: 'Saúde' },
    { id: 'environment', label: 'Meio Ambiente' },
    { id: 'community', label: 'Comunidade' }
  ];

  const campaigns = [
    {
      id: 1,
      title: 'Educação para Todos',
      description: 'Projeto que oferece bolsas de estudo para crianças em situação de vulnerabilidade social.',
      category: 'education',
      goal: 50000,
      raised: 32500,
      participants: 127,
      daysLeft: 15,
      image: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      location: 'São Paulo, SP'
    },
    {
      id: 2,
      title: 'Saúde na Comunidade',
      description: 'Campanhas de vacinação e consultas médicas gratuitas em comunidades carentes.',
      category: 'health',
      goal: 75000,
      raised: 48200,
      participants: 89,
      daysLeft: 22,
      image: 'https://images.pexels.com/photos/6129031/pexels-photo-6129031.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      location: 'Rio de Janeiro, RJ'
    },
    {
      id: 3,
      title: 'Preservação Ambiental',
      description: 'Reflorestamento de áreas degradadas e educação ambiental para escolas.',
      category: 'environment',
      goal: 40000,
      raised: 28700,
      participants: 203,
      daysLeft: 8,
      image: 'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      location: 'Brasília, DF'
    }
  ];

  const events = [
    {
      id: 1,
      title: 'Mutirão de Limpeza - Parque Central',
      date: '2025-01-20',
      time: '08:00',
      location: 'São Paulo, SP',
      volunteers: 45,
      image: 'https://images.pexels.com/photos/2547565/pexels-photo-2547565.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Aula de Reforço Escolar',
      date: '2025-01-22',
      time: '14:00',
      location: 'Rio de Janeiro, RJ',
      volunteers: 23,
      image: 'https://images.pexels.com/photos/8613311/pexels-photo-8613311.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'
    }
  ];

  const filteredCampaigns = selectedCategory === 'all' 
    ? campaigns 
    : campaigns.filter(campaign => campaign.category === selectedCategory);

  const calculatePercentage = (raised: number, goal: number) => {
    return Math.min((raised / goal) * 100, 100);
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
            Causas que Tocam o Coração
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforme vidas e faça a diferença. Participe dos nossos projetos sociais
            e ajude a construir um futuro melhor para todos.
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
            { icon: Heart, label: 'Vidas Impactadas', value: '2,450' },
            { icon: Users, label: 'Voluntários Ativos', value: '389' },
            { icon: Target, label: 'Projetos Ativos', value: '12' },
            { icon: DollarSign, label: 'Arrecadado', value: 'R$ 156k' }
          ].map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="text-green-600" size={32} />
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
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Campanhas Ativas</h2>
          
          <div className="flex flex-wrap gap-3 mb-6">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Campaigns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {filteredCampaigns.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-3 py-1 rounded-full text-sm font-medium">
                  {campaign.daysLeft} dias restantes
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {campaign.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {campaign.description}
                </p>
                
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <MapPin size={16} />
                  <span>{campaign.location}</span>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span>Arrecadado</span>
                    <span>{calculatePercentage(campaign.raised, campaign.goal).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${calculatePercentage(campaign.raised, campaign.goal)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <span>R$ {campaign.raised.toLocaleString()}</span>
                    <span>Meta: R$ {campaign.goal.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-green-600" />
                    <span className="text-sm text-gray-600">
                      {campaign.participants} participantes
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-200">
                    Doar Agora
                  </button>
                  <button className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-green-600 hover:text-green-600 transition-colors duration-200">
                    Voluntariar
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Events Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Próximos Eventos
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-40 object-cover"
                />
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {event.title}
                  </h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar size={16} />
                      <span>{new Date(event.date).toLocaleDateString('pt-BR')} às {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin size={16} />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users size={16} />
                      <span>{event.volunteers} voluntários inscritos</span>
                    </div>
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200">
                    Participar do Evento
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
          className="bg-gradient-to-r from-green-600 to-green-800 rounded-xl text-white p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">
            Quer Criar Sua Própria Campanha?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Tem uma causa que te move? Vamos ajudar você a mobilizar pessoas e recursos
          </p>
          <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200">
            Propor Projeto
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Social;