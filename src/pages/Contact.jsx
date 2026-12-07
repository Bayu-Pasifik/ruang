import Seo from '@/components/Seo.jsx';
import { useState } from 'react';
import SplitLines from '@/effects/SplitLines.jsx';
import { site } from '@/data/site.js';
import { useT } from '@/i18n/index.js';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function validate(v, t) {
  const e = {};
  if (v.nama.trim().length < 2) e.nama = t('contact.err.name');
  if (!emailOk(v.email.trim())) e.email = t('contact.err.email');
  if (v.pesan.trim().length < 10) e.pesan = t('contact.err.message');
  return e;
}

const fields = [
  { name: 'nama', labelKey: 'contact.name', type: 'text', autoComplete: 'name' },
  { name: 'email', labelKey: 'contact.email', type: 'email', autoComplete: 'email' },
  { name: 'pesan', labelKey: 'contact.message', type: 'textarea' },
];

export default function Contact() {
  const t = useT();
  const [values, setValues] = useState({ nama: '', email: '', pesan: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const change = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values, t);
    setErrors(found);
    setSent(false);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const subject = encodeURIComponent(t('contact.subject', { name: values.nama.trim() }));
    const body = encodeURIComponent(`${values.pesan.trim()}\n\n${values.nama.trim()}\n${values.email.trim()}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <main id="main">
      <Seo title={t('nav.contact')} path="kontak" description={t('seo.contact')} />
      <header className="container page-head">
        <SplitLines key={t.lang} as="h1" className="display-l">{t('contact.title.a')} <em>{t('contact.title.em')}</em>.</SplitLines>
      </header>

      <div className="container grid contact">
        <form className="form col-1-6" onSubmit={submit} noValidate>
          {fields.map((f) => {
            const err = errors[f.name];
            const common = {
              id: `f-${f.name}`,
              name: f.name,
              value: values[f.name],
              onChange: change,
              'aria-invalid': err ? 'true' : undefined,
              'aria-describedby': err ? `e-${f.name}` : undefined,
              className: 'field__input',
            };
            return (
              <div key={f.name} className={`field${err ? ' has-error' : ''}`}>
                <label className="label field__label" htmlFor={common.id}>{t(f.labelKey)}</label>
                {f.type === 'textarea' ? (
                  <textarea rows={5} {...common} />
                ) : (
                  <input type={f.type} autoComplete={f.autoComplete} {...common} />
                )}
                {err && <p className="field__error body" id={`e-${f.name}`} role="alert">{err}</p>}
              </div>
            );
          })}
          <button type="submit" className="btn">{t('contact.send')}</button>
          <p className="body muted" role="status">
            {sent && t('contact.sent', { email: site.email })}
          </p>
        </form>

        <aside className="contact__info col-9-12" aria-label={t('contact.info')}>
          <div>
            <p className="label muted">{t('contact.studio')}</p>
            <address className="body"><span className="contact__line">{t('site.address1')}</span>
              <span className="contact__line">{t('site.address2')}</span></address>
          </div>
          <div>
            <p className="label muted">{t('contact.hours')}</p>
            <p className="body"><span className="contact__line">{t('site.hours1')}</span>
              <span className="contact__line">{t('site.hours2')}</span></p>
          </div>
          <div>
            <p className="label muted">{t('contact.direct')}</p>
            <p className="body">
              <a className="link contact__line" href={`mailto:${site.email}`}>{site.email}</a>
              <a className="link contact__line" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
            </p>
          </div>
          <div>
            <p className="label muted">{t('contact.social')}</p>
            <ul className="body">
              {site.social.map((s) => (
                <li key={s.label}><a className="link" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
