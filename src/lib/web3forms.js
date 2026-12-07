const WEB3FORMS_ACCESS_KEY = '148a00aa-6897-4d4b-ad50-e6617d0d5fe0';

/**
 * Submits contact form fields to Web3Forms API.
 */
export async function submitContactForm(fields) {
  const formData = new FormData();
  formData.append('access_key', WEB3FORMS_ACCESS_KEY);

  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      formData.append(key, String(value));
    }
  });

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: formData,
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Failed to send message. Please try again.');
  }
  return data;
}
