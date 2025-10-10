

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
      <p className="text-purple-400 font-medium text-lg mb-2 tracking-wider">
        {subtitle}
      </p>
    )}
    <h2 id={id} className="text-4xl lg:text-5xl font-bold text-white">
      {title}
    </h2>
    <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mt-4 mx-auto"></div>
  </div>
);

const GlowCard = ({ 
  children, 
  className = '', 
  hoverable = true,
  ...props 
}) => (
  <div 
    className={`
      rounded-2xl p-6 backdrop-blur-sm bg-gray-900/50
      border border-purple-500/20
      bg-gradient-to-br from-purple-500/10 to-pink-500/10
      transition-all duration-500 ease-out
      ${hoverable ? 'hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 hover:border-purple-500/40 hover:-translate-y-2' : ''}
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);


const ButtonComponent = ({text,onClick}) => (

      <div className="relative group">
        <button onClick={onClick} className="relative inline-block p-px font-semibold leading-6 text-white bg-gray-800 shadow-2xl cursor-pointer rounded-xl shadow-zinc-900 transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95">
          <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 p-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="relative z-10 block px-6 py-3 rounded-xl bg-gray-950">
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