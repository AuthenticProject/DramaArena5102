import React from 'react';
import { motion } from 'framer-motion';
import { importImage } from '../../utils/assetHelpers';

export type WaxSealVariant = 'gold' | 'navy' | 'teal' | 'bone';

interface WaxSealProps {
  variant?: WaxSealVariant;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  alt?: string;
}

const SEAL_MAP: Record<WaxSealVariant, string> = {
  gold: 'Stempel_Lilin_DA_Emas.png',
  navy: 'Stempel_Lilin_DA_Biru.png',
  teal: 'Stempel_Lilin_DA_Hijau.png',
  bone: 'Stamp_Lilin.png',
};

const SIZE_MAP = {
  sm: 'w-10 h-10',
  md: 'w-14 h-14',
  lg: 'w-20 h-20',
  xl: 'w-28 h-28',
};

export const WaxSeal: React.FC<WaxSealProps> = ({
  variant = 'gold',
  size = 'md',
  className = '',
  alt = 'Segel Lilin Resmi Drama Arena 5102',
}) => {
  return (
    <motion.img
      src={importImage(SEAL_MAP[variant])}
      alt={alt}
      whileHover={{ scale: 1.12, rotate: -10 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      className={`${SIZE_MAP[size]} object-contain select-none drop-shadow-[0_6px_14px_rgba(5,55,101,0.28)] ${className}`}
      loading="lazy"
    />
  );
};
export default WaxSeal;
