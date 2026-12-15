(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? '×' : '☰';
    });
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const dateField = document.querySelector('[data-min-today]');
  if (dateField) {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateField.min = localDate;
  }

  // Forms post directly to Formspree. Replace the two endpoint placeholders in the HTML files.
  document.querySelectorAll('form[action*="formspree.io"]').forEach(form => {
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const status = form.querySelector('.form-status');
      const button = form.querySelector('button[type="submit"]');
      if (!form.reportValidity()) return;
      if (form.action.includes('YOUR_')) {
        status.textContent = 'Form setup pending: add your Formspree form ID to this form action.';
        status.className = 'form-status error';
        return;
      }
      const originalText = button.textContent;
      button.disabled = true;
      button.textContent = 'Sending…';
      status.textContent = '';
      status.className = 'form-status';
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });
        if (response.ok) {
          form.reset();
          status.textContent = 'Thank you! Your request has been sent successfully.';
          status.className = 'form-status success';
        } else {
          const data = await response.json().catch(() => ({}));
          const message = data.errors?.map(item => item.message).join(', ');
          throw new Error(message || 'Submission failed. Please try again.');
        }
      } catch (error) {
        status.textContent = error.message || 'Something went wrong. Please try again.';
        status.className = 'form-status error';
      } finally {
        button.disabled = false;
        button.textContent = originalText;
      }
    });
  });
})();