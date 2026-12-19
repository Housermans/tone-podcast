# Tone practice

A podcast feed for hearing Mandarin tones: a few sounds a day, each in its four tones, then in words, then a round of "which tone was that?".

Feed: <https://housermans.github.io/tone-podcast/feed.xml>

- `episodes/` and `episodes.json` hold the episodes; an episode appears in the feed on its date.
- `build_feed.js` writes the feed; the workflow runs it every morning and publishes it with GitHub Pages.

The Chinese recordings are from [audio-cmn](https://github.com/hugolpz/audio-cmn) (syllables by Chen Wang, words by Yue Tan), licensed CC-BY-SA. The episodes are shared under the same licence, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Word meanings are from CC-CEDICT.
