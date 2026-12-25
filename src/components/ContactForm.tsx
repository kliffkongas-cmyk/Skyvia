import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { LangCode } from '../data/travelData';

const DEFAULT_FORM_ENDPOINT = 'https://formsubmit.co/ajax/baghianaya@gmail.com';

interface ContactFormProps {
  language: LangCode;
}

const FORM_COPY: Record<
  LangCode,
  {
    heading: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjects: { value: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    sendingLabel: string;
    validationError: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    fallbackError: string;
  }
> = {
  en: {
    heading: 'Send us a message',
    subtitle: 'We usually reply within 1–2 business days.',
    nameLabel: 'Your name',
    namePlaceholder: 'Full name',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    subjectLabel: 'Topic',
    subjects: [
      { value: 'General inquiry', label: 'General inquiry' },
      { value: 'Partnership / Affiliate', label: 'Partnership / Affiliate' },
      { value: 'Travel guide feedback', label: 'Travel guide feedback' },
      { value: 'Technical issue', label: 'Technical issue' },
    ],
    messageLabel: 'Message',
    messagePlaceholder: 'Write your message here...',
    submitLabel: 'Send message',
    sendingLabel: 'Sending...',
    validationError: 'Please fill in your name, a valid email address, and your message.',
    successTitle: 'Message sent successfully',
    successBody: 'Thanks for reaching out. We have received your message and will reply by email.',
    sendAnother: 'Send another message',
    fallbackError: 'Could not send your message right now. Please try again in a moment.',
  },
  ar: {
    heading: 'صيفط لينا رسالة',
    subtitle: 'كنجاوبو غالباً خلال يوم أو يومين ديال العمل.',
    nameLabel: 'الاسم الكامل',
    namePlaceholder: 'كتب اسمك',
    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'name@example.com',
    subjectLabel: 'الموضوع',
    subjects: [
      { value: 'General inquiry', label: 'استفسار عام' },
      { value: 'Partnership / Affiliate', label: 'شراكة أو تعاون' },
      { value: 'Travel guide feedback', label: 'اقتراح أو تصحيح فدليل السفر' },
      { value: 'Technical issue', label: 'مشكل تقني فالموقع' },
    ],
    messageLabel: 'الرسالة',
    messagePlaceholder: 'كتب رسالتك هنا...',
    submitLabel: 'إرسال الرسالة',
    sendingLabel: 'جاري الإرسال...',
    validationError: 'المرجو تعبئة الاسم، إيميل صحيح، والرسالة.',
    successTitle: 'وصلاتنا رسالتك بنجاح',
    successBody: 'شكراً على تواصلك معنا. غادي نجاوبوك فالبريد الإلكتروني ديالك فأقرب وقت.',
    sendAnother: 'إرسال رسالة أخرى',
    fallbackError: 'تعذر إرسال الرسالة دابا. حاول مرة أخرى بعد قليل.',
  },
  fr: {
    heading: 'Envoyez-nous un message',
    subtitle: 'Nous répondons généralement sous 1 à 2 jours ouvrés.',
    nameLabel: 'Nom complet',
    namePlaceholder: 'Votre nom',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'vous@exemple.com',
    subjectLabel: 'Sujet',
    subjects: [
      { value: 'General inquiry', label: 'Question générale' },
      { value: 'Partnership / Affiliate', label: 'Partenariat / Affiliation' },
      { value: 'Travel guide feedback', label: 'Suggestion sur un guide' },
      { value: 'Technical issue', label: 'Problème technique' },
    ],
    messageLabel: 'Message',
    messagePlaceholder: 'Écrivez votre message ici...',
    submitLabel: 'Envoyer le message',
    sendingLabel: 'Envoi...',
    validationError: 'Veuillez renseigner votre nom, un e-mail valide et votre message.',
    successTitle: 'Message envoyé',
    successBody: 'Merci pour votre message. Nous vous répondrons par e-mail rapidement.',
    sendAnother: 'Envoyer un autre message',
    fallbackError: 'Impossible d’envoyer le message pour le moment. Veuillez réessayer.',
  },
  es: {
    heading: 'Envíanos un mensaje',
    subtitle: 'Solemos responder en 1–2 días laborables.',
    nameLabel: 'Tu nombre',
    namePlaceholder: 'Nombre completo',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'tu@ejemplo.com',
    subjectLabel: 'Asunto',
    subjects: [
      { value: 'General inquiry', label: 'Consulta general' },
      { value: 'Partnership / Affiliate', label: 'Colaboración / Afiliación' },
      { value: 'Travel guide feedback', label: 'Sugerencia sobre guías' },
      { value: 'Technical issue', label: 'Problema técnico' },
    ],
    messageLabel: 'Mensaje',
    messagePlaceholder: 'Escribe tu mensaje aquí...',
    submitLabel: 'Enviar mensaje',
    sendingLabel: 'Enviando...',
    validationError: 'Introduce tu nombre, un correo válido y tu mensaje.',
    successTitle: 'Mensaje enviado',
    successBody: 'Gracias por escribirnos. Te responderemos por correo pronto.',
    sendAnother: 'Enviar otro mensaje',
    fallbackError: 'No se pudo enviar el mensaje ahora. Inténtalo de nuevo en un momento.',
  },
  de: {
    heading: 'Nachricht senden',
    subtitle: 'Wir antworten in der Regel innerhalb von 1–2 Werktagen.',
    nameLabel: 'Ihr Name',
    namePlaceholder: 'Vollständiger Name',
    emailLabel: 'E-Mail-Adresse',
    emailPlaceholder: 'sie@beispiel.de',
    subjectLabel: 'Thema',
    subjects: [
      { value: 'General inquiry', label: 'Allgemeine Anfrage' },
      { value: 'Partnership / Affiliate', label: 'Partnerschaft / Affiliate' },
      { value: 'Travel guide feedback', label: 'Feedback zu Ratgebern' },
      { value: 'Technical issue', label: 'Technisches Problem' },
    ],
    messageLabel: 'Nachricht',
    messagePlaceholder: 'Nachricht hier eingeben...',
    submitLabel: 'Nachricht senden',
    sendingLabel: 'Wird gesendet...',
    validationError: 'Bitte Name, gültige E-Mail-Adresse und Nachricht eingeben.',
    successTitle: 'Nachricht gesendet',
    successBody: 'Vielen Dank! Wir melden uns zeitnah per E-Mail zurück.',
    sendAnother: 'Weitere Nachricht senden',
    fallbackError: 'Senden derzeit nicht möglich. Bitte versuche es gleich erneut.',
  },
  fi: {
    heading: 'Lähetä meille viesti',
    subtitle: 'Vastaamme yleensä 1–2 arkipäivän kuluessa.',
    nameLabel: 'Nimesi',
    namePlaceholder: 'Koko nimi',
    emailLabel: 'Sähköpostiosoite',
    emailPlaceholder: 'nimi@esimerkki.fi',
    subjectLabel: 'Aihe',
    subjects: [
      { value: 'General inquiry', label: 'Yleinen kysymys' },
      { value: 'Partnership / Affiliate', label: 'Kumppanuus' },
      { value: 'Travel guide feedback', label: 'Palaute oppaista' },
      { value: 'Technical issue', label: 'Tekninen ongelma' },
    ],
    messageLabel: 'Viesti',
    messagePlaceholder: 'Kirjoita viestisi tähän...',
    submitLabel: 'Lähetä viesti',
    sendingLabel: 'Lähetetään...',
    validationError: 'Täytä nimesi, kelvollinen sähköposti ja viesti.',
    successTitle: 'Viesti lähetetty',
    successBody: 'Kiitos yhteydenotosta! Vastaamme sinulle sähköpostitse.',
    sendAnother: 'Lähetä uusi viesti',
    fallbackError: 'Viestin lähetys epäonnistui. Yritä hetken kuluttua uudelleen.',
  },
};

export function ContactForm({ language }: ContactFormProps) {
  const copy = FORM_COPY[language];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(copy.subjects[0].value);
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorText(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !validEmail || trimmedMessage.length < 5) {
      setErrorText(copy.validationError);
      return;
    }

    if (botField) {
      setStatus('sent');
      return;
    }

    const endpoint =
      (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() ||
      DEFAULT_FORM_ENDPOINT;

    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _replyto: trimmedEmail,
          _subject: `[Skyvia] ${subject} — ${trimmedName}`,
          topic: subject,
          message: trimmedMessage,
          _honey: botField,
          _template: 'table',
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { success?: string | boolean; message?: string }
        | null;

      if (data?.message && /activat/i.test(data.message)) {
        setStatus('error');
        setErrorText(data.message);
        return;
      }

      if (!res.ok || (data && (data.success === false || data.success === 'false'))) {
        throw new Error(data?.message || 'Form submission failed');
      }

      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorText(copy.fallbackError);
    }
  };

  if (status === 'sent') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-[#05203C]">
              {copy.successTitle}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              {copy.successBody}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-sm font-semibold text-[#05203C] transition-colors cursor-pointer"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5 shadow-xs"
    >
      <div className="hidden" aria-hidden="true">
        <label>
          Do not fill this out:
          <input
            type="text"
            name="_honey"
            value={botField}
            onChange={(e) => setBotField(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="space-y-1">
        <h2 className="font-display text-xl font-bold text-[#05203C]">
          {copy.heading}
        </h2>
        <p className="text-sm text-slate-600">{copy.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#05203C]"
          >
            {copy.nameLabel}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#05203C] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0062E3] focus:border-[#0062E3]"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#05203C]"
          >
            {copy.emailLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.emailPlaceholder}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#05203C] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0062E3] focus:border-[#0062E3]"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-subject"
          className="block text-sm font-semibold text-[#05203C]"
        >
          {copy.subjectLabel}
        </label>
        <select
          id="contact-subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#05203C] focus:outline-none focus:ring-2 focus:ring-[#0062E3] focus:border-[#0062E3]"
        >
          {copy.subjects.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-[#05203C]"
        >
          {copy.messageLabel}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={copy.messagePlaceholder}
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#05203C] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0062E3] focus:border-[#0062E3] resize-y"
        />
      </div>

      {errorText && (
        <div
          role="alert"
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          {errorText}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="px-5 py-2.5 rounded-lg bg-[#0062E3] hover:bg-[#0052BF] disabled:opacity-60 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>{status === 'sending' ? copy.sendingLabel : copy.submitLabel}</span>
        </button>
      </div>
    </form>
  );
}
