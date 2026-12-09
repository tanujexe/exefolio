/**
 * Hybrid Image Upload Service:
 * 1. Primary (Future-proof / Large files): Uploads directly to Cloudinary via unsigned upload preset
 *    when VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET are configured.
 * 2. Fallback: Compresses local image files in-browser via Canvas to WebP/JPEG data URLs.
 */

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const DEFAULT_FOLDER = import.meta.env.VITE_CLOUDINARY_FOLDER || 'portfolio';

export const isCloudinaryConfigured = Boolean(CLOUD_NAME && UPLOAD_PRESET);

function injectCloudinaryAutoOptimization(secureUrl, isGif = false) {
  if (!secureUrl || !secureUrl.includes('/image/upload/')) return secureUrl;
  // Preserve animated GIFs without f_auto format conversion so looping/frames stay intact
  if (isGif || /\.gif(\?|$)/i.test(secureUrl)) {
    return secureUrl;
  }
  return secureUrl.replace('/image/upload/', '/image/upload/f_auto,q_auto/');
}

export async function uploadToCloudinary(file, { folder = DEFAULT_FOLDER } = {}) {
  if (!isCloudinaryConfigured) {
    throw new Error('Cloudinary is not configured.');
  }
  if (!file) throw new Error('No file selected.');
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (PNG, JPG, WebP, or GIF).');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Image exceeds 10 MB limit.');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  if (folder) {
    formData.append('folder', folder);
  }

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: formData,
  });

  const data = await res.json();
  if (!res.ok || !data.secure_url) {
    throw new Error(data?.error?.message || 'Cloudinary upload failed.');
  }

  return injectCloudinaryAutoOptimization(data.secure_url, file.type === 'image/gif');
}

export async function uploadImage(
  file,
  { folder = DEFAULT_FOLDER, maxWidth = 1200, maxBytes = 350 * 1024 } = {}
) {
  if (isCloudinaryConfigured) {
    return await uploadToCloudinary(file, { folder });
  }
  return await compressImageFile(file, { maxWidth, maxBytes });
}

export async function compressImageFile(file, { maxWidth = 1200, maxBytes = 350 * 1024 } = {}) {
  if (!file) throw new Error('No file selected.');
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (PNG, JPG, WebP, or GIF).');
  }

  // Never draw GIFs onto Canvas (that strips animation); keep animated GIFs up to 750 KB
  if (file.type === 'image/gif') {
    if (file.size <= 750 * 1024) {
      return await readFileAsDataUrl(file);
    }
    throw new Error(
      'Animated GIF is over 750 KB. Please enable Cloudinary (Unsigned preset) or use a smaller GIF/URL so animation is preserved.'
    );
  }

  const dataUrl = await readFileAsDataUrl(file);
  const img = await loadImage(dataUrl);

  const scale = img.width > maxWidth ? maxWidth / img.width : 1;
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, width, height);

  let quality = 0.84;
  let output = canvas.toDataURL('image/webp', quality);

  while (output.length > maxBytes * 1.33 && quality > 0.35) {
    quality -= 0.12;
    output = canvas.toDataURL('image/webp', quality);
  }

  if (output.length > 750 * 1024) {
    throw new Error('Image is still too large after compression. Please choose a smaller image.');
  }

  return output;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to decode image.'));
    img.src = src;
  });
}
