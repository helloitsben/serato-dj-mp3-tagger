# Serato DJ MP3 Tagger for Media Monkey
Collection of scripts to extend the Media Monkey system to simplify adding key words in mp3 tags for use in Serato DJ and equivalent DJ software that utilizes mp3 tags.

[![Package MediaMonkey 5 Addon](https://github.com/helloitsben/serato-dj-mp3-tagger/actions/workflows/release-mmip.yml/badge.svg)](https://github.com/helloitsben/serato-dj-mp3-tagger/actions/workflows/release-mmip.yml)

## How to use
When working in a fast pace environments such as clubs and open format gigs, DJs often have to switch moods and genres on the fly in order to keep the energy consistent in the room. This often makes for stressful situations when trying to find songs to match the environment. In my years of DJing, the thing that makes a club gig great is preparation, knowing your library and being as fast and as efficient as possible when searching will greatly contibute to a great gig.

During a DJ set, DJs using modern laptop-based DJ software have access to thousands of songs at their fingertips. This is both a blessing and a curse. The former being that you can easily get overwhelmed and sometimes forget the name of a song when searching. The code tagging system helps when searching by entering short keywords in the search bar to create custom on the fly "crates".

For example, entering `(CE) (PE) 1999` in the search would narrow my track collection to tracks i pre tagged in preparation for Club Essentials, Pop from the year 1999.

This tag system would make it so that in these high stress environments, I just need to type these codes and create quick custom "crates" or "playlists" by stringing my codes together in the search bar.

My DJ friends also adopted the coding system so that we could DJ off of each other's laptops without having to fully know their DJ library.


###  Current Tags in system
|Tag   | Description   |
| :------------ | :------------ |
| (80s) | 80s classics |
| (90s) | 90s classics |
| (00s) | 2000s classics |
| (10s) | 2010s classics |
| (WC)  | Westcoast classics  |
| (EC)  | Eastcoast classics |
| (NJ)  | New Jack Swing |
| (HHE) | Hip Hop |
| (JHH) | Jazzy Hip Hop |
| (UHH) | Indie/ Underground Hip Hop |
| (RE)  | Rock |
| (PE)  | Pop |
| (RGE) | Reggae |
| (CE)  | Hot garbage/ club stuff |
| (OSE) | Old School |
| (YA)  | Bay Area Slaps |
| (KPE) | KPOP |
| (DE)  | Dance |
| (ND)  | Nu-Disco |
| (LE)  | Latin Essentials |
| (DH)  | Dance Hall |
| (DE)  | Dance |
| (AB)  | Afro Beats |
| (OSE) | Old School |

## AI Assistance & Acknowledgements

- **Original Script & Library Logic:** Ben (human author)
- **Refactoring & Code Assistance:** Google Gemini (Gemini Web, Auto mode) — assisted with dynamically generating submenu entries from `defaultTags`, merging tag variants, and adding duplicate-tag checks. Human-reviewed and tested for MediaMonkey 5.

## Disclaimer

- **Educational & Non-Commercial Use:** This script is shared for educational and personal reference purposes only. It is not offered for sale, and no monetary compensation is expected or requested.
- **Trademarks:** All product, software, and brand names mentioned in this repository (including MediaMonkey and Serato DJ) are the property of their respective owners.
