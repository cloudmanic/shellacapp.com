/*
  main.js
  shellacapp.com

  Created on 2026-12-13.
  Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.

  The little script the site needs: things that rise into view, the pop-up notes, the
  contact form, copy buttons and download counts. Every page still works without it.
*/

// Shows each ".reveal" element the first time it scrolls into view.
function startReveals() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const watcher = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        watcher.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((el) => watcher.observe(el));
}

// Opens a pop-up note when a button names one, and closes it from its own buttons or a
// click on the dimmed page behind it.
function startNotes() {
  document.addEventListener('click', (event) => {
    const opener = event.target.closest('[data-note]');
    if (opener) {
      const note = document.getElementById(`note-${opener.dataset.note}`);
      if (note && typeof note.showModal === 'function') {
        note.showModal();
      }
      return;
    }
    const closer = event.target.closest('[data-note-close]');
    if (closer) {
      closer.closest('dialog').close();
      return;
    }
    if (event.target.matches('dialog.note')) {
      event.target.close();
    }
  });
}

// Counts a click on a download button, when the analytics script is on the page. The
// count carries only the button's name and where on the page it was.
function startCounts() {
  document.addEventListener('click', (event) => {
    const el = event.target.closest('[data-event]');
    if (!el) return;
    const props = { spot: el.dataset.spot || '', page: location.pathname };
    if (typeof window.feasible === 'function') window.feasible(el.dataset.event, { props });
    if (typeof window.plausible === 'function') window.plausible(el.dataset.event, { props });
  });
}

// Copies the text of the element a copy button points at, and says so for a moment.
function startCopies() {
  document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-copy]');
    if (!button) return;
    const source = document.querySelector(button.dataset.copy);
    if (!source) return;
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      const label = button.textContent;
      button.textContent = 'Copied';
      setTimeout(() => { button.textContent = label; }, 1600);
    } catch (error) {
      // The browser refused. The text is still on the page to select by hand.
    }
  });
}

// Sends the contact form. With an address to post to, it posts there and shows the
// thank-you. With none, it opens the visitor's own mail program with the message filled in.
function startContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  const status = form.querySelector('[data-form-status]');
  const done = document.querySelector('[data-form-done]');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    // A hidden field that only a robot fills in. A filled one means no person sent this.
    if (data.get('company')) return;
    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      const subject = encodeURIComponent(`${data.get('topic')}: ${data.get('name')}`);
      const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`);
      location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!response.ok) throw new Error(`The server answered ${response.status}`);
      form.hidden = true;
      done.hidden = false;
    } catch (error) {
      status.textContent = `That did not send. Please write to ${form.dataset.email} instead.`;
      button.disabled = false;
    }
  });
}

// Filters the help page's list as the visitor types.
function startHelpSearch() {
  const box = document.querySelector('[data-help-search]');
  if (!box) return;
  const items = document.querySelectorAll('[data-help-item]');
  const groups = document.querySelectorAll('[data-help-group]');
  const empty = document.querySelector('[data-help-empty]');
  box.addEventListener('input', () => {
    const words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    items.forEach((item) => {
      const text = item.dataset.helpItem;
      const match = words.every((word) => text.includes(word));
      item.hidden = !match;
      if (match) shown += 1;
    });
    groups.forEach((group) => {
      group.hidden = !group.querySelector('[data-help-item]:not([hidden])');
    });
    if (empty) empty.hidden = shown > 0;
  });
}

startReveals();
startNotes();
startCounts();
startCopies();
startContactForm();
startHelpSearch();
