# Meta WhatsApp Cloud API

## Source of truth
Use current Meta WhatsApp Business Platform documentation as authoritative. The official Meta Postman collection may support request examples, but documentation takes precedence when sources conflict. Confirm the Graph API version and product capabilities at task time.

- https://developers.facebook.com/documentation/business-messaging/whatsapp/
- https://developers.facebook.com/docs/whatsapp/cloud-api/
- https://developers.facebook.com/docs/graph-api/
- https://www.postman.com/meta/whatsapp-business-platform/overview

## Configuration
Verify Business Portfolio, WABA, Phone Number ID, app, token type, required permissions, subscribed webhook fields, and target Graph API version. Never infer that IDs belong to the same account.

## Messaging
Verify documented endpoint and payload for each message type. Distinguish text, media, template, and interactive requirements. Respect customer service windows, template requirements, quality controls, and messaging policies. Track returned WhatsApp message IDs and correlate them with status events.

For interactive messages, verify supported types, button/list limits, field names, reply identifiers, and context requirements against current Meta docs. Do not reuse outdated payloads without version verification.

Parse documented Meta errors and distinguish authentication, permission, account/ID mismatch, validation, rate-limit, and transient failures. Do not retry permanent errors indefinitely. Keep tokens server-side and out of logs/responses.
