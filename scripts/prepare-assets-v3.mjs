/**
 * Terza tornata di asset: cartella "Sito Claudiaaa" (foto per la revisione di novembre 2026).
 * La cartella sorgente non viene mai modificata.
 *
 *   node scripts/prepare-assets-v3.mjs
 *   NEW_SOURCE="D:/altra/cartella" node scripts/prepare-assets-v3.mjs
 *
 * - foto ridimensionate (lato lungo max 2400px), orientamento EXIF applicato, metadati rimossi
 * - nessun ritaglio: le proporzioni originali restano quelle della foto
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.env.NEW_SOURCE ?? 'C:/Users/D3t3c/Desktop/Sito Claudiaaa';
/** cartella "Nuova cartella (2)": foto del 24/11/2026 (prefisso "N3:" nelle chiavi sotto) */
const SRC3 = process.env.NEW_SOURCE_3 ?? 'C:/Users/D3t3c/Desktop/Nuova cartella (2)';
/** prefisso "DESK:" nelle chiavi sotto = file direttamente sul Desktop */
const DESK = process.env.DESKTOP_DIR ?? 'C:/Users/D3t3c/Desktop';
/** cartella "Nuove foto Claudia D'andrea": foto del 09/12/2026 (prefisso "N4:" nelle chiavi sotto) */
const SRC4 = process.env.NEW_SOURCE_4 ?? "C:/Users/D3t3c/Desktop/Nuove foto Claudia D'andrea";
const OUT = path.resolve('src/assets/photos');
const MAX_EDGE = 2400;

const PHOTOS = {
  // Paper lamps: le altre due opere (Ballerina, Ragazza che legge) e i due primi piani
  'lavori/ballerina': 'Paper lamps/Ballerina.jpg',
  'lavori/ragazza-che-legge': 'Paper lamps/Ragazza che legge.jpg',
  'lavori/ragazza-che-legge-primo-piano': 'Paper lamps/Ragazza che legge in primo piano.jpg',
  // Allestimenti: foto non ancora presenti nel sito
  // Installazioni luminose: Estate fotografata di giorno
  'lavori/estate-giorno': 'N3:WhatsApp Image 2026-11-24 at 04.20.05 (10).jpeg',
  // Installazioni luminose: Autunno fotografato di giorno
  'lavori/autunno-giorno': 'N3:WhatsApp Image 2026-11-24 at 04.20.03 (3).jpeg',
  // Installazioni luminose: Inverno fotografato di giorno
  'lavori/inverno-giorno': 'N3:WhatsApp Image 2026-11-24 at 04.20.07 (4).jpeg',
  // Laboratori · Christmas lights: addobbi di carta piegata
  'laboratori/officina-16': 'Laboratori/Officina della carta - Luce agli scarti/Officina della carta – Luce agli scarti/20251201_105059.jpg',
  // Laboratori · Urban paper: serie completa dalla cartella "Urban paper. Dalla carta al fiore" (sostituisce la serie precedente)
  'laboratori/urban-paper-1': 'Laboratori/Urban paper. Dalla carta al fiore/IMG-20261003-WA0048.jpg',
  'laboratori/urban-paper-2': 'Laboratori/Urban paper. Dalla carta al fiore/IMG-20261003-WA0049.jpg',
  'laboratori/urban-paper-4': 'Laboratori/Urban paper. Dalla carta al fiore/WhatsApp Image 2026-11-08 at 19.08.08 (1).jpeg',
  'laboratori/urban-paper-5': 'Laboratori/Urban paper. Dalla carta al fiore/WhatsApp Image 2026-11-08 at 19.08.08.jpeg',
  'laboratori/urban-paper-6': 'Laboratori/Urban paper. Dalla carta al fiore/Screenshot_20261030_140511_Ecosia.jpg',
  'laboratori/urban-paper-7': 'Laboratori/Urban paper. Dalla carta al fiore/Screenshot_20261030_140534_Ecosia.jpg',
  'laboratori/urban-paper-8': 'Laboratori/Urban paper. Dalla carta al fiore/Screenshot_20261030_140724_Ecosia.jpg',
  // Laboratori · Disegno, Materia, Luce: serie dalla cartella (la locandina "valata-1" non cambia)
  'laboratori/valata-2': 'Laboratori/Disegno, Materia, Luce - Attraverso la carta/20260629_100605.jpg',
  'laboratori/valata-3': 'Laboratori/Disegno, Materia, Luce - Attraverso la carta/20261113_104306.jpg',
  'laboratori/valata-4': 'Laboratori/Disegno, Materia, Luce - Attraverso la carta/IMG-20260629-WA0049.jpg',
  'laboratori/valata-5': 'Laboratori/Disegno, Materia, Luce - Attraverso la carta/IMG-20260629-WA0050.jpg',
  'laboratori/valata-6': 'Laboratori/Disegno, Materia, Luce - Attraverso la carta/IMG-20260728-WA0011.jpg',
  'laboratori/valata-7': 'Laboratori/Disegno, Materia, Luce - Attraverso la carta/IMG-20260728-WA0012.jpg',
  // Laboratori · Officina della carta: serie dalla cartella (la locandina "officina-1" non cambia)
  'laboratori/officina-20': 'Laboratori/Officina della carta - Luce agli scarti/20251201_095050.jpg',
  'laboratori/officina-21': 'Laboratori/Officina della carta - Luce agli scarti/20251201_104422.jpg',
  'laboratori/officina-22': 'Laboratori/Officina della carta - Luce agli scarti/20251201_140448.jpg',
  'laboratori/officina-23': 'Laboratori/Officina della carta - Luce agli scarti/IMG-20251215-WA0024.jpg',
  'laboratori/officina-24': 'Laboratori/Officina della carta - Luce agli scarti/WhatsApp Image 2026-11-08 at 19.40.13 (1).jpeg',
  'laboratori/officina-25': 'Laboratori/Officina della carta - Luce agli scarti/WhatsApp Image 2026-11-08 at 19.40.14.jpeg',
  // Sculture: figura con rami su fondo nero
  'lavori/figura-6': 'Sculture/IMG_3147.JPG',
  // Mostre · Echi d'entroterra: due persone conversano davanti a una scultura da parete
  'mostre/echi-incontro': 'Mostra 2025 Echi.jpeg',
  // Mostre · Luce di carta: foto dalla cartella "Luce di Carta Modifiche"
  'mostre/luce-di-carta-righe': 'Luce di Carta Modifiche/IMG_0973.JPG',
  'mostre/luce-di-carta-albero': 'Luce di Carta Modifiche/IMG_0976.JPG',
  'mostre/luce-di-carta-visitatrice': 'Luce di Carta Modifiche/IMG_1014.JPG',
  'mostre/luce-di-carta-corridoio': 'Luce di Carta Modifiche/IMG_1024.JPG',
  'mostre/luce-di-carta-parete-blu': 'Luce di Carta Modifiche/IMG_1028.JPG',
  // Installazioni luminose: Primavera intera, gonna di fiori rosa e fucsia (sostituisce "primavera-giorno")
  'lavori/primavera-rosa': 'DESK:WhatsApp Image 2026-11-24 at 14.12.44.jpeg',
  // Laboratori · Christmas lights: ghirlanda con villaggio di carta illuminato
  'laboratori/officina-17': 'DESK:WhatsApp Image 2026-11-24 at 11.43.31.jpeg',
  // Paper lamps: lampada con figura dal cappello a fiore, su fondo nero
  'lavori/lampada-cappello': 'DESK:WhatsApp Image 2026-11-25 at 16.01.19.jpeg',
  // Laboratori · Christmas lights: albero di fiori di carta illuminato e la sua lavorazione
  'laboratori/albero': 'N4:WhatsApp Image 2026-12-09 at 10.35.07 (1).jpeg',
  'laboratori/albero-fiore-rosso': 'N4:WhatsApp Image 2026-12-09 at 10.35.07 (6).jpeg',
  'laboratori/albero-fiore-bianco': 'N4:WhatsApp Image 2026-12-09 at 10.35.07 (5).jpeg',
  'laboratori/albero-mani-fiore': 'N4:WhatsApp Image 2026-12-09 at 10.34.55.jpeg',
  'laboratori/albero-struttura': 'N4:WhatsApp Image 2026-12-09 at 10.35.06 (2).jpeg',
  'laboratori/albero-montaggio': 'N4:WhatsApp Image 2026-12-09 at 10.34.57.jpeg',
  // Sfondi: fiori di carta su fondo scuro
};

for (const [key, rel] of Object.entries(PHOTOS)) {
  const srcFile = rel.startsWith('N4:') ? path.join(SRC4, rel.slice(3)) : rel.startsWith('DESK:') ? path.join(DESK, rel.slice(5)) : rel.startsWith('N3:') ? path.join(SRC3, rel.slice(3)) : path.join(SRC, rel);
  if (!fs.existsSync(srcFile)) {
    console.log('– salto (file sorgente non più presente, foto già importata):', key);
    continue;
  }
  const dst = path.join(OUT, `${key}.jpg`);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  await sharp(srcFile)
    .rotate()
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(dst);
  console.log('✓', key);
}
