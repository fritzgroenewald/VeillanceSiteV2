// Opens the global Callback modal from anywhere (e.g. "Request a Callback" buttons)
export function openCallback() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('veillance:open-callback'));
  }
}
