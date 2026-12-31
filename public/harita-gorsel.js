// ---- görsel olarak kaydet (#20) ----
// Haritanın tamamının sınırları: düğümlerin ortası ve boyutu. Boşsa null.
export function haritaSinirlari(noktalar, { kenar = 110, alt = 60, ust = 90 } = {}) {
  if (!noktalar.length) return null;
  const xs0 = noktalar.map((n) => n.x - n.w / 2), xs1 = noktalar.map((n) => n.x + n.w / 2);
  const ys0 = noktalar.map((n) => n.y - n.h / 2), ys1 = noktalar.map((n) => n.y + n.h / 2);
  return [Math.min(...xs0) - kenar, Math.min(...ys0) - alt, Math.max(...xs1) + kenar, Math.max(...ys1) + ust];
}

// Ajan ve dosya adları olmadan kaydederken kullanılan yer tutucu.
export const AD_YOK = '•••';

// Sayfadaki bütün CSS kuralları, kaydedilen SVG'ye gömülmek için tek bir metin olarak.
export function cssMetni(sheetler = document.styleSheets) {
  let t = '';
  for (const sh of sheetler) { try { for (const r of sh.cssRules) t += r.cssText + '\n'; } catch { /* başka kaynaktan gelen sayfa */ } }
  return t;
}
