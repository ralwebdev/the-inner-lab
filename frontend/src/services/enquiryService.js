export async function submitEnquiry(enquiry, endpoint = import.meta.env.VITE_GOOGLE_SCRIPT_URL) {
  if (!endpoint) throw new Error('The registration service has not been configured.');
  const response = await fetch(endpoint, {
    method: 'POST',
    body: new URLSearchParams(enquiry),
  });
  if (!response.ok) throw new Error('The registration service could not be reached.');
  const result = await response.json();
  if (result.status !== 'success') throw new Error(result.message || 'The registration could not be saved.');
  return result;
}
