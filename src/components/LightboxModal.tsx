import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { BandImage } from './BandImage';

interface LightboxModalProps {
  isOpen: boolean;
  src: string;
  alt: string;
  caption: string;
  onClose: () => void;
}

export function LightboxModal({
  isOpen,
  src,
  alt,
  caption,
  onClose,
}: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Visualização ampliada da foto"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-surface/95 flex items-center justify-center p-gutter-lg"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-4xl w-full bg-surface-container border border-outline rounded p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between gap-gutter-md">
          <p className="font-title font-bold text-title-md text-on-surface">
            {caption}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Fechar visualização ampliada"
            onClick={onClose}
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-sm border border-outline bg-surface-container-low text-on-surface hover:border-secondary hover:text-secondary transition-colors duration-120 ease-out shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="bg-tertiary rounded-sm p-gutter-md flex items-center justify-center max-h-[70vh] overflow-hidden">
          <BandImage
            src={src}
            alt={alt}
            className="max-h-[65vh] w-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}
