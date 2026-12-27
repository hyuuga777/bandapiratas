import { useCallback, useEffect, useMemo, useState } from 'react';
import { Layout } from './components/Layout';
import {
  DEFAULT_BAND_INFO,
  DEFAULT_CHANNELS,
  DEFAULT_GALLERY_SLOTS,
  PAGE_TITLES,
  STORAGE_KEYS,
} from './data/defaults';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PhotosPage } from './pages/PhotosPage';
import { ShowsPage } from './pages/ShowsPage';
import {
  BandInfoField,
  ContactSubmission,
  GallerySlot,
  OfficialChannels,
  PageId,
  PhotoCategory,
  ShowItem,
} from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (cleaned === 'sobre') return 'sobre';
  if (cleaned === 'shows') return 'shows';
  if (cleaned === 'fotos') return 'fotos';
  if (cleaned === 'contato') return 'contato';
  return 'home';
}

function pageToHash(page: PageId): string {
  return page === 'home' ? '#/' : `#/${page}`;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parseHashToPage(window.location.hash) : 'home'
  );
  const [photoFilter, setPhotoFilter] = useState<PhotoCategory>('todas');

  const [shows, setShows] = useState<ShowItem[]>(() =>
    readStorage<ShowItem[]>(STORAGE_KEYS.shows, [])
  );

  const [bandInfoValues, setBandInfoValues] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>(STORAGE_KEYS.bandInfo, {})
  );

  const [galleryOverrides, setGalleryOverrides] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>(STORAGE_KEYS.gallery, {})
  );

  const [channels, setChannels] = useState<OfficialChannels>(() =>
    readStorage<OfficialChannels>(STORAGE_KEYS.channels, DEFAULT_CHANNELS)
  );

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseHashToPage(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const navigate = useCallback((page: PageId, nextPhotoFilter?: PhotoCategory) => {
    if (nextPhotoFilter) {
      setPhotoFilter(nextPhotoFilter);
    } else if (page === 'fotos') {
      setPhotoFilter('todas');
    }
    setCurrentPage(page);
    const nextHash = pageToHash(page);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const bandFields: BandInfoField[] = useMemo(
    () =>
      DEFAULT_BAND_INFO.map((field) => ({
        ...field,
        value: bandInfoValues[field.id] ?? field.value,
      })),
    [bandInfoValues]
  );

  const gallerySlots: GallerySlot[] = useMemo(
    () =>
      DEFAULT_GALLERY_SLOTS.map((slot) => {
        const override = galleryOverrides[slot.id];
        if (!override) return slot;
        return {
          ...slot,
          imageUrl: override,
          imageAlt: `Foto enviada para ${slot.categoryLabel}`,
          caption: `${slot.title.replace(/^Espaço reservado:\s*/i, '')} — Banda Os Piratas`,
          isOfficialDefault: false,
        };
      }),
    [galleryOverrides]
  );

  const nextShow = useMemo(() => {
    return shows
      .filter((s) => s.status === 'proximo')
      .sort((a, b) => a.date.localeCompare(b.date))[0];
  }, [shows]);

  const handleUpdateBandField = useCallback((id: string, value: string) => {
    setBandInfoValues((prev) => {
      const next = { ...prev, [id]: value };
      writeStorage(STORAGE_KEYS.bandInfo, next);
      return next;
    });
  }, []);

  const handleAddShow = useCallback((showData: Omit<ShowItem, 'id'>) => {
    const newShow: ShowItem = {
      ...showData,
      id: `show-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    setShows((prev) => {
      const next = [...prev, newShow];
      writeStorage(STORAGE_KEYS.shows, next);
      return next;
    });
  }, []);

  const handleDeleteShow = useCallback((id: string) => {
    setShows((prev) => {
      const next = prev.filter((s) => s.id !== id);
      writeStorage(STORAGE_KEYS.shows, next);
      return next;
    });
  }, []);

  const handleReplaceSlotImage = useCallback((slotId: string, dataUrl: string) => {
    setGalleryOverrides((prev) => {
      const next = { ...prev, [slotId]: dataUrl };
      writeStorage(STORAGE_KEYS.gallery, next);
      return next;
    });
  }, []);

  const handleResetSlotImage = useCallback((slotId: string) => {
    setGalleryOverrides((prev) => {
      const next = { ...prev };
      delete next[slotId];
      writeStorage(STORAGE_KEYS.gallery, next);
      return next;
    });
  }, []);

  const handleUpdateChannels = useCallback((nextChannels: OfficialChannels) => {
    setChannels(nextChannels);
    writeStorage(STORAGE_KEYS.channels, nextChannels);
  }, []);

  const handleSaveInquiry = useCallback(
    (inquiry: Omit<ContactSubmission, 'id' | 'createdAt'>) => {
      const existing = readStorage<ContactSubmission[]>(STORAGE_KEYS.inquiries, []);
      const entry: ContactSubmission = {
        ...inquiry,
        id: `msg-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      writeStorage(STORAGE_KEYS.inquiries, [entry, ...existing]);
    },
    []
  );

  return (
    <Layout currentPage={currentPage} onNavigate={navigate} channels={channels}>
      {currentPage === 'home' && (
        <HomePage onNavigate={navigate} nextShow={nextShow} />
      )}
      {currentPage === 'sobre' && (
        <AboutPage
          fields={bandFields}
          onUpdateField={handleUpdateBandField}
          onNavigate={navigate}
        />
      )}
      {currentPage === 'shows' && (
        <ShowsPage
          shows={shows}
          onAddShow={handleAddShow}
          onDeleteShow={handleDeleteShow}
          onNavigate={navigate}
        />
      )}
      {currentPage === 'fotos' && (
        <PhotosPage
          key={photoFilter}
          slots={gallerySlots}
          initialFilter={photoFilter}
          onReplaceSlotImage={handleReplaceSlotImage}
          onResetSlotImage={handleResetSlotImage}
        />
      )}
      {currentPage === 'contato' && (
        <ContactPage
          channels={channels}
          onUpdateChannels={handleUpdateChannels}
          onSaveInquiry={handleSaveInquiry}
        />
      )}
    </Layout>
  );
}
