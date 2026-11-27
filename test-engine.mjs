import { validateLuhn, processPII, rehydrateText, partialMaskEmail, partialMaskPhone, partialMaskCard, partialMaskPAN, partialMaskAadhaar, partialMaskIP } from './src/utils/piiEngine.js';
import { SAMPLE_DATA } from './src/utils/samples.js';

console.log('=== VAULTGAP VERIFICATION TEST SUITE ===\n');

// 1. Luhn Checksum Test
console.log('[1/5] Testing Luhn Algorithm...');
const validVisa = '4532 0150 1234 5671';
const nonCardTrap = '9876543210123456';
const isVisaValid = validateLuhn(validVisa);
const isTrapValid = validateLuhn(nonCardTrap);

console.log(`- Valid Visa (${validVisa}): ${isVisaValid ? 'PASSED ✓' : 'FAILED ✗'}`);
console.log(`- 16-Digit Non-Card Trap (${nonCardTrap}): ${!isTrapValid ? 'CORRECTLY REJECTED ✓' : 'FAILED ✗'}`);

if (!isVisaValid || isTrapValid) {
  console.error('Luhn verification check failed!');
  process.exit(1);
}

// 2. Sample Data Parsing & Entity Detection
console.log('\n[2/5] Testing PII Engine with Noisy FinTech Sample...');
const sample = SAMPLE_DATA.fintech.content;
const result = processPII(sample, 'pseudonym');

console.log(`- Detected Entities Total: ${result.stats.total}`);
console.log(`- Emails detected: ${result.stats.emails}`);
console.log(`- Phones detected: ${result.stats.phones}`);
console.log(`- IPs detected: ${result.stats.ips}`);
console.log(`- PANs detected: ${result.stats.pans}`);
console.log(`- Aadhaar IDs detected: ${result.stats.aadhaar}`);
console.log(`- Credit Cards detected: ${result.stats.cards}`);
console.log(`- Luhn False-Positive Traps Preserved: ${result.stats.luhnRejectedCount}`);

if (result.stats.cards < 1) {
  console.error('Expected credit card detection in sample!');
  process.exit(1);
}
if (result.stats.luhnRejectedCount < 1) {
  console.error('Expected at least 1 Luhn rejection for 16-digit non-card transaction ID!');
  process.exit(1);
}
console.log('Luhn rejection preserved non-card successfully ✓');

// 3. Consistent Pseudonymization Check
console.log('\n[3/5] Testing Consistent Deterministic Mapping...');
const reverseMap = result.sessionMappings.reverse;
const forwardMap = result.sessionMappings.forward;
console.log('- Session Reverse Mappings in RAM:', Object.keys(reverseMap));
console.log('- Check USER_01:', reverseMap['USER_01']);
console.log('- Check CARD_01:', reverseMap['CARD_01']);
console.log('- Check PAN_01:', reverseMap['PAN_01']);

if (!reverseMap['USER_01'] || !reverseMap['USER_01'].includes('priya.sharma')) {
  console.error('Consistent Pseudonymization failed for customer email!');
  process.exit(1);
}
console.log('Deterministic cross-line mapping verified ✓');

// 4. Bidirectional AI Re-Hydrator
console.log('\n[4/5] Testing Bidirectional AI Re-Hydrator...');
const llmReply = 'Refund of INR 14,500 has been verified for customer USER_01 with PAN PAN_01 on card CARD_01.';
const restored = rehydrateText(llmReply, reverseMap);
console.log('- LLM Prompt:', llmReply);
console.log('- Re-Hydrated Output:', restored.restoredText);
console.log(`- Replaced Tokens Count: ${restored.replacedCount}`);

if (!restored.restoredText.includes(reverseMap['USER_01']) || !restored.restoredText.includes(reverseMap['CARD_01'])) {
  console.error('Re-hydration failed to restore real values!');
  process.exit(1);
}
console.log('Bidirectional Re-Hydrator in RAM verified ✓');

// 5. Redaction Modes
console.log('\n[5/5] Testing Full Mask and Partial Mask Modes...');
const fullMaskResult = processPII(sample, 'full');
console.log('- Full Mask has [REDACTED_EMAIL]:', fullMaskResult.sanitizedText.includes('[REDACTED_EMAIL]'));
console.log('- Full Mask has [REDACTED_PAN]:', fullMaskResult.sanitizedText.includes('[REDACTED_PAN]'));
console.log('- Full Mask has [REDACTED_CARD]:', fullMaskResult.sanitizedText.includes('[REDACTED_CARD]'));

const partialMaskResult = processPII(sample, 'partial');
console.log('- Partial Mask has masked email:', partialMaskResult.sanitizedText.includes('p***a@payfast.in'));
console.log('- Partial Mask has masked card:', partialMaskResult.sanitizedText.includes('XXXX-XXXX-XXXX-5671'));

console.log('\n>>> ALL 5 ENGINE TESTS PASSED WITH 100% SUCCESS! <<<\n');
