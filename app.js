async function processFiles(files) {
  resultsContainer.innerHTML = '';
  processedBlobs = [];
  if (zipBar) zipBar.style.display = 'none';

  const quality = parseInt(qualityRange.value, 10) / 100;
  const maxWidth = parseInt(maxWidthSelect.value, 10) || 0;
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
    titleEl.textContent = `Procesando: ${file.name} (${formatBytes(file.size)})...`;
    card.appendChild(titleEl);
    resultsContainer.appendChild(card);

    try {
      let finalBlob = file;
      let finalName = file.name;

      // 1. IMÁGENES SUELTAS
      if (file.type.startsWith('image/')) {
        const ext = selectedFormat === 'image/webp' ? '.webp' : selectedFormat === 'image/png' ? '.png' : '.jpg';
        finalBlob = await compressImageBlob(file, quality, maxWidth, selectedFormat);
        finalName = file.name.replace(/\.[^/.]+$/, '') + '_compressed' + ext;
      }
      // 2. WORD (.docx), EXCEL (.xlsx) O ZIP (.zip)
      else if ((lowerName.endsWith('.docx') || lowerName.endsWith('.xlsx') || lowerName.endsWith('.zip')) && typeof JSZip !== 'undefined') {
        const zip = await JSZip.loadAsync(file);
        const fileKeys = Object.keys(zip.files);

        for (const key of fileKeys) {
          if (zip.files[key].dir) continue;
          const lowerKey = key.toLowerCase();

          if (/\.(jpe?g|png|webp)$/i.test(lowerKey)) {
            const imgBlob = await zip.files[key].async('blob');
            const compressedImg = await compressImageBlob(imgBlob, quality, maxWidth || 1200, 'image/jpeg');
            zip.file(key, compressedImg);
          } else if (lowerKey.endsWith('.docx') || lowerKey.endsWith('.xlsx')) {
            const innerBytes = await zip.files[key].async('arraybuffer');
            const innerZip = await JSZip.loadAsync(innerBytes);
            for (const innerKey of Object.keys(innerZip.files)) {
              if (!innerZip.files[innerKey].dir && /\.(jpe?g|png|webp)$/i.test(innerKey)) {
                const innerImg = await innerZip.files[innerKey].async('blob');
                const smallInnerImg = await compressImageBlob(innerImg, quality, maxWidth || 1200, 'image/jpeg');
                innerZip.file(innerKey, smallInnerImg);
              }
            }
            const newInnerBlob = await innerZip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } });
            zip.file(key, newInnerBlob);
          }
        }

        finalBlob = await zip.generateAsync({
          type: 'blob',
          compression: 'DEFLATE',
          compressionOptions: { level: 9 }
        });
        finalName = 'comprimido_' + file.name;
      }
      // 3. ARCHIVOS PDF (.pdf)
      else if (lowerName.endsWith('.pdf') && typeof PDFLib !== 'undefined') {
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
        const compressedBytes = await pdfDoc.save({ useObjectStreams: true });
        finalBlob = new Blob([compressedBytes], { type: 'application/pdf' });
        finalName = 'comprimido_' + file.name;
      }
      // 4. OTROS ARCHIVOS
      else if (typeof JSZip !== 'undefined') {
        const zip = new JSZip();
        zip.file(file.name, file);
        finalBlob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } });
        finalName = file.name + '.zip';
      }

      // DIVIDE EN PARTES DE 1.9 MB SI SIGUE PESANDO MÁS DE 2 MB
      const maxPartSize = 1.9 * 1024 * 1024;
      if (finalBlob.size > maxPartSize) {
        const totalParts = Math.ceil(finalBlob.size / maxPartSize);
        titleEl.textContent = `${finalName} (${formatBytes(finalBlob.size)}) — Dividido en ${totalParts} partes de <2MB`;

        for (let i = 0; i < totalParts; i++) {
          const start = i * maxPartSize;
          const end = Math.min(start + maxPartSize, finalBlob.size);
          const partBlob = finalBlob.slice(start, end);
          const partName = `${finalName}.part${i + 1}`;
          const partUrl = URL.createObjectURL(partBlob);

          processedBlobs.push({ filename: partName, blob: partBlob });
          const partBtn = createDownloadButton(partUrl, partName, `Parte ${i + 1} (${formatBytes(partBlob.size)})`);
          partBtn.style.marginRight = '8px';
          card.appendChild(partBtn);
        }
        updateZipBar();
      } else {
        const fileUrl = URL.createObjectURL(finalBlob);
        processedBlobs.push({ filename: finalName, blob: finalBlob });

        const savedPercent = Math.max(0, Math.round((1 - finalBlob.size / file.size) * 100));
        titleEl.textContent = `${finalName} — ${formatBytes(file.size)} → ${formatBytes(finalBlob.size)} (-${savedPercent}%)`;

        const label = `Descargar (${formatBytes(finalBlob.size)})`;
        card.appendChild(createDownloadButton(fileUrl, finalName, label));
        updateZipBar();
      }

    } catch (err) {
      console.error(err);
      titleEl.textContent = `Error al procesar ${file.name}. Verifica que no tenga contraseña.`;
    }
  }
}


