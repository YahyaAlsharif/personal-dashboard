import { Dot } from './Dot';

type SectionHeadingProps = {
  title: string;
  lede?: string;
  className?: string;
};

export function SectionHeading({ title, lede, className = 'section-heading' }: SectionHeadingProps) {
  return (
    <div className={className}>
      <h2 className="type-section">
        {title}
        <Dot />
      </h2>
      {lede ? <p className="section-lede type-lead">{lede}</p> : null}
    </div>
  );
}
