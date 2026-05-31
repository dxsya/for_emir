import { TilePattern } from '@/types';

interface TilePatternSvgProps {
  pattern: TilePattern;
  color: string;
  size?: number;
  className?: string;
}

const TilePatternSvg = ({ pattern, color, size = 48, className = '' }: TilePatternSvgProps) => {
  const renderPattern = () => {
    switch (pattern) {
      case 'wave':
        return (
          <svg width={size} height={size} viewBox="0 0 48 48" className={className}>
            <rect width="48" height="48" fill={color} rx="4" />
            <path
              d="M0 16 Q6 10 12 16 Q18 22 24 16 Q30 10 36 16 Q42 22 48 16"
              fill="none"
              stroke="white"
              strokeWidth="2"
              opacity="0.6"
            />
            <path
              d="M0 24 Q6 18 12 24 Q18 30 24 24 Q30 18 36 24 Q42 30 48 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              opacity="0.4"
            />
            <path
              d="M0 32 Q6 26 12 32 Q18 38 24 32 Q30 26 36 32 Q42 38 48 32"
              fill="none"
              stroke="white"
              strokeWidth="2"
              opacity="0.3"
            />
          </svg>
        );
      case 'fern':
        return (
          <svg width={size} height={size} viewBox="0 0 48 48" className={className}>
            <rect width="48" height="48" fill={color} rx="4" />
            <path
              d="M24 40 L24 8 M24 14 L16 20 M24 14 L32 20 M24 22 L14 28 M24 22 L34 28 M24 30 L18 36 M24 30 L30 36"
              fill="none"
              stroke="white"
              strokeWidth="1.5"
              opacity="0.5"
            />
          </svg>
        );
      case 'dot':
        return (
          <svg width={size} height={size} viewBox="0 0 48 48" className={className}>
            <rect width="48" height="48" fill={color} rx="4" />
            <circle cx="12" cy="12" r="3" fill="white" opacity="0.4" />
            <circle cx="36" cy="12" r="3" fill="white" opacity="0.4" />
            <circle cx="24" cy="24" r="3" fill="white" opacity="0.4" />
            <circle cx="12" cy="36" r="3" fill="white" opacity="0.4" />
            <circle cx="36" cy="36" r="3" fill="white" opacity="0.4" />
          </svg>
        );
      case 'star':
        return (
          <svg width={size} height={size} viewBox="0 0 48 48" className={className}>
            <rect width="48" height="48" fill={color} rx="4" />
            <polygon
              points="24,6 28,18 40,18 30,26 34,38 24,30 14,38 18,26 8,18 20,18"
              fill="white"
              opacity="0.4"
            />
          </svg>
        );
    }
  };

  return renderPattern();
};

export default TilePatternSvg;
