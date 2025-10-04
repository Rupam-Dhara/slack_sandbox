# Slack Sandbox Project

## Setup

1. Clone this repo or unzip.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill your Slack credentials (create an app at https://api.slack.com/apps).
4. Start server with `npm start`.

## Usage

- Visit `/install` in your browser to authorize app in Slack workspace.
- Endpoints:
  - `POST /send` `{ "channel": "C12345", "text": "Hello" }`
  - `POST /schedule` `{ "channel": "C12345", "text": "Scheduled msg", "post_at": 1700000000 }`
  - `GET /history?channel=C12345`
  - `POST /update` `{ "channel": "C12345", "ts": "timestamp", "text": "New text" }`
  - `POST /delete` `{ "channel": "C12345", "ts": "timestamp" }`

## Notes
- Use bot token (`xoxb-...`) after installing app.
- Invite bot to channel before posting.
