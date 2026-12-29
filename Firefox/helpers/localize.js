// Default to chrome if no i18n on current browser
const i18n = globalThis.browser?.i18n ?? chrome.i18n;

async function localize(locale) {
	const browser = globalThis.browser ?? chrome;
	const url = browser.runtime.getURL(`_locales/${locale}/messages.json`);

	const response = await fetch(url);
	const messages = await response.json();

	// HTML items
	document.querySelectorAll('[data-i18n]').forEach((element) => {
		element.textContent = messages[element.dataset.i18n].message;
	});

	// HTML titles
	document.querySelectorAll('[data-i18n-title]').forEach((element) => {
		element.title = messages[element.dataset.i18nTitle].message;
	});

	// HTML text with one link <a> inside
	document.querySelectorAll('[data-i18n-link]').forEach((element) => {
		const message = messages[element.dataset.i18nLink].message;
		const link = element.querySelector('a');

		const [before, after] = message.split('{link}');

		element.replaceChildren(
			document.createTextNode(before),
			link,
			document.createTextNode(after ?? '')
		);
	});

	// HTML aria lables
	document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
		element.setAttribute(
			'aria-label',
			messages[element.dataset.i18nAriaLabel].message
		);
	});

	// CSS items
	document.querySelectorAll('[data-i18n-content]').forEach((element) => {
		element.dataset.content = messages[element.dataset.i18nContent].message;
	});
}

// Not worth it to save language as a setting
document.getElementById('language').addEventListener('change', (event) => {
	localize(event.target.value);
});

localize('en');
