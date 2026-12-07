import Seo from '@/components/Seo.jsx';
import { useState } from 'react';
import SplitLines from '@/effects/SplitLines.jsx';
import { site } from '@/data/site.js';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function validate(v) {
  const e = {};
  if (v.nama.trim().length < 2) e.nama = 'Tulis nama Anda, minimal 2 huruf.';
  if (!emailOk(v.email.trim())) e.email = 'Tulis alamat email yang valid, misalnya nama@contoh.com.';
  if (v.pesan.trim().length < 10) e.pesan = 'Ceritakan sedikit kebutuhan Anda, minimal 10 karakter.';
  return e;
}

const fields = [
  { name: 'nama', label: 'Nama', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'pesan', label: 'Pesan', type: 'textarea' },
];

export default function Contact() {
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
    const found = validate(values);
    setErrors(found);
    setSent(false);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const subject = encodeURIComponent(`Pesan dari ${values.nama.trim()}`);
    const body = encodeURIComponent(`${values.pesan.trim()}\n\n${values.nama.trim()}\n${values.email.trim()}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <main id="main">
      <Seo title="Kontak" path="kontak" description="Hubungi Ruang untuk proyek rumah, komersial, atau interior. Alamat, jam kerja, dan formulir pesan." />
      <header className="container page-head">
        <SplitLines as="h1" className="display-l">Mari <em>bicara</em>.</SplitLines>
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
                <label className="label field__label" htmlFor={common.id}>{f.label}</label>
                {f.type === 'textarea' ? (
                  <textarea rows={5} {...common} />
                ) : (
                  <input type={f.type} autoComplete={f.autoComplete} {...common} />
                )}
                {err && <p className="field__error body" id={`e-${f.name}`} role="alert">{err}</p>}
              </div>
            );
          })}
          <button type="submit" className="btn">Kirim pesan</button>
          <p className="body muted" role="status">
            {sent && 'Aplikasi email Anda akan terbuka dengan pesan siap kirim. Jika tidak, tulis langsung ke ' + site.email + '.'}
          </p>
        </form>

        <aside className="contact__info col-9-12" aria-label="Informasi kontak">
          <div>
            <p className="label muted">Studio</p>
            <address className="body">{site.address.map((l) => <span key={l} className="contact__line">{l}</span>)}</address>
          </div>
          <div>
            <p className="label muted">Jam kerja</p>
            <p className="body">{site.hours.map((l) => <span key={l} className="contact__line">{l}</span>)}</p>
          </div>
          <div>
            <p className="label muted">Langsung</p>
            <p className="body">
              <a className="link contact__line" href={`mailto:${site.email}`}>{site.email}</a>
              <a className="link contact__line" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
            </p>
          </div>
          <div>
            <p className="label muted">Sosial</p>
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
