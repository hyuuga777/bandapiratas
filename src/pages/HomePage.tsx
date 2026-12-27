import { ArrowRight, Camera, ExternalLink, Mail, Users } from 'lucide-react';
import { BandImage } from '../components/BandImage';
import { OFFICIAL_PHOTO_URL } from '../data/defaults';
import { PageId, PhotoCategory, ShowItem } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId, photoFilter?: PhotoCategory) => void;
  nextShow?: ShowItem;
}

function formatDateBr(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function HomePage({ onNavigate, nextShow }: HomePageProps) {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-outline-variant bg-surface">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-block w-8 h-0.5 bg-primary shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm text-secondary uppercase">
                Música ao vivo. Energia sem pausa.
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase tracking-wide text-balance">
              Banda Os Piratas
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Uma banda feita para transformar cada palco em uma noite para lembrar.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('shows')}
                className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out cursor-pointer"
              >
                Ver próximos shows
              </button>

              <button
                type="button"
                onClick={() => onNavigate('sobre')}
                className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm border border-on-surface text-on-surface bg-transparent font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:border-secondary hover:text-secondary transition-colors duration-120 ease-out cursor-pointer"
              >
                Conheça a banda
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="bg-tertiary border border-outline rounded p-gutter-md flex flex-col gap-gutter-sm">
              <div className="bg-surface-container-low rounded-sm overflow-hidden border border-outline-variant">
                <BandImage
                  src={OFFICIAL_PHOTO_URL}
                  alt="Integrantes da Banda Os Piratas em foto promocional oficial"
                  className="w-full h-auto object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
                <span className="font-label text-label-sm text-secondary uppercase">
                  Ao vivo no palco
                </span>
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Foto oficial
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Apresentação curta */}
      <section className="border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
          <div className="md:col-span-4 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-secondary uppercase">
              Identidade de palco
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase text-balance">
              Presença e conexão com o público
            </h2>
          </div>
          <div className="md:col-span-8 flex flex-col gap-gutter-md">
            <p className="font-body text-body-lg text-on-surface max-w-prose text-pretty">
              Cada apresentação da Banda Os Piratas nasce do encontro direto com quem está na pista. Som firme, ritmo contagiante e entrega do começo ao fim do show.
            </p>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Da abertura ao último acorde, o foco é manter a energia alta e criar um clima marcante para casas de shows, festas e eventos.
            </p>
          </div>
        </div>
      </section>

      {/* Próximo show */}
      <section className="border-b border-outline-variant bg-surface">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-secondary uppercase">
                Agenda
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
                Próximo show
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shows')}
              className="font-body font-bold text-label-lg uppercase tracking-wider text-secondary hover:text-on-surface inline-flex items-center gap-gutter-xs whitespace-nowrap shrink-0 transition-colors duration-120 ease-out cursor-pointer"
            >
              <span>Ver agenda completa</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {nextShow ? (
            <article className="bg-surface-container border border-secondary rounded p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm font-label text-label-sm text-secondary uppercase tabular-nums">
                  <span>{formatDateBr(nextShow.date)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{nextShow.time || 'Horário a confirmar'}</span>
                </div>
                <h3 className="font-headline text-headline-md text-on-surface uppercase">
                  {nextShow.eventName}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {nextShow.venue} — {nextShow.cityState}
                  {nextShow.ticketInfo ? ` · ${nextShow.ticketInfo}` : ''}
                </p>
              </div>
              <div className="flex-shrink-0 flex flex-wrap gap-gutter-sm">
                {nextShow.ticketUrl ? (
                  <a
                    href={nextShow.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out"
                  >
                    <span>Ingressos</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('contato')}
                    className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out cursor-pointer"
                  >
                    Mais informações
                  </button>
                )}
              </div>
            </article>
          ) : (
            <article className="bg-surface-container border border-outline rounded p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-secondary uppercase">
                  Agenda em atualização
                </span>
                <h3 className="font-headline text-headline-md text-on-surface uppercase">
                  Novos shows em breve
                </h3>
                <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                  Assim que novas datas forem confirmadas, você encontra aqui o dia, horário, local, cidade e link de ingresso.
                </p>
              </div>
              <div className="flex-shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('contato')}
                  className="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out cursor-pointer"
                >
                  Entre em contato para contratar
                </button>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* Chamada para a galeria de fotos */}
      <section className="border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-secondary uppercase">
                Mural de turnê
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
                Fotos de palco e bastidores
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('fotos', 'todas')}
              className="font-body font-bold text-label-lg uppercase tracking-wider text-secondary hover:text-on-surface inline-flex items-center gap-gutter-xs whitespace-nowrap shrink-0 transition-colors duration-120 ease-out cursor-pointer"
            >
              <span>Abrir galeria completa</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch">
            <button
              type="button"
              onClick={() => onNavigate('fotos', 'oficial')}
              className="md:col-span-6 text-left bg-surface-container border border-outline-variant rounded overflow-hidden flex flex-col hover:border-secondary transition-colors duration-120 ease-out cursor-pointer group"
            >
              <div className="aspect-[4/3] w-full bg-tertiary flex items-center justify-center p-gutter-md overflow-hidden">
                <BandImage
                  src={OFFICIAL_PHOTO_URL}
                  alt="Foto promocional oficial da Banda Os Piratas"
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-120 ease-out"
                />
              </div>
              <div className="w-full p-gutter-md flex items-center justify-between gap-gutter-sm border-t border-outline-variant">
                <span className="font-title font-bold text-title-md text-on-surface">
                  Registro oficial da banda
                </span>
                <span className="font-label text-label-sm text-secondary uppercase whitespace-nowrap shrink-0">
                  Ver foto
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('fotos', 'palco')}
              className="md:col-span-3 text-left bg-surface-container border border-dashed border-outline rounded p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-secondary transition-colors duration-120 ease-out cursor-pointer"
            >
              <Camera className="w-8 h-8 text-secondary" aria-hidden="true" />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title font-bold text-title-md text-on-surface">
                  Palco &amp; Luzes
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Espaço reservado para foto real autorizada de show ao vivo.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('fotos', 'publico')}
              className="md:col-span-3 text-left bg-surface-container border border-dashed border-outline rounded p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-secondary transition-colors duration-120 ease-out cursor-pointer"
            >
              <Users className="w-8 h-8 text-secondary" aria-hidden="true" />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title font-bold text-title-md text-on-surface">
                  Público &amp; Bastidores
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Espaço reservado para interação com a plateia e equipe.
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Contratação e CTA final */}
      <section className="bg-tertiary border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section flex flex-col md:flex-row md:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-prose">
            <span className="font-label text-label-sm text-secondary uppercase">
              Contratação e eventos
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-tertiary uppercase">
              Leve Os Piratas para o seu palco.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Produtores, casas de shows, prefeituras e contratantes: envie a data, cidade e formato do evento para receber retorno direto da equipe.
            </p>
          </div>
          <div className="flex-shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contato')}
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out cursor-pointer"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Contrate a banda</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
