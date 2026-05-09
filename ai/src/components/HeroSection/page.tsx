interface HeroSectionProps {
  tag: string;
  title: string;
  subtitle: string;
  extraClassName?: string;
  children?: React.ReactNode;
}

export default function HeroSection({
  tag,
  title,
  subtitle,
  extraClassName = "",
  children,
}: HeroSectionProps) {
  return (
    <section className={`hero-section ${extraClassName}`}>
      <span className="section-tag">{tag}</span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {children}
    </section>
  );
}