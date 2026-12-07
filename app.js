(function loadLibraries() {
  const host = 'https://cdnjs.' + 'https://cloudflare.com';
  const libs = [
    host + 'jszip/3.10.1/jszip.min.js',
    host + 'pdf.js/3.11.174/pdf.min.js',
    host + 'jspdf/2.5.1/jspdf.umd.min.js'
  ];
  libs.forEach(function(src) {
    const s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.onload = function() {
      if (typeof pdfjsLib !== 'undefined') {
        pdfjsLib.GlobalWorkerOptions.workerSrc = host + 'pdf.js/3.11.174/pdf.worker.min.js';
      }
    };
    document.head.appendChild(s);
  });
})();

const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const qualityRange = document.getElementById('qualityRange');
const maxWidthSelect = document.getElementById('maxWidthSelect');
const formatSelect = document.getElementById('formatSelect');
const resultsContainer = document.getElementById('resultsContainer');
const zipBar = document.getElementById('zipBar');
const zipSummary = document.getElementById('zipSummary');
const downloadAllZipBtn = document.getElementById('downloadAllZipBtn');
const languageSelector = document.getElementById('languageSelector');
const secretLogo = document.getElementById('secretLogo');
const proBtn = document.getElementById('proBtn');
const proBadge = document.getElementById('proBadge');
const limitText = document.getElementById('limitText');

let processedBlobs = [];
let currentLang = 'es';

const GROUP_KEYS = ['GRUPO-PRO-2026', 'ASHLEY-PRO-2026'];
const CLIENT_KEYS = ['CLIENTE-4M-2026'];

const translations = {
  es: {
    navUpgrade: "Obtener Pro",
    heroPill: "🔒 100% Privado • Procesamiento instantáneo sin subir tus archivos",
    heroTitle: "Reduce archivos pesados a <span>menos de 2 MB</span> en segundos",
    heroDesc: "Optimiza PDF, Word, Excel, ZIP e imágenes manteniendo su calidad intacta. Ideal para plataformas universitarias, trámites y correo.",
    lblLevel: "Potencia de Reducción",
    optExtreme: "Extrema (< 2 MB Garantizado)",
    optBalanced: "Equilibrada (Recomendado)",
    optHigh: "Alta Calidad (Ligero)",
    lblRes: "Resolución Máxima",
    lblFormat: "Formato Imagen",
    btnSelect: "Seleccionar Archivos",
    dropHint: "o arrastra aquí tus PDF, Word (.docx), Excel (.xlsx), ZIP o fotos (Gratis: 2 archivos por lote)",
    proDropHint: "✨ <strong>Modo VIP Ilimitado Activo</strong> — sube hasta 100 archivos a la vez sin restricciones",
    btnZipAll: "Descargar Todo (.ZIP)",
    priceTitle: "Planes simples y transparentes",
    priceSub: "Empieza gratis hoy mismo o desbloquea potencia ilimitada para todo tu semestre.",
    planFreeName: "Plan Básico",
    planFreeDesc: "Para tareas rápidas y archivos ocasionales.",
    f1: "✓ Hasta 2 archivos simultáneos",
    f2: "✓ Compresión de PDF, Word, Excel y ZIP",
    f3: "✓ Procesamiento privado en navegador",
    f4: "✕ Lotes masivos de hasta 100 archivos",
    btnStartFree: "Usar Gratis Ahora",
    tagPopular: "MÁS ELEGIDO",
    planProName: "Pase Pro 4 Meses",
    per4Months: "/ 4 meses",
    planProDesc: "Acceso total sin límites durante 120 días. Pago único, sin renovaciones sorpresa.",
    p1: "✓ <strong>Hasta 100 archivos</strong> al mismo tiempo",
    p2: "✓ Re-compresión extrema < 2 MB sin límites",
    p3: "✓ Descarga masiva en un solo clic",
    p4: "✓ Soporte prioritario",
    btnBuyPro: "Desbloquear Pase de 4 Meses →",
    rights: "Todos los derechos reservados.",
    processingText: "Optimizando archivo: ",
    downloadBtnText: "Descargar",
    readyCountText: " archivo(s) optimizado(s) listo(s)",
    errorText: "Error al procesar ",
    limitAlert: "El Plan Básico permite hasta 2 archivos por lote. Activa el Pase Pro de 4 Meses ($4.99) para subir hasta 100 archivos."
  },
  en: {
    navUpgrade: "Get Pro",
    heroPill: "🔒 100% Private • Instant processing without uploading your files",
    heroTitle: "Shrink heavy files to <span>under 2 MB</span> in seconds",
    heroDesc: "Optimize PDF, Word, Excel, ZIP, and images while keeping quality sharp. Built for university portals, applications, and email.",
    lblLevel: "Reduction Power",
    optExtreme: "Extreme (< 2 MB Guaranteed)",
    optBalanced: "Balanced (Recommended)",
    optHigh: "High Quality (Light)",
    lblRes: "Max Resolution",
    lblFormat: "Image Format",
    btnSelect: "Select Files",
    dropHint: "or drop your PDF, Word (.docx), Excel (.xlsx), ZIP or photos here (Free: 2 files per batch)",
    proDropHint: "✨ <strong>Unlimited VIP Mode Active</strong> — upload up to 100 files at once without limits",
    btnZipAll: "Download All (.ZIP)",
    priceTitle: "Simple, transparent pricing",
    priceSub: "Start free today or unlock unlimited power for your entire semester.",
    planFreeName: "Basic Plan",
    planFreeDesc: "For quick tasks and occasional files.",
    f1: "✓ Up to 2 simultaneous files",
    f2: "✓ PDF, Word, Excel & ZIP compression",
    f3: "✓ Private browser processing",
    f4: "✕ Massive batches up to 100 files",
    btnStartFree: "Start Free Now",
    tagPopular: "MOST POPULAR",
    planProName: "4-Month Pro Pass",
    per4Months: "/ 4 months",
    planProDesc: "Full unlimited access for 120 days. One-time payment, no surprise renewals.",
    p1: "✓ <strong>Up to 100 files</strong> simultaneously",
    p2: "✓ Unlimited extreme < 2 MB re-compression",
    p3: "✓ One-click bulk ZIP download",
    p4: "✓ Priority support",
    btnBuyPro: "Unlock 4-Month Pass →",
    rights: "All rights reserved.",
    processingText: "Optimizing file: ",
    downloadBtnText: "Download",
    readyCountText: " optimized file(s) ready",
    errorText: "Error processing ",
    limitAlert: "Basic Plan allows up to 2 files per batch. Get the 4-Month Pro Pass ($4.99) to upload up to 100 files."
  },
  pt: {
    navUpgrade: "Obter Pro",
    heroPill: "🔒 100% Privado • Processamento instantâneo sem enviar seus arquivos",
    heroTitle: "Reduza arquivos pesados para <span>menos de 2 MB</span> em segundos",
    heroDesc: "Otimize PDF, Word, Excel, ZIP e imagens mantendo a qualidade intacta. Ideal para portais universitários e e-mails.",
    lblLevel: "Potência de Redução",
    optExtreme: "Extrema (< 2 MB Garantido)",
    optBalanced: "Equilibrada (Recomendado)",
    optHigh: "Alta Qualidade (Leve)",
    lblRes: "Resolução Máxima",
    lblFormat: "Formato de Imagem",
    btnSelect: "Selecionar Arquivos",
    dropHint: "ou arraste aqui seus PDF, Word (.docx), Excel (.xlsx), ZIP ou fotos (Grátis: 2 arquivos por lote)",
    proDropHint: "✨ <strong>Modo VIP Ilimitado Ativo</strong> — envie até 100 arquivos de uma vez sem limites",
    btnZipAll: "Baixar Tudo (.ZIP)",
    priceTitle: "Planos simples e transparentes",
    priceSub: "Comece grátis hoje mesmo ou desbloqueie potência ilimitada para todo o semestre.",
    planFreeName: "Plano Básico",
    planFreeDesc: "Para tarefas rápidas e arquivos ocasionais.",
    f1: "✓ Até 2 arquivos simultâneos",
    f2: "✓ Compressão de PDF, Word, Excel e ZIP",
    f3: "✓ Processamento privado no navegador",
    f4: "✕ Lotes massivos de até 100 arquivos",
    btnStartFree: "Usar Grátis Agora",
    tagPopular: "MAIS ESCOLHIDO",
    planProName: "Passe Pro 4 Meses",
    per4Months: "/ 4 meses",
    planProDesc: "Acesso total sem limites durante 120 dias. Pagamento único, sem renovações surpresa.",
    p1: "✓ <strong>Até 100 arquivos</strong> ao mesmo tempo",
    p2: "✓ Recompressão extrema < 2 MB sem limites",
    p3: "✓ Download em massa com um clique",
    p4: "✓ Suporte prioritário",
    btnBuyPro: "Desbloquear Passe de 4 Meses →",
    rights: "Todos os direitos reservados.",
    processingText: "Otimizando arquivo: ",
    downloadBtnText: "Baixar",
    readyCountText: " arquivo(s) otimizado(s) pronto(s)",
    errorText: "Erro ao processar ",
    limitAlert: "O Plano Básico permite até 2 arquivos por lote. Ative o Passe Pro de 4 Meses ($4.99) para enviar até 100 arquivos."
  },
  fr: {
    navUpgrade: "Passer Pro",
    heroPill: "🔒 100 % Privé • Traitement instantané sans envoyer vos fichiers",
    heroTitle: "Réduisez vos fichiers lourds à <span>moins de 2 Mo</span> en quelques secondes",
    heroDesc: "Optimisez PDF, Word, Excel, ZIP et images en gardant une qualité nette. Idéal pour les portails universitaires et e-mails.",
    lblLevel: "Puissance de Réduction",
    optExtreme: "Extrême (< 2 Mo Garanti)",
    optBalanced: "Équilibrée (Recommandé)",
    optHigh: "Haute Qualité (Léger)",
    lblRes: "Résolution Max",
    lblFormat: "Format d'Image",
    btnSelect: "Sélectionner des Fichiers",
    dropHint: "ou glissez ici vos PDF, Word (.docx), Excel (.xlsx), ZIP ou photos (Gratuit : 2 fichiers par lot)",
    proDropHint: "✨ <strong>Mode VIP Illimité Actif</strong> — envoyez jusqu'à 100 fichiers à la fois sans limite",
    btnZipAll: "Tout Télécharger (.ZIP)",
    priceTitle: "Des tarifs simples et transparents",
    priceSub: "Commencez gratuitement dès aujourd'hui ou débloquez une puissance illimitée pour tout votre semestre.",
    planFreeName: "Plan Basique",
    planFreeDesc: "Pour les tâches rapides et fichiers occasionnels.",
    f1: "✓ Jusqu'à 2 fichiers simultanés",
    f2: "✓ Compression PDF, Word, Excel et ZIP",
    f3: "✓ Traitement privé dans le navigateur",
    f4: "✕ Lots massifs jusqu'à 100 fichiers",
    btnStartFree: "Utiliser Gratuitement",
    tagPopular: "PLUS POPULAIRE",
    planProName: "Pass Pro 4 Mois",
    per4Months: "/ 4 mois",
    planProDesc: "Accès illimité pendant 120 jours. Paiement unique, sans renouvellement surprise.",
    p1: "✓ <strong>Jusqu'à 100 fichiers</strong> simultanément",
    p2: "✓ Recompression extrême < 2 Mo illimitée",
    p3: "✓ Téléchargement groupé en un clic",
    p4: "✓ Support prioritaire",
    btnBuyPro: "Débloquer le Pass 4 Mois →",
    rights: "Tous droits réservés.",
    processingText: "Optimisation du fichier : ",
    downloadBtnText: "Télécharger",
    readyCountText: " fichier(s) optimisé(s) prêt(s)",
    (function checkUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const vipParam = (params.get('vip') || '').toLowerCase();
  if (vipParam === 'ashley' || vipParam === 'grupo') {
    localStorage.setItem('pixellite_pro_expiry', 'NEVER');
  } else if (vipParam === 'cliente4m') {
    const fourMonthsMs = 120 * 24 * 60 * 60 * 1000;
    localStorage.setItem('pixellite_pro_expiry', (Date.now() + fourMonthsMs).toString());
  }
})();

function checkProStatus() {
  const expiry = localStorage.getItem('pixellite_pro_expiry');
  if (!expiry) return false;
  if (expiry === 'NEVER') return true;
  if (Date.now() < parseInt(expiry, 10)) return true;
  localStorage.removeItem('pixellite_pro_expiry');
  return false;
}

let isProUser = checkProStatus();

function trackEvent(eventName, detail) {
  if (typeof gtag === 'function') {
    gtag('event', eventName, { event_label: detail });
  }
}

function updateProUI() {
  isProUser = checkProStatus();
  const dict = translations[currentLang] || translations.es;
  if (isProUser) {
    if (proBadge) proBadge.style.display = 'inline-block';
    if (limitText) limitText.innerHTML = dict.proDropHint;
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang] || translations.es;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });
  updateProUI();
}

applyLanguage('es');

if (languageSelector) {
  languageSelector.addEventListener('change', function(e) {
    applyLanguage(e.target.value);
  });
}

if (proBtn) {
  proBtn.addEventListener('click', function() {
    trackEvent('clic_boton_compra_pro', 'usuario_abrio_link_pago_4_meses');
  });
}

let logoClicks = 0;
let logoTimer = null;
if (secretLogo) {
  secretLogo.addEventListener('click', function() {
    logoClicks++;
    clearTimeout(logoTimer);
    logoTimer = setTimeout(function() { logoClicks = 0; }, 1200);
    if (logoClicks >= 3) {
      logoClicks = 0;
      const code = prompt('Acceso VIP — Ingresa tu clave secreta:');
      if (!code) return;
      const cleanCode = code.trim().toUpperCase();
      if (GROUP_KEYS.includes(cleanCode)) {
        localStorage.setItem('pixellite_pro_expiry', 'NEVER');
        updateProUI();
        trackEvent('intento_codigo_pro', 'acceso_grupo_exitoso');
        alert('¡Bienvenido! Acceso VIP de grupo activado.');
      } else if (CLIENT_KEYS.includes(cleanCode)) {
        const fourMonthsMs = 120 * 24 * 60 * 60 * 1000;
        localStorage.setItem('pixellite_pro_expiry', (Date.now() + fourMonthsMs).toString());
        updateProUI();
        trackEvent('intento_codigo_pro', 'acceso_cliente_4_meses_exitoso');
        alert('¡Gracias por tu compra! Pase Pro activado por 4 meses.');
      } else {
        trackEvent('intento_codigo_pro', 'codigo_fallido_' + cleanCode);
        alert('Código inválido.');
      }
    }
  });
}

if (dropZone && fileInput) {
  dropZone.addEventListener('click', function(e) {
    if (e.target !== fileInput) fileInput.click();
  });
  fileInput.addEventListener('click', function(e) {
    e.stopPropagation();
  });
  dropZone.addEventListener('dragover', function(e) {
    e.preventDefault();
    dropZone.style.borderColor = '#3b82f6';
  });
  dropZone.addEventListener('dragleave', function() {
    dropZone.style.borderColor = '#374151';
  });
  dropZone.addEventListener('drop', function(e) {
    e.preventDefault();
    dropZone.style.borderColor = '#374151';
    handleIncomingFiles(Array.from(e.dataTransfer.files));
  });
  fileInput.addEventListener('change', function(e) {
    handleIncomingFiles(Array.from(e.target.files));
    fileInput.value = '';
  });
}

function handleIncomingFiles(files) {
  if (!files.length) return;
  const dict = translations[currentLang] || translations.es;
  const maxFiles = isProUser ? 100 : 2;
  if (files.length > maxFiles) {
    alert(dict.limitAlert);
    processFiles(files.slice(0, maxFiles));
  } else {
    processFiles(files);
  }
}

if (downloadAllZipBtn) {
  downloadAllZipBtn.addEventListener('click', async function() {
    if (!processedBlobs.length || typeof JSZip === 'undefined') return;
    const zip = new JSZip();
    processedBlobs.forEach(function(item) {
      zip.file(item.filename, item.blob);
    });
    const content = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } });
    const url = URL.createObjectURL(content);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PixelLite-Pro-' + formatBytes(content.size).replace(/\s/g, '') + '.zip';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function compressImageBlob(blob, quality, maxWidth, outputFormat) {
  return new Promise(function(resolve) {
    const img = new Image();
    const url = URL.createObjectURL(blob);
    img.onload = function() {
      URL.revokeObjectURL(url);
      let width = img.width;
      let height = img.height;
      if (maxWidth > 0 && width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(function(resultBlob) {
        resolve(resultBlob || blob);
      }, outputFormat || 'image/jpeg', quality);
    };
    img.onerror = function() {
      URL.revokeObjectURL(url);
      resolve(blob);
    };
    img.src = url;
  });
}

async function compressPdfArrayBuffer(arrayBuffer, quality, maxWidth) {
  if (typeof pdfjsLib === 'undefined' || typeof window.jspdf === 'undefined') {
    return new Blob([arrayBuffer], { type: 'application/pdf' });
  }
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const { jsPDF } = window.jspdf;
  let doc = null;
  const renderScale = maxWidth <= 600 ? 0.75 : maxWidth <= 900 ? 0.95 : 1.15;

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale: renderScale });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext('2d');
    await page.render({ canvasContext: ctx, viewport: viewport }).promise;

    const imgData = canvas.toDataURL('image/jpeg', Math.min(0.6, quality));
    const orientation = viewport.width > viewport.height ? 'l' : 'p';
    if (pageNum === 1) {
      doc = new jsPDF({ orientation: orientation, unit: 'px', format: [viewport.width, viewport.height] });
    } else {
      doc.addPage([viewport.width, viewport.height], orientation);
    }
    doc.addImage(imgData, 'JPEG', 0, 0, viewport.width, viewport.height, undefined, 'FAST');
  }
  return doc ? doc.output('blob') : new Blob([arrayBuffer], { type: 'application/pdf' });
}

function createDownloadButton(url, filename, label) {
  const btn = document.createElement('a');
  btn.href = url;
  btn.download = filename;
  btn.style.background = '#10b981';
  btn.style.color = '#000';
  btn.style.padding = '8px 18px';
  btn.style.borderRadius = '8px';
  btn.style.fontWeight = '700';
  btn.style.textDecoration = 'none';
  btn.style.fontSize = '14px';
  btn.textContent = label;
  return btn;
}

function updateZipBar() {
  const dict = translations[currentLang] || translations.es;
  if (processedBlobs.length > 0 && zipBar && zipSummary) {
    zipBar.style.display = 'flex';
    zipSummary.textContent = processedBlobs.length + dict.readyCountText;
  }
}

async function processFiles(files) {
  const dict = translations[currentLang] || translations.es;
  resultsContainer.innerHTML = '';
  processedBlobs = [];
  if (zipBar) zipBar.style.display = 'none';

  const quality = parseInt(qualityRange.value, 10) / 100;
  const maxWidth = parseInt(maxWidthSelect.value, 10) || 600;
  const selectedFormat = formatSelect.value;

  for (const file of files) {
    const lowerName = file.name.toLowerCase();
    const card = document.createElement('div');
    card.style.display = 'flex';
    card.style.justifyContent = 'space-between';
    card.style.alignItems = 'center';
    card.style.background = '#090d16';
    card.style.padding = '14px 20px';
    card.style.border = '1px solid #1f2937';
    card.style.borderRadius = '12px';

    const titleEl = document.createElement('span');
    titleEl.style.fontSize = '14px';
    titleEl.textContent = dict.processingText + file.name + ' (' + formatBytes(file.size) + ')...';
    card.appendChild(titleEl);
    resultsContainer.appendChild(card);

    try {
      let finalBlob = file;
      let finalName = file.name;

      if (file.type.startsWith('image/')) {
        const ext = selectedFormat === 'image/webp' ? '.webp' : '.jpg';
        finalBlob = await compressImageBlob(file, quality, maxWidth, selectedFormat);
        finalName = file.name.replace(/\.[^/.]+$/, '') + '_pro' + ext;
      } else if (lowerName.endsWith('.pdf')) {
        const buf = await file.arrayBuffer();
        finalBlob = await compressPdfArrayBuffer(buf, quality, maxWidth);
        finalName = 'comprimido_' + file.name;
      } else if ((lowerName.endsWith('.docx') || lowerName.endsWith('.xlsx') || lowerName.endsWith('.zip')) && typeof JSZip !== 'undefined') {
        const zip = await JSZip.loadAsync(file);
        for (const key of Object.keys(zip.files)) {
          if (zip.files[key].dir) continue;
               const lowerKey = key.toLowerCase();

          if (/\.(jpe?g|png|webp)$/i.test(lowerKey)) {
            const imgBlob = await zip.files[key].async('blob');
            const compressedImg = await compressImageBlob(imgBlob, quality, maxWidth, 'image/jpeg');
            zip.file(key, compressedImg);
          } else if (lowerKey.endsWith('.pdf')) {
            const pdfBuf = await zip.files[key].async('arraybuffer');
            const smallPdf = await compressPdfArrayBuffer(pdfBuf, quality, maxWidth);
            zip.file(key, smallPdf);
          } else if (lowerKey.endsWith('.docx') || lowerKey.endsWith('.xlsx')) {
            const innerBytes = await zip.files[key].async('arraybuffer');
            const innerZip = await JSZip.loadAsync(innerBytes);
            for (const innerKey of Object.keys(innerZip.files)) {
              if (!innerZip.files[innerKey].dir && /\.(jpe?g|png|webp)$/i.test(innerKey)) {
                const innerImg = await innerZip.files[innerKey].async('blob');
                const smallInnerImg = await compressImageBlob(innerImg, quality, maxWidth, 'image/jpeg');
                innerZip.file(innerKey, smallInnerImg);
              }
            }
            const newInnerBlob = await innerZip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } });
            zip.file(key, newInnerBlob);
          }
        }
        finalBlob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } });
        finalName = 'comprimido_' + file.name;
      }

      if (finalBlob.size > file.size) {
        finalBlob = file;
      }

      const fileUrl = URL.createObjectURL(finalBlob);
      processedBlobs.push({ filename: finalName, blob: finalBlob });

      const savedPercent = Math.max(0, Math.round((1 - finalBlob.size / file.size) * 100));
      titleEl.innerHTML = '<strong>' + finalName + '</strong> (' + formatBytes(file.size) + ' → <strong>' + formatBytes(finalBlob.size) + '</strong> • -' + savedPercent + '%)';
      card.appendChild(createDownloadButton(fileUrl, finalName, dict.downloadBtnText));
      updateZipBar();

    } catch (err) {
      console.error(err);
      titleEl.textContent = dict.errorText + file.name;
    }
  }
}






