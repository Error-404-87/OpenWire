// Optional, device-local shortcuts. No default destinations, remote storage,
// telemetry, or inclusion in the news reader settings export.
export const personalLinksKey = 'dispatches_personal_links_v1';
const labels = { dashboard: 'Daily Dashboard', calendar: 'Fun Calendar', reminders: 'Reminders' };
const keys = Object.keys(labels);
export function normalizePersonalUrl(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return '';
  try {
    const url = new URL(raw.trim());
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;
    return url.href;
  } catch { return null; }
}
export function validatePersonalLinks(value) {
  const links = {};
  for (const key of keys) {
    const url = normalizePersonalUrl(value?.[key] ?? '');
    if (key === 'reminders' && url && !url.startsWith('https:')) return { error: 'Reminders: enter a full HTTPS URL.' };
    if (url === null) return { error: labels[key] + ': enter a full http or https URL.' };
    links[key] = url;
  }
  return { links };
}
export function readPersonalLinks(storage) {
  try { return validatePersonalLinks(JSON.parse(storage.getItem(personalLinksKey) || '{}')).links || {}; }
  catch { return {}; }
}
export function parsePersonalSetup(hash) {
  const prefix = '#dispatches-personal=';
  if (!hash.startsWith(prefix)) return null;
  try {
    const raw = JSON.parse(decodeURIComponent(hash.slice(prefix.length)));
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { error: 'Invalid setup link.' };
    const checked = validatePersonalLinks(raw);
    if (checked.error) return checked;
    return { links: Object.fromEntries(keys.filter(key => Object.hasOwn(raw, key)).map(key => [key, checked.links[key]])) };
  } catch { return { error: 'Invalid setup link.' }; }
}

export function reminderAddUrl(raw) {
  const base = normalizePersonalUrl(raw);
  if (!base || !base.startsWith('https:')) return null;
  const u = new URL(base);
  u.searchParams.set('add', '1');
  return u.href;
}

export function installPersonalLinks(doc = document, win = window) {
  const menu = doc.getElementById('headerMenuDropdown');
  const menuToggle = doc.getElementById('menuToggleBtn');
  if (!menu || !menuToggle || doc.getElementById('dispatchesPersonalLinks')) return;
  let storage;
  try { storage = win.localStorage; } catch {}
  let saved = readPersonalLinks(storage);
  const icons = {
    dashboard: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18M10 10v11"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
    reminders: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
    add: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'
  };
  const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'+icons[key]+'</svg>';
  const group = doc.createElement('div');
  group.id = 'dispatchesPersonalLinks';
  group.className = 'dispatches-personal-links';
  const heading = menu.querySelector('.menu-section-header');
  heading ? heading.after(group) : menu.prepend(group);
  const dialog = doc.createElement('dialog');
  dialog.id = 'dispatchesPersonalDialog';
  dialog.className = 'dispatches-order-dialog dispatches-personal-dialog';
  dialog.setAttribute('aria-labelledby', 'dispatchesPersonalTitle');
  dialog.innerHTML = '<div class="dispatches-dialog-title"><h2 id="dispatchesPersonalTitle">Personal shortcuts</h2><button type="button" data-action="cancel" aria-label="Close shortcuts">×</button></div>' +
    '<p>Saved only in this browser. Enter your own links; leave a link blank to hide it. The linked sites keep their own access permissions.</p>' +
    '<form novalidate><label>Daily Dashboard<input name="dashboard" type="url" inputmode="url" autocomplete="off" placeholder="https://…"></label><label>Fun Calendar<input name="calendar" type="url" inputmode="url" autocomplete="off" placeholder="https://…"></label><label>Reminders (private hub)<input name="reminders" type="url" inputmode="url" autocomplete="off" placeholder="https://…"></label>' +
    '<p role="status" aria-live="polite"></p><div class="dispatches-order-actions"><button type="button" data-action="clear">Clear links</button><button type="submit" data-action="save">Save shortcuts</button></div></form>';
  doc.body.append(dialog);
  const form = dialog.querySelector('form');
  const status = dialog.querySelector('[role=status]');
  function open(values = saved, message = '') {
    if (menuToggle.getAttribute('aria-expanded') === 'true') menuToggle.click();
    for (const key of keys) form.elements.namedItem(key).value = values[key] || '';
    status.textContent = message;
    if (!dialog.open) dialog.showModal();
  }
  function render() {
    group.replaceChildren();
    for (const key of keys) {
      if (!saved[key] || key === 'reminders') continue;
      const a = doc.createElement('a');
      a.className = 'menu-item-btn dispatches-personal-link';
      a.href = saved[key]; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.referrerPolicy = 'no-referrer';
      a.innerHTML = icon(key) + '<span>' + labels[key] + '</span>';
      group.append(a);
    }
    const section = doc.createElement('div');
    section.className = 'dispatches-reminder-links';
    const title = doc.createElement('div');
    title.className = 'dispatches-reminder-heading';
    title.textContent = 'Reminders';
    section.append(title);
    if (saved.reminders) {
      for (const [label, href, symbol] of [['Open Reminders', saved.reminders, 'reminders'], ['Add note', reminderAddUrl(saved.reminders), 'add']]) {
        const a = doc.createElement('a');
        a.className = 'menu-item-btn dispatches-personal-link';
        a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.referrerPolicy = 'no-referrer';
        a.innerHTML = icon(symbol);
        const text = doc.createElement('span'); text.textContent = label; a.append(text);
        section.append(a);
      }
    } else {
      const setup = doc.createElement('button');
      setup.type = 'button'; setup.className = 'menu-item-btn'; setup.innerHTML = icon('reminders') + '<span>Set Up Reminders</span>';
      setup.addEventListener('click', () => open());
      section.append(setup);
    }
    group.append(section);
    const button = doc.createElement('button');
    button.type = 'button'; button.className = 'menu-item-btn'; button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML = icon('edit') + '<span>' + (keys.some(key=>saved[key]) ? 'Edit Personal Shortcuts' : 'Set Up Personal Shortcuts') + '</span>';
    button.addEventListener('click', () => open());
    group.append(button);
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const result = validatePersonalLinks(Object.fromEntries(keys.map(key=>[key,form.elements.namedItem(key).value])));
    if (result.error) { status.textContent = result.error; return; }
    try {
      if (keys.some(key=>result.links[key])) storage.setItem(personalLinksKey, JSON.stringify(result.links));
      else storage.removeItem(personalLinksKey);
    } catch { status.textContent = 'This browser blocked local storage. Shortcuts cannot be saved.'; return; }
    saved = result.links; render(); dialog.close();
  });
  dialog.addEventListener('click', event => {
    const action = event.target.closest('button')?.dataset.action;
    if (action === 'cancel') dialog.close();
    if (action === 'clear') {
      for (const key of keys) form.elements.namedItem(key).value = '';
      status.textContent = 'Links cleared. Save to apply.';
    }
  });
  dialog.addEventListener('close', () => menuToggle.focus({preventScroll:true}));
  // Optional private setup links are consumed locally; the fragment never
  // becomes part of a network request and is removed before the news app runs.
  function consumeSetup() {
    const setup = parsePersonalSetup(win.location.hash);
    if (!setup) return;
    win.history.replaceState(null, '', win.location.pathname + win.location.search);
    open({...saved,...setup.links}, setup.error || 'Review these links, then Save shortcuts.');
  }
  render();
  consumeSetup();
  win.addEventListener('hashchange', consumeSetup);
}
if (typeof document !== 'undefined') installPersonalLinks();
