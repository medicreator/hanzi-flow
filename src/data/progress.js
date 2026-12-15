// Avancement repris du suivi « cartes dans le chat » (doc du Projet, état au 15.12.2026, après la séance).
// Car. | pinyin | intervalle (j) | prochaine révision | historique (R = réussi, H = hésité, X = raté)
// « reprise » / « liste » = 2e passage le même jour.

export const PROGRESS_AS_OF = '2026-12-15';
export const PLAN = { start: '2026-11-22', perDay: 12 }; // cible : 12 nouveaux / jour depuis le 23.11

const RAW = `
的|de|20|2026-12-29|23.11 R, 27.11 R, 09.12 R
一|yī|20|2026-12-29|23.11 R, 27.11 R, 09.12 R
是|shì|20|2026-12-29|23.11 R, 27.11 R, 09.12 R
不|bù|20|2026-12-29|23.11 R, 27.11 R, 09.12 R
了|le / liǎo|20|2026-12-29|23.11 R, 27.11 R, 09.12 R
在|zài|20|2026-12-29|23.11 H, 25.11 H, 27.11 R, 01.12 R, 09.12 R
人|rén|20|2026-12-29|23.11 R, 27.11 R, 09.12 R
有|yǒu|20|2026-12-29|23.11 H, 25.11 R, 29.11 R, 09.12 R
我|wǒ|20|2026-12-29|23.11 R, 27.11 R, 09.12 R
他|tā|20|2026-12-29|23.11 H, 25.11 R, 29.11 R, 09.12 R
这|zhè|1|2026-12-16|23.11 H, 25.11 H, 27.11 X, 29.11 X, 29.11 liste R, 03.12 X, reprise R, 09.12 X, reprise H, 15.12 H
个|gè|20|2026-12-29|23.11 R, 27.11 R, 09.12 R
们|men|20|2026-12-29|25.11 R, 29.11 R, 09.12 R
中|zhōng|20|2026-12-29|25.11 R, 29.11 R, 09.12 R
来|lái|8|2026-12-11|25.11 X, 27.11 H, 29.11 R, 03.12 R
上|shàng|20|2026-12-29|25.11 R, 29.11 R, 09.12 R
大|dà|20|2026-12-29|25.11 R, 29.11 R, 09.12 R
为|wèi / wéi|8|2026-12-17|25.11 X, 27.11 X, 29.11 X, 29.11 liste H, 01.12 R, 09.12 R
和|hé|8|2026-12-11|25.11 X, 27.11 H, 29.11 X, 29.11 liste R, 03.12 R
国|guó|20|2026-12-29|25.11 R, 29.11 R, 09.12 R
地|dì / de|8|2026-12-11|25.11 X, 27.11 H, 29.11 R, 03.12 R
到|dào|8|2026-12-17|25.11 X, 27.11 X, 29.11 H, 01.12 X, reprise R, 03.12 R, 09.12 R
以|yǐ|4|2026-12-19|25.11 X, 27.11 X, 29.11 X, 29.11 liste H, 01.12 H, 03.12 X, reprise H, 09.12 R, 15.12 H
说|shuō|20|2026-12-29|25.11 X, reprise X, 27.11 R, 01.12 R, 09.12 R
时|shí|8|2026-12-11|25.11 X, 27.11 X, 29.11 X, 29.11 liste R, 03.12 R
要|yào|20|2026-12-29|25.11 X, 27.11 R, 01.12 R, 09.12 R
就|jiù|3|2026-12-12|25.11 X, 27.11 X, 29.11 X, 29.11 liste X, 01.12 X, reprise H, 03.12 X, reprise X, 09.12 R
出|chū|20|2026-12-29|25.11 R, 29.11 R, 09.12 R
会|huì|3|2026-12-12|25.11 X, 27.11 X, 29.11 X, 29.11 liste H, 01.12 X, reprise H, 03.12 H, 09.12 R
可|kě|20|2026-12-29|25.11 X, 27.11 R, 01.12 R, 09.12 R
也|yě|8|2026-12-11|25.11 X, 27.11 X, reprise X, 29.11 X, 29.11 liste R, 03.12 R
你|nǐ|20|2026-12-29|25.11 R, 29.11 R, 09.12 R
对|duì|3|2026-12-12|25.11 X, 27.11 X, reprise X, 29.11 X, reprise (mot) X, 29.11 liste H, 01.12 H, 03.12 X, reprise X, 09.12 R
生|shēng|8|2026-12-17|25.11 X, 27.11 X, reprise X, 29.11 H, 01.12 R, 09.12 R
能|néng|8|2026-12-17|25.11 X, 27.11 X, 29.11 X, 29.11 liste H, 01.12 R, 09.12 R
而|ér|3|2026-12-12|25.11 X, 27.11 X, 29.11 X, 29.11 liste X, 01.12 H, 03.12 X, reprise X, 09.12 R
子|zǐ / zi|20|2026-12-29|27.11 R, 01.12 R, 09.12 R
那|nà|8|2026-12-17|27.11 X, reprise X, 29.11 X, reprise (mot) X, 29.11 liste H, 01.12 X, reprise H, 03.12 R, 09.12 R
得|de / dé / děi|8|2026-12-17|27.11 X, 29.11 X, 29.11 liste X, 01.12 R, 09.12 R
于|yú|1|2026-12-16|27.11 X, 29.11 X, 29.11 liste X, 01.12 X, reprise X, 03.12 H, 09.12 H, 15.12 X, reprise R
着|zhe / zháo|8|2026-12-17|27.11 X, 29.11 X, 29.11 liste X, 01.12 H, 03.12 R, 09.12 R
下|xià|20|2026-12-29|27.11 R, 01.12 R, 09.12 R
自|zì|3|2026-12-12|27.11 X, 29.11 X, 29.11 liste R, 03.12 X, reprise H, 09.12 R
之|zhī|1|2026-12-16|27.11 X, 29.11 X, 29.11 liste X, 01.12 H, 03.12 X, reprise X, 09.12 H, 15.12 X, reprise R
年|nián|20|2026-12-29|27.11 R, 01.12 R, 09.12 R
过|guò|4|2026-12-13|27.11 X, 29.11 X, 29.11 liste H, 01.12 R, 09.12 H
发|fā / fà|8|2026-12-11|27.11 X, 29.11 X, 29.11 liste R, 03.12 R
后|hòu|8|2026-12-11|27.11 X, reprise X, 29.11 R, 03.12 R
作|zuò|8|2026-12-11|27.11 X, 29.11 X, 29.11 liste R, 03.12 R
里|lǐ|8|2026-12-17|27.11 X, 29.11 H, 01.12 R, 09.12 R
用|yòng|4|2026-12-13|27.11 X, 29.11 X, reprise (mot) X, 29.11 liste H, 01.12 R, 09.12 H
道|dào|3|2026-12-12|27.11 X, reprise X, 29.11 X, 29.11 liste R, 03.12 X, reprise R, 09.12 R
行|xíng / háng|3|2026-12-18|27.11 X, 29.11 X, 29.11 liste X, 01.12 X, reprise X, 03.12 R, 09.12 X, reprise R, 15.12 R
所|suǒ|8|2026-12-17|27.11 X, 29.11 X, 29.11 liste X, 01.12 R, 09.12 R
然|rán|1|2026-12-16|27.11 X, 29.11 X, reprise (mot) X, 29.11 liste X, 01.12 X, reprise H, 03.12 X, reprise H, 09.12 H, 15.12 X, reprise R
家|jiā|20|2026-12-29|27.11 R, 01.12 R, 09.12 R
种|zhǒng / zhòng|8|2026-12-11|27.11 X, reprise X, 29.11 X, 29.11 liste R, 03.12 R
事|shì|8|2026-12-17|27.11 X, 29.11 X, 29.11 liste H, 01.12 X, reprise R, 03.12 R, 09.12 R
成|chéng|8|2026-12-17|27.11 X, 29.11 X, 29.11 liste X, 01.12 H, 03.12 R, 09.12 R
方|fāng|8|2026-12-17|27.11 X, reprise X, 29.11 X, 29.11 liste H, 01.12 R, 09.12 R
多|duō|8|2026-12-17|01.12 R, 09.12 R
经|jīng|8|2026-12-17|01.12 X, reprise H, 03.12 R, 09.12 R
么|me|8|2026-12-17|01.12 X, reprise H, 03.12 R, 09.12 R
去|qù|8|2026-12-17|01.12 H, 03.12 R, 09.12 R
法|fǎ|1|2026-12-16|01.12 X, reprise X, 03.12 H, 09.12 H, 15.12 H
学|xué|8|2026-12-17|01.12 R, 09.12 R
如|rú|1|2026-12-16|01.12 X, reprise H, 03.12 H, 09.12 X, reprise R, 15.12 H
都|dōu / dū|3|2026-12-12|01.12 X, reprise H, 03.12 X, reprise R, 09.12 R
同|tóng|4|2026-12-13|01.12 X, reprise X, 03.12 R, 09.12 H
现|xiàn|1|2026-12-16|01.12 X, reprise X, 03.12 X, reprise X, 09.12 H, 15.12 X, reprise H
当|dāng / dàng|8|2026-12-17|01.12 X, reprise X, 03.12 R, 09.12 R
没|méi|8|2026-12-17|01.12 X, reprise R, 03.12 R, 09.12 R
动|dòng|3|2026-12-12|03.12 X, reprise H, 09.12 R
面|miàn|8|2026-12-17|03.12 R, 09.12 R
起|qǐ|1|2026-12-16|03.12 X, reprise R, 09.12 H, 15.12 H
看|kàn|8|2026-12-17|03.12 R, 09.12 R
定|dìng|3|2026-12-12|03.12 H, 09.12 R
天|tiān|8|2026-12-17|03.12 R, 09.12 R
分|fēn / fèn|8|2026-12-17|03.12 R, 09.12 R
还|hái / huán|1|2026-12-16|03.12 X, reprise X, 09.12 X, reprise X, 15.12 X, reprise R
进|jìn|3|2026-12-12|03.12 X, reprise H, 09.12 R
好|hǎo / hào|8|2026-12-17|03.12 R, 09.12 R
小|xiǎo|8|2026-12-17|03.12 R, 09.12 R
部|bù|1|2026-12-16|03.12 X, reprise X, 09.12 H, 15.12 X
其|qí|1|2026-12-16|09.12 X, reprise X, 15.12 X, reprise X
些|xiē|1|2026-12-16|09.12 X, reprise X, 15.12 X
主|zhǔ|1|2026-12-16|09.12 X, reprise H, 15.12 H
样|yàng|1|2026-12-16|09.12 X, reprise X, 15.12 X
理|lǐ|3|2026-12-18|09.12 H, 15.12 R
心|xīn|3|2026-12-12|09.12 R
她|tā|3|2026-12-12|09.12 R
本|běn|1|2026-12-16|09.12 H, 15.12 H
前|qián|3|2026-12-18|09.12 X, reprise H, 15.12 R
开|kāi|3|2026-12-12|09.12 R
但|dàn|1|2026-12-16|09.12 X, reprise X, 15.12 X, reprise X
因|yīn|1|2026-12-16|09.12 H, 15.12 H
无|wú|1|2026-12-16|15.12 X
从|cóng|1|2026-12-16|15.12 X
使|shǐ|1|2026-12-16|15.12 X
者|zhě|1|2026-12-16|15.12 X
公|gōng|1|2026-12-16|15.12 X
力|lì|1|2026-12-16|15.12 X
想|xiǎng|1|2026-12-16|15.12 X
意|yì|1|2026-12-16|15.12 X
情|qíng|1|2026-12-16|15.12 X
它|tā|3|2026-12-18|15.12 R
实|shí|1|2026-12-16|15.12 X
军|jūn|3|2026-12-18|15.12 R
只|zhǐ / zhī|1|2026-12-16|15.12 X
第|dì|1|2026-12-16|15.12 X
机|jī|1|2026-12-16|15.12 H
把|bǎ|1|2026-12-16|15.12 X
日|rì|3|2026-12-18|15.12 R
十|shí|3|2026-12-18|15.12 R
工|gōng|3|2026-12-18|15.12 R
与|yǔ|1|2026-12-16|15.12 X
此|cǐ|1|2026-12-16|15.12 X
已|yǐ|1|2026-12-16|15.12 H
民|mín|1|2026-12-16|15.12 X
长|cháng / zhǎng|1|2026-12-16|15.12 X
`;

const GRADE = { R: 3, H: 2, X: 1 };

// Transforme l'historique texte en événements datés : { day: 'YYYY-MM-DD', grade, pass }
function parseHistory(str) {
  const events = [];
  let lastDay = null;
  let pass = 0;
  for (const raw of str.split(',').map((s) => s.trim()).filter(Boolean)) {
    const g = GRADE[raw.slice(-1)];
    const m = raw.match(/^(\d{2})\.(\d{2})/);
    if (m) {
      const day = `2026-${m[2]}-${m[1]}`;
      pass = day === lastDay ? pass + 1 : 0;
      lastDay = day;
    } else {
      pass += 1; // reprise / reprise (mot)
    }
    events.push({ day: lastDay, grade: g, pass });
  }
  return events;
}

export const PROGRESS = RAW.trim().split('\n').map((l) => {
  const [hanzi, pinyin, interval, next, history] = l.split('|');
  return { hanzi, pinyin, interval: Number(interval), next, events: parseHistory(history) };
});
