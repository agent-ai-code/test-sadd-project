import { CARD_CLASSES } from '../../constants/designTokens';

export default function Card({ children, className = '' }) {
  return (
    <div className={`${CARD_CLASSES} ${className}`}>
      {children}
    </div>
  );
}
