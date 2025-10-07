import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Bed, Bath, Square, DollarSign, Filter, Calendar } from 'lucide-react';
import BackButton from '../../components/BackButton';

const RealEstate: React.FC = () => {
  const [filters, setFilters] = useState({
    type: '',
    location: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: ''
  });

  const propertyTypes = ['Apartamento', 'Casa', 'Cobertura', 'Loft', 'Kitnet'];
  const locations = ['São Paulo - SP', 'Rio de Janeiro - RJ', 'Belo Horizonte - MG', 'Brasília - DF'];

  const properties = [
    {
      id: 1,
      title: 'Apartamento Moderno no Itaim',
      type: 'Apartamento',
      price: 450000,
      rent: 3200,
      location: 'Itaim Bibi, São Paulo - SP',
      bedrooms: 2,
      bathrooms: 2,
      area: 85,
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      features: ['Varanda', 'Garagem', 'Academia', 'Piscina'],
      description: 'Apartamento novo com acabamentos de primeira qualidade, localização privilegiada.'
    },
    {
      id: 2,
      title: 'Casa Espaçosa em Condomínio',
      type: 'Casa',
      price: 650000,
      rent: 4500,
      location: 'Alphaville, Barueri - SP',
      bedrooms: 3,
      bathrooms: 3,
      area: 180,
      image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      features: ['Jardim', 'Churrasqueira', 'Garagem para 2 carros', 'Segurança 24h'],
      description: 'Casa ampla em condomínio fechado, ideal para famílias que buscam tranquilidade.'
    },
    {
      id: 3,
      title: 'Loft Contemporâneo na Vila Madalena',
      type: 'Loft',
      price: 380000,
      rent: 2800,
      location: 'Vila Madalena, São Paulo - SP',
      bedrooms: 1,
      bathrooms: 1,
      area: 65,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      features: ['Pé direito alto', 'Área gourmet', 'Próximo ao metrô'],
      description: 'Loft moderno em bairro boêmio, perfeito para jovens profissionais.'
    }
  ];

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredProperties = properties.filter(property => {
    return (
      (filters.type === '' || property.type === filters.type) &&
      (filters.location === '' || property.location.includes(filters.location)) &&
      (filters.minPrice === '' || property.price >= parseInt(filters.minPrice)) &&
      (filters.maxPrice === '' || property.price <= parseInt(filters.maxPrice)) &&
      (filters.bedrooms === '' || property.bedrooms >= parseInt(filters.bedrooms)) &&
      (filters.bathrooms === '' || property.bathrooms >= parseInt(filters.bathrooms))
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
            Encontre o Lar dos Seus Sonhos
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubra o imóvel perfeito para você e sua família com nossa consultoria
            especializada e portfólio exclusivo.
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
            <Filter className="text-blue-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-900">
              Filtros de Busca
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Imóvel
              </label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Todos os tipos</option>
                {propertyTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Localização
              </label>
              <select
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Todas as cidades</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quartos (mínimo)
              </label>
              <select
                value={filters.bedrooms}
                onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Qualquer quantidade</option>
                <option value="1">1+ quarto</option>
                <option value="2">2+ quartos</option>
                <option value="3">3+ quartos</option>
                <option value="4">4+ quartos</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preço Mínimo (R$)
              </label>
              <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                placeholder="100.000"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preço Máximo (R$)
              </label>
              <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                placeholder="1.000.000"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Banheiros (mínimo)
              </label>
              <select
                value={filters.bathrooms}
                onChange={(e) => handleFilterChange('bathrooms', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Qualquer quantidade</option>
                <option value="1">1+ banheiro</option>
                <option value="2">2+ banheiros</option>
                <option value="3">3+ banheiros</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Properties Grid */}
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Imóveis Disponíveis ({filteredProperties.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {property.type}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {property.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <MapPin size={16} />
                    <span className="text-sm">{property.location}</span>
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {property.description}
                  </p>

                  {/* Property Details */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Bed className="text-blue-600" size={16} />
                      <span className="text-sm text-gray-600">
                        {property.bedrooms} quartos
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="text-blue-600" size={16} />
                      <span className="text-sm text-gray-600">
                        {property.bathrooms} banheiros
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Square className="text-blue-600" size={16} />
                      <span className="text-sm text-gray-600">
                        {property.area}m²
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {property.features.slice(0, 3).map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                      {property.features.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          +{property.features.length - 3} mais
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        R$ {property.price.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600">
                        Aluguel: R$ {property.rent.toLocaleString()}/mês
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center gap-2">
                      <Calendar size={18} />
                      Agendar Visita
                    </button>
                    
                    <button className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors duration-200">
                      Detalhes
                    </button>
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
            Não Encontrou o Imóvel Ideal?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Nossa equipe de consultores pode encontrar o imóvel perfeito para você
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200">
            Falar com Consultor
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default RealEstate;