import { useT } from '@/i18n/index.js';

const base = import.meta.env.BASE_URL;
const WIDTHS = [640, 1280, 1920];

export const imgUrl = (src, w = 1280) => `${base}${src}-${w}.webp`;
const srcSet = (src) => WIDTHS.map((w) => `${imgUrl(src, w)} ${w}w`).join(', ');

// Gambar responsif: srcset, lazy load, rasio tetap dari width/height, latar placeholder.
// fill: mengisi bingkai induk (object-fit: cover) tanpa mengubah layout.
export default function Img({ photo, sizes = '100vw', priority = false, fill = false, className = '', style, ...rest }) {
  const t = useT();
  const { src, w, h } = photo;
  const alt = t.field(photo, 'alt');
  const common = {
    src: imgUrl(src, 1280),
    srcSet: srcSet(src),
    sizes,
    alt,
    width: w,
    height: h,
    decoding: 'async',
    loading: priority ? 'eager' : 'lazy',
    fetchPriority: priority ? 'high' : 'auto',
    ...rest,
  };
  const fillStyle = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' };
  return (
    <img
      className={`img ${className}`}
      style={{ background: 'var(--paper-2)', ...(fill ? fillStyle : { width: '100%', height: 'auto', aspectRatio: `${w} / ${h}` }), ...style }}
      {...common}
    />
  );
}
