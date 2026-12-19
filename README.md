# Tone practice

A podcast feed for hearing Mandarin tones: a few sounds a day, each in its four tones, then in words, then a round of "which tone was that?".

Feed: <https://housermans.github.io/tone-podcast/feed.xml>

- `episodes/` and `episodes.json` hold the episodes; an episode appears in the feed on its date.
- `build_feed.js` writes the feed; the workflow runs it every morning and publishes it with GitHub Pages.

## Credits and licence

Every Chinese sound in the episodes is a recording of a native speaker, from a freely licensed collection:

- [Audio-CMN](https://github.com/hugolpz/audio-cmn/) (CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez. The single syllables are spoken by Chen Wang, the words by Yue Tan.

Changes made to the recordings: silence cut from the start and end, the volume brought to one level, and the clips joined with pauses and an English guide into episodes. The English guide is a computer voice ([Kokoro](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh), Apache 2.0).

Word meanings and pinyin are from [CC-CEDICT](https://cc-cedict.org/) (CC BY-SA 4.0).

The episodes are shared under the same licence as the recordings, [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/): you may copy and adapt them when you give the same credit and keep the same licence. They come without any warranty.
