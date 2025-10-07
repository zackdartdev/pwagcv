import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface BackButtonProps {
  className?: string;
}

export default function BackButton({ className = '' }: BackButtonProps) {
  const navigate = useNavigate();

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.05, x: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => navigate(-1)}
      className={`
        fixed top-4 sm:top-6 left-4 sm:left-6 z-50
        bg-white/90 backdrop-blur-sm hover:bg-white
        text-gray-700 hover:text-blue-600
        rounded-full p-2 sm:p-3
        shadow-lg hover:shadow-xl
        transition-all duration-200
        border border-gray-200
        ${className}
      `}
      aria-label="Voltar"
    >
      <ArrowLeft size={20} className="sm:w-6 sm:h-6" />
    </motion.button>
  );
}
