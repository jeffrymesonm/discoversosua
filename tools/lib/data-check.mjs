/**
 * data-check.mjs — Validates the content modules of src/data/ before the build writes anything.
 *
 * Every entry must have a unique id and at least one source, and every bilingual text in it
 * ({en, es}, at any depth) must have both languages. A source is either a web page
 * ({url: 'https://…'}; a site that only answers on http is listed in HTTP_ONLY) or a non-public origin ({by: 'user'|'internal'}), never both, and always
 * says when it was checked (YYYY-MM-DD). This is how "no invented data" is enforced.
 */

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const ORIGINS = ['user', 'internal'];

/** Sites that do not answer on https, checked by hand: the only ones cited with http. */
const HTTP_ONLY = ['http://www.sosuamuseum.org/'];

/**
 * Problems of one source, if any.
 * @param {unknown} source - A sources[] item.
 * @returns {string|null} Why it is invalid, or null.
 */
function sourceProblem(source) {
  if (!source || typeof source !== 'object') return 'not an object';
  const hasUrl = typeof source.url === 'string';
  const hasBy = typeof source.by === 'string';
  if (hasUrl === hasBy) return 'needs exactly one of url or by';
  if (hasUrl && !/^https:\/\//.test(source.url) && !HTTP_ONLY.some((site) => source.url.startsWith(site))) return 'url must start with https://';
  if (hasBy && !ORIGINS.includes(source.by)) return `by must be one of ${ORIGINS.join(', ')}`;
  if (typeof source.checked !== 'string' || !DATE.test(source.checked)) return 'checked must be YYYY-MM-DD';
  return null;
}

/**
 * Collects bilingual texts that lack a language, anywhere inside a value.
 * @param {unknown} value - Value to walk.
 * @param {string} path - Path of the value, for messages.
 * @param {string[]} out - Collected problems.
 */
function walkTexts(value, path, out) {
  if (Array.isArray(value)) {
    value.forEach((item, i) => walkTexts(item, `${path}[${i}]`, out));
    return;
  }
  if (!value || typeof value !== 'object') return;
  if ('en' in value || 'es' in value) {
    for (const lang of ['en', 'es']) {
      if (typeof value[lang] !== 'string' || value[lang].trim() === '') out.push(`missing ${lang} text at ${path}`);
    }
    return;
  }
  for (const [key, child] of Object.entries(value)) {
    if (key !== 'sources') walkTexts(child, path ? `${path}.${key}` : key, out);
  }
}

/**
 * Validates one collection of entries.
 * @param {string} name - Collection name, used as the message prefix.
 * @param {object[]} entries - Entries with an id, sources and bilingual texts.
 * @returns {string[]} One message per problem; empty when the collection is valid.
 */
export function checkEntries(name, entries) {
  const problems = [];
  const seen = new Set();
  entries.forEach((entry, index) => {
    const id = entry && typeof entry.id === 'string' && entry.id ? entry.id : null;
    const label = id ? `${name}/${id}` : `${name}[${index}]`;
    if (!id) problems.push(`${label}: missing id`);
    else if (seen.has(id)) problems.push(`${label}: duplicate id`);
    else seen.add(id);

    const sources = Array.isArray(entry.sources) ? entry.sources : [];
    if (sources.length === 0) problems.push(`${label}: no sources`);
    sources.forEach((source, i) => {
      const problem = sourceProblem(source);
      if (problem) problems.push(`${label}: source ${i} ${problem}`);
    });

    const texts = [];
    walkTexts(entry, '', texts);
    for (const text of texts) problems.push(`${label}: ${text}`);
  });
  return problems;
}
