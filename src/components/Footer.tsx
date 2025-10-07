import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-4">
              Grupo Com Você
            </h3>
            <p className="text-gray-300 mb-6 max-w-md">
              Um ecossistema que integra saúde, educação, moradia e mais, com propósito. 
              Com você, em todas as áreas da vida.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Nossos Serviços</h4>
            <ul className="space-y-2">
              <li><a href="/saude" className="text-gray-400 hover:text-white transition-colors duration-200">Saúde Com Você</a></li>
              <li><a href="/social" className="text-gray-400 hover:text-white transition-colors duration-200">Social Com Você</a></li>
              <li><a href="/imovel" className="text-gray-400 hover:text-white transition-colors duration-200">Imóvel Com Você</a></li>
              <li><a href="/carros" className="text-gray-400 hover:text-white transition-colors duration-200">Carros Com Você</a></li>
              <li><a href="/educacao" className="text-gray-400 hover:text-white transition-colors duration-200">Educação Com Você</a></li>
              <li><a href="/turismo" className="text-gray-400 hover:text-white transition-colors duration-200">Turismo Com Você</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-blue-400" />
                <span className="text-gray-400">(11) 9999-9999</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-blue-400" />
                <span className="text-gray-400">contato@grupocomvoce.com.br</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-blue-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">São Paulo, SP</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Grupo Com Você. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;