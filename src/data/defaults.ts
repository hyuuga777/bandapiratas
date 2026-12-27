import { BandInfoField, GallerySlot, OfficialChannels, PageId } from '../types';

export const OFFICIAL_PHOTO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrATpvA8a_f24n7p1bxB3gO6WB7QkQ23Hi7cUT3xqPA-yCI3a6Gbxcp7TL02bCrLdx81hJ6hn6nA9CROy1ZxGFd1g6GgUWBFUvcP7OfsVViFB9GyNe2o9t3DzExMzMKfdap_cNhpMan2KX2gy3wgdKKOl_fSKTkroElgyB6Mou8HtvPznkowJUcf6CoC79KSlZDpACoBopvzVznLWJWmonKqAPH_76yx5Tz9iHpEoerPHMn1KHQfv1E-Qlab';

export const INSTAGRAM_URL =
  'https://www.instagram.com/bandaospiratasoficial/?hl=pt-br';

export const INSTAGRAM_HANDLE = '@bandaospiratasoficial';

export const NAV_ITEMS: Array<{ id: PageId; label: string; hash: string }> = [
  { id: 'home', label: 'Início', hash: '#/' },
  { id: 'sobre', label: 'Sobre', hash: '#/sobre' },
  { id: 'shows', label: 'Shows', hash: '#/shows' },
  { id: 'fotos', label: 'Fotos', hash: '#/fotos' },
  { id: 'contato', label: 'Contato', hash: '#/contato' },
];

export const PAGE_TITLES: Record<PageId, string> = {
  home: 'Banda Os Piratas | Música ao vivo e shows',
  sobre: 'Sobre — Banda Os Piratas | Música ao vivo e shows',
  shows: 'Shows — Banda Os Piratas | Música ao vivo e shows',
  fotos: 'Fotos — Banda Os Piratas | Música ao vivo e shows',
  contato: 'Contato — Banda Os Piratas | Música ao vivo e shows',
};

export const DEFAULT_BAND_INFO: BandInfoField[] = [
  {
    id: 'integrantes',
    title: 'Integrantes',
    placeholder: '[Inserir nomes e funções dos integrantes confirmados pela banda.]',
    value: '',
  },
  {
    id: 'instrumentos',
    title: 'Instrumentos',
    placeholder: '[Inserir formação instrumental utilizada nas apresentações ao vivo.]',
    value: '',
  },
  {
    id: 'estilo',
    title: 'Estilo musical',
    placeholder: '[Inserir descrição do gênero, influências e proposta sonora do show.]',
    value: '',
  },
  {
    id: 'trajetoria',
    title: 'Trajetória',
    placeholder: '[Inserir história resumida, início da banda e momentos marcantes confirmados.]',
    value: '',
  },
  {
    id: 'eventos',
    title: 'Tipos de evento',
    placeholder: '[Inserir formatos atendidos: festivais, casas de shows, festas e eventos.]',
    value: '',
  },
  {
    id: 'regioes',
    title: 'Regiões de atuação',
    placeholder: '[Inserir cidades, estados ou regiões em que a banda realiza shows.]',
    value: '',
  },
];

export const DEFAULT_GALLERY_SLOTS: GallerySlot[] = [
  {
    id: 'oficial-1',
    category: 'oficial',
    categoryLabel: 'Oficial',
    title: 'Foto oficial da banda',
    description: 'Foto oficial de divulgação — Banda Os Piratas',
    aspectClass: 'aspect-[4/3]',
    aspectLabel: '4:3',
    colSpanClass: 'md:col-span-6',
    imageUrl: OFFICIAL_PHOTO_URL,
    imageAlt: 'Integrantes da Banda Os Piratas em foto promocional oficial',
    caption: 'Foto oficial de divulgação — Banda Os Piratas',
    isOfficialDefault: true,
    icon: 'camera',
  },
  {
    id: 'palco-1',
    category: 'palco',
    categoryLabel: 'Palco',
    title: 'Espaço reservado: Show ao vivo',
    description: 'Substituir por foto autorizada de palco, luzes e movimento durante a apresentação.',
    aspectClass: 'aspect-[16/9]',
    aspectLabel: '16:9',
    colSpanClass: 'md:col-span-6',
    icon: 'stadium',
  },
  {
    id: 'publico-1',
    category: 'publico',
    categoryLabel: 'Público',
    title: 'Espaço reservado: Público',
    description: 'Substituir por foto autorizada da interação com a plateia.',
    aspectClass: 'aspect-[3/4]',
    aspectLabel: '3:4',
    colSpanClass: 'md:col-span-4',
    icon: 'groups',
  },
  {
    id: 'palco-2',
    category: 'palco',
    categoryLabel: 'Palco',
    title: 'Espaço reservado: Instrumentos',
    description: 'Substituir por close autorizado de microfones e instrumentos no palco.',
    aspectClass: 'aspect-[4/3]',
    aspectLabel: '4:3',
    colSpanClass: 'md:col-span-4',
    icon: 'mic',
  },
  {
    id: 'bastidores-1',
    category: 'bastidores',
    categoryLabel: 'Bastidores',
    title: 'Espaço reservado: Bastidores',
    description: 'Substituir por registro espontâneo da banda e equipe antes do show.',
    aspectClass: 'aspect-[4/3]',
    aspectLabel: '4:3',
    colSpanClass: 'md:col-span-4',
    icon: 'camera',
  },
];

export const DEFAULT_CHANNELS: OfficialChannels = {
  whatsapp: '',
  email: '',
};

export const CONTACT_TYPE_LABELS: Record<string, string> = {
  contratacao: 'Contratação',
  imprensa: 'Imprensa',
  parceria: 'Parceria',
  informacoes: 'Informações sobre shows',
  banda: 'Falar com a banda',
};

export const STORAGE_KEYS = {
  shows: 'bop_shows_v1',
  bandInfo: 'bop_band_info_v1',
  gallery: 'bop_gallery_overrides_v1',
  channels: 'bop_channels_v1',
  inquiries: 'bop_inquiries_v1',
};
