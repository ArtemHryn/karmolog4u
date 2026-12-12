const shortWords = {
  uk: ['а', 'й', 'і', 'з', 'із', 'зі', 'у', 'в', 'на', 'до', 'за', 'по', 'не', 'що', 'та', 'як', 'від', 'над', 'під', 'для', 'при', 'без', 'об', 'о'],
  ru: ['а', 'и', 'но', 'в', 'во', 'на', 'за', 'по', 'к', 'ко', 'с', 'со', 'у', 'о', 'об', 'от', 'до', 'из', 'не', 'что', 'как', 'для', 'при', 'без', 'над', 'под', 'же', 'ли', 'бы'],
};

export function typografText(value, locale) {
  if (typeof value !== 'string') return value;

  let text = value.replace(/\s-\s/g, '\u2014 ');
  text = text.replace(/[\u00ab\u00bb\u201c\u201d\u201e\u201f]/g, '"');

  const words = shortWords[locale] ?? shortWords.uk;
  const alternatives = words.sort((a, b) => b.length - a.length).join('|');
  const shortWordPattern = new RegExp(`(^|[\\s([{])(${alternatives})[ \\t]+(?=[\\p{L}\\d])`, 'giu');
  text = text.replace(shortWordPattern, '$1$2\u00a0');

  return text.replace(/(^|[^\p{L}])т\.\s*д\./giu, '$1т.\u00a0д.');
}

export function typografMessages(value, locale) {
  if (typeof value === 'string') return typografText(value, locale);
  if (Array.isArray(value)) return value.map(item => typografMessages(item, locale));
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, typografMessages(item, locale)])
    );
  }
  return value;
}
