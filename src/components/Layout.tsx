import { ReactNode, useEffect, useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, NAV_ITEMS } from '../data/defaults';
import { OfficialChannels, PageId } from '../types';

interface LayoutProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  channels: OfficialChannels;
  children: ReactNode;
}

export function Layout({ currentPage, onNavigate, channels, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body flex flex-col poster-texture">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-gutter-md focus:left-gutter-md focus:z-50 focus:bg-secondary focus:text-on-secondary focus:px-gutter-md focus:py-gutter-sm focus:rounded-sm focus:font-body focus:text-label-lg"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-8">
          <a
            href="#/"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="font-headline text-headline-sm text-on-surface uppercase tracking-wider whitespace-nowrap shrink-0 hover:text-secondary transition-colors duration-120 ease-out"
          >
            Banda Os Piratas
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-gutter-lg"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.hash}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-body text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 pb-1 transition-colors duration-120 ease-out ${
                    isActive
                      ? 'text-secondary border-b-2 border-secondary'
                      : 'text-on-surface hover:text-secondary border-b-2 border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-sm border border-outline bg-surface-container text-on-surface hover:border-secondary hover:text-secondary transition-colors duration-120 ease-out shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Menu móvel"
            className="md:hidden border-t border-outline-variant bg-surface-container-low px-gutter-lg py-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.hash}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[44px] flex items-center font-body text-label-lg uppercase tracking-wider transition-colors duration-120 ease-out ${
                      isActive
                        ? 'text-secondary'
                        : 'text-on-surface hover:text-secondary'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main id="conteudo-principal" className="flex-1">
        {children}
      </main>

      <footer className="bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-headline text-headline-sm text-on-surface uppercase tracking-wider">
              Banda Os Piratas
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              Música ao vivo. Energia sem pausa.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-secondary uppercase">
              Navegação
            </span>
            <ul className="flex flex-wrap gap-x-gutter-lg gap-y-gutter-xs">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.hash}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="font-body text-body-sm text-on-surface-variant hover:text-secondary transition-colors duration-120 ease-out"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-secondary uppercase">
              Canais oficiais
            </span>
            <ul className="flex flex-col gap-gutter-xs">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-on-surface hover:text-secondary inline-flex items-center gap-gutter-xs transition-colors duration-120 ease-out"
                >
                  <span>Instagram: {INSTAGRAM_HANDLE}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="font-body text-body-sm text-on-surface-variant">
                WhatsApp: {channels.whatsapp ? channels.whatsapp : '[Configurar número oficial]'}
              </li>
              <li className="font-body text-body-sm text-on-surface-variant">
                E-mail: {channels.email ? channels.email : '[Configurar e-mail oficial]'}
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-outline-variant">
          <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-body text-body-sm text-on-surface-variant">
              © Banda Os Piratas — Todos os direitos reservados.
            </span>
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              Palco &amp; Estrada
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
