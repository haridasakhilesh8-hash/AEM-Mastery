export function getSearchTokens(query: string) {
  return [...new Set(query.toLowerCase().trim().split(/\s+/).filter(Boolean))];
}

export function normalizeSearchText(text: string) {
  return text.toLowerCase();
}

export function textMatchesTokens(text: string, tokens: string[]) {
  if (!tokens.length) {
    return true;
  }

  const normalizedText = normalizeSearchText(text);
  return tokens.every((token) => normalizedText.includes(token));
}

export function textIncludesAnyToken(text: string, tokens: string[]) {
  if (!tokens.length) {
    return false;
  }

  const normalizedText = normalizeSearchText(text);
  return tokens.some((token) => normalizedText.includes(token));
}

export function getHighlightParts(text: string, tokens: string[]) {
  if (!tokens.length) {
    return [{ text, match: false }];
  }

  const escapedTokens = [...new Set(tokens)]
    .sort((left, right) => right.length - left.length)
    .map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

  if (!escapedTokens.length) {
    return [{ text, match: false }];
  }

  const regex = new RegExp(`(${escapedTokens.join("|")})`, "gi");
  const segments = text.split(regex);

  return segments
    .filter(Boolean)
    .map((segment) => ({ text: segment, match: textIncludesAnyToken(segment, tokens) }));
}
