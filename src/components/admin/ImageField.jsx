import React, { useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { uploadImage, isCloudinaryConfigured } from '../../services/imageUploadService';

export function ImageField({
  label,
  value,
  onChange,
  placeholder = 'https://... or upload image',
  maxWidth = 1200,
  folder,
}) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const url = await uploadImage(file, { folder, maxWidth });
      onChange(url);
    } catch (err) {
      setError(err.message || 'Image upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
          {label}
        </label>
      )}
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 min-w-[160px] w-full sm:w-auto px-3 py-2 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600"
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-zinc-950 dark:bg-white text-white dark:text-black hover:opacity-90 transition cursor-pointer shrink-0 disabled:opacity-50"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>
            {uploading
              ? isCloudinaryConfigured
                ? 'Uploading...'
                : 'Optimizing...'
              : isCloudinaryConfigured
                ? 'Upload (Cloudinary)'
                : 'Upload'}
          </span>
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            title="Clear image"
            className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-red-500 transition cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      {error && <p className="text-[11px] text-red-500">{error}</p>}
      {value && (
        <div className="mt-1.5 w-24 h-16 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
          <img src={value} alt={label || 'Preview'} className="w-full h-full object-cover" />
        </div>
      )}
    </div>
  );
}
