import { useRef, useState } from 'react';
import { Camera, Mic, RotateCcw, Radio, Upload, Users } from 'lucide-react';
import { BandImage } from '../components/BandImage';
import { LightboxModal } from '../components/LightboxModal';
import { GallerySlot, PhotoCategory } from '../types';

interface PhotosPageProps {
  slots: GallerySlot[];
  initialFilter: PhotoCategory;
  onReplaceSlotImage: (slotId: string, dataUrl: string) => void;
  onResetSlotImage: (slotId: string) => void;
}

const FILTER_OPTIONS: Array<{ id: PhotoCategory; label: string }> = [
  { id: 'todas', label: 'Todas' },
  { id: 'oficial', label: 'Oficial' },
  { id: 'palco', label: 'Palco' },
  { id: 'publico', label: 'Público' },
  { id: 'bastidores', label: 'Bastidores' },
];

function renderSlotIcon(icon: GallerySlot['icon']) {
  switch (icon) {
    case 'stadium':
      return <Radio className="w-10 h-10 text-secondary" aria-hidden="true" />;
    case 'groups':
      return <Users className="w-10 h-10 text-secondary" aria-hidden="true" />;
    case 'mic':
      return <Mic className="w-10 h-10 text-secondary" aria-hidden="true" />;
    default:
      return <Camera className="w-10 h-10 text-secondary" aria-hidden="true" />;
  }
}

export function PhotosPage({
  slots,
  initialFilter,
  onReplaceSlotImage,
  onResetSlotImage,
}: PhotosPageProps) {
  const [filter, setFilter] = useState<PhotoCategory>(initialFilter);
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pendingSlotRef = useRef<string | null>(null);

  const visibleSlots =
    filter === 'todas'
      ? slots
      : slots.filter((slot) => slot.category === filter);

  const triggerUpload = (slotId: string) => {
    setUploadError('');
    pendingSlotRef.current = slotId;
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const slotId = pendingSlotRef.current;
    if (!file || !slotId) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Selecione um arquivo de imagem válido (JPG, PNG ou WebP).');
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setUploadError('A imagem deve ter no máximo 4 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onReplaceSlotImage(slotId, reader.result);
      }
    };
    reader.onerror = () => {
      setUploadError('Não foi possível ler o arquivo selecionado.');
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
        onChange={handleFileChange}
      />

      <section className="border-b border-outline-variant bg-surface">
        <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-prose">
            <span className="font-label text-label-sm text-secondary uppercase">
              Mural de bastidores e palco
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase tracking-wide">
              Galeria de fotos
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant">
              Clique em qualquer registro para ampliar. Os espaços reservados aceitam substituição direta pelas fotos autorizadas da banda.
            </p>
          </div>

          {uploadError && (
            <div
              role="alert"
              className="p-gutter-md rounded-sm bg-error text-on-error font-body text-body-sm font-bold"
            >
              {uploadError}
            </div>
          )}

          {/* Filtros por categoria */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filtrar fotos por categoria"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setFilter(opt.id)}
                  className={`min-h-[44px] px-gutter-md py-gutter-xs rounded-sm font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-120 ease-out cursor-pointer ${
                    isSelected
                      ? 'bg-secondary text-on-secondary border border-secondary'
                      : 'border border-outline bg-surface-container text-on-surface hover:border-secondary'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Grade responsiva com proporções variadas */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
            {visibleSlots.map((slot) => {
              const hasImage = Boolean(slot.imageUrl);

              if (hasImage && slot.imageUrl) {
                return (
                  <figure
                    key={slot.id}
                    className={`${slot.colSpanClass} bg-surface-container border border-outline-variant rounded overflow-hidden`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: slot.imageUrl!,
                          alt: slot.imageAlt || slot.title,
                          caption: slot.caption || slot.title,
                        })
                      }
                      className="w-full text-left group cursor-pointer block"
                    >
                      <div
                        className={`${slot.aspectClass} bg-tertiary p-gutter-md overflow-hidden flex items-center justify-center`}
                      >
                        <BandImage
                          src={slot.imageUrl}
                          alt={slot.imageAlt || slot.title}
                          loading="lazy"
                          className={`w-full h-full ${
                            slot.isOfficialDefault ? 'object-contain' : 'object-cover'
                          } group-hover:scale-[1.02] transition-transform duration-120 ease-out`}
                        />
                      </div>
                    </button>
                    <figcaption className="p-gutter-md flex items-center justify-between gap-gutter-sm border-t border-outline-variant">
                      <span className="font-title font-bold text-title-md text-on-surface truncate">
                        {slot.title}
                      </span>
                      <div className="flex items-center gap-gutter-sm shrink-0">
                        {!slot.isOfficialDefault && (
                          <button
                            type="button"
                            onClick={() => onResetSlotImage(slot.id)}
                            aria-label={`Remover foto de ${slot.categoryLabel}`}
                            title="Restaurar espaço reservado"
                            className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-outline text-on-surface-variant hover:border-error hover:text-error transition-colors duration-120 ease-out cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({
                              src: slot.imageUrl!,
                              alt: slot.imageAlt || slot.title,
                              caption: slot.caption || slot.title,
                            })
                          }
                          className="font-label text-label-sm text-secondary uppercase hover:text-on-surface transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Ampliar
                        </button>
                      </div>
                    </figcaption>
                  </figure>
                );
              }

              return (
                <figure
                  key={slot.id}
                  className={`${slot.colSpanClass} bg-surface-container border border-dashed border-outline rounded overflow-hidden`}
                >
                  <div
                    className={`${slot.aspectClass} bg-surface-container-low p-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-sm`}
                  >
                    {renderSlotIcon(slot.icon)}
                    <span className="font-title font-bold text-title-md text-on-surface">
                      {slot.title}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant max-w-sm">
                      {slot.description}
                    </span>
                    <button
                      type="button"
                      onClick={() => triggerUpload(slot.id)}
                      className="mt-gutter-xs inline-flex items-center justify-center gap-1.5 min-h-[40px] px-gutter-md rounded-sm border border-outline bg-surface-container text-on-surface hover:border-secondary hover:text-secondary font-body font-bold text-label-sm uppercase tracking-wider transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Carregar foto</span>
                    </button>
                  </div>
                  <figcaption className="p-gutter-md flex items-center justify-between gap-gutter-sm border-t border-outline-variant">
                    <span className="font-label text-label-sm text-secondary uppercase">
                      Categoria: {slot.categoryLabel}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {slot.aspectLabel}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <LightboxModal
        isOpen={Boolean(lightbox)}
        src={lightbox?.src || ''}
        alt={lightbox?.alt || ''}
        caption={lightbox?.caption || ''}
        onClose={() => setLightbox(null)}
      />
    </>
  );
}
