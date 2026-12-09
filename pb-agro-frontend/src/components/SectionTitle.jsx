export default function SectionTitle({ subtitle, title, center = false }) {
  return (
    <div className={center ? 'text-center max-w-2xl mx-auto' : ''}>
      {subtitle && (
        <p className="text-green-700 font-semibold text-sm uppercase tracking-wide mb-1">
          {subtitle}
        </p>
      )}
      <h2 className="text-2xl md:text-3xl font-bold text-stone-800">{title}</h2>
    </div>
  );
}