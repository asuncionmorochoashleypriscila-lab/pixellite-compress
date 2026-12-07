const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const qualityRange = document.getElementById('qualityRange');
const qualityValue = document.getElementById('qualityValue');
const maxWidthSelect = document.getElementById('maxWidthSelect');
const formatSelect = document.getElementById('formatSelect');
const resultsContainer = document.getElementById('resultsContainer');
const zipBar = document.getElementById('zipBar');
const zipSummary = document.getElementById('zipSummary');
const downloadAllZipBtn = document.getElementById('downloadAllZipBtn');
const proBtn = document.getElementById('proBtn');
const languageSelector = document.getElementById('languageSelector');

let processedBlobs = [];

const translations = {
  en: {
    adLabel: "Advertisement Space - Ready for Google AdSense",
    badgeTop: "Built for Strict 2MB & 5MB Portal Upload Limits",
    heroTitle: "Smart Image, Word & ZIP File Shrinker",
    heroDesc: "Standard ZIP tools barely shrink heavy files. PixelLite deeply compresses images inside .DOCX and .ZIP files—or splits oversized files into <2MB parts right in your browser.",
    qualityLabel: "Compression Strength:",
    resLabel: "Max Resolution:",
    resOrig: "Original Size",
    formatLabel: "Output Format:",
    dropTitle: "Drag & Drop or Click Here to Select Images, Word (.DOCX) or .ZIP Files",
    dropSub: "Select up to <strong>5 free files</strong> — shrinks internal media or splits large files into <2MB parts",
    downloadZipBtn: "Download All as Single .ZIP",
    proTitle: "Need Unlimited 100MB+ Batch ZIP & Priority Processing?",
    proDesc: "Process 50+ files simultaneously, unlock extreme <2MB compression presets, and remove all batch limits forever.",
    proBtn: "Unlock Pro Access ($4.99 / Lifetime)",
    privacyLink: "Privacy Policy",
    termsLink: "Terms of Service"
  },
  es: {
    adLabel: "Espacio Publicitario - Listo para Google AdSense",
    badgeTop: "Diseñado para Límites Estrictos de 2MB y 5MB en Plataformas",
    heroTitle: "Compresor Inteligente de Imágenes, Word y Archivos ZIP",
    heroDesc: "Los compresores ZIP normales apenas reducen archivos pesados. PixelLite comprime profundamente las imágenes dentro de archivos .DOCX y .ZIP, o divide archivos grandes en partes de <2MB directo en tu navegador.",
    qualityLabel: "Nivel de Compresión:",
    resLabel: "Resolución Máxima:",
    resOrig: "Tamaño Original",
    formatLabel: "Formato de Salida:",
    dropTitle: "Arrastra o Haz Clic Aquí para Elegir Imágenes, Word (.DOCX) o .ZIP",
    dropSub: "Selecciona hasta <strong>5 archivos gratis</strong> — reduce fotos internas o divide archivos grandes en partes de <2MB",
    downloadZipBtn: "Descargar Todo en un Solo .ZIP",
    proTitle: "¿Necesitas Comprimir Lotes Ilimitados de +100MB sin Restricciones?",
    proDesc: "Procesa más de 50 archivos a la vez, desbloquea ajustes extremos de <2MB y elimina todos los límites para siempre.",
    proBtn: "Desbloquear Acceso Pro ($4.99 / De por vida)",
    privacyLink: "Política de Privacidad",
    termsLink: "Términos de Servicio"
  },
  pt: {
    adLabel: "Espaço Publicitário - Pronto para o Google AdSense",
    badgeTop: "Feito para Limites Estritos de Upload de 2MB e 5MB",
    heroTitle: "Compressor Inteligente de Imagens, Word e Arquivos ZIP",
    heroDesc: "Ferramentas ZIP comuns quase não reduzem arquivos pesados. O PixelLite comprime imagens dentro de .DOCX e .ZIP ou divide arquivos grandes em partes <2MB no seu navegador.",
    qualityLabel: "Força de Compressão:",
    resLabel: "Resolução Máxima:",
    resOrig: "Tamanho Original",
    formatLabel: "Formato de Saída:",
    dropTitle: "Arraste ou Clique Aqui para Selecionar Imagens, Word (.DOCX) ou .ZIP",
    dropSub: "Selecione até <strong>5 arquivos grátis</strong> — reduz mídia interna ou divide arquivos em partes <2MB",
    downloadZipBtn: "Baixar Tudo em um Único .ZIP",
    proTitle: "Precisa de Compressão em Lote Ilimitada de 100MB+?",
    proDesc: "Processe mais de 50 arquivos simultaneamente e remova todos os limites para sempre.",
    proBtn: "Desbloquear Acesso Pro ($4.99 / Vitalício)",
    privacyLink: "Política de Privacidade",
    termsLink: "Termos de Serviço"
  },
  fr: {
    adLabel: "Espace Publicitaire - Prêt pour Google AdSense",
    badgeTop: "Conçu pour les Limites Strictes d'Envoi de 2 Mo et 5 Mo",
    heroTitle: "Compresseur Intelligent d'Images, Word et Fichiers ZIP",
    heroDesc: "Les outils ZIP classiques réduisent à peine les fichiers lourds. PixelLite compresse les images dans les fichiers .DOCX et .ZIP ou divise les gros fichiers en parties <2 Mo dans votre navigateur.",
    qualityLabel: "Force de Compression :",
    resLabel: "Résolution Max :",
    resOrig: "Taille Originale",
    formatLabel: "Format de Sortie :",
    dropTitle: "Glissez-Déposez ou Cliquez Ici pour Sélectionner Images, Word (.DOCX) ou .ZIP",
    dropSub: "Sélectionnez jusqu'à <strong>5 fichiers gratuits</strong> — compresse les médias internes ou divise en parties <2 Mo",
    downloadZipBtn: "Tout Télécharger en un Seul .ZIP",
    proTitle: "Besoin d'une Compression par Lot Illimitée de 100 Mo+ ?",
    proDesc: "Traitez plus de 50 fichiers simultanément et supprimez toutes les limites à vie.",
    proBtn: "Débloquer l'Accès Pro (4,99 $ / À vie)",
    privacyLink: "Politique de Confidentialité",
    termsLink: "Conditions d'Utilisation"
  }
};

function applyLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
}

if (languageSelector) {
  languageSelector.addEventListener('change', (e) => {
    applyLanguage(e.target.value);
  });
}

qualityRange.addEventListener('input', () => {
  qualityValue.textContent = qualityRange.value + '%';
});

dropZone.addEventListener('click', () => {
  fileInput.click();
});

dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.style.background = 'rgba(56, 189, 248, 0.25)';
});

dropZone.addEventListener('dragleave', () => {
  dropZone.style.background = 'rgba(56, 189, 248, 0.06)';
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.style.background = 'rgba(56, 189, 248, 0.06)';
  handleIncomingFiles(Array.from(e.dataTransfer.files));
});

fileInput.addEventListener('change', (e) => {
  handleIncomingFiles(Array.from(e.target.files));
});

function handleIncomingFiles(files) {
  if (!files.length) return;
  if (files.length > 5) {
    alert('Free version allows up to 5 files at once. Unlock Pro Access for unlimited batch compression!');
    processFiles(files.slice(0, 5));
  } else {
    processFiles(files);
  }
}

proBtn.addEventListener('click', (e) => {
  if (proBtn.getAttribute('href') === '#direct-payment-link') {
    e.preventDefault();
    alert('Connect your PayPal.me or Ko-fi link in index.html to receive direct $4.99 payments!');
  }
});

downloadAllZipBtn.addEventListener('click', async () => {
  if (!processedBlobs.length || typeof JSZip === 'undefined') return;
  const zip = new JSZip();
  processedBlobs.forEach((item) => {
    zip.file(item.filename, item.blob);
  });
  const content = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } });
  const url = URL.createObjectURL(content);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'PixelLite-Optimized-' + formatBytes(content.size).replace(/\s/g, '') + '.zip';
  a.click();
});

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function processFiles(files) {
  resultsContainer.innerHTML = '';
  processedBlobs = [];
  zipBar.style.display = 'none';

  files.forEach((file) => {
    const lowerName = file.name.toLowerCase();
    if (file.type.startsWith('image/')) {
      compressSingleImage(file);
    } else if ((lowerName.endsWith('.docx') || lowerName.endsWith('.zip')) && typeof JSZip !== 'undefined') {
      deepCompressArchive(file);
    } else {
      splitLargeFile(file);
    }
  });
}

function recompressImageBlob(blob, mimeType, quality, maxWidth) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      let w = img.width;
      let h = img.height;
      const limit = maxWidth > 0 ? maxWidth : 1280;
      if (w > limit) {
        h = Math.round((h * limit) / w);
        w = limit;
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob((newBlob) => {
        URL.revokeObjectURL(url);
        resolve(newBlob && newBlob.size < blob.size ? newBlob : blob);
      }, mimeType, quality);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(blob);
    };
    img.src = url;
  });
}

function createDownloadButton(url, filename, label) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.className = 'btn-download';
  link.style.margin = '4px';
  link.textContent = label;
  return link;
}

async function compressSingleImage(file) {
  const quality = parseInt(qualityRange.value, 10) / 100;
  const maxWidth = parseInt(maxWidthSelect.value, 10);
  const outputFormat = formatSelect.value;
  const extension = outputFormat.split('/')[1];

  const compressedBlob = await recompressImageBlob(file, outputFormat, quality, maxWidth);
  const compressedUrl = URL.createObjectURL(compressedBlob);
  const outName = 'pixellite-' + file.name.split('.')[0] + '.' + extension;
Usa el código con precaución.
processedBlobs.push({ filename: outName, blob: compressedBlob }); 
updateZipBar();
const savedPercent = Math.max(0, Math.round(((file.size - compressedBlob.size) / file.size) * 100)); 
const card = document.createElement('div'); 
card.className = 'result-card';
const imgEl = document.createElement('img'); 
imgEl.src = compressedUrl; 
imgEl.alt = 'Vista previa';
const titleEl = document.createElement('p'); 
títuloEl.innerHTML = ' ' +Nombre del archivo+ ' ';
const sizeEl = document.createElement('p'); 
sizeEl.innerHTML = formatBytes(file.size) + ' → ' + formatBytes(compressedBlob.size) + ' ';
const badgeEl = document.createElement('div'); 
badgeEl.className = 'stats-badge'; 
badgeEl.textContent = 'Guardado ' + savedPercent + '%';
tarjeta.append(imgEl, titleEl, sizeEl, badgeEl, document.createElement('br'), createDownloadButton(compressedUrl, outName, 'Descargar imagen')); 
resultsContainer.appendChild(tarjeta); 
}
función asíncrona deepCompressArchive(file) { 
const statusCard = document.createElement('div'); 
statusCard.className = 'result-card'; 
statusCard.innerHTML = ' ' +Nombre del archivo+ ' Escaneando y reduciendo imágenes internas...'; 
resultsContainer.appendChild(statusCard);
try { 
const zip = await JSZip.loadAsync(file); 
const quality = parseInt(qualityRange.value, 10) / 100; 
const maxWidth = parseInt(maxWidthSelect.value, 10) || 1024; 
let imagesOptimized = 0;
const entries = Object.keys(zip.files); 
for (const path of entries) { 
const entry = zip.files[path]; 
if (!entry.dir && /.(jpe?g|png|webp)$/i.test(path)) { 
const origBlob = await entry.async('blob'); 
const mime = /.png$/i.test(path) ? 'image/png' : 'image/jpeg'; 
const shrunkBlob = await recompressImageBlob(origBlob, mime, quality, maxWidth); 
if (shrunkBlob.size < origBlob.size) { 
zip.file(path, shrunkBlob); 
imagesOptimized++; 
} 
} 
}
const rebuiltBlob = await zip.generateAsync({ 
type: 'blob', 
compression: 'DEFLATE', 
compressionOptions: { level: 9 } 
});
const outName = 'encogido-' +Nombre del archivo; 
const outUrl = URL.createObjectURL(rebuiltBlob); 
processedBlobs.push({ filename: outName, blob: rebuiltBlob }); 
updateZipBar();
const savedPercent = Math.max(0, Math.round(((file.size - rebuiltBlob.size) / file.size) * 100)); 
statusCard.innerHTML = '';
const titleEl = document.createElement('p'); 
títuloEl.innerHTML = ' ' +Nombre del archivo+ ' ';
const sizeEl = document.createElement('p'); 
sizeEl.innerHTML = formatBytes(file.size) + ' → ' + formatBytes(rebuiltBlob.size) + ' ';
const badgeEl = document.createElement('div'); 
badgeEl.className = 'stats-badge'; 
badgeEl.textContent = 'Guardado ' + savedPercent + '% (' + imagesOptimized + ' imágenes internas reducidas)';
statusCard.append(titleEl, sizeEl, badgeEl, document.createElement('br'), createDownloadButton(outUrl, outName, 'Descargar archivo reducido')); 
} catch (err) { 
statusCard.remove(); 
splitLargeFile(file); 
} 
}
función asíncrona splitLargeFile(archivo) { 
const chunkLimit = 1.9 * 1024 * 1024; 
const totalParts = Math.max(1, Math.ceil(archivo.size / chunkLimit));
const tarjeta = document.createElement('div'); 
tarjeta.className = 'result-card';
const titleEl = document.createElement('p'); 
títuloEl.innerHTML = ' ' +Nombre del archivo+ ' (' + formatBytes(file.size) + ') ';
const descEl = document.createElement('p'); 
descEl.textContent = totalParts === 1 ? 'Empaquetado en un ZIP ligero de menos de 2 MB:' : 'Dividido en ' + totalParts + ' partes ZIP (<2 MB cada una) para portales estrictos:';
const badgeEl = document.createElement('div'); 
badgeEl.className = 'stats-badge'; 
badgeEl.textContent = totalParts === 1 ? 'Under 2MB Ready' : totalParts + ' Safe Parts Ready';
tarjeta.append(titleEl, descEl, badgeEl, document.createElement('br'));
for (let i = 0; i < totalParts; i++) { 
const start = i * chunkLimit; 
const end = Math.min(start + chunkLimit, file.size); 
const slice = file.slice(start, end); 
const partName = totalParts === 1 ?Nombre del archivo+ '.zip' :Nombre del archivo+ '-Parte' + (i + 1) + 'de' + totalPartes + '.zip'; 
let partBlob = slice;
if (typeof JSZip !== 'undefined') { 
const partZip = new JSZip(); 
partZip.file(totalParts === 1 ?Nombre del archivo:Nombre del archivo+ '.part' + (i + 1), slice); 
partBlob = await partZip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } }); 
}
const partUrl = URL.createObjectURL(partBlob); 
processedBlobs.push({ filename: partName, blob: partBlob }); 
const label = totalParts === 1 ? 'Descargar .ZIP' : 'Parte ' + (i + 1) + ' (' + formatBytes(partBlob.size) + ')'; 
card.appendChild(createDownloadButton(partUrl, partName, label)); 
}
actualizarZipBar(); 
resultsContainer.appendChild(card); 
}
function updateZipBar() { 
if (processedBlobs.length > 0) { 
zipBar.style.display = 'flex'; 
zipSummary.textContent = processedBlobs.length + ' archivo(s) optimizado(s) listo(s)'; 
} 
}
function openModal(id) { 
document.getElementById(id).style.display = 'flex'; 
}
function closeModal(id) { 
document.getElementById(id).style.display = 'none'; 
}

