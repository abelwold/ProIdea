import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { useTranslation } from 'react-i18next';
import PageIntro from '../components/PageIntro';
import { isService, serviceGroups } from '../data/services';

const emailConfig = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_2ejba7y',
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_2qsr6pz',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '-8UEPi65_xh92r1MS',
};

function InquiryForm({ initialService }) {
  const { t } = useTranslation();
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle');
  const submitting = useRef(false);
  const form = useRef(null);
  const serviceName = service ? t(`services.${service}.title`) : '';

  async function send(event) {
    event.preventDefault();
    if (submitting.current) return;
    if (!message.trim()) {
      setStatus('invalid');
      form.current?.querySelector('#contact-message')?.focus();
      return;
    }
    const payload = Object.fromEntries(new FormData(form.current));
    submitting.current = true;
    setStatus('loading');
    try {
      await emailjs.send(emailConfig.service, emailConfig.template, payload, { publicKey: emailConfig.publicKey });
      form.current.reset();
      setService(initialService);
      setMessage('');
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form className="surface inquiry-form" ref={form} onSubmit={send} aria-busy={status === 'loading'}>
      <fieldset disabled={status === 'loading'}>
        <legend className="form-title">{t('studio.contact.formTitle')}</legend>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="contact-name">{t('contact.nameLabel')}</label>
            <input id="contact-name" name="user_name" required autoComplete="name" maxLength="120" />
          </div>
          <div className="field">
            <label htmlFor="contact-email">{t('contact.emailLabel')}</label>
            <input id="contact-email" name="user_email" type="email" required autoComplete="email" maxLength="254" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="contact-service">{t('studio.contact.service')}</label>
          <select id="contact-service" value={service} onChange={event => setService(event.target.value)}>
            <option value="">{t('studio.contact.noService')}</option>
            {serviceGroups.map(group => (
              <optgroup key={group.key} label={t(`studio.prices.groups.${group.key}`)}>
                {group.services.map(key => <option key={key} value={key}>{t(`services.${key}.title`)}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="contact-message">{t('studio.contact.brief')}</label>
          <textarea id="contact-message" required rows="6" maxLength="3000" aria-describedby="brief-hint" value={message} onChange={event => setMessage(event.target.value)} />
          <small id="brief-hint">{t('studio.contact.hint')}</small>
        </div>
        <input type="hidden" name="requested_service" value={serviceName} />
        <input type="hidden" name="message" value={serviceName ? `${t('prefillMessage', { service: serviceName })}\n\n${message.trim()}` : message.trim()} />
        <button className="button button-primary" type="submit">{t(status === 'loading' ? 'studio.contact.sending' : 'contact.button')}</button>
      </fieldset>
      <p className="form-status" role="status">{status === 'success' ? t('studio.contact.sent') : status === 'loading' ? t('studio.contact.sending') : ''}</p>
      {(status === 'error' || status === 'invalid') && <p className="form-error" role="alert">{t(`studio.contact.${status}`)}</p>}
      <p className="aside-note">{t('studio.contact.notice')}</p>
    </form>
  );
}

export default function Contact() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const key = params.get('service');
  const service = isService(key) ? key : '';
  return (
    <>
      <PageIntro label={t('studio.nav.contact')} title={t('contact.title')} description={t('contact.description')} />
      <section className="shell split inquiry-section">
        <InquiryForm key={service} initialService={service} />
        <aside className="surface contact-aside">
          <h2>{t('studio.contact.emailTitle')}</h2>
          <p>{t('studio.contact.emailCopy')}</p>
          <a className="text-link" href="mailto:abenerea@gmail.com">abenerea@gmail.com</a>
        </aside>
      </section>
    </>
  );
}
