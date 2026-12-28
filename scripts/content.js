/**
 * WA Privacy Shield - Content Script
 * Resilient DOM Observer for WhatsApp Web with Composable Blur, Whitelist, and Blacklist Modes
 */

(function() {
  'use strict';

  const SELECTORS = {
    chatListItems: '#pane-side [role="listitem"], #pane-side [role="row"], [data-testid="cell-frame-container"], [data-testid="chat-list-item"]',
    chatTitle: 'span[title][dir="auto"], span[title], [data-testid="cell-frame-title"] span',
    messagePreviews: '[data-testid="last-msg-status"], [data-testid="chat-meta"] span, span[dir="ltr"]',
    contactNames: '[data-testid="cell-frame-title"] span, [data-testid="conversation-info-header-chat-title"] span, header span[dir="auto"]',
    profilePics: 'img[src*="whatsapp.net"], [data-testid="default-user"]',
    mediaThumbnails: 'img[src*="blob:"], video, [data-testid="media-viewer"], img[alt*="Sticker"], [data-testid="sticker"]'
  };

  let settings = {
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

  function updateRootClasses() {
    const root = document.documentElement;
    const body = document.body;
    const targets = [root, body].filter(Boolean);

    targets.forEach(el => {
      if (settings.shieldActive) {
        el.classList.add('wa-shield-active');
      } else {
        el.classList.remove('wa-shield-active');
      }

      if (settings.blurMode) {
        el.classList.add('wa-blur-mode');
      } else {
        el.classList.remove('wa-blur-mode');
      }

      if (settings.hideNonWhitelisted) {
        el.classList.add('wa-hide-mode');
      } else {
        el.classList.remove('wa-hide-mode');
      }

      if (settings.blacklistMode) {
        el.classList.add('wa-blacklist-mode');
      } else {
        el.classList.remove('wa-blacklist-mode');
      }

      if (settings.hoverReveal) {
        el.classList.add('wa-hover-reveal');
      } else {
        el.classList.remove('wa-hover-reveal');
      }
    });
  }

  function applyPrivacyTags() {
    if (!settings.shieldActive) return;

    // 1. Chat List Items & Whitelist / Blacklist check with case-insensitive substring matching
    const chatItems = document.querySelectorAll(SELECTORS.chatListItems);
    chatItems.forEach(item => {
      const titleEl = item.querySelector(SELECTORS.chatTitle);
      const chatName = titleEl ? titleEl.textContent.trim().toLowerCase() : '';
      
      const whitelistedList = (settings.whitelistNames || []).map(w => w.trim().toLowerCase()).filter(Boolean);
      const blacklistedList = (settings.blacklistNames || []).map(b => b.trim().toLowerCase()).filter(Boolean);

      let isWhitelisted = false;
      let isBlacklisted = false;

      if (whitelistedList.length > 0) {
        isWhitelisted = whitelistedList.some(w => chatName.includes(w));
      }

      if (blacklistedList.length > 0) {
        isBlacklisted = blacklistedList.some(b => chatName.includes(b));
      }

      // Precedence rule: Whitelist wins over Blacklist if both match
      if (isWhitelisted) {
        isBlacklisted = false;
      }

      item.dataset.waWhitelisted = isWhitelisted ? "true" : "false";
      item.dataset.waBlacklisted = isBlacklisted ? "true" : "false";

      // If blacklist mode is active and this row is blacklisted, add specific class for sidebar filtering/blurring
      if (settings.blacklistMode && isBlacklisted) {
        item.classList.add('wa-privacy-blacklisted-item');
      } else {
        item.classList.remove('wa-privacy-blacklisted-item');
      }
    });

    // 2. Messages (including quoted replies)
    if (settings.blurMessages) {
      const messages = document.querySelectorAll(SELECTORS.messagePreviews);
      messages.forEach(el => {
        if (!el.closest('header') && !el.closest('[data-testid="cell-frame-title"]')) {
          el.classList.add('wa-privacy-blur-msg');
        }
      });
    } else {
      document.querySelectorAll('.wa-privacy-blur-msg').forEach(el => el.classList.remove('wa-privacy-blur-msg'));
    }

    // 3. Contacts
    if (settings.blurContacts) {
      const contacts = document.querySelectorAll(SELECTORS.contactNames);
      contacts.forEach(el => el.classList.add('wa-privacy-blur-contact'));

      const pics = document.querySelectorAll(SELECTORS.profilePics);
      pics.forEach(el => el.classList.add('wa-privacy-blur-contact'));
    } else {
      document.querySelectorAll('.wa-privacy-blur-contact').forEach(el => el.classList.remove('wa-privacy-blur-contact'));
    }

    // 4. Media
    if (settings.blurMedia) {
      const media = document.querySelectorAll(SELECTORS.mediaThumbnails);
      media.forEach(el => el.classList.add('wa-privacy-blur-media'));
    } else {
      document.querySelectorAll('.wa-privacy-blur-media').forEach(el => el.classList.remove('wa-privacy-blur-media'));
    }
  }

  // Load initial settings
  chrome.storage.local.get(settings, (items) => {
    settings = items;
    updateRootClasses();
    applyPrivacyTags();
  });

  // Listen for changes from popup or background
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local') {
      for (let key in changes) {
        if (settings.hasOwnProperty(key)) {
          settings[key] = changes[key].newValue;
        }
      }
      updateRootClasses();
      applyPrivacyTags();
    }
  });

  // MutationObserver for dynamic React DOM updates
  const observer = new MutationObserver(() => {
    if (settings.shieldActive) {
      applyPrivacyTags();
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });

  // Periodic fallback scan
  setInterval(() => {
    if (settings.shieldActive) {
      applyPrivacyTags();
    }
  }, 1000);

})();
