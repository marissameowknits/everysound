# EverySound

**Live app:** https://marissameowknits.github.io/everysound/ (open on an Android phone in Chrome and install it)

EverySound is a phone app for Deaf and hard-of-hearing people that names **each separate sound** around you, instead of a vague general label. Apps like Live Transcribe's Sound Notifications group sounds into broad categories, and they make mistakes a Deaf user can't check by ear. In testing, they called a dropped object "coughing" and a magazine being picked up "speech." EverySound gives every sound its own card with a specific name, like "Something dropped," "Cat purring," "Faucet running" or "Glass breaking," and it uses Sign-Speak so the information is available in ASL.

## What it does

**Sounds, one card each**
- Every separate sound gets a card with its specific name, time, how long it lasted, and how loud it was compared with the room ("loud, close by," "faint, far away").
- Sounds happening at the same time (eating while the TV is on) get separate cards. Labels the model gives to one sound at the same instant (a snap also scoring "Hands" and "Speech") are merged into one card. One meow, one phone ring or one siren stays on one card, even when the model gives it five names. If it can't tell a cat from a dog, the card says "Animal sound."
- Weak guesses are shown as guesses: "Unclear sound, maybe: …"
- **TV detection:** when speech, music and effects mix for about 15 seconds, one "TV or video playing" card stands for the TV. Speech and faint effects from the show go under it instead of making their own cards, while knocks, doorbells, alarms and drops still get their own. Speech much louder than the TV gets its own card too, since it's probably someone in the room. **Caption the TV** sends the last 8 seconds to Sign-Speak every 8 seconds while people talk.
- **Smoke and carbon monoxide alarm patterns:** while listening, the app watches for the standard 3-beep smoke alarm pattern and the 4-beep carbon monoxide pattern. Two matching sets in a row raise a red alert with what to do, even if the sound model didn't name the alarm. A microwave's three beeps don't trigger it.
- **Road and wind noise:** one steady whoosh gets one "Rushing noise" card (or "Road noise" when a vehicle is heard too) instead of separate Ocean, Waves, Wind and Thunder cards. Sirens, horns and speech still get their own.
- **Heater, AC and fans:** a steady machine gets one card, "turned on" when it starts and "ran 14 min" with on and off times when it stops, instead of a new "hum" card every second. A taught sound names it, like "Heater turned on."
- **Drop vs. cough check:** a dropped object reaches full loudness within a few milliseconds and often bounces, while a cough builds up over tens of milliseconds. When the model and the sound's shape disagree, the shape wins and the card explains why.
- **Voice check:** real speech has a voice pitch (vocal cords repeating 80 to 400 times a second). Rustling paper and handling noise don't, so they are not called speech, and they are not sent for captions.
- **Baby cries** are described by how they sound (intense and high with few pauses, on-and-off, or steady), never by a guessed reason. **Meows** are described as short or long, rising or falling, and how many times.
- **Right / Wrong** on every card keeps a running accuracy score, shown in Summary. Wrong lets the user type what the sound really was, and the app learns it.

**Learning your home**
- **Teach:** record any sound (your microwave, dryer, cat, front door). Beeps are learned by pitch, count and rhythm; other sounds by how they sound to the model.
- **Beep counter:** counts beeps for troubleshooting appliances, shows patterns like "2, pause, 3" or "short, short, long," and searches the code online. It recognizes the standard smoke alarm (3 beeps), carbon monoxide alarm (4 beeps) and low-battery chirp patterns.
- **Car check:** eight guided steps (start, idle, rev, turn the wheel, AC, drive, brake) that list mechanical sounds such as squealing, grinding or ticking, with common causes and a report to show a mechanic.

**Alerts without hearing**
- Each important sound has its own vibration pattern (short-short for the doorbell, three long buzzes for an alarm) and alerts flash the screen.
- **Quiet hours** show and buzz only alerts at night; everything else goes to the Summary.
- **Summary** shows what happened in a time window, with "While you were away" after 5 minutes without touching the phone. It can be shared as text, saved as a spreadsheet, or played in ASL.

**ASL throughout, with Sign-Speak**
- Every card, the Summary, the car report and every Guide answer can play as an ASL avatar video.
- **Ask in ASL:** sign a question to the camera ("WHAT THAT?", "SOMEONE KNOCK?") and get an answer from the sound log in text and ASL.
- **Speak for me:** sign or type a reply (or tap a quick phrase like "I'm Deaf. Please give me a moment."), and the phone says it out loud in Sign-Speak's voice. Show big puts the reply on the whole screen.
- Knock and doorbell cards have a **Reply** button that opens Speak for me.
- Each caption line has **Good** and **Fix**, and fixes go back to Sign-Speak.
- The **Guide** answers about 40 common questions, typed or signed, and has buttons that change settings for you.

**Make it yours**
- **Easy mode** for low vision and older users (one tap on the red Easy mode button, and one tap on Leave Easy mode to switch back): a simpler screen with one big card for the latest sound (red for alerts, kept up for 30 seconds), and only a few big buttons: Show in ASL, Reply out loud for the door, Start listening, Earlier and Menu. It also uses bold Atkinson Hyperlegible letters, stronger contrast and slower, stronger alert flashes. TalkBack reads each new sound aloud, and alerts right away.
- Themes (Night, Clear high-contrast, Now), custom accent and background colors with automatic readable text, text size (70% to 150%), font (including Atkinson Hyperlegible and Lexend), boldness and letter spacing.
- Battery saver: a black screen while listening (alerts still appear in red), skipping quiet moments, and a battery-use meter.

## How Sign-Speak is used

| Feature | Sign-Speak endpoint |
|---|---|
| Captions for speech in the room, each timed segment listed separately | `POST /v1/audio/transcriptions` (model `asr.1`), polled at `GET /v1/audio/transcriptions/{id}` |
| Ask in ASL, signed Guide questions, and signed replies in Speak for me | `POST /v1/sign/translations` (IRIS 5, model `iris.5.glimpse`, the fastest, with a `hint`), polled at `GET /v1/sign/translations/{id}` |
| ASL avatar videos for cards, summaries, the car report, the Guide and the tour | `POST /v1/sign/generations` (model `slg.3.md`), polled at `GET /v1/sign/generations/{id}` |
| Speak for me: a signed or typed reply said out loud | `POST /v1/audio/speech` (female or male voice) |
| Fixing captions and signed replies (Good / Fix), so Sign-Speak's models improve | `POST /v1/feedback` (segment rating and correction) |
| Signer choices in Settings | `GET /v1/avatars` (every signer the key can use, so new ones appear automatically) |

Sound detection runs on the phone. Audio is never saved; only speech clips (for captions), signing you record (for translation) and replies you choose to say out loud are sent to Sign-Speak. The Sign-Speak key, taught sounds and the last 48 hours of sound names and captions (for Summary) stay on the device; Summary has a Clear saved sounds button.

## Built with

- Google **YAMNet** sound model through **MediaPipe Tasks Audio** (both Apache 2.0), running on the phone.
- Fonts from Google Fonts (Inter, Atkinson Hyperlegible, Lexend, Nunito, Roboto Slab, Space Grotesk; SIL Open Font License).
- Plain HTML, CSS and JavaScript as an installable web app (no build step).
- Developed with AI coding assistance (Claude). Commits made by the assistant are authored as "Claude" in the history.

## Accuracy

Measured with the app's Right / Wrong ratings in a real home: [add your numbers from Summary, for example "Drop vs. cough: 18 of 20 right"].

## Works offline

After the first run, the sound model is saved on the phone, so sound cards keep working without internet. Sign-Speak features (ASL videos, captions, sign reading, Speak for me) still need a connection.

## Known limits and next steps

- A web app can't listen while the phone is locked. A native Android version (for example with Capacitor) would allow background listening and lock-screen alerts.
- iPhones don't let web apps vibrate, so iPhone users get screen flashes only.
- More accurate sound models exist but are larger; a small, efficient AudioSet model could replace YAMNet.
- More varied Sign-Speak signers would help users see themselves represented. The app lists whatever signers the account has, so new ones appear without an update.
- Not a replacement for certified smoke and carbon monoxide alarms with strobe lights or bed shakers.

## Run it yourself

1. Serve this folder over HTTPS (GitHub Pages works: Settings, then Pages, branch `main`, folder `/`).
2. Open the link in Chrome on Android and install it from the green Install button or ⋮, then Add to Home screen.
3. In More, then Settings, paste a Sign-Speak **publishable** key (`s8k_pk_…`). Never put a key in the code.

Local test: `python3 -m http.server 8000`, then open `http://localhost:8000`.

## Feedback

Use More, then Send feedback in the app, or open an issue in this repository.
