import { useState } from 'react';
import { Check, ExternalLink, Mail, Pencil, Phone, X } from 'lucide-react';
import {
  CONTACT_TYPE_LABELS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from '../data/defaults';
import { ContactSubmission, OfficialChannels } from '../types';

interface ContactPageProps {
  channels: OfficialChannels;
  onUpdateChannels: (channels: OfficialChannels) => void;
  onSaveInquiry: (inquiry: Omit<ContactSubmission, 'id' | 'createdAt'>) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage({
  channels,
  onUpdateChannels,
  onSaveInquiry,
}: ContactPageProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [tipo, setTipo] = useState('contratacao');
  const [dataEvento, setDataEvento] = useState('');
  const [cidade, setCidade] = useState('');
  const [local, setLocal] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [consentimento, setConsentimento] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const [successInfo, setSuccessInfo] = useState<{
    nome: string;
    tipoLabel: string;
  } | null>(null);

  const [editingChannel, setEditingChannel] = useState<'whatsapp' | 'email' | null>(null);
  const [channelDraft, setChannelDraft] = useState('');

  const startChannelEdit = (field: 'whatsapp' | 'email') => {
    setEditingChannel(field);
    setChannelDraft(channels[field]);
  };

  const saveChannelEdit = (field: 'whatsapp' | 'email') => {
    onUpdateChannels({
      ...channels,
      [field]: channelDraft.trim(),
    });
    setEditingChannel(null);
    setChannelDraft('');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessInfo(null);

    const missing: string[] = [];
    if (!nome.trim()) missing.push('nome');
    if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) missing.push('email');
    if (telefone.replace(/\D/g, '').length < 8) missing.push('telefone');
    if (!mensagem.trim()) missing.push('mensagem');
    if (!consentimento) missing.push('consentimento');

    if (missing.length > 0) {
      setInvalidFields(missing);
      if (missing.includes('email') && email.trim() && !EMAIL_PATTERN.test(email.trim())) {
        setErrorMessage('Informe um endereço de e-mail válido e confira os campos obrigatórios.');
      } else if (missing.includes('telefone') && telefone.trim() && telefone.replace(/\D/g, '').length < 8) {
        setErrorMessage('Informe um número de telefone ou WhatsApp válido com DDD.');
      } else {
        setErrorMessage('Confira os campos obrigatórios destacados antes de enviar sua mensagem.');
      }
      const firstEl = document.getElementById(`contato-${missing[0]}`);
      firstEl?.focus();
      return;
    }

    setInvalidFields([]);
    onSaveInquiry({
      nome: nome.trim(),
      email: email.trim(),
      telefone: telefone.trim(),
      tipo,
      dataEvento,
      cidade: cidade.trim(),
      local: local.trim(),
      mensagem: mensagem.trim(),
    });

    setSuccessInfo({
      nome: nome.trim(),
      tipoLabel: CONTACT_TYPE_LABELS[tipo] || tipo,
    });

    setNome('');
    setEmail('');
    setTelefone('');
    setTipo('contratacao');
    setDataEvento('');
    setCidade('');
    setLocal('');
    setMensagem('');
    setConsentimento(false);
  };

  const fieldErrorClass = (field: string) =>
    invalidFields.includes(field)
      ? 'border-error focus:border-error'
      : 'border-outline focus:border-secondary';

  return (
    <section className="border-b border-outline-variant bg-surface">
      <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-prose">
          <span className="font-label text-label-sm text-secondary uppercase">
            Fale com a equipe
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase tracking-wide">
            Leve Os Piratas para o seu palco.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant">
            Formulário direto para contratação de shows, imprensa, parcerias e mensagens do público.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Formulário */}
          <div className="lg:col-span-8 bg-surface-container border border-outline-variant rounded p-gutter-lg md:p-gutter-xl">
            {errorMessage && (
              <div
                role="alert"
                className="mb-gutter-lg p-gutter-md rounded-sm bg-error text-on-error font-body text-body-md font-bold"
              >
                {errorMessage}
              </div>
            )}

            {successInfo && (
              <div
                role="status"
                className="mb-gutter-lg p-gutter-md rounded-sm bg-success text-on-success font-body text-body-md font-bold"
              >
                Obrigado, {successInfo.nome}. Sua solicitação de {successInfo.tipoLabel.toLowerCase()} foi validada e salva localmente. Em um ambiente conectado, nossa equipe responderá pelo canal informado.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                {/* Nome */}
                <label htmlFor="contato-nome" className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-lg text-on-surface">
                    Nome *
                  </span>
                  <input
                    id="contato-nome"
                    name="nome"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => {
                      setNome(e.target.value);
                      setInvalidFields((prev) => prev.filter((f) => f !== 'nome'));
                    }}
                    placeholder="Seu nome ou nome da produtora"
                    className={`min-h-[44px] w-full rounded-sm bg-surface-container-low border ${fieldErrorClass(
                      'nome'
                    )} text-on-surface placeholder:text-on-surface-variant/70 px-gutter-md py-gutter-sm font-body text-body-md focus:outline-none`}
                  />
                </label>

                {/* E-mail */}
                <label htmlFor="contato-email" className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-lg text-on-surface">
                    E-mail *
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-4 h-4 text-on-surface-variant absolute left-gutter-md pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="contato-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setInvalidFields((prev) => prev.filter((f) => f !== 'email'));
                      }}
                      placeholder="voce@seudominio.com"
                      className={`min-h-[44px] w-full rounded-sm bg-surface-container-low border ${fieldErrorClass(
                        'email'
                      )} text-on-surface placeholder:text-on-surface-variant/70 pl-11 pr-gutter-md py-gutter-sm font-body text-body-md focus:outline-none`}
                    />
                  </div>
                </label>

                {/* Telefone ou WhatsApp */}
                <label htmlFor="contato-telefone" className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-lg text-on-surface">
                    Telefone ou WhatsApp *
                  </span>
                  <div className="relative flex items-center">
                    <Phone
                      className="w-4 h-4 text-on-surface-variant absolute left-gutter-md pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="contato-telefone"
                      name="telefone"
                      type="tel"
                      inputMode="tel"
                      required
                      value={telefone}
                      onChange={(e) => {
                        setTelefone(e.target.value);
                        setInvalidFields((prev) => prev.filter((f) => f !== 'telefone'));
                      }}
                      placeholder="(00) 00000-0000"
                      className={`min-h-[44px] w-full rounded-sm bg-surface-container-low border ${fieldErrorClass(
                        'telefone'
                      )} text-on-surface placeholder:text-on-surface-variant/70 pl-11 pr-gutter-md py-gutter-sm font-body text-body-md focus:outline-none`}
                    />
                  </div>
                </label>

                {/* Tipo de contato */}
                <label htmlFor="contato-tipo" className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-lg text-on-surface">
                    Tipo de contato *
                  </span>
                  <select
                    id="contato-tipo"
                    name="tipo"
                    required
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface px-gutter-md py-gutter-sm font-body text-body-md focus:border-secondary focus:outline-none"
                  >
                    <option value="contratacao">Contratação</option>
                    <option value="imprensa">Imprensa</option>
                    <option value="parceria">Parceria</option>
                    <option value="informacoes">Informações sobre shows</option>
                    <option value="banda">Falar com a banda</option>
                  </select>
                </label>

                {/* Data do evento */}
                <label htmlFor="contato-data" className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-lg text-on-surface">
                    Data do evento (quando aplicável)
                  </span>
                  <input
                    id="contato-data"
                    name="data_evento"
                    type="date"
                    value={dataEvento}
                    onChange={(e) => setDataEvento(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface px-gutter-md py-gutter-sm font-body text-body-md focus:border-secondary focus:outline-none"
                  />
                </label>

                {/* Cidade */}
                <label htmlFor="contato-cidade" className="flex flex-col gap-gutter-xs">
                  <span className="font-body font-bold text-label-lg text-on-surface">
                    Cidade
                  </span>
                  <input
                    id="contato-cidade"
                    name="cidade"
                    type="text"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    placeholder="Cidade e estado do evento"
                    className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/70 px-gutter-md py-gutter-sm font-body text-body-md focus:border-secondary focus:outline-none"
                  />
                </label>
              </div>

              {/* Local */}
              <label htmlFor="contato-local" className="flex flex-col gap-gutter-xs">
                <span className="font-body font-bold text-label-lg text-on-surface">
                  Local
                </span>
                <input
                  id="contato-local"
                  name="local"
                  type="text"
                  value={local}
                  onChange={(e) => setLocal(e.target.value)}
                  placeholder="Casa de shows, festival, parque de exposições ou espaço do evento"
                  className="min-h-[44px] w-full rounded-sm bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/70 px-gutter-md py-gutter-sm font-body text-body-md focus:border-secondary focus:outline-none"
                />
              </label>

              {/* Mensagem */}
              <label htmlFor="contato-mensagem" className="flex flex-col gap-gutter-xs">
                <span className="font-body font-bold text-label-lg text-on-surface">
                  Mensagem *
                </span>
                <textarea
                  id="contato-mensagem"
                  name="mensagem"
                  rows={4}
                  required
                  value={mensagem}
                  onChange={(e) => {
                    setMensagem(e.target.value);
                    setInvalidFields((prev) => prev.filter((f) => f !== 'mensagem'));
                  }}
                  placeholder="Conte detalhes do evento, horário previsto ou assunto do contato."
                  className={`w-full rounded-sm bg-surface-container-low border ${fieldErrorClass(
                    'mensagem'
                  )} text-on-surface placeholder:text-on-surface-variant/70 px-gutter-md py-gutter-sm font-body text-body-md focus:outline-none`}
                />
              </label>

              {/* Consentimento */}
              <label
                htmlFor="contato-consentimento"
                className={`flex items-start gap-gutter-sm cursor-pointer p-gutter-xs -m-gutter-xs rounded-sm ${
                  invalidFields.includes('consentimento') ? 'ring-1 ring-error' : ''
                }`}
              >
                <input
                  id="contato-consentimento"
                  name="consentimento"
                  type="checkbox"
                  required
                  checked={consentimento}
                  onChange={(e) => {
                    setConsentimento(e.target.checked);
                    setInvalidFields((prev) => prev.filter((f) => f !== 'consentimento'));
                  }}
                  className="mt-0.5 w-5 h-5 flex-shrink-0 rounded-sm bg-surface-container-low border border-outline accent-primary cursor-pointer"
                />
                <span className="font-body text-body-sm text-on-surface-variant">
                  Concordo em compartilhar meus dados para que a equipe da Banda Os Piratas entre em contato sobre esta solicitação. *
                </span>
              </label>

              <div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center min-h-[44px] px-gutter-xl py-gutter-sm rounded-sm bg-primary text-on-primary font-body font-bold text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-secondary hover:text-on-secondary transition-colors duration-120 ease-out cursor-pointer"
                >
                  Enviar mensagem
                </button>
              </div>
            </form>
          </div>

          {/* Canais configuráveis */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
            <article className="bg-surface-container border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <header className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-secondary uppercase">
                  Atendimento direto
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface uppercase">
                  Canais oficiais
                </h2>
              </header>

              <div className="flex flex-col gap-gutter-md">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] p-gutter-md rounded-sm bg-surface-container-low border border-outline-variant hover:border-secondary flex items-center justify-between gap-gutter-sm transition-colors duration-120 ease-out"
                >
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-secondary uppercase">
                      Instagram oficial
                    </span>
                    <span className="font-body text-body-md text-on-surface">
                      {INSTAGRAM_HANDLE}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                </a>

                {/* WhatsApp configurável */}
                <div className="p-gutter-md rounded-sm bg-surface-container-low border border-dashed border-outline flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-sm text-secondary uppercase">
                      WhatsApp {channels.whatsapp ? '' : '(configurável)'}
                    </span>
                    {editingChannel !== 'whatsapp' && (
                      <button
                        type="button"
                        onClick={() => startChannelEdit('whatsapp')}
                        aria-label="Configurar WhatsApp oficial"
                        className="text-on-surface-variant hover:text-secondary transition-colors duration-120 ease-out cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  {editingChannel === 'whatsapp' ? (
                    <div className="flex items-center gap-gutter-xs pt-1">
                      <input
                        type="text"
                        value={channelDraft}
                        onChange={(e) => setChannelDraft(e.target.value)}
                        placeholder="(00) 00000-0000"
                        autoFocus
                        className="min-h-[36px] flex-1 min-w-0 rounded-sm bg-surface border border-outline text-on-surface px-gutter-sm font-body text-body-sm focus:border-secondary focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => saveChannelEdit('whatsapp')}
                        aria-label="Salvar WhatsApp"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary cursor-pointer shrink-0"
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingChannel(null)}
                        aria-label="Cancelar"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline text-on-surface hover:border-secondary cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <span
                      className={`font-body text-body-md ${
                        channels.whatsapp ? 'text-on-surface' : 'text-on-surface-variant'
                      }`}
                    >
                      {channels.whatsapp || '[Inserir link/número oficial de contratação]'}
                    </span>
                  )}
                </div>

                {/* E-mail configurável */}
                <div className="p-gutter-md rounded-sm bg-surface-container-low border border-dashed border-outline flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-sm text-secondary uppercase">
                      E-mail {channels.email ? '' : '(configurável)'}
                    </span>
                    {editingChannel !== 'email' && (
                      <button
                        type="button"
                        onClick={() => startChannelEdit('email')}
                        aria-label="Configurar e-mail oficial"
                        className="text-on-surface-variant hover:text-secondary transition-colors duration-120 ease-out cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  {editingChannel === 'email' ? (
                    <div className="flex items-center gap-gutter-xs pt-1">
                      <input
                        type="email"
                        value={channelDraft}
                        onChange={(e) => setChannelDraft(e.target.value)}
                        placeholder="contato@banda.com.br"
                        autoFocus
                        className="min-h-[36px] flex-1 min-w-0 rounded-sm bg-surface border border-outline text-on-surface px-gutter-sm font-body text-body-sm focus:border-secondary focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => saveChannelEdit('email')}
                        aria-label="Salvar e-mail"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary cursor-pointer shrink-0"
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingChannel(null)}
                        aria-label="Cancelar"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline text-on-surface hover:border-secondary cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <span
                      className={`font-body text-body-md ${
                        channels.email ? 'text-on-surface' : 'text-on-surface-variant'
                      }`}
                    >
                      {channels.email || '[Inserir e-mail oficial da banda]'}
                    </span>
                  )}
                </div>
              </div>
            </article>
          </aside>
        </div>
      </div>
    </section>
  );
}
