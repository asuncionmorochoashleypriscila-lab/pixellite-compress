const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const qualityRange = document.getElementById('qualityRange');
const qualityValue = document.getElementById('qualityValue');
const formatSelect = document.getElementById('formatSelect');
const resultsContainer = document.getElementById('resultsContainer');
const proBtn = document.getElementById('proBtn');

qualityRange.addEventListener('input', () => {
  qualityValue.textContent = `${qualityRange.value}%`;
});

dropZone.addEventListener('click', () => {
  fileInput.click();
});

fileInput.addEventListener('change', (e) => {
  const files = Array.from(e.target.files);
  if (files.length > 3) {
    alert('Free version allows up to 3 images at once. Unlock Pro Access for unlimited batch compression!');
    processFiles(files.slice(0, 3));
  } else {
    processFiles(files);
  }
});

proBtn.addEventListener('click', (e) => {
  if (proBtn.getAttribute('href') === '#direct-payment-link') {
    e.preventDefault();
    alert('Pro Access checkout: Connect your PayPal.me or Ko-fi link here to receive direct payments!');
  }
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

  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const quality = parseInt(qualityRange.value, 10) / 100;
        const outputFormat = formatSelect.value;
        const extension = outputFormat.split('/')[1];

        canvas.toBlob((blob) => {
          const compressedUrl = URL.createObjectURL(blob);
          const originalSize = file.size;
          const compressedSize = blob.size;
          const savedPercent = Math.max(0, Math.round(((originalSize - compressedSize) / originalSize) * 100));

          const card = document.createElement('div');
          card.className = 'result-card';
          card.innerHTML = `
            <img src="${compressedUrl}" alt="Compressed preview">
            <p><strong>${file.name}</strong></p>
            <p>Before: ${formatBytes(originalSize)} → After: ${formatBytes(compressedSize)}</p>
            <div class="stats-badge">Saved ${savedPercent}%</div><br>
            <a href="${compressedUrl}" download="pixellite-${file.name.split('.')[0]}.${extension}" class="btn-download">Download Image</a>
          `;
          resultsContainer.appendChild(card);
        }, outputFormat, quality);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}
