// Writes the podcast feed (public/feed.xml) from episodes.json: every episode whose date has come, newest first.
// Runs in the feed repository's workflow, so an episode made in advance appears for its day.
//   node build_feed.js <base url, e.g. https://housermans.github.io/tone-podcast>
const fs = require('fs'), path = require('path');
const base = (process.argv[2] || '').replace(/\/$/, ''); if (!base) { console.error('usage: node build_feed.js <base url>'); process.exit(1); }
// An episode goes in at 18:00 (Amsterdam) the evening before its date. GitHub starts a scheduled run up to hours late
// (six hours on 20 December 2026; on the 21st the morning run had not come by 7:00 and the day's episode was missing),
// so the workflow tries every hour of the evening and the episode is there long before the morning.
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam' }).format(new Date(Date.now() + 6 * 3600e3));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Two episodes a day: the tones (episodes.json) and, since 24 December 2026, listening (listening.json)
const list = (file, kind) => fs.existsSync(path.join(__dirname, file)) ? JSON.parse(fs.readFileSync(path.join(__dirname, file), 'utf8')).map(e => ({ ...e, kind })) : [];
const time = e => Date.parse(e.date + (e.kind === 'listen' ? 'T16:55:00Z' : 'T17:00:00Z')) - 864e5;
const eps = [...list('episodes.json', 'tone'), ...list('listening.json', 'listen')].filter(e => e.date <= today && fs.existsSync(path.join(__dirname, 'episodes', e.file))).sort((a, b) => time(b) - time(a));
const hms = s => [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(x => String(x).padStart(2, '0')).join(':');
// The notes of an episode, in HTML with bold headings (he asked on 20 December 2026 for notes that are easier to read)
const CREDIT = 'Audio-CMN (CC BY-SA 4.0), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez. Guide, story and conversation: computer voices.';
const listenNotes = e => { const tat = e.sentences.filter(x => x.tatoeba); return [
  '<b>Sentences</b>', ...e.sentences.map(x => `${esc(x.hz)} ${esc(x.en)}`),
  '', `<b>Story: ${esc(e.story.title)}</b>`, ...e.story.lines.map(l => esc(l[0])), '', `<b>Question</b> ${esc(e.story.q)}`, `<b>Answer</b> ${esc(e.story.a)}`,
  '', '<b>In English</b>', ...e.story.lines.map(l => esc(l[1])),
  '', '<b>Recordings</b>', 'Computer voices.' + (tat.length ? ' From Tatoeba (tatoeba.org, CC BY 2.0 FR): ' + tat.map(x => `${esc(x.hz)} (#${x.tatoeba})`).join(', ') + '.' : '')].join('<br>'); };
const notes = e => e.kind === 'listen' ? listenNotes(e) : [
  ...e.sounds.flatMap(s => [`<b>Sound: ${esc(s.base)}</b>`, ...s.words.map(w => `${esc(w.hz)} ${esc(w.py)}: ${esc(w.en)}`)]),
  ...(e.story ? ['', `<b>Story: ${esc(e.story.title)}</b>`, ...(e.story.lines || [e.story.zh]).map(esc), '', `<b>Question</b> ${esc(e.story.q)}`, `<b>Answer</b> ${esc(e.story.a)}`, '', '<b>In English</b>', esc(e.story.en)] : []),
  ...(e.talk ? ['', `<b>Conversation: ${esc(e.talk.title)}</b>`, esc(e.talk.scene), ...e.talk.turns.flatMap(t => ['', `<b>${esc(t.hz)}</b> ${esc(t.en)}`, ...t.answers.map(a => `${esc(a.hz)} ${esc(a.en)}`)]), '', `<b>${esc(e.talk.end.hz)}</b> ${esc(e.talk.end.en)}`] : []),
  '', '<b>Recordings</b>', esc(CREDIT)].join('<br>');
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Tone practice</title>
<link>${base}/</link>
<atom:link rel="self" type="application/rss+xml" href="${base}/feed.xml"/>
<atom:link rel="hub" href="https://pubsubhubbub.appspot.com/"/>
<language>en</language>
<description>A Mandarin sound a day in its four tones and in words, practice in naming the tone, and a small conversation to answer out loud; and a listening episode a day: sentences and a story from slow to normal speed, in computer voices. The sounds and words of the tone episodes are spoken by native speakers: Audio-CMN (github.com/hugolpz/audio-cmn, CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez. Some listening sentences: Tatoeba (tatoeba.org, CC BY 2.0 FR). Episodes shared under CC BY-SA 4.0. Credits: ${base}/</description>
<copyright>CC BY-SA 4.0. Recordings: Audio-CMN, Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez</copyright>
<itunes:author>学而时习</itunes:author>
<itunes:explicit>false</itunes:explicit>
<itunes:block>yes</itunes:block>
<itunes:image href="${base}/cover.png"/>
${eps.map(e => `<item>
<title>${esc(e.title)}</title>
<guid isPermaLink="false">${e.kind}-${e.n}</guid>
<pubDate>${new Date(time(e)).toUTCString()}</pubDate>
<description><![CDATA[${notes(e)}]]></description>
<enclosure url="${base}/episodes/${e.file}" length="${e.bytes}" type="audio/mpeg"/>
<itunes:duration>${hms(e.seconds)}</itunes:duration>
</item>`).join('\n')}
</channel>
</rss>
`;
fs.mkdirSync(path.join(__dirname, 'public', 'episodes'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'public', 'feed.xml'), xml);
for (const e of eps) fs.copyFileSync(path.join(__dirname, 'episodes', e.file), path.join(__dirname, 'public', 'episodes', e.file));
if (fs.existsSync(path.join(__dirname, 'cover.png'))) fs.copyFileSync(path.join(__dirname, 'cover.png'), path.join(__dirname, 'public', 'cover.png'));
fs.writeFileSync(path.join(__dirname, 'public', 'index.html'), `<!doctype html><meta charset="utf-8"><title>Tone practice</title><p>Podcast feed: <a href="feed.xml">${base}/feed.xml</a><p>The sounds and words of the tone episodes are spoken by native speakers: <a href="https://github.com/hugolpz/audio-cmn/">Audio-CMN</a> (CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez. Silence was cut, the volume levelled, and the clips joined with pauses, a guide and a short story or conversation (these are computer voices). The listening episodes are in computer voices; some of their sentences are from <a href="https://tatoeba.org">Tatoeba</a> (CC BY 2.0 FR), named with their number in the notes of the episode. Meanings: CC-CEDICT (CC BY-SA 4.0). The episodes are shared under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.`);
console.log(`${eps.length} episodes in the feed (up to ${today})`);
