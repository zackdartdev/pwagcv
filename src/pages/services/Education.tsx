import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Book, Filter, Clock, Users, Star, Award, Play } from 'lucide-react';
import BackButton from '../../components/BackButton';

const Education: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Todos os Cursos' },
    { id: 'tech', label: 'Tecnologia' },
    { id: 'business', label: 'Negócios' },
    { id: 'languages', label: 'Idiomas' },
    { id: 'personal', label: 'Desenvolvimento Pessoal' }
  ];

  const courses = [
    {
      id: 1,
      title: 'Desenvolvimento Web Full Stack',
      category: 'tech',
      instructor: 'Prof. Carlos Silva',
      rating: 4.9,
      students: 1250,
      duration: '40 horas',
      level: 'Intermediário',
      price: 299,
      image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Aprenda a criar aplicações web completas do zero usando as tecnologias mais modernas.',
      modules: 12,
      certificate: true,
      skills: ['React', 'Node.js', 'MongoDB', 'JavaScript']
    },
    {
      id: 2,
      title: 'Inglês Conversacional',
      category: 'languages',
      instructor: 'Prof. Ana Johnson',
      rating: 4.8,
      students: 890,
      duration: '60 horas',
      level: 'Básico',
      price: 199,
      image: 'https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Desenvolva suas habilidades de conversação em inglês com aulas práticas e interativas.',
      modules: 8,
      certificate: true,
      skills: ['Speaking', 'Listening', 'Grammar', 'Vocabulary']
    },
    {
      id: 3,
      title: 'Gestão de Projetos Ágeis',
      category: 'business',
      instructor: 'Prof. Roberto Lima',
      rating: 4.7,
      students: 645,
      duration: '30 horas',
      level: 'Avançado',
      price: 399,
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Domine as metodologias ágeis e torne-se um expert em gestão de projetos.',
      modules: 10,
      certificate: true,
      skills: ['Scrum', 'Kanban', 'Leadership', 'Planning']
    },
    {
      id: 4,
      title: 'Mindfulness e Bem-Estar',
      category: 'personal',
      instructor: 'Prof. Maria Santos',
      rating: 4.9,
      students: 432,
      duration: '20 horas',
      level: 'Básico',
      price: 149,
      image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      description: 'Aprenda técnicas de mindfulness para melhorar sua qualidade de vida e bem-estar.',
      modules: 6,
      certificate: true,
      skills: ['Meditation', 'Stress Management', 'Self-awareness', 'Balance']
    }
  ];

  const instructors = [
    {
      id: 1,
      name: 'Prof. Carlos Silva',
      expertise: 'Desenvolvimento Web',
      experience: '10+ anos',
      students: 5000,
      rating: 4.9,
      image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Prof. Ana Johnson',
      expertise: 'Idiomas',
      experience: '15+ anos',
      students: 3200,
      rating: 4.8,
      image: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
    }
  ];

  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Básico':
        return 'text-green-600 bg-green-100';
      case 'Intermediário':
        return 'text-yellow-600 bg-yellow-100';
      case 'Avançado':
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
            Conhecimento sem Fronteiras
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Desenvolva novas habilidades e transforme sua carreira com nossos cursos
            online ministrados pelos melhores profissionais do mercado.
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
            { icon: Book, label: 'Cursos Disponíveis', value: '250+' },
            { icon: Users, label: 'Estudantes Ativos', value: '15k+' },
            { icon: Award, label: 'Certificados Emitidos', value: '8.5k+' },
            { icon: Star, label: 'Avaliação Média', value: '4.8' }
          ].map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="text-orange-600" size={32} />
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
          <div className="flex items-center gap-3 mb-6">
            <Filter className="text-orange-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-900">
              Catálogo de Cursos
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-3 py-1 rounded-full">
                  <div className="flex items-center gap-1">
                    <Star className="text-yellow-400 fill-current" size={16} />
                    <span className="text-sm font-medium">{course.rating}</span>
                  </div>
                </div>
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(course.level)}`}>
                  {course.level}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {course.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {course.description}
                </p>

                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{course.students} alunos</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Book size={16} />
                    <span>{course.modules} módulos</span>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {course.skills.slice(0, 3).map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                    {course.skills.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        +{course.skills.length - 3} mais
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600">Por {course.instructor}</p>
                    {course.certificate && (
                      <div className="flex items-center gap-1 text-orange-600 text-sm">
                        <Award size={14} />
                        <span>Certificado incluso</span>
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900">
                      R$ {course.price}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-gradient-to-r from-orange-600 to-orange-700 text-white py-3 rounded-lg font-semibold hover:from-orange-700 hover:to-orange-800 transition-all duration-200">
                    Inscrever-se
                  </button>
                  
                  <button className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:border-orange-600 hover:text-orange-600 transition-colors duration-200 flex items-center gap-2">
                    <Play size={18} />
                    Preview
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instructors Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Nossos Instrutores
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {instructors.map((instructor, index) => (
              <motion.div
                key={instructor.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
              >
                <div className="flex items-center gap-6 mb-6">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{instructor.name}</h3>
                    <p className="text-orange-600 font-semibold">{instructor.expertise}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Star className="text-yellow-400 fill-current" size={16} />
                      <span>{instructor.rating}</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{instructor.experience}</p>
                    <p className="text-sm text-gray-600">Experiência</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{instructor.students}+</p>
                    <p className="text-sm text-gray-600">Alunos formados</p>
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
          className="bg-gradient-to-r from-orange-600 to-orange-800 rounded-xl text-white p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">
            Pronto para Transformar sua Carreira?
          </h2>
          <p className="text-xl mb-8 text-orange-100">
            Junte-se a mais de 15.000 estudantes e desenvolva as habilidades do futuro
          </p>
          <button className="bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200">
            Explorar Todos os Cursos
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Education;