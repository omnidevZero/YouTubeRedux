/**
 * Script to generate _locales files and folders
 * Requires node to run
 * Run: node ./scripts/build-locales.js
 * Based off https://developer.chrome.com/docs/extensions/reference/api/i18n
 */
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

const translations = JSON.parse(
	fs.readFileSync(path.join(root, 'translations.json'), 'utf8')
);

const browsers = ['Chrome', 'Firefox'];

// Automatically discover available languages
const languages = [
	...new Set(
		Object.values(translations).flatMap((entry) => Object.keys(entry))
	),
];

for (const language of languages) {
	const messages = {};

	// Default to english if translation not available, combines array into one string
	for (const [key, values] of Object.entries(translations)) {
		const val = values[language] ?? values.en;
		messages[key] = { message: Array.isArray(val) ? val.join('') : val };
	}

	for (const browser of browsers) {
		const directory = path.join(root, browser, '_locales', language);

		fs.mkdirSync(directory, { recursive: true });

		fs.writeFileSync(
			path.join(directory, 'messages.json'),
			JSON.stringify(messages, null, 2) + '\n',
			'utf8'
		);

		console.log(`Generated ${browser}: ${language}`);
	}
}

console.log('All translations generated!');
