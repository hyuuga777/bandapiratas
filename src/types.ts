export type PageId = 'home' | 'sobre' | 'shows' | 'fotos' | 'contato';

export type PhotoCategory = 'todas' | 'oficial' | 'palco' | 'publico' | 'bastidores';

export type ShowStatus = 'proximo' | 'realizado';

export interface ShowItem {
  id: string;
  date: string; // ISO YYYY-MM-DD
  time: string; // HH:mm
  eventName: string;
  venue: string;
  cityState: string;
  ticketInfo: string;
  ticketUrl?: string;
  status: ShowStatus;
}

export interface BandInfoField {
  id: string;
  title: string;
  placeholder: string;
  value: string;
}

export interface GallerySlot {
  id: string;
  category: Exclude<PhotoCategory, 'todas'>;
  categoryLabel: string;
  title: string;
  description: string;
  aspectClass: string;
  aspectLabel: string;
  colSpanClass: string;
  imageUrl?: string;
  imageAlt?: string;
  caption?: string;
  isOfficialDefault?: boolean;
  icon: 'stadium' | 'groups' | 'mic' | 'camera';
}

export interface OfficialChannels {
  whatsapp: string;
  email: string;
}

export interface ContactSubmission {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  tipo: string;
  dataEvento: string;
  cidade: string;
  local: string;
  mensagem: string;
  createdAt: string;
}
