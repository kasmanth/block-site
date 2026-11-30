const KEY = 'blockedSites';

const form = document.getElementById('form');
const input = document.getElementById('site');
const error = document.getElementById('error');
const list = document.getElementById('list');

function normalize(raw) {
  let value = raw.trim().toLowerCase();
  if (!value) return null;
  try {
    value = new URL(value.includes('://') ? value : `http://${value}`).hostname;
  } catch {
    return null;
  }
  value = value.replace(/^www\./, '');
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(value) ? value : null;
}

async function getSites() {
  const stored = await chrome.storage.local.get(KEY);
  return stored[KEY] || [];
}

async function setSites(sites) {
  await chrome.storage.local.set({ [KEY]: sites });
}

function render(sites) {
  list.textContent = '';
  if (!sites.length) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'No sites blocked yet.';
    list.append(li);
    return;
  }
  for (const site of sites) {
    const li = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = site;
    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.addEventListener('click', async () => {
      const next = (await getSites()).filter((s) => s !== site);
      await setSites(next);
      render(next);
    });
    li.append(label, remove);
    list.append(li);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const site = normalize(input.value);
  if (!site) {
    error.textContent = 'Enter a valid site, e.g. example.com';
    error.hidden = false;
    return;
  }
  error.hidden = true;
  const sites = await getSites();
  if (!sites.includes(site)) {
    sites.push(site);
    sites.sort();
    await setSites(sites);
  }
  input.value = '';
  render(sites);
});

getSites().then(render);
