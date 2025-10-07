import { motion } from 'framer-motion';
import { Check, Star, Zap, Crown } from 'lucide-react';
import { useState } from 'react';
import BackButton from '../../components/BackButton';

interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  icon: React.ReactNode;
  color: string;
  features: string[];
  popular?: boolean;
}

export default function SubscriptionSection() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans: Plan[] = [
    {
      id: 'basic',
      name: 'Basic',
      price: '19,90',
      period: 'mês',
      icon: <Star size={32} />,
      color: 'from-slate-500 to-slate-600',
      features: [
        'Acesso à rede de conexões',
        'Chat da comunidade',
        'Até 50 conexões',
        'Perfil básico',
        'Suporte por email'
      ]
    },
    {
      id: 'essential',
      name: 'Essential',
      price: '49,90',
      period: 'mês',
      icon: <Zap size={32} />,
      color: 'from-blue-500 to-blue-600',
      features: [
        'Tudo do plano Basic',
        'Conexões ilimitadas',
        'Chat direto com usuários',
        'Sistema de negociações',
        'Perfil destacado',
        'Analytics avançado',
        'Suporte prioritário'
      ],
      popular: true
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '99,90',
      period: 'mês',
      icon: <Crown size={32} />,
      color: 'from-amber-500 to-amber-600',
      features: [
        'Tudo do plano Essential',
        'Badge exclusivo PRO',
        'Visibilidade premium na rede',
        'Ferramentas de gestão avançadas',
        'API de integração',
        'Relatórios personalizados',
        'Gerente de conta dedicado',
        'Acesso antecipado a recursos'
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <BackButton />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Escolha o Plano Ideal para Você
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Expanda sua rede profissional e maximize suas oportunidades de negócio
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className={`
              relative bg-white rounded-2xl shadow-xl overflow-hidden
              ${plan.popular ? 'ring-4 ring-blue-500 scale-105' : ''}
              transition-all duration-300
            `}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                MAIS POPULAR
              </div>
            )}

            <div className={`bg-gradient-to-br ${plan.color} p-8 text-white`}>
              <div className="mb-4">{plan.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-sm">R$</span>
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-sm">/{plan.period}</span>
              </div>
            </div>

            <div className="p-8">
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + idx * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <div className={`bg-gradient-to-br ${plan.color} p-1 rounded-full mt-0.5`}>
                      <Check size={14} className="text-white" />
                    </div>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPlan(plan.id)}
                className={`
                  w-full py-3 rounded-xl font-semibold transition-all duration-200
                  ${plan.popular
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }
                `}
              >
                {selectedPlan === plan.id ? 'Plano Selecionado' : 'Selecionar Plano'}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white max-w-4xl mx-auto"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Todos os planos incluem:</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {[
              'Segurança de dados garantida',
              'Atualizações automáticas',
              'Cancelamento a qualquer momento'
            ].map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
              >
                <Check size={24} className="mx-auto mb-2" />
                <p className="text-sm">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-center text-gray-600 max-w-2xl mx-auto"
      >
        <p className="mb-4">
          Precisa de um plano personalizado para sua empresa?
        </p>
        <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
          Fale com nosso time de vendas →
        </button>
      </motion.div>
    </div>
  );
}
