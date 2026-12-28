/**
 * WA Privacy Shield - Popup JS
 */

document.addEventListener('DOMContentLoaded', () => {
  const elements = {
    shieldActive: document.getElementById('shieldActive'),
    blurMode: document.getElementById('blurMode'),
    hideNonWhitelisted: document.getElementById('hideNonWhitelisted'),
    blacklistMode: document.getElementById('blacklistMode'),
    hoverReveal: document.getElementById('hoverReveal'),
    blurMessages: document.getElementById('blurMessages'),
    blurContacts: document.getElementById('blurContacts'),
    blurMedia: document.getElementById('blurMedia'),
    whitelistInput: document.getElementById('whitelistInput'),
    addWhitelistBtn: document.getElementById('addWhitelistBtn'),
    whitelistTags: document.getElementById('whitelistTags'),
    whitelistCount: document.getElementById('whitelistCount'),
    blacklistInput: document.getElementById('blacklistInput'),
    addblacklistBtn: document.getElementById('addblacklistBtn'),
    blacklistTags: document.getElementById('blacklistTags'),
    blacklistCount: document.getElementById('blacklistCount'),
    statusBanner: document.getElementById('statusBanner'),
    statusText: document.getElementById('statusText')
  };

  const defaultSettings = {
    shieldActive: false,
    blurMode: true,
    hideNonWhitelisted: false,
    blacklistMode: false,
    hoverReveal: true,
    blurMessages: true,
    blurContacts: true,
    blurMedia: true,
    whitelistNames: [],
    blacklistNames: []
  };

  function updateStatusUI(active) {
    if (active) {
      elements.statusBanner.classList.add('active');
      elements.statusText.textContent = 'ON';
    } else {
      elements.statusBanner.classList.remove('active');
      elements.statusText.textContent = 'OFF';
    }
  }

  function renderWhitelistTags(names) {
    elements.whitelistTags.innerHTML = '';
    elements.whitelistCount.textContent = names.length;
    names.forEach((name, index) => {
      const li = document.createElement('li');
      li.className = 'tag-item';
      li.innerHTML = `<span>${name}</span><span class="remove-whitelist" data-index="${index}">&times;</span>`;
      elements.whitelistTags.appendChild(li);
    });
  }

  function renderBlacklistTags(names) {
    elements.blacklistTags.innerHTML = '';
    elements.blacklistCount.textContent = names.length;
    names.forEach((name, index) => {
      const li = document.createElement('li');
      li.className = 'tag-item';
      li.innerHTML = `<span>${name}</span><span class="remove-blacklist" data-index="${index}">&times;</span>`;
      elements.blacklistTags.appendChild(li);
    });
  }

  // Load state
  chrome.storage.local.get(defaultSettings, (items) => {
    elements.shieldActive.checked = !!items.shieldActive;
    elements.blurMode.checked = !!items.blurMode;
    elements.hideNonWhitelisted.checked = !!items.hideNonWhitelisted;
    elements.blacklistMode.checked = !!items.blacklistMode;
    elements.hoverReveal.checked = !!items.hoverReveal;
    elements.blurMessages.checked = !!items.blurMessages;
    elements.blurContacts.checked = !!items.blurContacts;
    elements.blurMedia.checked = !!items.blurMedia;
    renderWhitelistTags(items.whitelistNames || []);
    renderBlacklistTags(items.blacklistNames || []);
    updateStatusUI(items.shieldActive);
  });

  // Save changes on input
  const inputs = ['shieldActive', 'blurMode', 'hideNonWhitelisted', 'blacklistMode', 'hoverReveal', 'blurMessages', 'blurContacts', 'blurMedia'];
  inputs.forEach(id => {
    if (elements[id]) {
      elements[id].addEventListener('change', () => {
        const data = {
          shieldActive: elements.shieldActive.checked,
          blurMode: elements.blurMode.checked,
          hideNonWhitelisted: elements.hideNonWhitelisted.checked,
          blacklistMode: elements.blacklistMode.checked,
          hoverReveal: elements.hoverReveal.checked,
          blurMessages: elements.blurMessages.checked,
          blurContacts: elements.blurContacts.checked,
          blurMedia: elements.blurMedia.checked
        };
        chrome.storage.local.set(data, () => {
          if (id === 'shieldActive') {
            updateStatusUI(data.shieldActive);
          }
        });
      });
    }
  });

  // Whitelist adding
  function addWhitelistName() {
    const val = elements.whitelistInput.value.trim();
    if (!val) return;
    chrome.storage.local.get({ whitelistNames: [] }, (res) => {
      let names = res.whitelistNames || [];
      const normalizedNew = val.toLowerCase();
      if (!names.some(n => n.toLowerCase() === normalizedNew)) {
        names.push(val);
        chrome.storage.local.set({ whitelistNames: names }, () => {
          renderWhitelistTags(names);
          elements.whitelistInput.value = '';
        });
      }
    });
  }

  elements.addWhitelistBtn.addEventListener('click', addWhitelistName);
  elements.whitelistInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addWhitelistName();
  });

  // Whitelist removing
  elements.whitelistTags.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-whitelist')) {
      const index = parseInt(e.target.getAttribute('data-index'), 10);
      chrome.storage.local.get({ whitelistNames: [] }, (res) => {
        const names = res.whitelistNames || [];
        names.splice(index, 1);
        chrome.storage.local.set({ whitelistNames: names }, () => {
          renderWhitelistTags(names);
        });
      });
    }
  });

  // Blacklist adding
  function addBlacklistName() {
    const val = elements.blacklistInput.value.trim();
    if (!val) return;
    chrome.storage.local.get({ blacklistNames: [] }, (res) => {
      let names = res.blacklistNames || [];
      const normalizedNew = val.toLowerCase();
      if (!names.some(n => n.toLowerCase() === normalizedNew)) {
        names.push(val);
        chrome.storage.local.set({ blacklistNames: names }, () => {
          renderBlacklistTags(names);
          elements.blacklistInput.value = '';
        });
      }
    });
  }

  elements.addblacklistBtn.addEventListener('click', addBlacklistName);
  elements.blacklistInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBlacklistName();
  });

  // Blacklist removing
  elements.blacklistTags.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-blacklist')) {
      const index = parseInt(e.target.getAttribute('data-index'), 10);
      chrome.storage.local.get({ blacklistNames: [] }, (res) => {
        const names = res.blacklistNames || [];
        names.splice(index, 1);
        chrome.storage.local.set({ blacklistNames: names }, () => {
          renderBlacklistTags(names);
        });
      });
    }
  });

});
