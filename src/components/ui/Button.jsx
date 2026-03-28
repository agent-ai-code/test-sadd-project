import { BUTTON_PRIMARY_CLASSES, BUTTON_SECONDARY_CLASSES } from '../../constants/designTokens';

export default function Button({ children, variant = 'primary', onClick, type = 'button', className = '' }) {
  const base = variant === 'primary' ? BUTTON_PRIMARY_CLASSES : BUTTON_SECONDARY_CLASSES;
  return (
    <button type={type} onClick={onClick} className={`${base} ${className}`}>
      {children}
    </button>
  );
}
