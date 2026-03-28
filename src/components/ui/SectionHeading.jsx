import { BADGE_CLASSES, HEADING_CLASSES, SUBHEADING_CLASSES } from '../../constants/designTokens';

export default function SectionHeading({ badge, title, subtitle }) {
  return (
    <div className="text-center mb-12">
      {badge && <p className={BADGE_CLASSES}>{badge}</p>}
      <h2 className={HEADING_CLASSES}>{title}</h2>
      {subtitle && <p className={`${SUBHEADING_CLASSES} mx-auto`}>{subtitle}</p>}
    </div>
  );
}
