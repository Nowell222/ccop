document.getElementById('actionBtn')?.addEventListener('click', () => {
  const el = document.getElementById('output');
  const now = new Date().toLocaleTimeString();
  if (el) el.textContent = `Button clicked at ${now}`;
});
