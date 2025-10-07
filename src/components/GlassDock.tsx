import { motion } from 'framer-motion';
import { User, Users, CreditCard } from 'lucide-react';

interface DockItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
}

interface GlassDockProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export default function GlassDock({ activeSection, onSectionChange }: GlassDockProps) {
  const dockItems: DockItem[] = [
    {
      id: 'profile',
      icon: <User size={24} />,
      label: 'Perfil',
      active: activeSection === 'profile'
    },
    {
      id: 'community',
      icon: <Users size={24} />,
      label: 'Comunidade',
      active: activeSection === 'community'
    },
    {
      id: 'subscription',
      icon: <CreditCard size={24} />,
      label: 'Assinatura',
      active: activeSection === 'subscription'
    }
  ];

  return (
    <div className="fixed bottom-4 sm:bottom-8 left-0 right-0 flex justify-center z-50 px-4">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-md"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 shadow-2xl" />

          <div className="relative flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-6 py-3 sm:py-4">
            {dockItems.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className="relative group"
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <div
                  className={`
                    relative flex flex-col items-center justify-center
                    w-12 h-12 sm:w-16 sm:h-16 rounded-xl transition-all duration-200
                    ${item.active
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-white/40 text-gray-700 hover:bg-white/60'
                    }
                  `}
                >
                  <div className="scale-75 sm:scale-100">
                    {item.icon}
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: -5 }}
                  className="absolute -top-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap
                    bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg pointer-events-none hidden sm:block"
                >
                  {item.label}
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
                </motion.div>

                {item.active && (
                  <motion.div
                    layoutId="activeDockItem"
                    className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-blue-500 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
