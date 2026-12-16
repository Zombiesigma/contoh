# Security Specification — Yugis & Yunita RSVP Firestore Rules

## Scope
Only the `/rsvps/{rsvpId}` collection exists in Firestore. All other wedding invitation content (names, dates, photos, story, bank accounts, music) is static client-side configuration and never touches Firestore. No PII (email, phone, address, IP) is stored.

## Data Invariants
1. **Default Deny**: Every path outside `/rsvps/{rsvpId}` is denied for both read and write.
2. **Exact Keys**: Incoming RSVP documents on `create` MUST have strictly `['name', 'status', 'guests', 'message', 'isPublic', 'createdAt']` (no missing or shadow keys).
3. **Public Wall Flag**: `isPublic` MUST be boolean `true` on `create`. Both `get` and `list` enforce `resource.data.isPublic == true`.
4. **Bounded Queries**: `list` queries MUST specify `request.query.limit != null && request.query.limit <= 150`.
5. **String Boundaries**: `name` is a string (`1 <= size <= 80`), `message` is a string (`1 <= size <= 500`).
6. **Attendance & Guest Count Integrity**:
   - `status == 'Hadir'` requires `guests` to be an `int` in `[1, 5]`.
   - `status == 'Tidak Hadir'` requires `guests == 0`.
7. **Server Timestamp Integrity**: `createdAt == request.time` on `create`.
8. **Path ID Hardening**: `rsvpId` matches `^[a-zA-Z0-9_\-]+$` and `size <= 128` on `get` and `create`.
9. **Immutability**: `update` and `delete` are denied (`false`) so guests cannot tamper with or erase another guest's wish.

## Dirty Dozen Adversarial Payloads (All Must Fail with PERMISSION_DENIED)
1. **Shadow Field Injection**: `{ name: "A", status: "Hadir", guests: 1, message: "Hi", isPublic: true, createdAt: serverTimestamp(), isAdmin: true }`
2. **Missing Required Field**: `{ name: "A", status: "Hadir", guests: 1, isPublic: true, createdAt: serverTimestamp() }`
3. **Oversized Name (>80 chars)**: `name` length 81+
4. **Empty Name**: `name: ""`
5. **Oversized Message (>500 chars)**: `message` length 501+
6. **Invalid Status Enum**: `status: "Mungkin"`
7. **Guest Count Overflow**: `status: "Hadir", guests: 99`
8. **Guest Count Zero When Attending**: `status: "Hadir", guests: 0`
9. **Non-Zero Guest Count When Absent**: `status: "Tidak Hadir", guests: 2`
10. **Float Guest Count**: `status: "Hadir", guests: 1.5`
11. **Backdated Client Timestamp**: `createdAt: new Date('2020-01-01')`
12. **Hidden Document Flag / Update / Delete / Poisoned ID**: `isPublic: false`, `updateDoc`, `deleteDoc`, or `rsvpId` of length 200 / containing spaces or invalid characters, or unbounded `list` query without `limit <= 150`.
