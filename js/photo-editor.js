/* ==========================================================================
   INTERACTIVE PHOTO EDITOR STUDIO ENGINE
   Showcasing Sweatha's Creative Photo Editing & Visual Styling Skills
   ========================================================================== */

(function () {
  'use strict';

  const canvas = document.getElementById('photo-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Controls
  const brightnessSlider = document.getElementById('brightness-slider');
  const contrastSlider = document.getElementById('contrast-slider');
  const pinkSlider = document.getElementById('pink-slider');
  const blurSlider = document.getElementById('blur-slider');

  const brightnessVal = document.getElementById('brightness-val');
  const contrastVal = document.getElementById('contrast-val');
  const pinkVal = document.getElementById('pink-val');
  const blurVal = document.getElementById('blur-val');

  const fileInput = document.getElementById('photo-upload-input');
  const downloadBtn = document.getElementById('download-photo-btn');
  const resetBtn = document.getElementById('reset-photo-btn');
  const presetBtns = document.querySelectorAll('.preset-btn');

  let currentImage = new Image();

  // Load default sample photo
  currentImage.crossOrigin = 'anonymous';
  currentImage.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80';
  currentImage.onload = () => {
    applyFilters();
  };

  function applyFilters() {
    if (!currentImage.complete) return;

    canvas.width = currentImage.width || 800;
    canvas.height = currentImage.height || 600;

    const b = brightnessSlider.value;
    const c = contrastSlider.value;
    const p = pinkSlider.value; // pink overlay opacity / tint
    const bl = blurSlider.value;

    // Update value displays
    if (brightnessVal) brightnessVal.textContent = `${b}%`;
    if (contrastVal) contrastVal.textContent = `${c}%`;
    if (pinkVal) pinkVal.textContent = `${p}%`;
    if (blurVal) blurVal.textContent = `${bl}px`;

    // Apply CSS Filter string on context
    ctx.filter = `brightness(${b}%) contrast(${c}%) blur(${bl}px)`;
    ctx.drawImage(currentImage, 0, 0, canvas.width, canvas.height);

    // Apply Pink Tint Overlay
    if (p > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'color';
      ctx.fillStyle = `rgba(255, 45, 137, ${p / 100})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    }
  }

  // Handle sliders
  [brightnessSlider, contrastSlider, pinkSlider, blurSlider].forEach(slider => {
    if (slider) {
      slider.addEventListener('input', applyFilters);
    }
  });

  // Handle Preset Filters
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      if (preset === 'pink-glow') {
        brightnessSlider.value = 115;
        contrastSlider.value = 120;
        pinkSlider.value = 40;
        blurSlider.value = 0;
      } else if (preset === 'cyberpunk') {
        brightnessSlider.value = 125;
        contrastSlider.value = 150;
        pinkSlider.value = 65;
        blurSlider.value = 0;
      } else if (preset === 'vintage') {
        brightnessSlider.value = 95;
        contrastSlider.value = 110;
        pinkSlider.value = 25;
        blurSlider.value = 1;
      } else if (preset === 'reset') {
        brightnessSlider.value = 100;
        contrastSlider.value = 100;
        pinkSlider.value = 0;
        blurSlider.value = 0;
      }
      applyFilters();
    });
  });

  // File Upload
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          currentImage = new Image();
          currentImage.onload = applyFilters;
          currentImage.src = event.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Download Edited Image
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const link = document.createElement('a');
      link.download = 'sweatha-edited-photo.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  }

  // Reset Button
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      brightnessSlider.value = 100;
      contrastSlider.value = 100;
      pinkSlider.value = 0;
      blurSlider.value = 0;
      applyFilters();
    });
  }
})();
