import Logo from './Logo.jsx';

const linksNavegacao = [
  { texto: 'Minha Estante', destino: '/startups/estante/estante.html', ativo: true },
  { texto: 'Conquistas', destino: '#' },
  { texto: 'Comunidade', destino: '#' },
  { texto: 'Configurações', destino: '#' },
];

function IconePerfil() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 fill-none stroke-current">
      <circle cx="16" cy="16" r="15" strokeWidth="1.2" />
      <circle cx="16" cy="11" r="4" strokeWidth="1.2" />
      <path d="M8.5 25c1.1-4 3.6-6 7.5-6s6.4 2 7.5 6" strokeWidth="1.2" />
    </svg>
  );
}

export default function Cabecalho() {
  return (
    <header className="flex min-h-[44px] items-center justify-between gap-3 border-b border-[#dedede] bg-white px-4 sm:px-6">
      <a href="/startups/estante/estante.html" className="shrink-0 no-underline">
        <Logo compacto />
      </a>

      <nav className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto whitespace-nowrap px-1 sm:gap-5" aria-label="Navegação principal">
        {linksNavegacao.map((link) => (
          <a
            key={link.texto}
            href={link.destino}
            aria-current={link.ativo ? 'page' : undefined}
            className={`flex h-[43px] shrink-0 items-center border-b-2 pt-[2px] text-[11px] text-[#817878] no-underline transition-colors hover:text-[#1f3c5b] sm:text-xs ${
              link.ativo ? 'border-[#58b8ed]' : 'border-transparent'
            }`}
          >
            {link.texto}
          </a>
        ))}
      </nav>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          className="hidden text-[11px] text-[#817878] hover:text-[#1f3c5b] sm:block"
        >
          Editar perfil
        </button>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e7e7e7] text-[#242424]">
          <IconePerfil />
        </span>
        <p className="hidden text-xs font-semibold text-black sm:block">Olá, Leitor!</p>
      </div>
    </header>
  );
}
