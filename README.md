# Tone practice

A podcast feed for hearing Mandarin tones: one sound a day in its four tones, then in words, then practice in naming the tone, and a small conversation to answer out loud. Next to it a listening episode a day: a few sentences and a story, slow, at medium and at normal speed.

Feed: <https://housermans.github.io/tone-podcast/feed.xml>

- `episodes/` holds the episodes, `episodes.json` (tones) and `listening.json` (listening) what is in them; an episode appears in the feed on its date.
- `build_feed.js` writes the feed; the workflow runs it every morning and publishes it with GitHub Pages.

## Credits and licence

The sounds and words in the tone episodes are recordings of native speakers, from a freely licensed collection:

- [Audio-CMN](https://github.com/hugolpz/audio-cmn/) (CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez. The single syllables are spoken by Chen Wang, the words by Yue Tan.

Changes made to the recordings: silence cut from the start and end, the volume brought to one level, and the clips joined with pauses, a guide and a short story or conversation into episodes. The guide, the stories and the conversations are computer voices ([Kokoro](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh), Apache 2.0).

The listening episodes are spoken entirely by those computer voices. Some of their sentences are from [Tatoeba](https://tatoeba.org) ([CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/)), unchanged; each is named with its Tatoeba number in the notes of the episode. The other sentences and the stories and conversations were written for these lessons.

Word meanings and pinyin are from [CC-CEDICT](https://cc-cedict.org/) (CC BY-SA 4.0).

The episodes are shared under the same licence as the recordings, [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/): you may copy and adapt them when you give the same credit and keep the same licence. They come without any warranty.
