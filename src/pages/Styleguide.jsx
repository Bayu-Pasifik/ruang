const colors = [
  ['--paper', 'Latar utama'],
  ['--paper-2', 'Latar berselang'],
  ['--ink', 'Teks utama'],
  ['--ink-2', 'Teks pendukung'],
  ['--line', 'Garis'],
  ['--clay', 'Aksen'],
  ['--night', 'Latar gelap'],
];

export default function Styleguide() {
  return (
    <main id="main" className="container section">
      <p className="label muted">Panduan gaya · uji</p>
      <h1 className="display-xl">Ruang yang <em>tenang</em></h1>
      <div className="stack-l" style={{ marginTop: 'var(--s-6)' }}>
        <h2 className="display-l">Judul halaman</h2>
        <h3 className="display-m">Judul bagian</h3>
        <p className="body-l measure">Pernyataan studio: kami merancang rumah dan ruang kerja yang tenang.</p>
        <p className="body measure muted">Teks isi dengan lebar baris maksimal 62 karakter, agar nyaman dibaca di semua ukuran layar.</p>
        <p className="label">Label · 2026 · Rumah</p>
        <p><a className="link" href="#main">Tautan teks</a></p>
        <p><button className="btn" type="button">Lihat karya</button></p>
      </div>
      <div className="grid" style={{ marginTop: 'var(--s-6)', rowGap: 'var(--gutter)' }}>
        {colors.map(([name, use]) => (
          <div key={name} className="col-1-5" style={{ gridColumn: 'span 6' }}>
            <div style={{ background: `var(${name})`, height: 72, border: '1px solid var(--line)' }} />
            <p className="label">{name}</p>
            <p className="muted" style={{ fontSize: 14 }}>{use}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
