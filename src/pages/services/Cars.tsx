import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Filter, Fuel, Calendar, Settings, DollarSign, Star } from 'lucide-react';
import BackButton from '../../components/BackButton';

const Cars: React.FC = () => {
  const [filters, setFilters] = useState({
    brand: '',
    type: '',
    year: '',
    fuel: '',
    priceRange: ''
  });

  const brands = ['Toyota', 'Honda', 'Volkswagen', 'Ford', 'Chevrolet', 'Nissan'];
  const types = ['Hatch', 'Sedan', 'SUV', 'Pickup', 'Crossover'];
  const fuels = ['Flex', 'Gasolina', 'Elétrico', 'Híbrido'];
  const priceRanges = [
    'Até R$ 30.000',
    'R$ 30.000 - R$ 50.000',
    'R$ 50.000 - R$ 100.000',
    'Acima de R$ 100.000'
  ];

  const cars = [
    {
      id: 1,
      brand: 'Toyota',
      model: 'Corolla XEI',
      year: 2022,
      price: 95000,
      fuel: 'Flex',
      transmission: 'Automático',
      mileage: 25000,
      type: 'Sedan',
      image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      dealer: 'Concessionária Prime',
      rating: 4.8,
      features: ['Ar Condicionado', 'Direção Elétrica', 'ABS', 'Airbag', 'Central Multimídia']
    },
    {
      id: 2,
      brand: 'Honda',
      model: 'Civic Sport',
      year: 2021,
      price: 78000,
      fuel: 'Flex',
      transmission: 'Manual',
      mileage: 35000,
      type: 'Sedan',
      image: 'https://images.pexels.com/photos/544542/pexels-photo-544542.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      dealer: 'Honda Premium',
      rating: 4.6,
      features: ['Ar Condicionado', 'Bluetooth', 'Rodas de Liga', 'Sensor de Ré']
    },
    {
      id: 3,
      brand: 'Volkswagen',
      model: 'T-Cross Highline',
      year: 2023,
      price: 88000,
      fuel: 'Flex',
      transmission: 'Automático',
      mileage: 15000,
      type: 'SUV',
      image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      dealer: 'VW Center',
      rating: 4.7,
      features: ['Teto Solar', 'GPS', 'Câmera de Ré', 'Start/Stop', 'Ar Digital']
    }
  ];

  const partners = [
    {
      id: 1,
      name: 'Concessionária Prime',
      logo: 'https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop',
      rating: 4.8,
      years: 15,
      vehicles: 150
    },
    {
      id: 2,
      name: 'Honda Premium',
      logo: 'https://images.pexels.com/photos/63294/pexels-photo-63294.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop',
      rating: 4.6,
      years: 12,
      vehicles: 89
    }
  ];

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredCars = cars.filter(car => {
    return (
      (filters.brand === '' || car.brand === filters.brand) &&
      (filters.type === '' || car.type === filters.type) &&
      (filters.fuel === '' || car.fuel === filters.fuel)
    );
  });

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
            Parcerias para Mover Você
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encontre o carro dos seus sonhos através das nossas parcerias exclusivas
            com as melhores concessionárias da região.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-12 border border-gray-100"
        >
          <div className="flex items-center gap-3 mb-6">
            <Filter className="text-purple-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-900">
              Encontre seu Carro Ideal
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Marca
              </label>
              <select
                value={filters.brand}
                onChange={(e) => handleFilterChange('brand', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Todas as marcas</option>
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo
              </label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Todos os tipos</option>
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Combustível
              </label>
              <select
                value={filters.fuel}
                onChange={(e) => handleFilterChange('fuel', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Todos</option>
                {fuels.map(fuel => (
                  <option key={fuel} value={fuel}>{fuel}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ano
              </label>
              <select
                value={filters.year}
                onChange={(e) => handleFilterChange('year', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Todos os anos</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
                <option value="2020">2020</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Faixa de Preço
              </label>
              <select
                value={filters.priceRange}
                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Todas as faixas</option>
                {priceRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Cars Grid */}
        <div className="space-y-8 mb-16">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Veículos Disponíveis ({filteredCars.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {car.year}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {car.brand} {car.model}
                  </h3>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="text-yellow-400 fill-current" size={16} />
                      <span>{car.rating}</span>
                    </div>
                    <span>{car.dealer}</span>
                  </div>

                  {/* Car Details */}
                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Fuel className="text-purple-600" size={16} />
                      <span>{car.fuel}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Settings className="text-purple-600" size={16} />
                      <span>{car.transmission}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="text-purple-600" size={16} />
                      <span>{car.mileage.toLocaleString()} km</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Car className="text-purple-600" size={16} />
                      <span>{car.type}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {car.features.slice(0, 3).map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                      {car.features.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          +{car.features.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <p className="text-2xl font-bold text-gray-900">
                      R$ {car.price.toLocaleString()}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-200">
                      Solicitar Proposta
                    </button>
                    
                    <button className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-purple-600 hover:text-purple-600 transition-colors duration-200">
                      Detalhes
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Nossos Parceiros
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
              >
                <div className="flex items-center gap-6 mb-6">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-20 h-12 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{partner.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Star className="text-yellow-400 fill-current" size={16} />
                      <span>{partner.rating}</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{partner.years}</p>
                    <p className="text-sm text-gray-600">Anos no mercado</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{partner.vehicles}</p>
                    <p className="text-sm text-gray-600">Veículos disponíveis</p>
                  </div>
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
          className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-xl text-white p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">
            Não Encontrou o Que Procura?
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Nossa equipe pode localizar o veículo específico que você deseja
          </p>
          <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200">
            Solicitar Busca Personalizada
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Cars;