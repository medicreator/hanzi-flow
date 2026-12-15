// Vocabulaire HSK (ancien standard HSK 2.0, niveaux 1 et 2).
// Format : caractères | pinyin (syllabes séparées par des espaces) | sens en français
// Pack HSK 1 pré-chargé au premier lancement ; HSK 2 importable en 1 clic (Deck > Importer).

const HSK1 = `
爱|ài|aimer
八|bā|huit
爸爸|bà ba|papa
杯子|bēi zi|tasse, verre
北京|Běi jīng|Pékin
本|běn|classificateur (livres)
不|bù|ne… pas
不客气|bú kè qi|de rien
菜|cài|plat ; légume
茶|chá|thé
吃|chī|manger
出租车|chū zū chē|taxi
打电话|dǎ diàn huà|téléphoner
大|dà|grand
的|de|particule (possession)
点|diǎn|heure ; point
电脑|diàn nǎo|ordinateur
电视|diàn shì|télévision
电影|diàn yǐng|film
东西|dōng xi|chose, objet
都|dōu|tous, tout
读|dú|lire (à voix haute)
对不起|duì bu qǐ|pardon, désolé
多|duō|beaucoup
多少|duō shao|combien
儿子|ér zi|fils
二|èr|deux
饭店|fàn diàn|restaurant ; hôtel
飞机|fēi jī|avion
分钟|fēn zhōng|minute
高兴|gāo xìng|content
个|gè|classificateur (général)
工作|gōng zuò|travail ; travailler
狗|gǒu|chien
汉语|Hàn yǔ|chinois (langue)
好|hǎo|bien, bon
号|hào|numéro ; jour du mois
喝|hē|boire
和|hé|et, avec
很|hěn|très
后面|hòu miàn|derrière
回|huí|retourner
会|huì|savoir (faire) ; aller (futur)
几|jǐ|combien (petit nombre)
家|jiā|maison, famille
叫|jiào|s'appeler ; appeler
今天|jīn tiān|aujourd'hui
九|jiǔ|neuf
开|kāi|ouvrir ; conduire
看|kàn|regarder
看见|kàn jiàn|voir
块|kuài|yuan (oral) ; morceau
来|lái|venir
老师|lǎo shī|enseignant
了|le|particule (accompli)
冷|lěng|froid
里|lǐ|dans, à l'intérieur
六|liù|six
妈妈|mā ma|maman
吗|ma|particule interrogative
买|mǎi|acheter
猫|māo|chat
没关系|méi guān xi|ce n'est pas grave
没有|méi yǒu|ne pas avoir
米饭|mǐ fàn|riz cuit
名字|míng zi|nom
明天|míng tiān|demain
哪|nǎ|quel, lequel
哪儿|nǎr|où
那|nà|cela, ce…-là
呢|ne|particule (et… ?)
能|néng|pouvoir (capacité)
你|nǐ|tu, toi
年|nián|année
女儿|nǚ ér|fille (enfant)
朋友|péng you|ami
漂亮|piào liang|joli, beau
苹果|píng guǒ|pomme
七|qī|sept
前面|qián miàn|devant
钱|qián|argent
请|qǐng|s'il vous plaît ; inviter
去|qù|aller
热|rè|chaud
人|rén|personne
认识|rèn shi|connaître
三|sān|trois
商店|shāng diàn|magasin
上|shàng|sur ; monter
上午|shàng wǔ|matin
少|shǎo|peu
谁|shéi|qui
什么|shén me|quoi
十|shí|dix
时候|shí hou|moment
是|shì|être
书|shū|livre
水|shuǐ|eau
水果|shuǐ guǒ|fruit
睡觉|shuì jiào|dormir
说|shuō|parler, dire
四|sì|quatre
岁|suì|an (âge)
他|tā|il, lui
她|tā|elle
太|tài|trop
天气|tiān qì|météo
听|tīng|écouter
同学|tóng xué|camarade de classe
喂|wèi|allô
我|wǒ|je, moi
我们|wǒ men|nous
五|wǔ|cinq
喜欢|xǐ huan|aimer bien
下|xià|sous ; descendre ; prochain
下午|xià wǔ|après-midi
下雨|xià yǔ|pleuvoir
先生|xiān sheng|monsieur
现在|xiàn zài|maintenant
想|xiǎng|vouloir ; penser à
小|xiǎo|petit
小姐|xiǎo jiě|mademoiselle
些|xiē|quelques
写|xiě|écrire
谢谢|xiè xie|merci
星期|xīng qī|semaine
学生|xué sheng|élève, étudiant
学习|xué xí|étudier
学校|xué xiào|école
一|yī|un
衣服|yī fu|vêtement
医生|yī shēng|médecin
医院|yī yuàn|hôpital
椅子|yǐ zi|chaise
有|yǒu|avoir ; il y a
月|yuè|mois ; lune
在|zài|être à ; en train de
再见|zài jiàn|au revoir
怎么|zěn me|comment
怎么样|zěn me yàng|comment (ça va) ?
这|zhè|ceci, ce…-ci
中国|Zhōng guó|Chine
中午|zhōng wǔ|midi
住|zhù|habiter
桌子|zhuō zi|table
字|zì|caractère
昨天|zuó tiān|hier
坐|zuò|s'asseoir ; prendre (transport)
做|zuò|faire
`;

const HSK2 = `
吧|ba|particule (suggestion)
白|bái|blanc
百|bǎi|cent
帮助|bāng zhù|aider
报纸|bào zhǐ|journal
比|bǐ|comparer ; que (comparatif)
别|bié|ne… pas (impératif)
宾馆|bīn guǎn|hôtel
长|cháng|long
唱歌|chàng gē|chanter
出|chū|sortir
穿|chuān|porter (vêtements)
次|cì|fois
从|cóng|depuis, de
错|cuò|faux ; erreur
打篮球|dǎ lán qiú|jouer au basket
大家|dà jiā|tout le monde
到|dào|arriver ; jusqu'à
得|de|particule (complément de degré)
等|děng|attendre
弟弟|dì di|petit frère
第一|dì yī|premier
懂|dǒng|comprendre
对|duì|correct ; envers
房间|fáng jiān|chambre, pièce
非常|fēi cháng|extrêmement
服务员|fú wù yuán|serveur
高|gāo|haut, grand
告诉|gào su|dire, informer
哥哥|gē ge|grand frère
给|gěi|donner ; pour
公共汽车|gōng gòng qì chē|bus
公司|gōng sī|entreprise
贵|guì|cher
过|guo|particule (expérience)
还|hái|encore ; aussi
孩子|hái zi|enfant
好吃|hǎo chī|délicieux
黑|hēi|noir
红|hóng|rouge
火车站|huǒ chē zhàn|gare
机场|jī chǎng|aéroport
鸡蛋|jī dàn|œuf
件|jiàn|classificateur (vêtements, affaires)
教室|jiào shì|salle de classe
姐姐|jiě jie|grande sœur
介绍|jiè shào|présenter
进|jìn|entrer
近|jìn|proche
就|jiù|justement ; dès lors
觉得|jué de|trouver, penser
咖啡|kā fēi|café
开始|kāi shǐ|commencer
考试|kǎo shì|examen
可能|kě néng|possible ; peut-être
可以|kě yǐ|pouvoir (permission)
课|kè|cours, leçon
快|kuài|rapide
快乐|kuài lè|joyeux
累|lèi|fatigué
离|lí|à distance de
两|liǎng|deux (quantité)
路|lù|route, chemin
旅游|lǚ yóu|voyager
卖|mài|vendre
慢|màn|lent
忙|máng|occupé
每|měi|chaque
妹妹|mèi mei|petite sœur
门|mén|porte
男人|nán rén|homme
您|nín|vous (poli)
牛奶|niú nǎi|lait
女人|nǚ rén|femme
旁边|páng biān|à côté
跑步|pǎo bù|courir
便宜|pián yi|bon marché
票|piào|billet
妻子|qī zi|épouse
起床|qǐ chuáng|se lever
千|qiān|mille
晴|qíng|ensoleillé
去年|qù nián|l'année dernière
让|ràng|laisser ; faire faire
上班|shàng bān|aller au travail
身体|shēn tǐ|corps ; santé
生病|shēng bìng|tomber malade
生日|shēng rì|anniversaire
时间|shí jiān|temps
事情|shì qing|affaire, chose
手表|shǒu biǎo|montre
手机|shǒu jī|téléphone portable
送|sòng|offrir ; raccompagner
所以|suǒ yǐ|donc
它|tā|il, elle (objet, animal)
踢足球|tī zú qiú|jouer au football
题|tí|question (exercice)
跳舞|tiào wǔ|danser
外|wài|dehors
完|wán|finir
玩|wán|jouer, s'amuser
晚上|wǎn shang|soir
为什么|wèi shén me|pourquoi
问|wèn|demander
问题|wèn tí|question, problème
西瓜|xī guā|pastèque
希望|xī wàng|espérer
洗|xǐ|laver
向|xiàng|vers
小时|xiǎo shí|heure (durée)
笑|xiào|rire, sourire
新|xīn|nouveau
姓|xìng|nom de famille
休息|xiū xi|se reposer
雪|xuě|neige
颜色|yán sè|couleur
眼睛|yǎn jing|œil
羊肉|yáng ròu|viande de mouton
药|yào|médicament
要|yào|vouloir ; devoir
也|yě|aussi
已经|yǐ jīng|déjà
一起|yì qǐ|ensemble
意思|yì si|sens, signification
阴|yīn|nuageux
因为|yīn wèi|parce que
游泳|yóu yǒng|nager
右边|yòu biān|à droite
鱼|yú|poisson
元|yuán|yuan
远|yuǎn|loin
运动|yùn dòng|sport
再|zài|encore (à nouveau)
早上|zǎo shang|matin (tôt)
张|zhāng|classificateur (objets plats)
丈夫|zhàng fu|mari
找|zhǎo|chercher
着|zhe|particule (aspect duratif)
真|zhēn|vraiment
正在|zhèng zài|en train de
知道|zhī dào|savoir
准备|zhǔn bèi|préparer
走|zǒu|marcher ; partir
最|zuì|le plus
左边|zuǒ biān|à gauche
`;

function parse(block, level) {
  return block
    .trim()
    .split('\n')
    .map((line) => {
      const [hanzi, pinyin, meaning] = line.split('|');
      return { hanzi, pinyin, meaning, hsk: level };
    });
}

export const HSK_PACKS = {
  1: { label: 'HSK 1', words: parse(HSK1, 1) },
  2: { label: 'HSK 2', words: parse(HSK2, 2) },
};
