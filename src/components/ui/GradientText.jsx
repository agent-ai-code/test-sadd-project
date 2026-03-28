import { GRADIENT_TEXT_CLASSES } from '../../constants/designTokens';

export default function GradientText({ children, as: Tag = 'span' }) {
  return <Tag className={GRADIENT_TEXT_CLASSES}>{children}</Tag>;
}
