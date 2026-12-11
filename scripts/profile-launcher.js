/*
 * SPDX-FileCopyrightText: 2026 Ben O’Hanlon
 * SPDX-License-Identifier: MIT
 */
const prompt = document.getElementById('prompt');
const basePrompt = Array.from(prompt.childNodes, node => node.cloneNode(true));
let promptText = prompt.textContent.trim();
const status = document.getElementById('copy-status');
const reset = document.getElementById('reset-prompt');
const launchers = [
  ['chatgpt', 'https://chatgpt.com/'],
  ['claude', 'https://claude.ai/new']
];

function updateLaunchers() {
  promptText = Array.from(prompt.children, block => block.textContent.trim()).join('\n\n');
  for (const [id, destination] of launchers) {
    const url = new URL(destination);
    url.searchParams.set('q', promptText);
    document.getElementById(id).href = url.href;
  }
}
updateLaunchers();

function restorePrompt() {
  prompt.replaceChildren(...basePrompt.map(node => node.cloneNode(true)));
  reset.hidden = true;
  updateLaunchers();
}

for (const button of document.querySelectorAll('[data-ai-question]')) {
  button.addEventListener('click', () => {
    restorePrompt();
    const guide = document.createElement('p');
    const guideLink = document.createElement('a');
    guideLink.href = 'https://benohanlon.md/agent-quickstart.md';
    guideLink.textContent = guideLink.href;
    guide.append('Read ', guideLink, '.');
    const question = document.createElement('p');
    question.textContent = 'My question: ' + button.dataset.aiQuestion;
    const source = document.createElement('p');
    const link = document.createElement('a');
    link.href = button.dataset.aiSource;
    link.textContent = button.dataset.aiSource;
    source.append('Start with this source: ', link);
    prompt.replaceChildren(guide, question, source);
    reset.hidden = false;
    updateLaunchers();
    status.textContent = '';
    document.getElementById('prompt-heading').focus({ preventScroll: true });
    prompt.closest('.profile-prompt').scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  button.hidden = false;
}
for (const link of document.querySelectorAll('[data-question-fallback]')) link.hidden = true;
const help = document.querySelector('[data-explore-help]');
if (help) help.textContent = 'Choose a starting point to prepare your prompt above. Then copy it into your AI or open a new chat. You can change direction whenever you like.';
reset.addEventListener('click', () => {
  restorePrompt();
  status.textContent = '';
  document.getElementById('prompt-heading').focus({preventScroll:true});
});

async function copyWithStatus(text, output, message, fallback) {
  try {
    await navigator.clipboard.writeText(text);
    window.captureSiteEvent?.('prompt_copy');
    output.textContent = message;
  } catch {
    output.textContent = fallback;
  }
}

const copy = document.getElementById('copy');
const copyFallback = 'Select the prompt to copy it.';
copy.addEventListener('click', () =>
  copyWithStatus(promptText, status, 'Copied. Paste it into your chat.', copyFallback));
document.getElementById('gemini').addEventListener('click', () =>
  copyWithStatus(promptText, status, 'Copied. Paste it into Gemini.', copyFallback));
copy.hidden = false;
document.getElementById('prompt-openers').hidden = false;

document.querySelector('.agent-instructions-jump')?.addEventListener('click', () => {
  document.getElementById('agent-instructions').open = true;
});

function openLinkedSection() {
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); }
  catch { return; }
  const target = document.getElementById(id);
  const section = target?.closest('details');
  if (section) section.open = true;
}
openLinkedSection();
window.addEventListener('hashchange', openLinkedSection);

const chooserToggle = document.querySelector('.prompt-chooser-toggle');
const chooserPanel = document.getElementById('explore');
document.querySelector('.prompt-fallback').hidden = true;
chooserToggle.hidden = false;
function showPromptChoices(open) {
  if (open && !chooserPanel.open) chooserPanel.showModal();
  else if (!open && chooserPanel.open) chooserPanel.close();
  chooserToggle.setAttribute('aria-expanded', String(open));
}
chooserToggle.addEventListener('click', () => showPromptChoices(!chooserPanel.open));
chooserPanel.addEventListener('close', () => chooserToggle.setAttribute('aria-expanded', 'false'));
chooserPanel.querySelector('[data-close-prompts]').addEventListener('click', () => showPromptChoices(false));
if (location.hash === '#explore') showPromptChoices(true);
window.addEventListener('hashchange', () => { if (location.hash === '#explore') showPromptChoices(true); });
for (const question of chooserPanel.querySelectorAll('[data-ai-question]')) {
  question.addEventListener('click', () => {
    showPromptChoices(false);
    document.getElementById('prompt-heading').focus({preventScroll:true});
  });
}

for (const link of document.querySelectorAll('a[href="#explore"]')) {
  link.addEventListener('click', event => { event.preventDefault(); showPromptChoices(true); });
}
