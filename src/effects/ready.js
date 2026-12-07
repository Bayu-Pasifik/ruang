// Gerbang "siap": animasi masuk menunggu preloader atau tirai halaman selesai.
let isReady = false;
const waiting = new Set();

export function setReady(value) {
  isReady = value;
  if (!value) return;
  const list = [...waiting];
  waiting.clear();
  list.forEach((fn) => fn());
}

export function onReady(fn) {
  if (isReady) {
    fn();
    return () => {};
  }
  waiting.add(fn);
  return () => waiting.delete(fn);
}
