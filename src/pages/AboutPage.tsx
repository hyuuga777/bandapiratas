import { useState } from 'react';
import { Check, Pencil, RotateCcw, X } from 'lucide-react';
import { BandImage } from '../components/BandImage';
import { OFFICIAL_PHOTO_URL } from '../data/defaults';
import { BandInfoField, PageId } from '../types';

interface AboutPageProps {
  fields: BandInfoField[];
  onUpdateField: (id: string, value: string) => void;
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ fields, onUpdateField, onNavigate }: AboutPageProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftValue, setDraftValue] = useState('');

  const startEdit = (field: BandInfoField) => {
    setEditingId(field.id);
    setDraftValue(field.value);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraftValue('');
  };

  const saveEdit = (id: string) => {
    onUpdateField(id, draftValue.trim());
    setEditingId(null);
    setDraftValue('');
  };

  return (
    <>
      {/* Abertura Sobre */}
      <section className="border-b border-outline-variant bg-surface">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-secondary uppercase">
              Sobre a banda
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase tracking-wide text-balance">
              Uma banda feita para o palco.
            </h1>
            <p className="font-body text-body-lg text-on-surface max-w-prose text-pretty">
              A Banda Os Piratas sobe ao palco com um objetivo claro: criar uma noite de música ao vivo em que o público canta junto, participa e sai com a energia lá em cima.
            </p>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Com presença de palco direta e repertório voltado para manter o ritmo do show, a banda valoriza o contato próximo com quem acompanha cada apresentação.
            </p>
          </div>

          <div className="lg:col-span-5">
            <figure className="bg-surface-container border border-outline rounded p-gutter-md">
              <BandImage
                src={OFFICIAL_PHOTO_URL}
                alt="Foto promocional da Banda Os Piratas"
                className="w-full h-auto object-contain rounded-sm"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Campos editáveis da banda */}
      <section className="border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span className="font-label text-label-sm text-secondary uppercase">
              Ficha técnica e história
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
              Informações editáveis da banda
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Os blocos abaixo estão prontos para receber as informações confirmadas pela equipe da banda. Clique em Editar em qualquer cartão para preencher e salvar localmente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {fields.map((field) => {
              const isEditing = editingId === field.id;
              const hasValue = Boolean(field.value.trim());

              return (
                <article
                  key={field.id}
                  className="h-full bg-surface-container border border-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-md">
                    <header className="flex items-start justify-between gap-gutter-sm">
                      <div className="flex flex-col gap-gutter-xs">
                        <p className="font-label text-label-sm text-secondary uppercase">
                          {hasValue ? 'Preenchido' : 'Campo editável'}
                        </p>
                        <h3 className="font-headline text-headline-sm text-on-surface uppercase">
                          {field.title}
                        </h3>
                      </div>

                      {!isEditing && (
                        <button
                          type="button"
                          onClick={() => startEdit(field)}
                          aria-label={`Editar ${field.title}`}
                          className="inline-flex items-center gap-1.5 min-h-[36px] px-gutter-sm rounded-sm border border-outline text-on-surface-variant hover:border-secondary hover:text-secondary font-body text-body-sm transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Editar</span>
                        </button>
                      )}
                    </header>

                    {isEditing ? (
                      <div className="flex flex-col gap-gutter-sm">
                        <label htmlFor={`edit-${field.id}`} className="sr-only">
                          {field.title}
                        </label>
                        <textarea
                          id={`edit-${field.id}`}
                          rows={4}
                          value={draftValue}
                          onChange={(e) => setDraftValue(e.target.value)}
                          placeholder={field.placeholder}
                          autoFocus
                          className="w-full rounded-sm bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/70 px-gutter-md py-gutter-sm font-body text-body-sm focus:border-secondary focus:outline-none"
                        />
                        <div className="flex flex-wrap items-center gap-gutter-sm">
                          <button
                            type="button"
                            onClick={() => saveEdit(field.id)}
                            className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-gutter-md rounded-sm bg-primary text-on-primary font-body font-bold text-label-sm uppercase tracking-wider hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Salvar</span>
                          </button>
                          <button
                            type="button"
                            onClick={cancelEdit}
                            className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-gutter-md rounded-sm border border-outline text-on-surface hover:border-secondary hover:text-secondary font-body text-label-sm uppercase tracking-wider transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Cancelar</span>
                          </button>
                          {hasValue && (
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateField(field.id, '');
                                cancelEdit();
                              }}
                              className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-gutter-sm text-on-surface-variant hover:text-error font-body text-body-sm transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer"
                              title="Restaurar texto padrão"
                            >
                              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Limpar</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ) : (
                      <p
                        className={`font-body text-body-md whitespace-pre-line ${
                          hasValue ? 'text-on-surface' : 'text-on-surface-variant'
                        }`}
                      >
                        {hasValue ? field.value : field.placeholder}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Contratação */}
      <section className="bg-tertiary border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-tertiary uppercase">
              Quer conversar com a banda?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Fale com nossa equipe para contratação, imprensa ou parcerias.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contato')}
            className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-sm rounded-sm bg-primary text-on-primary font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out cursor-pointer"
          >
            Ir para contato
          </button>
        </div>
      </section>
    </>
  );
}
