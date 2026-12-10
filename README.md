# Ghar TV

A simple full-screen live TV page for an LG webOS TV browser: Gujarati news, Hindi news and devotional channels from free, publicly available streams.

## Remote
- **Number keys**: go to that channel (1 or 2 digits)
- **CH+ / CH− or ▲ ▼**: next or previous channel
- **OK**: show the channel list (arrows to move, OK to play, Back to close)
- **Home**: leave

The page reopens on the last channel watched.

## Phone
Open the same address on a phone. Tap the picture for buttons (previous, list, next, bigger), tap a channel in the list, or swipe left/right to change channel. Phones start muted: tap once for sound.

## Changing channels
All on-screen text is Gujarati. The name shown is `local` in `channels.js`. Edit `channels.js` (on GitHub: open the file, click the pencil, commit). The TV picks up the new list the next time the page opens.

Each channel has `stream` (main link), and optional `backup` (second link) and `yt` (official YouTube channel ID, used only when it is live). If one link fails the page tries the next automatically.

## Troubleshooting
Open the page with `?debug` at the end of the address to show a small status line. `serve.py` runs the page on a laptop for local testing and prints what the TV reports.
