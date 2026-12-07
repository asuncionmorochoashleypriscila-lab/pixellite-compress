async function processFiles(files) {
  resultsContainer.innerHTML = '';
  processedBlobs = [];
  if (zipBar) zipBar.style.display = 'none';

  const quality = parseInt(qualityRange.value, 10) / 100;
  const maxWidth = parseInt(maxWidthSelect.value, 10) || 600;
  const selectedFormat = formatSelect.value;

  for (const file of files) {
    const lowerName = file.name.toLowerCase();
    const card = document.createElement('div');
    card.className = 'result-card';
    card.style.padding = '15px';
    card.style.marginBottom = '12px';
    card.style.border = '1px solid rgba(255,255,255,0.15)';
    card.style.borderRadius = '8px';

    const titleEl = document.createElement('h4');
    titleEl.textContent = `Comprimiendo: ${file.name} (${formatBytes(file.size)})...`;
    card.appendChild(titleEl);
    resultsContainer.appendChild(card);

    try {
      let finalBlob = file;
      let finalName = file.name;

      // 1. IMÁGENES SUELTAS
      if (file.type.startsWith('image/')) {
        const ext = selectedFormat === 'image/webp' ? '.webp' : '.jpg';
        finalBlob = await compressImageBlob(file, quality, maxWidth, selectedFormat);
        finalName = file.name.replace(/\.[^/.]+$/, '') + '_light' + ext;
      }
      // 2. PDF SUELTO
      else if (lowerName.endsWith('.pdf')) {
        const buf = await file.arrayBuffer();
        finalBlob = await compressPdfArrayBuffer(buf, quality, maxWidth);
        finalName = 'comprimido_' + file.name;
      }
      // 3. WORD (.docx), EXCEL (.xlsx) O ZIP (.zip)
      else if ((lowerName.endsWith('.docx') || lowerName.endsWith('.xlsx') || lowerName.endsWith('.zip')) && typeof JSZip !== 'undefined') {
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
      titleEl.textContent = `${finalName} — ${formatBytes(file.size)} → ${formatBytes(finalBlob.size)} (-${savedPercent}%)`;
      card.appendChild(createDownloadButton(fileUrl, finalName, `Descargar Archivo (${formatBytes(finalBlob.size)})`));
      updateZipBar();

    } catch (err) {
      console.error(err);
      titleEl.textContent = `Error al comprimir ${file.name}.`;
    }
  }
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'flex';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
}





