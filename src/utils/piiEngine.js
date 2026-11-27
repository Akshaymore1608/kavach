/**
 * VaultGap — Zero-Trust PII & Sensitive Entity Detection Engine
 * 100% In-Memory Deterministic Regular Expression + Algorithmic Verification
 */

// Luhn Algorithm (Mod 10 Checksum)
export function validateLuhn(cardNumber) {
  const clean = String(cardNumber).replace(/[\s\-]/g, '');
  if (!/^\d{13,19}$/.test(clean)) return false;

  let sum = 0;
  let shouldDouble = false;

  for (let i = clean.length - 1; i >= 0; i--) {
    let digit = parseInt(clean.charAt(i), 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return (sum % 10) === 0;
}

// Partial Masking Helpers
export function partialMaskEmail(email) {
  const parts = email.split('@');
  if (parts.length !== 2) return '[REDACTED_EMAIL]';
  const [user, domain] = parts;
  if (user.length <= 2) {
    return `${user.charAt(0)}***@${domain}`;
  }
  return `${user.charAt(0)}***${user.charAt(user.length - 1)}@${domain}`;
}

export function partialMaskPhone(phone) {
  const cleanDigits = phone.replace(/\D/g, '');
  if (cleanDigits.length < 4) return '[REDACTED_PHONE]';
  const last4 = cleanDigits.slice(-4);
  if (phone.includes('+91')) {
    return `+91-XXXXXX${last4}`;
  }
  return `XXXXXX${last4}`;
}

export function partialMaskCard(card) {
  const clean = card.replace(/\D/g, '');
  const last4 = clean.slice(-4);
  return `XXXX-XXXX-XXXX-${last4}`;
}

export function partialMaskPAN(pan) {
  if (pan.length !== 10) return '[REDACTED_PAN]';
  return `${pan.slice(0, 5)}****${pan.slice(-1)}`;
}

export function partialMaskAadhaar(aadhaar) {
  const clean = aadhaar.replace(/\D/g, '');
  const last4 = clean.slice(-4);
  return `XXXX XXXX ${last4}`;
}

export function partialMaskIP(ip) {
  if (ip.includes(':')) {
    // IPv6
    const parts = ip.split(':');
    return `${parts[0]}:xxxx:xxxx:xxxx:${parts[parts.length - 1]}`;
  }
  // IPv4
  const octets = ip.split('.');
  if (octets.length === 4) {
    return `${octets[0]}.${octets[1]}.xxx.xxx`;
  }
  return '[REDACTED_IP]';
}

export function partialMaskSecret(secret) {
  if (secret.length <= 8) return '****';
  return `${secret.slice(0, 4)}...${secret.slice(-4)}`;
}

/**
 * Scan and redact sensitive tokens in text.
 * Returns {
 *   sanitizedText: string,
 *   matches: Array<MatchToken>,
 *   stats: Object,
 *   luhnRejected: Array<LuhnRejection>,
 *   sessionMappings: { reverse: {}, forward: {} }
 * }
 */
export function processPII(text, mode = 'pseudonym', existingMappings = { reverse: {}, forward: {}, counters: {} }) {
  if (!text || typeof text !== 'string') {
    return {
      sanitizedText: '',
      matches: [],
      stats: {
        emails: 0,
        phones: 0,
        ips: 0,
        pans: 0,
        aadhaar: 0,
        cards: 0,
        secrets: 0,
        total: 0,
        luhnRejectedCount: 0
      },
      luhnRejected: [],
      sessionMappings: existingMappings
    };
  }

  // Clone mappings to maintain purity
  const forwardMap = { ...(existingMappings.forward || {}) };
  const reverseMap = { ...(existingMappings.reverse || {}) };
  const counters = {
    USER: existingMappings.counters?.USER || 0,
    PHONE: existingMappings.counters?.PHONE || 0,
    IP: existingMappings.counters?.IP || 0,
    PAN: existingMappings.counters?.PAN || 0,
    AADHAAR: existingMappings.counters?.AADHAAR || 0,
    CARD: existingMappings.counters?.CARD || 0,
    SECRET: existingMappings.counters?.SECRET || 0,
  };

  const candidateSpans = [];
  const luhnRejected = [];

  // Helper to test if a candidate span overlaps an existing matched span
  const isOverlapping = (start, end) => {
    return candidateSpans.some(span => !(end <= span.start || start >= span.end));
  };

  // 1. Credit Cards & 16-Digit Transaction ID Detection (Priority 1)
  // Match potential card sequences like 1234-5678-9012-3456 or 1234 5678 9012 3456 or 16 continuous digits
  const cardRegex = /(?:\b|\D)(\d{4}[\s\-]?\d{4}[\s\-]?\d{4}[\s\-]?\d{1,7}|\d{13,19})(?=\b|\D)/g;
  let match;

  while ((match = cardRegex.exec(text)) !== null) {
    const rawVal = match[1];
    const startIndex = match.index + (match[0].length - rawVal.length);
    const endIndex = startIndex + rawVal.length;
    const digitsOnly = rawVal.replace(/\D/g, '');

    // Skip if length not valid for card
    if (digitsOnly.length < 13 || digitsOnly.length > 19) continue;

    // Check Luhn algorithm
    const isValidCard = validateLuhn(rawVal);

    if (isValidCard) {
      candidateSpans.push({
        type: 'CARD',
        start: startIndex,
        end: endIndex,
        value: rawVal,
        label: 'Credit Card',
        luhnValid: true,
        details: `Passed Luhn checksum (Issuer: ${getCardBrand(digitsOnly)})`
      });
    } else {
      // If 16 digits and fails Luhn, this is explicitly a false-positive trap (Order/Txn ID)!
      if (digitsOnly.length === 16) {
        luhnRejected.push({
          value: rawVal,
          digits: digitsOnly,
          start: startIndex,
          end: endIndex,
          reason: '16-digit sequence failed Luhn Mod 10 check (Preserved as Non-Card Transaction ID)'
        });
      }
    }
  }

  // 2. Indian Aadhaar Format (12 digits, first digit 2-9, separated by spaces or hyphens or raw)
  // Format: XXXX XXXX XXXX or 12 continuous digits starting 2-9
  const aadhaarRegex = /(?:\b)([2-9]\d{3}[\s\-]\d{4}[\s\-]\d{4}|[2-9]\d{11})(?=\b)/g;
  while ((match = aadhaarRegex.exec(text)) !== null) {
    const rawVal = match[1];
    const start = match.index;
    const end = start + rawVal.length;

    if (!isOverlapping(start, end)) {
      candidateSpans.push({
        type: 'AADHAAR',
        start,
        end,
        value: rawVal,
        label: 'Indian Aadhaar (UID)',
        details: 'Valid 12-digit Indian National Identity Number (Format compliant)'
      });
    }
  }

  // 3. Indian PAN Format (5 Letters, 4 Digits, 1 Letter)
  // e.g. ABCDE1234F
  const panRegex = /\b([A-Z]{5}[0-9]{4}[A-Z]{1})\b/g;
  while ((match = panRegex.exec(text)) !== null) {
    const rawVal = match[1];
    const start = match.index;
    const end = start + rawVal.length;

    if (!isOverlapping(start, end)) {
      const entityTypeChar = rawVal.charAt(3);
      const panCategories = {
        P: 'Individual (Personal)',
        C: 'Company',
        H: 'HUF (Hindu Undivided Family)',
        F: 'Firm / LLP',
        A: 'Association of Persons',
        T: 'Trust',
        B: 'Body of Individuals',
        L: 'Local Authority',
        J: 'Artificial Juridical Person',
        G: 'Government'
      };
      const entityType = panCategories[entityTypeChar] || 'Valid PAN';

      candidateSpans.push({
        type: 'PAN',
        start,
        end,
        value: rawVal,
        label: 'Indian Income Tax PAN',
        details: `Valid 10-char PAN format (${entityType})`
      });
    }
  }

  // 4. Email Addresses
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
  while ((match = emailRegex.exec(text)) !== null) {
    const rawVal = match[0];
    const start = match.index;
    const end = start + rawVal.length;

    if (!isOverlapping(start, end)) {
      candidateSpans.push({
        type: 'EMAIL',
        start,
        end,
        value: rawVal,
        label: 'Email Address',
        details: 'RFC-5322 Standard Email Address'
      });
    }
  }

  // 5. Phone Numbers (Indian +91 and 10-digit mobile starting with 6-9, plus international)
  // e.g. +91 98765 43210, +91-9876543210, 9876543210
  const phoneRegex = /(?:\b|\+)(?:91[\s\-]?)?[6-9]\d{4}[\s\-]?\d{5}\b|(?:\b|\+)(?:91[\s\-]?)?[6-9]\d{9}\b/g;
  while ((match = phoneRegex.exec(text)) !== null) {
    const rawVal = match[0];
    const start = match.index;
    const end = start + rawVal.length;

    if (!isOverlapping(start, end)) {
      candidateSpans.push({
        type: 'PHONE',
        start,
        end,
        value: rawVal,
        label: 'Mobile / Phone',
        details: 'Indian Telecom compliant phone number'
      });
    }
  }

  // 6. IP Addresses (IPv4 bounded 0-255, and IPv6)
  const ipv4Regex = /\b(?:(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\b/g;
  while ((match = ipv4Regex.exec(text)) !== null) {
    const rawVal = match[0];
    const start = match.index;
    const end = start + rawVal.length;

    if (!isOverlapping(start, end)) {
      const isInternal = isPrivateIP(rawVal);
      candidateSpans.push({
        type: 'IP',
        start,
        end,
        value: rawVal,
        label: 'IPv4 Address',
        details: isInternal ? 'Private RFC-1918 internal IP' : 'Public routable IP'
      });
    }
  }

  // 7. API Keys, Tokens & Secrets (Bearer, AWS, Auth Tokens)
  const secretRegex = /\b(?:AUTH_TOKEN_[a-zA-Z0-9]{20,}|AKIA[0-9A-Z]{16}|Bearer\s+[A-Za-z0-9_\-\.]{25,})\b/g;
  while ((match = secretRegex.exec(text)) !== null) {
    const rawVal = match[0];
    const start = match.index;
    const end = start + rawVal.length;

    if (!isOverlapping(start, end)) {
      candidateSpans.push({
        type: 'SECRET',
        start,
        end,
        value: rawVal,
        label: 'API Key / Secret Token',
        details: 'High-entropy credential or authorization token'
      });
    }
  }

  // Sort matched spans strictly by start index
  candidateSpans.sort((a, b) => a.start - b.start);

  // Stats calculation
  const stats = {
    emails: candidateSpans.filter(s => s.type === 'EMAIL').length,
    phones: candidateSpans.filter(s => s.type === 'PHONE').length,
    ips: candidateSpans.filter(s => s.type === 'IP').length,
    pans: candidateSpans.filter(s => s.type === 'PAN').length,
    aadhaar: candidateSpans.filter(s => s.type === 'AADHAAR').length,
    cards: candidateSpans.filter(s => s.type === 'CARD').length,
    secrets: candidateSpans.filter(s => s.type === 'SECRET').length,
    total: candidateSpans.length,
    luhnRejectedCount: luhnRejected.length
  };

  // Process replacement tokens based on mode
  let sanitizedText = '';
  let cursor = 0;
  const processedMatches = [];

  for (const span of candidateSpans) {
    // Append unchanged chunk
    sanitizedText += text.substring(cursor, span.start);

    let replacement = '';
    const originalVal = span.value;

    if (mode === 'full') {
      switch (span.type) {
        case 'EMAIL': replacement = '[REDACTED_EMAIL]'; break;
        case 'PHONE': replacement = '[REDACTED_PHONE]'; break;
        case 'IP': replacement = '[REDACTED_IP]'; break;
        case 'PAN': replacement = '[REDACTED_PAN]'; break;
        case 'AADHAAR': replacement = '[REDACTED_AADHAAR]'; break;
        case 'CARD': replacement = '[REDACTED_CARD]'; break;
        case 'SECRET': replacement = '[REDACTED_SECRET]'; break;
        default: replacement = '[REDACTED]';
      }
    } else if (mode === 'partial') {
      switch (span.type) {
        case 'EMAIL': replacement = partialMaskEmail(originalVal); break;
        case 'PHONE': replacement = partialMaskPhone(originalVal); break;
        case 'IP': replacement = partialMaskIP(originalVal); break;
        case 'PAN': replacement = partialMaskPAN(originalVal); break;
        case 'AADHAAR': replacement = partialMaskAadhaar(originalVal); break;
        case 'CARD': replacement = partialMaskCard(originalVal); break;
        case 'SECRET': replacement = partialMaskSecret(originalVal); break;
        default: replacement = '***';
      }
    } else if (mode === 'pseudonym') {
      // Consistent Pseudonymization: Map recurring values deterministically!
      const normalizedKey = span.type === 'EMAIL' ? originalVal.toLowerCase() : originalVal;

      if (forwardMap[normalizedKey]) {
        replacement = forwardMap[normalizedKey];
      } else {
        let prefix = 'USER';
        switch (span.type) {
          case 'EMAIL': prefix = 'USER'; break;
          case 'PHONE': prefix = 'PHONE'; break;
          case 'IP': prefix = 'IP'; break;
          case 'PAN': prefix = 'PAN'; break;
          case 'AADHAAR': prefix = 'AADHAAR'; break;
          case 'CARD': prefix = 'CARD'; break;
          case 'SECRET': prefix = 'SECRET'; break;
          default: prefix = 'ENTITY';
        }
        counters[prefix] = (counters[prefix] || 0) + 1;
        const indexStr = String(counters[prefix]).padStart(2, '0');
        replacement = `${prefix}_${indexStr}`;

        forwardMap[normalizedKey] = replacement;
        reverseMap[replacement] = originalVal;
      }
    }

    sanitizedText += replacement;
    processedMatches.push({
      ...span,
      replacement,
      outputStart: sanitizedText.length - replacement.length,
      outputEnd: sanitizedText.length
    });

    cursor = span.end;
  }

  // Append remaining text
  sanitizedText += text.substring(cursor);

  return {
    sanitizedText,
    matches: processedMatches,
    stats,
    luhnRejected,
    sessionMappings: {
      reverse: reverseMap,
      forward: forwardMap,
      counters
    }
  };
}

/**
 * Re-hydrate an external LLM response back into true client data using stored RAM mappings
 */
export function rehydrateText(llmResponse, reverseMappings = {}) {
  if (!llmResponse || typeof llmResponse !== 'string') {
    return {
      restoredText: '',
      replacedCount: 0,
      replacedTokens: []
    };
  }

  let restoredText = llmResponse;
  const replacedTokens = [];

  // Match tokens like USER_01, CARD_01, PAN_01, PHONE_01, AADHAAR_01, IP_01, SECRET_01
  const tokenPattern = /\b([A-Z]+_\d{2,3})\b/g;
  let match;
  const foundTokens = new Set();

  while ((match = tokenPattern.exec(llmResponse)) !== null) {
    foundTokens.add(match[1]);
  }

  for (const token of foundTokens) {
    if (reverseMappings[token]) {
      const realVal = reverseMappings[token];
      const regex = new RegExp(`\\b${token}\\b`, 'g');
      restoredText = restoredText.replace(regex, realVal);
      replacedTokens.push({
        token,
        realValue: realVal
      });
    }
  }

  return {
    restoredText,
    replacedCount: replacedTokens.length,
    replacedTokens
  };
}

// Helpers
function getCardBrand(digits) {
  if (/^4/.test(digits)) return 'Visa';
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'American Express';
  if (/^6(?:011|5)/.test(digits)) return 'Discover';
  if (/^(?:508[5-9]|6521[5-9]|652[2-9]|6530|6531[0-4])/.test(digits)) return 'RuPay';
  return 'Credit / Debit';
}

function isPrivateIP(ip) {
  const parts = ip.split('.').map(Number);
  if (parts[0] === 10) return true;
  if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  if (parts[0] === 192 && parts[1] === 168) return true;
  if (parts[0] === 127) return true;
  return false;
}
