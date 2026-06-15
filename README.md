# Discord Selfbot Member Join Logger

This is a simple Discord selfbot that logs when members join servers you're in.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Edit `config.yml` with your details:
   - Add your Discord token
   - Optionally add a webhook URL (recommended)
   - Optionally add a channel ID

3. Run the bot:
   ```
   node index.js
   ```

## Notes

- Use a webhook for logging as it's more reliable and has fewer rate limits.
- Channel logging might hit rate limits if there are many joins.
- Make sure your token is kept secret!


**With love by faiz4sure ❤️**