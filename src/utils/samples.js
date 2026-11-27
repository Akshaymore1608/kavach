/**
 * Realistic Multi-Domain Indian FinTech, Healthcare & Cloud Samples
 * Built specifically to test PII detection, Luhn false-positive resilience,
 * and deterministic cross-line pseudonymization.
 */

export const SAMPLE_DATA = {
  fintech: {
    id: 'fintech',
    title: 'Indian FinTech & Refund Queue (Luhn Trap)',
    description: 'Recurring user emails, PAN, Aadhaar, valid Visa test card, and non-card 16-digit Txn ID.',
    content: `[2026-11-27T08:14:02.114Z] [GATEWAY-INGRESS] Received payment refund request for Order #ORD-882190
Customer: priya.sharma@payfast.in | Contact: +91 98765 43210
KYC Records: PAN: ABCDE1234F | Aadhaar: 5412 8765 4321
Billing IP: 103.21.58.192 (Public Mumbai) | Gateway Node: 10.14.2.88

[2026-11-27T08:14:03.491Z] [DISPUTE-ENGINE] Customer priya.sharma@payfast.in initiated chargeback dispute.
Card Account Charged: 4532 0150 1234 5671 (Visa Classic - Verified Luhn Checksum: 50 mod 10 = 0)
Bank Reference Identifier: TXN-9876543210123456 (16-Digit Transaction Sequence - Non-Card)
Merchant Settlement Account: settlement.ops@razorsecure.co.in

[2026-11-27T08:14:05.820Z] [SETTLEMENT-HOOK] Automated webhook to partner bank:
"Refund of INR 14,500 approved for customer priya.sharma@payfast.in (PAN: ABCDE1234F).
Original Transaction Sequence TXN-9876543210123456 will be reversed to card 4532-0150-1234-5671 within 2-3 business days.
SMS alert dispatched to +91 98765 43210."

[2026-11-27T08:14:07.102Z] [AUDIT] Secondary supervisor arjun.mehta@finpay.org logged approval token AUTH_TOKEN_89fae0192bd8874130ca99fe from IP 192.168.1.105.`
  },

  clinic: {
    id: 'clinic',
    title: 'Apollo Telehealth & Patient Intake',
    description: 'Hospital patient discharge summary, Aadhaar UID, doctor consultation notes, mobile numbers.',
    content: `PATIENT DISCHARGE & TELEMEDICINE SUMMARY
Apollo Multi-Specialty Clinic — New Delhi Hub
Generated: 2026-11-27 10:45 IST

Patient Name: Rajesh V. Kulkarni
National Identity (Aadhaar): 8923 4410 7621
Income Tax PAN: BLAPK7782M
Primary Mobile: +91-9823019821
Emergency Alternate: 9819234812
Email: rajesh.kulkarni@gmail.com
Residential Address: Flat 402, Lotus Tower, Baner, Pune 411045
Local Clinic Gateway: 192.168.20.14 | External Sync IP: 49.36.128.5

Consulting Physician: Dr. Neha Sen (neha.sen@apolloclinic.org)
Diagnosis: Type 2 Diabetes Mellitus Management
Prescription: Metformin 500mg BD, Glimepiride 1mg OD.
Follow-up telemedicine tele-consult scheduled with rajesh.kulkarni@gmail.com on Dec 10 via SMS to +91-9823019821.`
  },

  devops: {
    id: 'devops',
    title: 'Cloudflare / AWS Access Gateway Dump',
    description: 'DevOps server access logs, AWS root keys, client IPs, and auth tokens.',
    content: `198.51.100.42 - - [27/Nov/2026:04:12:08 +0000] "POST /api/v1/auth/exchange HTTP/1.1" 200 1420 "https://console.cloudcorp.io" "Mozilla/5.0"
Host: api.cloudcorp.io
Client-IP: 198.51.100.42
Internal-Router: 172.16.254.1
Auth-Header: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.s81923kjsad98123.90123
AWS-Credentials-Dump: AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
Audit-Notify: devops-alerts@cloudcorp.io, ciso-office@cloudcorp.io
Support-Hotline: +91 99887 76655 (Ops On-Call)`
  }
};
