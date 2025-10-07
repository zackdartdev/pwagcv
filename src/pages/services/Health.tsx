import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Search, MapPin, Clock, Star, ChevronRight } from 'lucide-react';
import BackButton from '../../components/BackButton';

const Health: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const specialties = [
    'Cardiologia',
    'Dermatologia',
    'Ginecologia',
    'Neurologia',
    'Oftalmologia',
    'Ortopedia',
    'Pediatria',
    'Psiquiatria'
  ];

  const doctors = [
    {
      id: 1,
      name: 'Dr. Carlos Silva',
      specialty: 'Cardiologia',
      rating: 4.9,
      experience: '15 anos',
      location: 'Clínica Central - SP',
      image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      nextAvailable: '2025-01-15',
      consultationFee: 180
    },
    {
      id: 2,
      name: 'Dra. Maria Santos',
      specialty: 'Dermatologia',
      rating: 4.8,
      experience: '12 anos',
      location: 'Clínica Norte - SP',
      image: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      nextAvailable: '2025-01-16',
      consultationFee: 150
    },
    {
      id: 3,
      name: 'Dr. João Oliveira',
      specialty: 'Ortopedia',
      rating: 4.7,
      experience: '20 anos',
      location: 'Hospital São Paulo',
      image: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      nextAvailable: '2025-01-17',
      consultationFee: 200
    }
  ];

  const availableTimes = [
    '08:00', '09:00', '10:00', '11:00',
    '14:00', '15:00', '16:00', '17:00'
  ];

  const filteredDoctors = doctors.filter(doctor => 
    (selectedSpecialty === '' || doctor.specialty === selectedSpecialty) &&
    (searchQuery === '' || doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
     doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()))
  );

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
            Sua Jornada de Bem-Estar Começa Aqui
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conectamos você aos melhores profissionais de saúde com o cuidado e 
            a atenção que você merece.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-12 border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Encontre o Profissional Ideal
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Especialidade
              </label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Todas as especialidades</option>
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Buscar por nome
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Nome do médico ou especialidade"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Data preferencial
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
        </motion.div>

        {/* Doctors List */}
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Profissionais Disponíveis ({filteredDoctors.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {filteredDoctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  {/* Doctor Info */}
                  <div className="lg:col-span-2">
                    <div className="flex items-start gap-6">
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-24 h-24 rounded-xl object-cover shadow-lg"
                      />
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {doctor.name}
                        </h3>
                        
                        <div className="space-y-2 mb-4">
                          <p className="text-blue-600 font-semibold">
                            {doctor.specialty}
                          </p>
                          
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Star className="text-yellow-400 fill-current" size={16} />
                              <span className="font-medium">{doctor.rating}</span>
                            </div>
                            <span>{doctor.experience} de experiência</span>
                          </div>
                          
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin size={16} />
                            <span>{doctor.location}</span>
                          </div>
                        </div>
                        
                        <p className="text-2xl font-bold text-gray-900">
                          R$ {doctor.consultationFee}
                          <span className="text-sm font-normal text-gray-600"> / consulta</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Available Times */}
                  <div className="lg:col-span-2">
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="text-blue-600" size={20} />
                        <span className="font-semibold text-gray-900">
                          Próxima disponibilidade: {new Date(doctor.nextAvailable).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-2">
                        {availableTimes.slice(0, 4).map(time => (
                          <button
                            key={time}
                            className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors duration-200"
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transform hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2">
                        <Calendar size={18} />
                        Agendar Consulta
                      </button>
                      
                      <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors duration-200 flex items-center justify-center gap-2">
                        Ver Perfil
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl text-white p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">
            Emergência? Atendimento 24h
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Para casos urgentes, nossa equipe está disponível 24 horas por dia
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200">
            Ligar Agora: (11) 9999-9999
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Health;