# GA4 setup — paused pending property access

The website uses measurement ID `G-JFQD5BLRD5`. The signed-in
`predictiveaf@gmail.com` identity has no Analytics accounts. The
`lenflour@gmail.com` identity has PredictiveAF account `351009043`, property
`484204992` (`predictiveaf-5fe6c`), but its only stream is Android
`10476172477`, not the website stream. No GA4 configuration was changed.
The owner confirmed Maggie set up the website property and asked to revisit.

To resume, ask Maggie to grant Editor access to the property containing
`G-JFQD5BLRD5`, or sign in with its existing administrator. Do not create a
replacement property or change the website measurement ID without resolving
ownership and the historical reporting implications.

## Attribution deployment

The owner subsequently authorized deploying these attribution improvements
while GA4 administration remains paused. Deployment uses the existing Render
auto-deploy from `main`; production bundle verification is reported separately.

Deployed commit: `3f06406` (`Improve AI and organic conversion attribution`).
Live HTTP verification confirmed status 200 and the updated shared bundle
`/assets/main-BTubNQVP.js` on `/` (including pricing), `/explore-demo`, `/pilot`
and `/register`. The bundle contains the new channel classification and paid
click handling. The existing measurement ID remains `G-JFQD5BLRD5`. Six local
tests and targeted ESLint passed. This confirms deployed code, not GA4 ingestion
or production form transactions.

The attribution helper now recognizes AI UTM sources even with an empty
referrer, separates paid click IDs and paid campaign media from organic
search, and adds fixed-value `acquisition_channel` and `ai_source` parameters
to confirmed conversions. Arbitrary UTM text, contact details and query
strings are excluded from these custom parameters.

Node tests cover Google, Bing, ChatGPT referrers, ChatGPT/Perplexity UTM
sources, paid search, email campaigns, privacy, and attribution preservation
through all four conversion types. Six tests, targeted ESLint and production
build passed. These are code-level checks, not GA4 ingestion or full form
integration verification. No production leads or accounts were created.

## Configuration and verification still required

- Confirm the matching property, stream, permissions and existing settings.
- Register event-scoped custom dimensions for `lead_type`, `landing_path`,
  `conversion_path`, `referral_source`, `acquisition_channel`, and `ai_source`,
  reusing existing definitions where present.
- Configure `generate_lead` and `sign_up` as key events, or use derived events
  for individual lead types if separate key event names are needed. Avoid
  counting both aggregate and derived events as the same conversion.
- Verify debug traffic and the success/failure paths for demo, pilot,
  pricing and trial forms, including organic and AI attribution, in GA4
  DebugView. A collection HTTP response alone is insufficient proof.
- Verify standard reporting after processing; definitions are not retroactive.

Existing event mapping:

| Submission | Event | lead_type |
| --- | --- | --- |
| Demo contact captured | generate_lead | demo_request |
| Pilot interest | generate_lead | pilot_interest |
| Pricing request | generate_lead | pricing_request |
| Trial registration | sign_up | trial_registration |

Demo contact capture is not a confirmed calendar booking. Attribution is
retained in sessionStorage for the current tab and does not replace GA4's
native session source/medium. Referrer-based classification cannot identify
AI answers within Google/Bing or visits where all attribution is stripped.
