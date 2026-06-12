# Backend: Implement robust wallet challenge verification

Labels: `backend`, `security`, `high-priority`

Replace the temporary signature-length check with proper Stellar-compatible signed challenge verification.

Acceptance criteria: challenge replay is rejected, expired challenges fail, valid signatures pass, and tests cover each case.
