# Șeptică — by Val

Șeptică is a traditional Romanian trick-taking card game. This is a single-file web version you can play in any browser, on your phone or desktop, including offline — and now **online with friends and family**, each on their own phone.

[Play now on GitHub Pages](https://va3fod.github.io/Septica/)

More apps by Val: [Val apps hub](https://va3fod.github.io/)

## Features

- **2-player** and **4-player teams** versus AI
- **Install as an app** (new in v2.1): add it to your home screen; single-player then works without internet
- **Your stats vs the AI** (new in v2.1): wins, losses, win rate, streaks, points per deal, Piele sweeps, 10s and Aces taken
- **Quick reactions online** (new in v2.1): 🍺 😂 👍
- **Play online** (new in v2.0): 2 players, or 4 players with 2, 3, or 4 humans — the AI fills any empty seat
- **Easy**, **Medium**, and **Hard** AI
- **Last round info on/off** (new in v2.4): a switch in the menu, **Show last round info** / **Arată info tura anterioară**, hides the previous-round summary for harder, real-table memory play
- **AI personalities** (new in v2.3): each AI player has its own character — 🔥 Bold, 🦊 Trapper, 🤝 Team or 🃏 Cheeky — with its own style and short reactions, all playing stronger from Easy to Hard
- **English** and **Romanian**
- Rename yourself
- **Continue / Stop** when you can cut
- Last-card auto-play (Continue / Stop is still offered when your last card can cut)
- Match-win cheers
- **Piele** celebration (a clean sweep of every card in the deal): beer cheers plus a plate of mici
- Works **offline** in any browser, on phone and desktop
- A tiny, anonymous **visit counter** (no cookies, no personal data) is shown on the start screen

## How to play

- Open the game in your browser: [https://va3fod.github.io/Septica/](https://va3fod.github.io/Septica/)
- **Install it as an app:** on Android (Chrome), open the link and tap **Install app** (or menu ⋮ → **Add to Home screen**). On iPhone/iPad (Safari), tap **Share → Add to Home Screen**. On a computer (Chrome/Edge), click the install icon in the address bar. It then opens full-screen and single-player works offline. Updates arrive automatically the next time you open it with internet.
- Or download the single file `Septica_v2.5.html` from the [v2.5 release](https://github.com/va3fod/Septica/releases/tag/v2.5) and open it locally — no install, and no internet needed after that.

## Screenshots

2-player, English UI — you can cut, so Continue / Stop is offered:

![2-player game in English, Continue or Stop after a cut](screenshots/desktop-2p-english.png)

4-player teams, Romanian UI:

![4-player game in Romanian with AI names Andrei, Radu, and Ioana](screenshots/desktop-4p-romanian.png)

Match-win cheers:

![Two beer glasses clinking with a Cheers message after winning the match](screenshots/match-win-cheers.png)

Piele — taking every card in the deal:

![Beer glasses, a plate of mici, and a Piele caption after a clean sweep](screenshots/piele.png)

## Brief rules

Șeptică uses a 32-card deck (7 through Ace in four suits). Players play cards into a trick.

- You may play any card from your hand.
- A card **cuts** when it matches the rank just played, or when it is a **7**. Sevens cut anything, except when a 7 was led — then only another 7 cuts.
- The **last player to cut** takes the trick.
- If an opponent just cut and you can cut again, you may **Continue** (play another cutting card) or **Stop** and let them take the trick.
- **10s and Aces** are the point cards (1 point each). There are 8 points in a deal.
- The player or team with more points wins the deal. First to the match target wins the match.

## What's new in v2.5

- Removed callsign from credits (privacy). 31 Dec 2026.

## What's new in v2.4

- **Last round info on/off.** The menu (☰) has a new switch, **Show last round info** (**Arată info tura anterioară** in Romanian). Turn it off to play like at a real table: the "Last round: … took N cards · +P pt · cut with …" line under the table, the "… takes the round" message, and the AI players' "Big pot!" reactions after a round are hidden, so you have to remember who took the last round, with what, and how many points it had. It is on by default, so the game plays as before until you turn it off, and the choice is saved on your device. The current round on the table stays fully visible, and the score is still shown when the deal ends.
- **AI unchanged.** The AI players play exactly as in v2.3, whether the switch is on or off.
- **Help and About** mention the new switch, in English and Romanian.

## What's new in v2.3

- **AI personalities.** Each AI player has its own character, shown with an icon under its name: 🔥 **Bold** (aggressive cutter and risk-taker), 🦊 **Trapper** (patient calculator that saves its 7s), 🤝 **Team** (loyal partner that feeds points when the trick is safe) and 🃏 **Cheeky** (opportunist that likes to bait). They play in 2-player and 4-player games, including AI seats in online rooms and seats taken over by the AI. Every personality follows the rules and plays stronger from Easy to Medium to Hard; on Hard, personality only tips close decisions. Now and then an AI player reacts in character to a big cut, a point fed to its partner, a juicy trick, getting cut, or a Piele.
- **Smarter 4-player team play.** The AI weighs who holds the trick, which opponents still play after it, the points on the table and the remaining cutters before it feeds a point to its partner, cuts (preferring a matching rank over a 7, and never cutting its own partner when it has a choice), or chooses Continue or Stop.
- **Last-hand freeze fixed.** Continue is no longer offered when a player has no cards left, so the last hand always finishes.
- **Help and About** now describe the AI personalities and list what's new in v2.3, in English and Romanian.

## What's new in v2.2

- The **Normal / Fast** game-speed setting is gone. The game always plays at the normal pace. AI strength is still Easy / Medium / Hard, and that is the only difficulty control.

## What's new in v2.1

- **Install as an app.** The game can be added to your home screen (Android, iPhone, Windows, Mac). It opens like an app, without the browser bar, and single-player works with no internet at all. Online play still needs internet.
- **Stats.** A new **Stats** screen (on the start screen and in the menu) keeps your results against the AI on your own device: matches won and lost by mode (1v1 or 2v2) and difficulty, win rate, current and best winning streak, points per deal, Piele sweeps, and the 10s and Aces you took. **Reset stats** clears them (tap twice). Online games are not counted, and nothing leaves your device.
- **Quick reactions online.** During an online game, tap 🍺, 😂 or 👍 and it pops up over your seat for everyone at the table.
- **How to play** now also covers points and Piele, 4-player teams, reactions and installing, in English and Romanian.

![Stats screen on a phone](screenshots/stats.png)

![Quick reactions during an online game](screenshots/online-reactions.png)

## What's new in v2.0 — play online

Play Șeptică with friends and family, each on their own phone or computer.

1. One player taps **Play online → Host a game** and shares the 5-character room code (or the link).
2. Everyone else opens the game, taps **Play online**, enters the code and their name, and taps **Join**.
3. The host picks the seats (2 players, or 4 players in two teams) and taps **Start game**. Empty seats are played by the AI at the host's difficulty.

- Each player sees only their own cards. The host's game runs the rules and the AI and checks every move.
- If someone's connection drops, their seat waits a few seconds and then the AI plays for them. They can come back any time by joining again with the same code and name.
- Works in English and Romanian; each player picks their own language.
- Needs internet. No accounts and no sign-up. The free public PeerJS server only introduces the devices to each other (it sees the room code); the game itself goes directly between the devices, or through PeerJS's free relay when a network blocks direct connections. Some strict mobile networks can still block the connection — Wi‑Fi usually works.
- Single-player is unchanged and still works fully offline.

Online lobby and a game on a phone:

![Host lobby on a phone with the room code and seat picker](screenshots/online-lobby.png)

![A 4-player online game on a phone](screenshots/online-game.png)

## What's new in v1.9

- **Smarter 4-player partner.** When you already hold the round, your AI partner no longer cuts you. It throws in a point (10 or Ace) for the team, or a low card if it has no point to give, and saves its 7s. It still cuts when the other team is about to take the round. Your partner now plays for you the same way the opponents play for each other.

## What's new in v1.8

- You can now **Stop** on the second-to-last hand, even when your last card could cut. Before, the game played it for you automatically.

## Credit

Made by Val.

## Source and rights

The source code for this game is not published. This repository contains only the protected v2.5 build (`index.html`, plus the app manifest, service worker and icons that make it installable), the screenshots and this README. All rights reserved.

Online play uses [PeerJS](https://github.com/peers/peerjs) v1.5.5 (MIT License, © Michelle Bu and Eric Zhang), included unmodified inside the game file.
