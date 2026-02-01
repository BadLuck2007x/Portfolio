

const SectionTitle = ({ title, subtitle, centered = false,id="" }) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    {subtitle && (
      <p className="font-medium text-lg mb-2 tracking-wider" style={{ color: 'var(--color-primary)' }}>
        {subtitle}
      </p>
    )}
    <h2 id={id} className="text-4xl lg:text-5xl font-bold" style={{ color: 'var(--color-text)' }}>
      {title}
    </h2>
    <div className="w-20 h-1 mt-4 mx-auto" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))' }}></div>
  </div>
);

export {SectionTitle };