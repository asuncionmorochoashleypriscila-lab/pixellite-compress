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
const languageSelector = document.getElementById('languageSelector');

let processedBlobs = [];

if (typeof pdfjsLib !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cloudflare.com';
}

const translations = {
  en: {
    adLabel: "Advertisement Space - Ready for Google AdSense",
    badgeTop: "Built for Strict 2MB & 5MB Portal Upload Limits",
    heroTitle: "Smart Image, Word, Excel, PDF & ZIP Shrinker",
    heroDesc: "Re-compress heavy or already compressed files (.DOCX, .XLSX, .PDF & .ZIP) to shrink memory repeatedly into a single file.",
    qualityLabel: "Compression Strength:",
    resLabel: "Max Resolution:",
    formatLabel: "Output Format:",
    dropTitle: "Drag & Drop or Click Here to Select Images, Word, Excel, PDF or .ZIP",
    dropSub: "Select up to <strong>5 free files</strong> — shrinks internal memory into a single lightweight file",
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
    heroTitle: "Compresor Inteligente de Imágenes, Word, Excel, PDF y ZIP",
    heroDesc: "Re-comprime archivos pesados o ya comprimidos (.DOCX, .XLSX, .PDF y .ZIP) reduciendo su memoria interna una y otra vez en un solo archivo.",
    qualityLabel: "Nivel de Compresión:",
    resLabel: "Resolución Máxima:",
    formatLabel: "Formato de Salida:",
    dropTitle: "Arrastra o Haz Clic Aquí para Elegir Imágenes, Word, Excel, PDF o .ZIP",
    dropSub: "Selecciona hasta <strong>5 archivos gratis</strong> — reduce la memoria interna en un solo archivo listo para subir",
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
    heroTitle: "Compressor Inteligente de Imagens, Word, Excel, PDF e ZIP",
    heroDesc: "Recomprime arquivos pesados ou já comprimidos (.DOCX, .XLSX, .PDF e .ZIP) reduzindo a memória interna em um único arquivo.",
    qualityLabel: "Força de Compressão:",
    resLabel: "Resolução Máxima:",
    formatLabel: "Formato de Saída:",
    dropTitle: "Arraste ou Clique Aqui para Selecionar Imagens, Word, Excel, PDF ou .ZIP",
    dropSub: "Selecione até <strong>5 arquivos grátis</strong> — reduz a memória interna em um único arquivo leve",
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
    heroTitle: "Compresseur Intelligent d'Images, Word, Excel, PDF et ZIP",
    heroDesc: "Recompresse les fichiers lourds ou déjà compressés (.DOCX, .XLSX, .PDF et .ZIP) en un seul fichier léger.",
    qualityLabel: "Force de Compression :",
    resLabel: "Résolution Max :",
    formatLabel: "Format de Sortie :",
    dropTitle: "Glissez-Déposez ou Cliquez Ici pour Sélectionner Images, Word, Excel, PDF ou .ZIP",
    dropSub: "Sélectionnez jusqu'à <strong>5 fichiers gratuits</strong> — réduit la mémoire interne en un seul fichier",
    downloadZipBtn: "Tout Télécharger en un Seul .ZIP",
    proTitle: "Besoin d'une Compression par Lot Illimitée de 100 Mo+ ?",
    proDesc: "Traitez plus de 50 fichiers simultanément et supprimez toutes les limites à vie.",
    proBtn: "Débloquer l'Accès Pro (4,99 $ / À vie)",
    privacyLink: "Politique de Confidentialité",
    termsLink: "Conditions d'Utilisation"
  }
};

function applyLanguage(lang) {
  const dict = translations[lang] || translations.es;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });
}

if (languageSelector) {
  languageSelector.addEventListener('change', (e) => applyLanguage(e.target.value));
}

if (qualityRange && qualityValue) {
  qualityRange.addEventListener('input', () => {
    qualityValue.textContent = qualityRange.value + '%';
  });
}

if (dropZone && fileInput) {
  dropZone.addEventListener('click', (e) => {
    if (e.target !== fileInput) fileInput.click();
  });
  fileInput.addEventListener('click', (e) => e.stopPropagation());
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
    fileInput.value = '';
  });
}

function handleIncomingFiles(files) {
  if (!files.length) return;
  if (files.length > 5) {
    alert('La versión gratuita permite hasta 5 archivos a la vez.');
    processFiles(files.slice(0, 5));
  } else {
    processFiles(files);
  }
}

if (downloadAllZipBtn) {
  downloadAllZipBtn.addEventListener('click', async () => {
    if (!processedBlobs.length || typeof JSZip === 'undefined') return;
    const zip = new JSZip();
    processedBlobs.forEach((item) => zip.file(item.filename, item.blob));
    const content = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } });
    const url = URL.createObjectURL(content);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PixelLite-Optimized-' + formatBytes(content.size).replace(/\s/g, '') + '.zip';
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
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(blob);
    img.onload = () => {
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
      canvas.toBlob((resultBlob) => resolve(resultBlob || blob), outputFormat || 'image/jpeg', quality);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(blob);
    };
    img.src = url;
  });
}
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
const languageSelector = document.getElementById('languageSelector');

let processedBlobs = [];

if (typeof pdfjsLib !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cloudflare.com';
}

const translations = {
  en: {
    adLabel: "Advertisement Space - Ready for Google AdSense",
    badgeTop: "Built for Strict 2MB & 5MB Portal Upload Limits",
    heroTitle: "Smart Image, Word, Excel, PDF & ZIP Shrinker",
    heroDesc: "Re-compress heavy or already compressed files (.DOCX, .XLSX, .PDF & .ZIP) to shrink memory repeatedly into a single file.",
    qualityLabel: "Compression Strength:",
    resLabel: "Max Resolution:",
    formatLabel: "Output Format:",
    dropTitle: "Drag & Drop or Click Here to Select Images, Word, Excel, PDF or .ZIP",
    dropSub: "Select up to <strong>5 free files</strong> — shrinks internal memory into a single lightweight file",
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
    heroTitle: "Compresor Inteligente de Imágenes, Word, Excel, PDF y ZIP",
    heroDesc: "Re-comprime archivos pesados o ya comprimidos (.DOCX, .XLSX, .PDF y .ZIP) reduciendo su memoria interna una y otra vez en un solo archivo.",
    qualityLabel: "Nivel de Compresión:",
    resLabel: "Resolución Máxima:",
    formatLabel: "Formato de Salida:",
    dropTitle: "Arrastra o Haz Clic Aquí para Elegir Imágenes, Word, Excel, PDF o .ZIP",
    dropSub: "Selecciona hasta <strong>5 archivos gratis</strong> — reduce la memoria interna en un solo archivo listo para subir",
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
    heroTitle: "Compressor Inteligente de Imagens, Word, Excel, PDF e ZIP",
    heroDesc: "Recomprime arquivos pesados ou já comprimidos (.DOCX, .XLSX, .PDF e .ZIP) reduzindo a memória interna em um único arquivo.",
    qualityLabel: "Força de Compressão:",
    resLabel: "Resolução Máxima:",
    formatLabel: "Formato de Saída:",
    dropTitle: "Arraste ou Clique Aqui para Selecionar Imagens, Word, Excel, PDF ou .ZIP",
    dropSub: "Selecione até <strong>5 arquivos grátis</strong> — reduz a memória interna em um único arquivo leve",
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
    heroTitle: "Compresseur Intelligent d'Images, Word, Excel, PDF et ZIP",
    heroDesc: "Recompresse les fichiers lourds ou déjà compressés (.DOCX, .XLSX, .PDF et .ZIP) en un seul fichier léger.",
    qualityLabel: "Force de Compression :",
    resLabel: "Résolution Max :",
    formatLabel: "Format de Sortie :",
    dropTitle: "Glissez-Déposez ou Cliquez Ici pour Sélectionner Images, Word, Excel, PDF ou .ZIP",
    dropSub: "Sélectionnez jusqu'à <strong>5 fichiers gratuits</strong> — réduit la mémoire interne en un seul fichier",
    downloadZipBtn: "Tout Télécharger en un Seul .ZIP",
    proTitle: "Besoin d'une Compression par Lot Illimitée de 100 Mo+ ?",
    proDesc: "Traitez plus de 50 fichiers simultanément et supprimez toutes les limites à vie.",
    proBtn: "Débloquer l'Accès Pro (4,99 $ / À vie)",
    privacyLink: "Politique de Confidentialité",
    termsLink: "Conditions d'Utilisation"
  }
};

function applyLanguage(lang) {
  const dict = translations[lang] || translations.es;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });
}

if (languageSelector) {
  languageSelector.addEventListener('change', (e) => applyLanguage(e.target.value));
}

if (qualityRange && qualityValue) {
  qualityRange.addEventListener('input', () => {
    qualityValue.textContent = qualityRange.value + '%';
  });
}

if (dropZone && fileInput) {
  dropZone.addEventListener('click', (e) => {
    if (e.target !== fileInput) fileInput.click();
  });
  fileInput.addEventListener('click', (e) => e.stopPropagation());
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
    fileInput.value = '';
  });
}

function handleIncomingFiles(files) {
  if (!files.length) return;
  if (files.length > 5) {
    alert('La versión gratuita permite hasta 5 archivos a la vez.');
    processFiles(files.slice(0, 5));
  } else {
    processFiles(files);
  }
}

if (downloadAllZipBtn) {
  downloadAllZipBtn.addEventListener('click', async () => {
    if (!processedBlobs.length || typeof JSZip === 'undefined') return;
    const zip = new JSZip();
    processedBlobs.forEach((item) => zip.file(item.filename, item.blob));
    const content = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } });
    const url = URL.createObjectURL(content);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PixelLite-Optimized-' + formatBytes(content.size).replace(/\s/g, '') + '.zip';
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
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(blob);
    img.onload = () => {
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
      canvas.toBlob((resultBlob) => resolve(resultBlob || blob), outputFormat || 'image/jpeg', quality);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(blob);
    };
    img.src = url;
  });
}




