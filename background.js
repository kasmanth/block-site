const KEY = 'blockedSites';

async function syncRules() {
  const stored = await chrome.storage.local.get(KEY);
  const sites = stored[KEY] || [];

  const addRules = sites.map((site, i) => ({
    id: i + 1,
    priority: 1,
    action: {
      type: 'redirect',
      redirect: { extensionPath: '/blocked.html' }
    },
    condition: {
      urlFilter: `||${site}^`,
      resourceTypes: ['main_frame']
    }
  }));

  const oldRules = await chrome.declarativeNetRequest.getDynamicRules();
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: oldRules.map((rule) => rule.id),
    addRules
  });
}

chrome.runtime.onInstalled.addListener(syncRules);
chrome.runtime.onStartup.addListener(syncRules);
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes[KEY]) syncRules();
});
