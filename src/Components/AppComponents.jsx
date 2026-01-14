

const SectionWrapper = ({ children, className = '' }) => (
  <section className={`py-20 lg:py-28 ${className}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  </section>
);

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

const GlowCard = ({ 
  children, 
  className = '', 
  hoverable = true,
  ...props 
}) => (
  <div 
    className={`rounded-2xl p-6 backdrop-blur-sm transition-all duration-500 ease-out ${className}`}
    style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
    {...props}
  >
    {children}
  </div>
);


const ButtonComponent = ({text,onClick}) => (

      <div className="relative group">
        <button onClick={onClick} className="relative inline-block p-px font-semibold leading-6 shadow-2xl cursor-pointer rounded-xl transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
          <span className="absolute inset-0 rounded-xl p-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))' }} />
          <span className="relative z-10 block px-6 py-3 rounded-xl" style={{ background: 'var(--color-surface)', color: 'var(--color-text)' }}>
            <div className="relative z-10 flex items-center space-x-2">
              <span className="transition-all duration-500 group-hover:translate-x-1">{text}</span>
              <svg className="w-6 h-6 transition-transform duration-500 group-hover:translate-x-1" data-slot="icon" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z" fillRule="evenodd" />
              </svg>
            </div>
          </span>
        </button>
      </div>
  );






export { SectionWrapper, SectionTitle, GlowCard,ButtonComponent };