# EverySound

A phone app for Deaf and hard-of-hearing people. EverySound listens to the room and gives every separate sound its own card: what it was, when it started, how long it lasted, and how confident the model is. A knock followed by a dog bark shows up as two cards, not one vague "noise" message. Overlapping sounds each get their own card too.

## How Sign-Speak fits in

| Feature | Endpoint |
|---|---|
| Speech in the room is captured as its own clip and transcribed, with each timed segment listed separately | `POST /v1/audio/transcriptions` (model `asr.1`, base64 input), polled with `GET /v1/audio/transcriptions/{id}` |
| Signed questions from the front camera are translated to English with IRIS 5 | `POST /v1/sign/translations` (model `iris.5.glance`, base64 video, with a `hint`), polled with `GET /v1/sign/translations/{id}` |
| Any card (a sound label or a transcript) can play as an ASL avatar video | `POST /v1/sign/generations` (model `slg.3.md`), polled with `GET /v1/sign/generations/{id}`, video from `output.url` |

Sound detection runs on the phone with Google's YAMNet model (MediaPipe Tasks Audio, 521 sound classes), so no room audio leaves the phone except speech clips sent to Sign-Speak.

## Run it

The app is a Progressive Web App: plain HTML, no build step. Microphone access requires HTTPS.

1. Push this folder to a GitHub repo (for example `marissameowknits/everysound`).
2. In the repo, open Settings > Pages and serve from the `main` branch root.
3. Open the Pages link on your phone.
   - iPhone (Safari): Share > Add to Home Screen.
   - Android (Chrome): menu > Install app.
4. Open EverySound, tap ⚙️, and paste a **publishable** Sign-Speak key (`s8k_pk_…`) from client.sign-speak.com. Secret keys (`s8k_sk_…`) should never go in a phone app.
5. Tap Start listening.

Local testing: `python3 -m http.server 8000`, then open `http://localhost:8000` on the same computer (localhost counts as secure for the microphone).

## Features

- One card per sound event, with start time, duration and peak confidence
- Everyday names instead of model labels ("Something dropped or fell", "Someone coughed", "Toilet flushed", "Microwave"), with the raw labels and close second guesses shown under each card
- Sudden-sound detector so short impacts like drops, knocks and coughs aren't missed
- Drop vs cough check: sound models (including Android's Sound Notifications) often call a dropped object a cough. EverySound measures how fast the sound reaches full loudness and whether it bounces. An object hitting a surface peaks in about 1-5 ms and often bounces; a cough builds over roughly 15-60 ms. The card is corrected when the shape disagrees with the model, and it says why.
- My sounds (🎓): teach the app a specific appliance beep (microwave, oven timer, dryer, dishwasher). It records the beep's pitch, count, length and gap, and renames matching beeps from "Beep" to your name for that appliance. Taught sounds can trigger alerts.
- "Happening now" chips for sounds still going on
- Alert sounds (smoke alarm, siren, baby crying, glass breaking, car horn, beeping) trigger vibration (Android) and a red screen flash
- Car check mode (🚗): eight guided steps (key on, start, idle, rev, turn the wheel, AC on, drive slowly, brake). Mechanical sounds such as squeal, grinding, ticking, knocking, hissing, whining, rattling and rumbling get a "Check soon / Worth checking / Normal" level, the step they happened in, and common causes. A report at the end lists every sound by step, can be copied for a mechanic, and can play as a Sign-Speak ASL video. It suggests possible causes only, not a diagnosis.
- Ask in ASL (🤟): sign a question to the front camera ("What was that?", "Did someone knock?", "Car report"). The clip goes to Sign-Speak IRIS 5 (`POST /v1/sign/translations`, model `iris.5.glance`), and the app answers from its sound log in text, with an "Answer in ASL" avatar video.
- Speech transcribed automatically through Sign-Speak, split into timed segments
- "Show in ASL" on any card plays a Sign-Speak avatar video
- Adjustable sensitivity and avatar choice
- Keeps the screen awake while listening

## Notes and limits

- iPhones don't let web apps vibrate, so iOS uses the screen flash only.
- A web app can't listen while the phone is locked. For true background listening, the next step would be wrapping it with Capacitor as a native app.
- Sign-Speak transcription and avatar generation run as background jobs, so captions and ASL videos take a few seconds to arrive.

## Hackathon submission checklist (due Dec 31, 2026, 11:59 PM ET)

- Live link: the GitHub Pages URL (keep it up through Jan 5, 2027)
- Demo video, 3 minutes or less, on YouTube or Vimeo (public or unlisted)
- Integration description: use the table above
- Technical verification: this repo
- New work: all of it, built for the hackathon. YAMNet and MediaPipe are third-party libraries and should be named as such.
