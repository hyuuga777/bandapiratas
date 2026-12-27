import { useState } from 'react';
import { ExternalLink, Plus, Trash2, X } from 'lucide-react';
import { INSTAGRAM_URL } from '../data/defaults';
import { PageId, ShowItem, ShowStatus } from '../types';

interface ShowsPageProps {
  shows: ShowItem[];
  onAddShow: (show: Omit<ShowItem, 'id'>) => void;
  onDeleteShow: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

function formatDateBr(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function ShowsPage({
  shows,
  onAddShow,
  onDeleteShow,
  onNavigate,
}: ShowsPageProps) {
  const [activeTab, setActiveTab] = useState<ShowStatus>('proximo');
  const [showFormOpen, setShowFormOpen] = useState(false);
  const [formError, setFormError] = useState('');

  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [eventName, setEventName] = useState('');
  const [venue, setVenue] = useState('');
  const [cityState, setCityState] = useState('');
  const [ticketInfo, setTicketInfo] = useState('');
  const [ticketUrl, setTicketUrl] = useState('');
  const [status, setStatus] = useState<ShowStatus>('proximo');

  const upcomingShows = shows
    .filter((s) => s.status === 'proximo')
    .sort((a, b) => a.date.localeCompare(b.date));

  const pastShows = shows
    .filter((s) => s.status === 'realizado')
    .sort((a, b) => b.date.localeCompare(a.date));

  const resetForm = () => {
    setDate('');
    setTime('');
    setEventName('');
    setVenue('');
    setCityState('');
    setTicketInfo('');
    setTicketUrl('');
    setStatus(activeTab);
    setFormError('');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFormError('');

    if (!date || !eventName.trim() || !venue.trim() || !cityState.trim()) {
      setFormError('Preencha data, nome do evento, local e cidade/UF.');
      return;
    }

    const trimmedUrl = ticketUrl.trim();
    if (trimmedUrl && !/^https?:\/\//i.test(trimmedUrl)) {
      setFormError('O link de ingresso deve começar com http:// ou https://.');
      return;
    }

    onAddShow({
      date,
      time: time.trim(),
      eventName: eventName.trim(),
      venue: venue.trim(),
      cityState: cityState.trim(),
      ticketInfo: ticketInfo.trim(),
      ticketUrl: trimmedUrl || undefined,
      status,
    });

    setActiveTab(status);
    resetForm();
    setShowFormOpen(false);
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveTab((prev) => (prev === 'proximo' ? 'realizado' : 'proximo'));
    }
  };

  return (
    <>
      <section className="border-b border-outline-variant bg-surface">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-prose">
            <span className="font-label text-label-sm text-secondary uppercase">
              Na estrada
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase tracking-wide">
              Agenda de shows
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant">
              Confira as apresentações confirmadas com data, horário, local, cidade, estado e acesso para ingressos quando disponíveis.
            </p>
          </div>

          {/* Tabs Futuros / Realizados */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
            <div
              role="tablist"
              aria-label="Filtro de agenda"
              onKeyDown={handleTabKeyDown}
              className="flex flex-wrap items-center gap-gutter-sm"
            >
              <button
                type="button"
                role="tab"
                id="tab-proximos"
                aria-selected={activeTab === 'proximo'}
                aria-controls="painel-proximos"
                onClick={() => setActiveTab('proximo')}
                className={`min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-120 ease-out cursor-pointer ${
                  activeTab === 'proximo'
                    ? 'bg-secondary text-on-secondary border border-secondary'
                    : 'border border-outline bg-surface-container text-on-surface hover:border-secondary'
                }`}
              >
                Próximos shows
              </button>
              <button
                type="button"
                role="tab"
                id="tab-realizados"
                aria-selected={activeTab === 'realizado'}
                aria-controls="painel-realizados"
                onClick={() => setActiveTab('realizado')}
                className={`min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-120 ease-out cursor-pointer ${
                  activeTab === 'realizado'
                    ? 'bg-secondary text-on-secondary border border-secondary'
                    : 'border border-outline bg-surface-container text-on-surface hover:border-secondary'
                }`}
              >
                Eventos realizados
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setStatus(activeTab);
                setShowFormOpen((prev) => !prev);
                setFormError('');
              }}
              className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md py-gutter-sm rounded-sm border border-outline bg-surface-container text-on-surface hover:border-secondary hover:text-secondary font-body font-bold text-label-sm uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-120 ease-out cursor-pointer"
            >
              {showFormOpen ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Fechar cadastro</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Cadastrar show</span>
                </>
              )}
            </button>
          </div>

          {/* Formulário opcional de cadastro real */}
          {showFormOpen && (
            <form
              onSubmit={handleSubmit}
              className="bg-surface-container border border-outline rounded p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-secondary uppercase">
                  Gerenciar agenda local
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface uppercase">
                  Adicionar apresentação confirmada
                </h2>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-gutter-md rounded-sm bg-error text-on-error font-body text-body-sm font-bold"
                >
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-sm text-on-surface">
                    Data *
                  </span>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface px-gutter-md py-gutter-sm font-body text-body-sm focus:border-secondary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-sm text-on-surface">
                    Horário
                  </span>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface px-gutter-md py-gutter-sm font-body text-body-sm focus:border-secondary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-sm text-on-surface">
                    Situação *
                  </span>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ShowStatus)}
                    className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface px-gutter-md py-gutter-sm font-body text-body-sm focus:border-secondary"
                  >
                    <option value="proximo">Próximo show</option>
                    <option value="realizado">Evento realizado</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-sm text-on-surface">
                    Nome do evento *
                  </span>
                  <input
                    type="text"
                    required
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    placeholder="Nome oficial do show ou festival"
                    className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/70 px-gutter-md py-gutter-sm font-body text-body-sm focus:border-secondary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-sm text-on-surface">
                    Local *
                  </span>
                  <input
                    type="text"
                    required
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="Casa de shows, praça ou espaço"
                    className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/70 px-gutter-md py-gutter-sm font-body text-body-sm focus:border-secondary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-sm text-on-surface">
                    Cidade / UF *
                  </span>
                  <input
                    type="text"
                    required
                    value={cityState}
                    onChange={(e) => setCityState(e.target.value)}
                    placeholder="Ex.: São Paulo / SP"
                    className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/70 px-gutter-md py-gutter-sm font-body text-body-sm focus:border-secondary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-sm text-on-surface">
                    Entrada / Informação
                  </span>
                  <input
                    type="text"
                    value={ticketInfo}
                    onChange={(e) => setTicketInfo(e.target.value)}
                    placeholder="Ex.: Entrada franca ou Ingressos no local"
                    className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/70 px-gutter-md py-gutter-sm font-body text-body-sm focus:border-secondary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-body font-bold text-label-sm text-on-surface">
                  Link de ingresso (opcional)
                </span>
                <input
                  type="url"
                  value={ticketUrl}
                  onChange={(e) => setTicketUrl(e.target.value)}
                  placeholder="https://"
                  className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/70 px-gutter-md py-gutter-sm font-body text-body-sm focus:border-secondary"
                />
              </label>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-body font-bold text-label-lg uppercase tracking-wider hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out cursor-pointer"
                >
                  Salvar show
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setShowFormOpen(false);
                  }}
                  className="inline-flex items-center justify-center min-h-[44px] px-gutter-md py-gutter-sm rounded-sm border border-outline text-on-surface hover:border-secondary hover:text-secondary font-body font-bold text-label-sm uppercase tracking-wider transition-colors duration-120 ease-out cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {/* Painel Próximos shows */}
          {activeTab === 'proximo' && (
            <div
              id="painel-proximos"
              role="tabpanel"
              aria-labelledby="tab-proximos"
              className="flex flex-col gap-gutter-lg"
            >
              {upcomingShows.length > 0 ? (
                <div className="flex flex-col gap-gutter-md">
                  {upcomingShows.map((show, index) => (
                    <article
                      key={show.id}
                      className={`bg-surface-container rounded p-gutter-lg border ${
                        index === 0 ? 'border-secondary' : 'border-outline-variant'
                      }`}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center">
                        <div className="md:col-span-3 flex flex-col gap-gutter-xs">
                          <span className="font-label text-label-lg text-secondary tabular-nums">
                            {formatDateBr(show.date)}
                          </span>
                          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                            {show.time || 'Horário a confirmar'}
                          </span>
                        </div>

                        <div className="md:col-span-6 flex flex-col gap-gutter-xs">
                          <h3 className="font-headline text-headline-sm text-on-surface uppercase">
                            {show.eventName}
                          </h3>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {show.venue} — {show.cityState}
                          </p>
                        </div>

                        <div className="md:col-span-3 flex flex-wrap items-center md:justify-end gap-gutter-sm">
                          {show.ticketUrl ? (
                            <a
                              href={show.ticketUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-gutter-md rounded-sm bg-primary text-on-primary font-body font-bold text-label-sm uppercase tracking-wider hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out whitespace-nowrap shrink-0"
                            >
                              <span>{show.ticketInfo || 'Ingressos'}</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="font-label text-label-sm text-secondary uppercase">
                              {show.ticketInfo || 'Em breve'}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => onDeleteShow(show.id)}
                            aria-label={`Remover ${show.eventName}`}
                            title="Remover show"
                            className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-sm border border-outline text-on-surface-variant hover:border-error hover:text-error transition-colors duration-120 ease-out cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <article className="bg-surface-container border border-secondary rounded p-gutter-xl flex flex-col gap-gutter-lg">
                  <header className="flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm uppercase">
                    <span className="text-secondary">Próximo show</span>
                    <span className="text-on-surface-variant">Agenda oficial</span>
                  </header>
                  <div className="flex flex-col gap-gutter-sm">
                    <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
                      Novos shows em breve
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                      Ainda não há datas publicadas no momento. Quando novos eventos forem confirmados, esta área exibirá data, horário, nome do evento, local, cidade/estado e link de ingresso.
                    </p>
                  </div>
                  <footer className="pt-gutter-sm border-t border-outline-variant flex flex-wrap gap-gutter-md">
                    <button
                      type="button"
                      onClick={() => onNavigate('contato')}
                      className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out cursor-pointer"
                    >
                      Contrate a banda
                    </button>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm border border-on-surface text-on-surface bg-transparent font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:border-secondary hover:text-secondary transition-colors duration-120 ease-out"
                    >
                      Acompanhar no Instagram
                    </a>
                  </footer>
                </article>
              )}

              {/* Estrutura padrão de card da agenda (modelo editável para cadastro real) */}
              <div className="bg-surface-container-low border border-dashed border-outline rounded p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-secondary uppercase">
                  Estrutura de item da agenda (modelo para preenchimento)
                </span>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center pt-gutter-xs">
                  <div className="md:col-span-3 flex flex-col">
                    <span className="font-label text-label-sm text-on-surface tabular-nums">
                      [DD/MM/AAAA]
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      [Horário]
                    </span>
                  </div>
                  <div className="md:col-span-6 flex flex-col">
                    <span className="font-title font-bold text-title-md text-on-surface">
                      [Nome do evento]
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      [Local — Cidade / UF]
                    </span>
                  </div>
                  <div className="md:col-span-3 md:text-right">
                    <span className="font-label text-label-sm text-secondary uppercase">
                      [Entrada / Link de ingresso]
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Painel Eventos realizados */}
          {activeTab === 'realizado' && (
            <div
              id="painel-realizados"
              role="tabpanel"
              aria-labelledby="tab-realizados"
              className="flex flex-col gap-gutter-md"
            >
              {pastShows.length > 0 ? (
                pastShows.map((show) => (
                  <article
                    key={show.id}
                    className="bg-surface-container border border-outline-variant rounded p-gutter-lg"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center">
                      <div className="md:col-span-3 flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm text-on-surface tabular-nums">
                          {formatDateBr(show.date)}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                          {show.time || 'Realizado'}
                        </span>
                      </div>

                      <div className="md:col-span-7 flex flex-col gap-gutter-xs">
                        <h3 className="font-headline text-headline-sm text-on-surface uppercase">
                          {show.eventName}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {show.venue} — {show.cityState}
                        </p>
                      </div>

                      <div className="md:col-span-2 flex md:justify-end">
                        <button
                          type="button"
                          onClick={() => onDeleteShow(show.id)}
                          aria-label={`Remover ${show.eventName}`}
                          title="Remover evento"
                          className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-sm border border-outline text-on-surface-variant hover:border-error hover:text-error transition-colors duration-120 ease-out cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="bg-surface-container border border-outline-variant rounded p-gutter-xl flex flex-col gap-gutter-sm">
                  <h2 className="font-headline text-headline-md text-on-surface uppercase">
                    Histórico de apresentações
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                    Nenhum evento anterior registrado nesta lista ainda. Conforme a agenda for alimentada com dados reais, os shows já realizados poderão ser consultados aqui.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA Produtores */}
      <section className="bg-tertiary border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-secondary uppercase">
              Para produtores e casas de show
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-tertiary uppercase">
              Quer a Banda Os Piratas no seu evento?
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contato')}
            className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out cursor-pointer"
          >
            Contrate a banda
          </button>
        </div>
      </section>
    </>
  );
}
