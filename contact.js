(function () {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  if (!form || !status) return;

  const button = form.querySelector('button[type="submit"]');
  const date = form.elements.date;
  if (date) {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    date.min = localToday;
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    if (button) {
      button.disabled = true;
      button.textContent = 'Sending...';
    }
    status.className = 'contact-status is-pending';
    status.textContent = 'Sending your enquiry...';

    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      const response = await fetch('https://api.dubrovnikyachttour.com/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(function () { return {}; });
      if (!response.ok || !result.ok) {
        throw new Error(result.message || 'Please call Dragan at +385 91 911 7436.');
      }
      status.className = 'contact-status is-success';
      status.textContent = result.message || 'Thank you. Your enquiry has been sent.';
      form.reset();
    } catch (error) {
      status.className = 'contact-status is-error';
      status.textContent = error.message || 'Sending failed. Please call Dragan at +385 91 911 7436.';
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = 'Send enquiry';
      }
      status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}());
