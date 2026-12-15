// Généré par scripts/build-chars.cjs — ne pas éditer à la main.
// Rang | caractère | pinyin | sens FR | sens EN (si pas de FR) | composants | mots fréquents (mot pinyin;…)
// Sources : fréquence Jun Da (Modern Chinese Character Frequency List), mots et définitions CC-CEDICT, décomposition cjk-decomp — via le paquet npm « hanzi ».
const RAW = `
1|的|de / dí / dì|de (possessif) ; vrai, cible||白勺|是的 shì de;真的 zhēn de;别的 bié de
2|一|yī|un|||一个 yī ge;一起 yī qǐ;一下 yī xià
3|是|shì|être ; oui||日𤴓|但是 dàn shì;是的 shì de;还是 hái shi
4|不|bù / bú|ne… pas||丆卜|不过 bù guò;不错 bù cuò;对不起 duì bu qǐ
5|了|le / liǎo / liào|particule (accompli) ; finir, comprendre||亅|为了 wèi le;了解 liǎo jiě;除了 chú le
6|在|zài|être à ; en train de||𠂇|现在 xiàn zài;正在 zhèng zài;实在 shí zài
7|人|rén|personne|||女人 nǚ rén;别人 bié ren;男人 nán rén
8|有|yǒu|avoir ; il y a||𠂇月|没有 méi yǒu;还有 hái yǒu;所有 suǒ yǒu
9|我|wǒ|je, moi||手戈|我们 wǒ men;自我 zì wǒ;我国 wǒ guó
10|他|tā|il, lui||亻也|他们 tā men;其他 qí tā;他人 tā rén
11|这|zhè / zhèi|ce…-ci, ceci||辶文|这个 zhè ge;这样 zhè yàng;这里 zhè lǐ
12|个|gè|classificateur général||人丨|一个 yī ge;这个 zhè ge;那个 nà ge
13|们|men|marque du pluriel||亻门|我们 wǒ men;他们 tā men;你们 nǐ men
14|中|zhōng / zhòng|milieu ; Chine||口丨|中国 Zhōng guó;其中 qí zhōng;中心 zhōng xīn
15|来|lái|venir||未丷|起来 qǐ lai;回来 huí lai;出来 chū lái
16|上|shàng|dessus ; monter||⺊一|上帝 Shàng dì;晚上 wǎn shang;马上 mǎ shàng
17|大|dà / dài|grand||人一|大家 dà jiā;大学 Dà xué;大概 dà gài
18|为|wèi / wéi|pour ; agir comme||力⺀|因为 yīn wèi;为什么 wèi shén me;认为 rèn wéi
19|和|hé / hè / huó / huò|et, avec ; paix||禾口|和平 hé píng;和谐 hé xié;和尚 hé shang
20|国|guó|pays||囗玉|美国 Měi guó;国家 guó jiā;中国 Zhōng guó
21|地|dì / de|terre, sol ; (adverbe -ment)||土也|地方 dì fāng;地址 dì zhǐ;地球 dì qiú
22|到|dào|arriver ; jusqu'à||至刂|看到 kàn dào;找到 zhǎo dào;得到 dé dào
23|以|yǐ|avec, par ; afin de||人|可以 kě yǐ;所以 suǒ yǐ;以为 yǐ wéi
24|说|shuō / shuì|parler, dire||讠兑|说话 shuō huà;听说 tīng shuō;传说 chuán shuō
25|时|shí|temps, moment||日寸|时候 shí hou;时间 shí jiān;小时 xiǎo shí
26|要|yào / yāo|vouloir ; falloir||覀女|需要 xū yào;不要 bù yào;重要 zhòng yào
27|就|jiù|alors, justement||京尤|就是 jiù shì;成就 chéng jiù;就要 jiù yào
28|出|chū|sortir||山|出来 chū lái;出去 chū qù;出现 chū xiàn
29|会|huì / kuài|savoir ; réunion||人云|机会 jī huì;约会 yuē huì;一会儿 yī huì r
30|可|kě|pouvoir ; mais||丁口|可以 kě yǐ;可能 kě néng;可是 kě shì
31|也|yě|aussi||乚|也许 yě xǔ;也就是说 yě jiù shì shuō;也好 yě hǎo
32|你|nǐ|tu, toi||亻尔|你们 nǐ men;你好 nǐ hǎo;迷你 mí nǐ
33|对|duì|correct ; envers ; paire||又寸|对不起 duì bu qǐ;绝对 jué duì;对于 duì yú
34|生|shēng|naître ; vie ; cru||龶|先生 xiān sheng;生活 shēng huó;发生 fā shēng
35|能|néng|pouvoir, capable||䏍|可能 kě néng;不能 bù néng;能够 néng gòu
36|而|ér|et, mais (écrit)||丆𦉫|而且 ér qiě;而已 ér yǐ;而是 ér shì
37|子|zi / zǐ|enfant ; suffixe nominal||了一|孩子 hái zi;儿子 ér zi;房子 fáng zi
38|那|nà / nǎ / nèi|cela||阝|那么 nà me;那个 nà ge;那些 nà xiē
39|得|de / dé / děi|obtenir ; particule de degré ; devoir||彳㝵|觉得 jué de;获得 huò dé;记得 jì de
40|于|yú|à, dans (écrit)||二亅|终于 zhōng yú;关于 guān yú;对于 duì yú
41|着|zhe / zháo / zhāo / zhù / zhuó|particule duratif ; toucher||羊目|意味着 yì wèi zhe;接着 jiē zhe;睡着 shuì zháo
42|下|xià|dessous ; descendre||一卜|一下 yī xià;下来 xià lai;下去 xià qù
43|自|zì|soi-même ; depuis||目丶|自己 zì jǐ;来自 lái zì;自由 zì yóu
44|之|zhī|de (écrit) ; le, la||丶|之前 zhī qián;之后 zhī hòu;之间 zhī jiān
45|年|nián|année||𠂉㐄|新年 xīn nián;龙年 lóng nián;今年 jīn nián
46|过|guò|passer ; particule d'expérience||辶寸|不过 bù guò;过来 guò lái;过去 guò qù
47|发|fā / fà|émettre ; cheveux||又|发现 fā xiàn;发生 fā shēng;头发 tóu fa
48|后|hòu|après ; derrière||⺁𠮛|然后 rán hòu;最后 zuì hòu;之后 zhī hòu
49|作|zuò|faire ; œuvre||亻乍|工作 gōng zuò;作为 zuò wéi;合作 hé zuò
50|里|lǐ|dans ; village||田土|这里 zhè lǐ;那里 nà li;哪里 nǎ lǐ
51|用|yòng|utiliser||冂|使用 shǐ yòng;不用 bù yòng;利用 lì yòng
52|道|dào|chemin ; dire ; doctrine||辶首|知道 zhī dào;难道 nán dào;道歉 dào qiàn
53|行|xíng / háng / xìng|aller ; OK ; rangée, métier||彳亍|进行 jìn xíng;行动 xíng dòng;不行 bù xíng
54|所|suǒ|lieu ; ce que||戶斤|所以 suǒ yǐ;所有 suǒ yǒu;所谓 suǒ wèi
55|然|rán|ainsi, ‑ment||肰灬|然后 rán hòu;当然 dāng rán;虽然 suī rán
56|家|jiā|maison, famille||宀豕|大家 dà jiā;回家 huí jiā;家伙 jiā huo
57|种|zhǒng / zhòng|sorte ; semer||禾中|这种 zhè zhǒng;那种 nà zhǒng;某种 mǒu zhǒng
58|事|shì|affaire, chose||亅|事情 shì qing;故事 gù shì;事实 shì shí
59|成|chéng / chèng|devenir ; réussir||万戈|成为 chéng wéi;成就 chéng jiù;成功 chéng gōng
60|方|fāng|carré ; côté ; méthode||亠|地方 dì fāng;方式 fāng shì;方法 fāng fǎ
61|多|duō|beaucoup||夕|多少 duō shǎo;多久 duō jiǔ;多么 duō me
62|经|jīng|passer par ; canon||纟𢀖|已经 yǐ jīng;曾经 céng jīng;经历 jīng lì
63|么|me / ma / yāo|suffixe (什么, 怎么)||丿厶|什么 shén me;怎么 zěn me;这么 zhè me
64|去|qù|aller||土厶|过去 guò qù;出去 chū qù;下去 xià qù
65|法|fǎ|loi ; méthode||氵去|无法 wú fǎ;办法 bàn fǎ;方法 fāng fǎ
66|学|xué|étudier||子|学校 xué xiào;大学 Dà xué;学生 xué sheng
67|如|rú|comme ; si||女口|如果 rú guǒ;如何 rú hé;如此 rú cǐ
68|都|dū / dōu|tous ; capitale||者阝|全都 quán dōu;都市 dū shì;首都 shǒu dū
69|同|tóng|même ; ensemble||冂𠮛|不同 bù tóng;同意 tóng yì;同时 tóng shí
70|现|xiàn|maintenant ; apparaître||王见|现在 xiàn zài;发现 fā xiàn;出现 chū xiàn
71|当|dāng / dàng|quand ; servir de||⺌彐|当然 dāng rán;当时 dāng shí;相当 xiāng dāng
72|没|méi / mò|ne pas (avoir)||氵殳|没有 méi yǒu;没什么 méi shén me;没关系 méi guān xi
73|动|dòng|bouger||云力|活动 huó dòng;行动 xíng dòng;动作 dòng zuò
74|面|miàn|visage ; surface ; nouilles||丆囬|里面 lǐ miàn;外面 wài miàn;上面 shàng miàn
75|起|qǐ|se lever ; commencer||走己|一起 yī qǐ;起来 qǐ lai;对不起 duì bu qǐ
76|看|kàn / kān|regarder||龵目|看到 kàn dào;看看 kàn kan;看见 kàn jiàn
77|定|dìng|fixer ; certain||宀𤴓|一定 yī dìng;肯定 kěn dìng;决定 jué dìng
78|天|tiān|ciel ; jour||一大|今天 jīn tiān;明天 míng tiān;昨天 zuó tiān
79|分|fēn / fèn|diviser ; minute ; point||八刀|分享 fēn xiǎng;分钟 fēn zhōng;部分 bù fen
80|还|hái / huán / huàn|encore ; rendre||辶不|还有 hái yǒu;还是 hái shi;还好 hái hǎo
81|进|jìn|entrer ; avancer||辶井|进行 jìn xíng;进来 jìn lái;进去 jìn qù
82|好|hǎo / hào|bien, bon||女子|好像 hǎo xiàng;好好 hǎo hǎo;好看 hǎo kàn
83|小|xiǎo|petit||亅八|小时 xiǎo shí;小姐 xiǎo jie;小心 xiǎo xīn
84|部|bù|partie ; ministère||咅阝|部分 bù fen;全部 quán bù;俱乐部 jù lè bù
85|其|qí|son, leur ; celui-là||甘|其他 qí tā;其实 qí shí;其中 qí zhōng
86|些|xiē|quelques||此二|这些 zhè xiē;那些 nà xiē;一些 yī xiē
87|主|zhǔ|maître ; principal||王丶|主意 zhǔ yi;主题 zhǔ tí;主角 zhǔ jué
88|样|yàng|forme, manière||木羊|这样 zhè yàng;一样 yī yàng;怎么样 zěn me yàng
89|理|lǐ|raison ; s'occuper de||王里|处理 chǔ lǐ;理解 lǐ jiě;理由 lǐ yóu
90|心|xīn|cœur||𠁼|开心 kāi xīn;担心 dān xīn;心情 xīn qíng
91|她|tā|elle||女也|她们 tā men;她玛 Tā mǎ;她经济 tā jīng jì
92|本|běn|racine ; classif. livres||木一|根本 gēn běn;本来 běn lái;日本 Rì běn
93|前|qián|devant ; avant||䒑刖|之前 zhī qián;以前 yǐ qián;面前 miàn qián
94|开|kāi|ouvrir ; démarrer||一廾|开始 kāi shǐ;离开 lí kāi;开心 kāi xīn
95|但|dàn|mais||亻旦|但是 dàn shì;但愿 dàn yuàn;不但 bù dàn
96|因|yīn|cause||囗大|因为 yīn wèi;原因 yuán yīn;因此 yīn cǐ
97|只|zhǐ / qí / zhī|seulement ; classif. animaux||口八|只是 zhǐ shì;只要 zhǐ yào;只有 zhǐ yǒu
98|从|cóng / cōng / zòng|depuis, de||人|从来 cóng lái;从没 cóng méi;自从 zì cóng
99|想|xiǎng|penser ; vouloir||相心|想到 xiǎng dào;想法 xiǎng fǎ;想象 xiǎng xiàng
100|实|shí|réel, vrai||宀头|其实 qí shí;确实 què shí;事实 shì shí
101|日|rì|soleil ; jour||口一|生日 shēng rì;日子 rì zi;今日 jīn rì
102|军|jūn|armée||冖车|将军 Jiāng jūn;冠军 guàn jūn;军队 jūn duì
103|者|zhě|celui qui (‑eur)||耂日|或者 huò zhě;受害者 shòu hài zhě;记者 jì zhě
104|意|yì|idée, sens||音心|意思 yì si;愿意 yuàn yì;注意 zhù yì
105|无|wú|sans, rien||一尢|无法 wú fǎ;无聊 wú liáo;无论 wú lùn
106|力|lì|force||丿|努力 nǔ lì;能力 néng lì;力量 lì liang
107|它|tā|il, elle (chose)||宀匕|它们 tā men;其它 qí tā;吉它 jí tā
108|与|yǔ / yù / yú|et, avec (écrit)||一|参与 cān yù;与众不同 yǔ zhòng bù tóng;与此同时 yǔ cǐ tóng shí
109|长|zhǎng / cháng|long ; chef, grandir||一|长官 zhǎng guān;长大 zhǎng dà;成长 chéng zhǎng
110|把|bǎ / bà|prendre ; particule d'objet||扌巴|把握 bǎ wò;把戏 bǎ xì;把柄 bǎ bǐng
111|机|jī|machine ; occasion||木几|机会 jī huì;手机 shǒu jī;飞机 fēi jī
112|十|shí|dix||一丨|十分 shí fēn;十二 shí èr;二十 èr shí
113|民|mín|peuple||巳|人民 rén mín;市民 shì mín;公民 gōng mín
114|第|dì|préfixe ordinal (第一)||⺮𢎨|第一 dì yī;第二 dì èr;第五 dì wǔ
115|公|gōng|public ; mâle||八厶|公司 gōng sī;办公室 bàn gōng shì;公寓 gōng yù
116|此|cǐ|ceci (écrit)||止匕|如此 rú cǐ;因此 yīn cǐ;彼此 bǐ cǐ
117|已|yǐ|déjà||己|已经 yǐ jīng;而已 ér yǐ;已婚 yǐ hūn
118|工|gōng|travail||一丄|工作 gōng zuò;特工 tè gōng;员工 yuán gōng
119|使|shǐ|faire faire ; utiliser||亻吏|即使 jí shǐ;使用 shǐ yòng;天使 tiān shǐ
120|情|qíng|sentiment ; situation||忄青|事情 shì qing;情况 qíng kuàng;心情 xīn qíng
121|明|míng|clair ; lendemain||日月|明白 míng bai;明天 míng tiān;证明 zhèng míng
122|性|xìng|nature ; sexe||忄生|同性恋 tóng xìng liàn;性感 xìng gǎn;女性 nǚ xìng
123|知|zhī|savoir||矢口|知道 zhī dào;通知 tōng zhī;不知 bù zhī
124|全|quán|entier, tout||人王|完全 wán quán;安全 ān quán;全部 quán bù
125|三|sān|trois||一二|三明治 sān míng zhì;三十 sān shí;三星 Sān xīng
126|又|yòu|de nouveau|||欲言又止 yù yán yòu zhǐ;玄之又玄 xuán zhī yòu xuán;又一次 yòu yī cì
127|关|guān|fermer ; relation||丷天|关系 guān xi;关于 guān yú;关注 guān zhù
128|点|diǎn|point ; heure||占灬|一点 yī diǎn;有点 yǒu diǎn;点儿 diǎn r
129|正|zhèng / zhēng|droit, juste ; en train de||一止|正在 zhèng zài;真正 zhēn zhèng;反正 fǎn zhèng
130|业|yè|métier, secteur||一|事业 shì yè;专业 zhuān yè;职业 zhí yè
131|外|wài|dehors, étranger||夕卜|外面 wài miàn;另外 lìng wài;意外 yì wài
132|将|jiāng / jiàng|futur ; général (armée)||丬𪧷|将军 Jiāng jūn;麻将 má jiàng;即将 jí jiāng
133|两|liǎng|deux||一|两者 liǎng zhě;两边 liǎng biān;两码事 liǎng mǎ shì
134|高|gāo|haut||冋|高兴 gāo xìng;高中 gāo zhōng;最高 zuì gāo
135|间|jiān / jiàn|entre ; pièce||门日|时间 shí jiān;房间 fáng jiān;之间 zhī jiān
136|由|yóu|par ; à cause de||凵|自由 zì yóu;理由 lǐ yóu;由于 yóu yú
137|问|wèn|demander||门口|问题 wèn tí;问候 wèn hòu;请问 qǐng wèn
138|很|hěn|très||彳艮|得很 de hěn;不很 bù hěn;很是 hěn shì
139|最|zuì|le plus||曰取|最后 zuì hòu;最近 zuì jìn;最终 zuì zhōng
140|重|zhòng / chóng|lourd ; important ; répéter||千里|重要 zhòng yào;重新 chóng xīn;严重 yán zhòng
141|并|bìng|et ; de plus||丷开|并且 bìng qiě;并不 bìng bù;并非 bìng fēi
142|物|wù|chose, objet||牛勿|礼物 lǐ wù;食物 shí wù;动物 dòng wù
143|手|shǒu|main||扌|手机 shǒu jī;凶手 xiōng shǒu;选手 xuǎn shǒu
144|应|yīng / yìng|devoir ; répondre||广|应该 yīng gāi;答应 dā ying;反应 fǎn yìng
145|战|zhàn|guerre, combat||占戈|挑战 tiǎo zhàn;战争 zhàn zhēng;战斗 zhàn dòu
146|向|xiàng|vers||宀口|方向 fāng xiàng;向前 xiàng qián;一向 yī xiàng
147|头|tóu / tou|tête||大⺀|头发 tóu fa;回头 huí tóu;头儿 tóu r
148|文|wén|écrit, langue||亠乂|文件 wén jiàn;博文 bó wén;文章 wén zhāng
149|体|tǐ|corps||亻本|体验 tǐ yàn;身体 shēn tǐ;尸体 shī tǐ
150|政|zhèng|politique||正⺙|政府 zhèng fǔ;政治 zhèng zhì;政策 zhèng cè
151|美|měi|beau ; Amérique||羊大|美国 Měi guó;完美 wán měi;美元 měi yuán
152|相|xiāng / xiàng|mutuel ; apparence||木目|相信 xiāng xìn;真相 zhēn xiàng;相当 xiāng dāng
153|见|jiàn / xiàn|voir||冂儿|看见 kàn jiàn;见到 jiàn dào;再见 zài jiàn
154|被|bèi|par (passif) ; couverture||衤皮|被捕 bèi bǔ;被告 bèi gào;被迫 bèi pò
155|利|lì|profit ; aiguisé||禾刂|利用 lì yòng;顺利 shùn lì;胜利 shèng lì
156|什|shén / shí|(什么) quoi||亻十|什么 shén me;为什么 wèi shén me;没什么 méi shén me
157|二|èr|deux||一|第二 dì èr;十二 shí èr;二十 èr shí
158|等|děng|attendre ; etc.||⺮寺|等等 děng děng;等待 děng dài;等级 děng jí
159|产|chǎn|produire||立厂|产生 chǎn shēng;产品 chǎn pǐn;财产 cái chǎn
160|或|huò|ou||戓一|或者 huò zhě;或许 huò xǔ;或是 huò shì
161|新|xīn|nouveau||亲斤|新年 xīn nián;更新 gēng xīn;重新 chóng xīn
162|己|jǐ|soi||乚|自己 zì jǐ;知己 zhī jǐ;身不由己 shēn bù yóu jǐ
163|制|zhì|fabriquer ; système||刂|控制 kòng zhì;制造 zhì zào;制作 zhì zuò
164|身|shēn|corps||𨈑丿|身上 shēn shang;身体 shēn tǐ;身边 shēn biān
165|果|guǒ|fruit ; résultat||田木|如果 rú guǒ;结果 jiē guǒ;效果 xiào guǒ
166|加|jiā|ajouter||力口|参加 cān jiā;加油 jiā yóu;加入 jiā rù
167|西|xī|ouest||兀囗|东西 dōng xī;墨西哥 Mò xī gē;西班牙 Xī bān yá
168|斯|sī|(transcription) ; ceci||其斤|德克萨斯 Dé kè sà sī;福尔摩斯 Fú ěr mó sī;俄罗斯 é luó sī
169|月|yuè|lune ; mois||冂二|岁月 suì yuè;月亮 yuè liang;蜜月 mì yuè
170|话|huà|parole||讠舌|电话 diàn huà;打电话 dǎ diàn huà;说话 shuō huà
171|合|hé / gě|joindre ; convenir||亼口|适合 shì hé;合作 hé zuò;合适 hé shì
172|回|huí|retourner ; fois||囗|回来 huí lai;回家 huí jiā;回去 huí qu
173|特|tè / té|spécial||牛寺|特别 tè bié;模特 mó tè;特工 tè gōng
174|代|dài|remplacer ; génération||亻弋|代表 dài biǎo;时代 Shí dài;年代 nián dài
175|内|nèi|intérieur||人冂|内容 nèi róng;内心 nèi xīn;内部 nèi bù
176|信|xìn|lettre ; croire||亻言|相信 xiāng xìn;信息 xìn xī;信任 xìn rèn
177|表|biǎo|montre ; tableau ; exprimer||龶𧘇|表现 biǎo xiàn;表演 biǎo yǎn;代表 dài biǎo
178|化|huà|changer ; ‑isation||亻匕|变化 biàn huà;文化 wén huà;化妆 huà zhuāng
179|老|lǎo|vieux||耂匕|老师 lǎo shī;老婆 lǎo pó;老兄 lǎo xiōng
180|给|gěi / jǐ|donner ; pour||纟合|给力 gěi lì;交给 jiāo gěi;送给 sòng gěi
181|世|shì|monde ; génération||廿|世界 shì jiè;乱世 luàn shì;去世 qù shì
182|位|wèi|place ; classif. personnes||亻立|各位 gè wèi;位置 wèi zhi;座位 zuò wèi
183|次|cì|fois||冫欠|再次 zài cì;下次 xià cì;每次 měi cì
184|度|dù|degré||又|速度 sù dù;态度 tài du;度过 dù guò
185|门|mén|porte|||出门 chū mén;开门 kāi mén;部门 bù mén
186|任|rèn|charge ; laisser||亻壬|任何 rèn hé;任务 rèn wu;信任 xìn rèn
187|常|cháng|souvent||龸吊|非常 fēi cháng;正常 zhèng cháng;经常 jīng cháng
188|先|xiān|d'abord||⺧儿|先生 xiān sheng;首先 shǒu xiān;领先 lǐng xiān
189|海|hǎi|mer||氵每|上海 Shàng hǎi;海滩 hǎi tān;海军 hǎi jūn
190|通|tōng|traverser ; communiquer||辶甬|通过 tōng guò;通知 tōng zhī;通常 tōng cháng
191|教|jiào / jiāo|enseigner||孝⺙|教堂 jiào táng;教练 jiào liàn;教授 jiāo shòu
192|儿|ér / er|enfant ; suffixe ‑r||丿乚|这儿 zhè r;哪儿 nǎ r;儿子 ér zi
193|原|yuán|original ; plaine||厂𤽄|原因 yuán yīn;原来 yuán lái;原谅 yuán liàng
194|东|dōng|est||七小|东西 dōng xī;东方 Dōng fāng;东京 Dōng jīng
195|声|shēng|son, voix||士𠃜|声音 shēng yīn;大声 dà shēng;声明 shēng míng
196|提|tí / dī|soulever ; mentionner||扌是|提供 tí gōng;提醒 tí xǐng;提出 tí chū
197|立|lì|se tenir debout||亠䒑|立刻 lì kè;立即 lì jí;建立 jiàn lì
198|及|jí|et ; atteindre||乃|以及 yǐ jí;及时 jí shí;埃及 āi jí
199|比|bǐ / bì|comparer||匕|比赛 bǐ sài;比较 bǐ jiào;比如 Bǐ rú
200|员|yuán|membre, employé||口贝|人员 rén yuán;演员 yǎn yuán;成员 chéng yuán
201|解|jiě / jiè / xiè|délier ; expliquer||角|了解 liǎo jiě;解释 jiě shì;解决 jiě jué
202|水|shuǐ|eau||亅|水平 shuǐ píng;水果 shuǐ guǒ;薪水 xīn shuǐ
203|名|míng|nom||夕口|名字 míng zi;排名 pái míng;名单 míng dān
204|真|zhēn|vrai||十具|真的 zhēn de;真是 zhēn shi;真正 zhēn zhèng
205|论|lùn / lún|discuter, théorie||讠仑|无论 wú lùn;讨论 tǎo lùn;评论 píng lùn
206|处|chǔ / chù|lieu ; traiter||夂卜|处理 chǔ lǐ;到处 dào chù;好处 hǎo chǔ
207|走|zǒu|marcher ; partir||土龰|带走 dài zǒu;拿走 ná zǒu;走开 zǒu kāi
208|义|yì|justice ; sens||乂丶|意义 yì yì;正义 zhèng yì;主义 zhǔ yì
209|各|gè|chacun||夂口|各位 gè wèi;各种 gè zhǒng;各自 gè zì
210|入|rù|entrer||人|进入 jìn rù;加入 jiā rù;投入 tóu rù
211|几|jǐ / jī|combien ; quelques||丿|几乎 jī hū;好几 hǎo jǐ;十几 shí jǐ
212|口|kǒu|bouche||囗|伤口 shāng kǒu;借口 jiè kǒu;出口 chū kǒu
213|认|rèn|reconnaître||讠人|认为 rèn wéi;认识 rèn shi;承认 chéng rèn
214|条|tiáo|bande ; classif. objets longs||夂朩|条件 tiáo jiàn;纸条 zhǐ tiáo;薯条 shǔ tiáo
215|平|píng|plat ; paix||干丷|公平 gōng píng;平安 Píng ān;和平 hé píng
216|系|xì|système ; relier||糸|关系 guān xi;联系 lián xì;没关系 méi guān xi
217|气|qì|air ; souffle||𠂉一⺄|生气 shēng qì;天气 tiān qì;客气 kè qi
218|题|tí|sujet, question||是页|问题 wèn tí;主题 zhǔ tí;话题 huà tí
219|活|huó|vivre||氵舌|生活 shēng huó;活动 huó dòng;干活 gàn huó
220|尔|ěr|tu (écrit) ; (transcription)||⺈小|比尔 Bǐ ěr;福尔摩斯 Fú ěr mó sī;偶尔 ǒu ěr
221|更|gēng / gèng|plus encore||一|更新 gēng xīn;更加 gèng jiā;更换 gēng huàn
222|别|bié / biè|autre ; ne pas||另刂|别人 bié ren;特别 tè bié;别的 bié de
223|打|dǎ / dá|frapper ; faire||扌丁|打电话 dǎ diàn huà;打算 dǎ suàn;打开 dǎ kāi
224|女|nǚ|femme||丆|女人 nǚ rén;女孩 nǚ hái;女士 nǚ shì
225|变|biàn|changer||亦又|改变 gǎi biàn;变成 biàn chéng;变化 biàn huà
226|四|sì|quatre||囗儿|四处 sì chù;周四 Zhōu sì;四周 sì zhōu
227|神|shén|dieu, esprit||礻申|精神 jīng shén;神秘 shén mì;神马 shén mǎ
228|总|zǒng|total ; toujours||𠮦心|总是 zǒng shì;总统 zǒng tǒng;总之 zǒng zhī
229|何|hé|quoi (écrit)||亻可|任何 rèn hé;如何 rú hé;为何 wèi hé
230|电|diàn|électricité||申乚|电话 diàn huà;打电话 dǎ diàn huà;电影 diàn yǐng
231|数|shù / shǔ / shuò|nombre ; compter||娄⺙|数字 shù zì;数据 shù jù;大多数 dà duō shù
232|安|ān|paix, sûr||宀女|安全 ān quán;晚安 wǎn ān;安排 ān pái
233|少|shǎo / shào|peu||小丿|多少 duō shǎo;至少 zhì shǎo;不少 bù shǎo
234|报|bào|journal ; rapporter||扌𠬝|报告 bào gào;报道 bào dào;报纸 bào zhǐ
235|才|cái|seulement alors ; talent||𠂇|刚才 gāng cái;天才 tiān cái;人才 rén cái
236|结|jié / jiē|nouer ; conclure||纟吉|结束 jié shù;结果 jiē guǒ;结婚 jié hūn
237|反|fǎn|inverse ; s'opposer||⺁又|反正 fǎn zhèng;反应 fǎn yìng;反对 fǎn duì
238|受|shòu|recevoir, subir||又|接受 jiē shòu;享受 xiǎng shòu;感受 gǎn shòu
239|目|mù|œil ; but||口二|节目 jié mù;目标 mù biāo;目前 mù qián
240|太|tài|trop||大丶|太太 tài tai;太阳 tài yang;犹太人 Yóu tài rén
241|量|liàng / liáng|quantité ; mesurer||日|力量 lì liang;能量 néng liàng;尽量 jǐn liàng
242|再|zài|encore une fois||一冉|再见 zài jiàn;不再 bù zài;再次 zài cì
243|感|gǎn|ressentir||咸心|感觉 gǎn jué;感谢 gǎn xiè;感到 gǎn dào
244|建|jiàn|construire||廴聿|建议 jiàn yì;建立 jiàn lì;建筑 jiàn zhù
245|务|wù|affaire, tâche||夂力|任务 rèn wu;服务 fú wù;事务所 shì wù suǒ
246|做|zuò|faire||亻故|做到 zuò dào;做出 zuò chū;叫做 jiào zuò
247|接|jiē|recevoir ; joindre||扌妾|接受 jiē shòu;直接 zhí jiē;接着 jiē zhe
248|必|bì|devoir, nécessaire||心丿|必须 bì xū;必要 bì yào;不必 bù bì
249|场|chǎng|lieu, terrain||土𠃓|现场 xiàn chǎng;机场 jī chǎng;市场 shì chǎng
250|件|jiàn|classif. choses||亻牛|事件 shì jiàn;文件 wén jiàn;条件 tiáo jiàn
251|计|jì|calculer ; plan||讠十|伙计 huǒ ji;计划 jì huà;设计 shè jì
252|管|guǎn|tube ; gérer||⺮官|不管 bù guǎn;尽管 jǐn guǎn;管理 guǎn lǐ
253|期|qī|période||其月|星期 xīng qī;期待 qī dài;假期 jià qī
254|市|shì|ville ; marché||亠巾|城市 chéng shì;市场 shì chǎng;市民 shì mín
255|直|zhí|droit ; directement||十|一直 yī zhí;直接 zhí jiē;简直 jiǎn zhí
256|德|dé|vertu ; Allemagne||彳𢛳|德国 Dé guó;德克萨斯 Dé kè sà sī;道德 dào dé
257|资|zī|capital, ressources||次贝|资料 zī liào;投资 tóu zī;资格 zī gé
258|命|mìng|vie ; ordre||亼叩|生命 shēng mìng;命令 mìng lìng;救命 jiù mìng
259|山|shān|montagne||丨凵|山姆 Shān mǔ;旧金山 Jiù jīn shān;赵本山 Zhào Běn shān
260|金|jīn|or, métal||全丷|现金 xiàn jīn;黄金 huáng jīn;金币 jīn bì
261|指|zhǐ|doigt ; montrer||扌旨|指纹 zhǐ wén;戒指 jiè zhi;指控 zhǐ kòng
262|克|kè|gramme ; vaincre||古儿|杰克 Jié kè;巧克力 qiǎo kè lì;扑克 pū kè
263|许|xǔ|permettre ; peut-être||讠午|也许 yě xǔ;或许 huò xǔ;允许 yǔn xǔ
264|统|tǒng|unifier ; système||纟充|总统 zǒng tǒng;系统 xì tǒng;传统 chuán tǒng
265|区|qū / ōu|zone, district||匚乂|地区 dì qū;区别 qū bié;社区 shè qū
266|保|bǎo|protéger||亻呆|保证 bǎo zhèng;保护 bǎo hù;保持 bǎo chí
267|至|zhì|jusqu'à||𠫔土|甚至 shèn zhì;至少 zhì shǎo;至于 zhì yú
268|队|duì|équipe||阝人|乐队 yuè duì;队伍 duì wǔ;军队 jūn duì
269|形|xíng|forme||开彡|形象 xíng xiàng;形容 xíng róng;形成 xíng chéng
270|社|shè|société||礻土|社会 shè huì;社区 shè qū;社交 shè jiāo
271|便|biàn / pián|pratique ; alors||亻更|随便 suí biàn;顺便 shùn biàn;方便 fāng biàn
272|空|kōng / kòng|vide ; ciel||穴工|空间 kōng jiān;空气 kōng qì;天空 tiān kōng
273|决|jué|décider||冫夬|决定 jué dìng;解决 jiě jué;决赛 jué sài
274|治|zhì|gouverner ; soigner||氵台|治疗 zhì liáo;政治 zhèng zhì;乔治 Qiáo zhì
275|展|zhǎn|déployer||尸|发展 fā zhǎn;展示 zhǎn shì;进展 jìn zhǎn
276|马|mǎ|cheval||一|马上 mǎ shàng;神马 shén mǎ;罗马 Luó mǎ
277|科|kē|discipline ; service||禾斗|科学 kē xué;科技 kē jì;科学家 kē xué jiā
278|司|sī|diriger ; société||𠮛|公司 gōng sī;司机 sī jī;上司 shàng si
279|五|wǔ|cinq||一|第五 dì wǔ;周五 Zhōu wǔ;星期五 Xīng qī wǔ
280|基|jī|base||其土|基本 jī běn;基地 Jī dì;基金 jī jīn
281|眼|yǎn|œil||目艮|眼睛 yǎn jing;眼泪 yǎn lèi;眼神 yǎn shén
282|书|shū|livre||丶|读书 dú shū;图书馆 tú shū guǎn;书写 shū xiě
283|非|fēi|ne pas être ; non‑|||非常 fēi cháng;除非 chú fēi;非洲 Fēi zhōu
284|则|zé|alors ; règle||贝刂|否则 fǒu zé;规则 guī zé;原则 yuán zé
285|听|tīng / tìng|écouter||口斤|听说 tīng shuō;听到 tīng dào;听见 tīng jiàn
286|白|bái|blanc||日|明白 míng bai;白痴 bái chī;白人 bái rén
287|却|què|pourtant||去卩|忘却 wàng què;冷却 lěng què;退却 tuì què
288|界|jiè|limite ; monde||田介|世界 shì jiè;全世界 quán shì jiè;界面 jiè miàn
289|达|dá|atteindre||辶大|到达 dào dá;表达 biǎo dá;达到 dá dào
290|光|guāng|lumière||⺌兀|时光 shí guāng;阳光 yáng guāng;光临 guāng lín
291|放|fàng|poser ; lâcher||方⺙|放弃 fàng qì;放松 fàng sōng;放下 fàng xià
292|强|qiáng|fort||弓虽|坚强 jiān qiáng;强大 qiáng dà;强奸 qiáng jiān
293|即|jí|c'est-à-dire ; aussitôt||卩|即使 jí shǐ;即将 jí jiāng;立即 lì jí
294|像|xiàng|ressembler ; portrait||亻象|好像 hǎo xiàng;偶像 ǒu xiàng;录像 lù xiàng
295|难|nán / nàn|difficile||又隹|难道 nán dào;难过 nán guò;困难 kùn nan
296|且|qiě|et de plus||月一|而且 ér qiě;并且 bìng qiě;况且 kuàng qiě
297|权|quán|droit, pouvoir||木又|权利 quán lì;权力 quán lì;豁免权 huò miǎn quán
298|思|sī|penser||田心|意思 yì si;不好意思 bù hǎo yì si;有意思 yǒu yì si
299|王|wáng|roi||一土|国王 guó wáng;女王 nǚ wáng;王子 wáng zǐ
300|象|xiàng|éléphant ; image||⺈|想象 xiǎng xiàng;印象 yìn xiàng;对象 duì xiàng
301|完|wán|finir||宀元|完全 wán quán;完成 wán chéng;完美 wán měi
302|设|shè|établir||讠殳|设计 shè jì;设备 shè bèi;假设 jiǎ shè
303|式|shì|forme, style||弋工|方式 fāng shì;正式 zhèng shì;模式 mó shì
304|色|sè / shǎi|couleur||⺈巴|出色 chū sè;角色 jué sè;彩色 cǎi sè
305|路|lù|route||⻊各|路上 lù shang;一路 yī lù;公路 gōng lù
306|记|jì|noter ; se souvenir||讠己|记得 jì de;忘记 wàng jì;记录 jì lù
307|南|nán|sud||十|南方 nán fāng;越南 Yuè nán;南京 Nán jīng
308|品|pǐn|produit ; qualité||口|毒品 dú pǐn;作品 zuò pǐn;产品 chǎn pǐn
309|住|zhù|habiter||亻主|抓住 zhuā zhù;记住 jì zhu;住手 zhù shǒu
310|告|gào|informer||⺧口|告诉 gào sù;报告 bào gào;广告 guǎng gào
311|类|lèi|catégorie||米大|人类 rén lèi;之类 zhī lèi;类似 lèi sì
312|求|qiú|demander, chercher||氺|要求 yāo qiú;请求 qǐng qiú;追求 zhuī qiú
313|据|jù / jū|selon||扌居|证据 zhèng jù;根据 gēn jù;数据 shù jù
314|程|chéng|procédure ; étape||禾呈|过程 guò chéng;程序 chéng xù;程度 chéng dù
315|北|běi|nord||匕|北京 Běi jīng;北方 běi fāng;东北 Dōng běi
316|边|biān|bord, côté||辶力|身边 shēn biān;那边 nà bian;这边 zhè biān
317|死|sǐ|mourir||歹匕|该死 gāi sǐ;死亡 sǐ wáng;杀死 shā sǐ
318|张|zhāng|ouvrir ; classif. objets plats||弓长|紧张 jǐn zhāng;夸张 kuā zhāng;张开 zhāng kāi
319|该|gāi|devoir ; ce||讠亥|应该 yīng gāi;该死 gāi sǐ;活该 huó gāi
320|交|jiāo|remettre ; échanger||六乂|交易 jiāo yì;交给 jiāo gěi;交通 jiāo tōng
321|规|guī|règle||夫见|规则 guī zé;规矩 guī ju;规定 guī dìng
322|万|wàn|dix mille||一|千万 qiān wàn;百万 bǎi wàn;万一 wàn yī
323|取|qǔ|prendre||耳又|获取 huò qǔ;取消 qǔ xiāo;领取 lǐng qǔ
324|拉|lā|tirer||扌立|伊拉克 Yī lā kè;莎拉 Shā lā;沙拉 shā lā
325|格|gé|case ; norme||木各|风格 fēng gé;价格 jià gé;资格 zī gé
326|望|wàng|regarder au loin ; espérer||肓王|希望 xī wàng;失望 shī wàng;愿望 yuàn wàng
327|觉|jué / jiào|sentir ; sommeil||见|觉得 jué de;感觉 gǎn jué;睡觉 shuì jiào
328|术|shù / zhú|technique, art||木丶|手术 shǒu shù;技术 jì shù;艺术 yì shù
329|领|lǐng|mener ; col||令页|领取 lǐng qǔ;领导 lǐng dǎo;领袖 lǐng xiù
330|共|gòng|commun ; ensemble||龷八|共同 gòng tóng;公共 gōng gòng;一共 yī gòng
331|确|què|certain||石角|确定 què dìng;确实 què shí;的确 dí què
332|传|chuán / zhuàn|transmettre||亻专|传说 chuán shuō;传统 chuán tǒng;传奇 chuán qí
333|师|shī|maître||帀|老师 lǎo shī;律师 lǜ shī;牧师 mù shī
334|观|guān / guàn|observer||又见|观众 guān zhòng;观察 guān chá;观点 guān diǎn
335|清|qīng|clair, pur||氵青|清楚 qīng chu;清醒 qīng xǐng;清理 qīng lǐ
336|今|jīn|aujourd'hui||亽|今天 jīn tiān;今晚 jīn wǎn;今年 jīn nián
337|切|qiè / qiē|couper ; tout||七刀|一切 yī qiè;切换 qiē huàn;确切 què qiè
338|院|yuàn|cour ; institution||阝完|医院 yī yuàn;学院 xué yuàn;法院 fǎ yuàn
339|让|ràng|laisser ; céder||讠上|让开 ràng kāi;让步 ràng bù;让路 ràng lù
340|识|shí / zhì|connaître||讠只|认识 rèn shi;意识 yì shí;标识 biāo shí
341|候|hòu|attendre ; saison|||时候 shí hou;有时候 yǒu shí hou;小时候 xiǎo shí hou
342|带|dài|ceinture ; apporter||卅|带来 dài lái;带走 dài zǒu;带上 dài shàng
343|导|dǎo|guider||巳寸|导致 dǎo zhì;领导 lǐng dǎo;导航 dǎo háng
344|争|zhēng|lutter||⺈|战争 zhàn zhēng;争取 zhēng qǔ;竞争 jìng zhēng
345|运|yùn|transporter ; chance||辶云|幸运 xìng yùn;好运 hǎo yùn;运动 yùn dòng
346|笑|xiào|rire||⺮夭|玩笑 wán xiào;开玩笑 kāi wán xiào;微笑 wēi xiào
347|飞|fēi|voler|||飞机 fēi jī;飞行 fēi xíng;起飞 qǐ fēi
348|风|fēng|vent||几乂|风格 fēng gé;风景 fēng jǐng;风险 fēng xiǎn
349|步|bù|pas||止𣥂|进步 jìn bù;散步 sàn bù;进一步 jìn yī bù
350|改|gǎi|changer, corriger||己⺙|改变 gǎi biàn;改为 gǎi wéi;改善 gǎi shàn
351|收|shōu|recevoir||丩⺙|收到 shōu dào;收获 shōu huò;收拾 shōu shi
352|根|gēn|racine||木艮|根本 gēn běn;根据 gēn jù;草根 cǎo gēn
353|干|gàn / gān|sec ; faire||一十|干吗 gàn má;干什么 gàn shén me;干净 gān jìng
354|造|zào|fabriquer||辶告|造成 zào chéng;创造 chuàng zào;制造 zhì zào
355|言|yán|parole||亠|语言 yǔ yán;留言 liú yán;而言 ér yán
356|联|lián|relier||耳关|联系 lián xì;联邦 lián bāng;联盟 lián méng
357|持|chí|tenir||扌寺|支持 zhī chí;保持 bǎo chí;坚持 jiān chí
358|组|zǔ|groupe||纟且|组织 zǔ zhī;小组 xiǎo zǔ;组合 zǔ hé
359|每|měi|chaque||𠂉母|每个 měi ge;每天 měi tiān;每次 měi cì
360|济|jì|aider ; économie (经济)||氵齐|经济 jīng jì;救济 jiù jì;济南 Jǐ nán
361|车|chē / jū|véhicule||七十|汽车 qì chē;开车 kāi chē;火车 huǒ chē
362|亲|qīn / qìng|parent ; embrasser||立朩|亲爱 qīn ài;父亲 fù qīn;母亲 mǔ qīn
363|极|jí|extrême||木及|极了 jí le;积极 jī jí;极度 jí dù
364|林|lín|forêt||木|森林 sēn lín;树林 Shù lín;柏林 Bó lín
365|服|fú|vêtement ; servir||月𠬝|衣服 yī fu;舒服 shū fu;服务 fú wù
366|快|kuài|rapide||忄夬|快乐 kuài lè;愉快 yú kuài;赶快 gǎn kuài
367|办|bàn|s'occuper de||力八|办法 bàn fǎ;怎么办 zěn me bàn;办公室 bàn gōng shì
368|议|yì|discuter||讠义|建议 jiàn yì;会议 huì yì;不可思议 bù kě sī yì
369|往|wǎng / wàng|vers ; passé||彳主|交往 jiāo wǎng;前往 qián wǎng;往往 wǎng wǎng
370|元|yuán|unité ; yuan||二儿|美元 měi yuán;元素 yuán sù;元首 yuán shǒu
371|英|yīng|héros ; Angleterre||艹央|英雄 yīng xióng;英国 Yīng guó;英里 yīng lǐ
372|士|shì|lettré ; soldat||十一|女士 nǚ shì;博士 bó shì;士兵 shì bīng
373|证|zhèng|preuve||讠正|保证 bǎo zhèng;证明 zhèng míng;证据 zhèng jù
374|近|jìn|proche||辶斤|最近 zuì jìn;附近 fù jìn;接近 jiē jìn
375|失|shī|perdre||夫|失去 shī qù;消失 xiāo shī;失望 shī wàng
376|转|zhuǎn / zhuàn|tourner||车专|转发 zhuǎn fā;转移 zhuǎn yí;转载 zhuǎn zǎi
377|夫|fū|mari ; homme||人二|丈夫 zhàng fu;夫人 fū ren;夫妇 fū fù
378|令|lìng|ordre ; faire que||亽龴|命令 mìng lìng;指令 zhǐ lìng;下令 xià lìng
379|准|zhǔn|standard ; précis||冫隹|准备 zhǔn bèi;标准 biāo zhǔn;准时 zhǔn shí
380|布|bù|tissu ; annoncer||𠂇巾|宣布 xuān bù;发布 fā bù;公布 gōng bù
381|始|shǐ|commencer||女台|开始 kāi shǐ;始终 shǐ zhōng;原始 yuán shǐ
382|怎|zěn|comment||乍心|怎么 zěn me;怎么样 zěn me yàng;怎样 zěn yàng
383|呢|ní / ne|particule (et… ?)||口尼|着呢 zhe ne;呢子 ní zi;呢喃 ní nán
384|存|cún|exister ; garder||𠂇仔|存在 cún zài;生存 shēng cún;幸存者 xìng cún zhě
385|未|wèi|pas encore||木一|未来 wèi lái;从未 cóng wèi;未婚妻 wèi hūn qī
386|远|yuǎn|loin||辶元|永远 yǒng yuǎn;远离 yuǎn lí;远远 yuǎn yuǎn
387|叫|jiào|appeler ; crier||口丩|叫做 jiào zuò;尖叫 jiān jiào;名叫 míng jiào
388|台|tái|plateforme ; Taïwan||厶口|舞台 wǔ tái;台上 tái shàng;台词 tái cí
389|单|dān / chán / shàn|seul ; liste||丷|简单 jiǎn dān;名单 míng dān;单身 dān shēn
390|影|yǐng|ombre ; film||景彡|电影 diàn yǐng;影响 yǐng xiǎng;摄影师 shè yǐng shī
391|具|jù|outil||目|玩具 wán jù;工具 gōng jù;具体 jù tǐ
392|罗|luó / luō|filet ; (transcription)||罒夕|罗马 Luó mǎ;俄罗斯 é luó sī;保罗 Bǎo luó
393|字|zì|caractère||宀子|名字 míng zi;数字 shù zì;字母 zì mǔ
394|爱|ài|aimer||友|亲爱 qīn ài;可爱 kě ài;爱情 ài qíng
395|击|jī|frapper||山|攻击 gōng jī;袭击 xí jī;点击 diǎn jī
396|流|liú|couler||氵㐬|流行 liú xíng;交流 jiāo liú;流血 liú xuè
397|备|bèi|préparer||夂田|准备 zhǔn bèi;设备 shè bèi;装备 zhuāng bèi
398|兵|bīng|soldat||𠔊|士兵 shì bīng;兵器 bīng qì;特种兵 tè zhǒng bīng
399|连|lián|relier ; même||辶车|连续 lián xù;连接 lián jiē;连环 lián huán
400|调|diào / tiáo|ajuster ; enquêter||讠周|调查 diào chá;调整 tiáo zhěng;低调 dī diào
401|深|shēn|profond||氵罙|深刻 shēn kè;深深 shēn shēn;深圳 Shēn zhèn
402|商|shāng|commerce||冏|商店 shāng diàn;商量 shāng liang;商业 shāng yè
403|算|suàn|calculer||⺮𥃲|打算 dǎ suàn;算是 suàn shì;就算 jiù suàn
404|质|zhì|qualité||𣂑贝|物质 wù zhì;人质 rén zhì;质疑 zhì yí
405|团|tuán|groupe||囗才|陪审团 péi shěn tuán;团队 tuán duì;一团糟 yī tuán zāo
406|集|jí|rassembler||隹木|集中 jí zhōng;收集 shōu jí;集团 jí tuán
407|百|bǎi|cent||一白|百万 bǎi wàn;一呼百应 yī hū bǎi yìng;百老汇 Bǎi lǎo huì
408|需|xū|avoir besoin||雨而|需要 xū yào;需求 xū qiú;必需 bì xū
409|价|jià / jie|prix||亻介|价值 jià zhí;代价 dài jià;价格 jià gé
410|花|huā|fleur ; dépenser||艹化|花园 huā yuán;烟花 yān huā;雪花 xuě huā
411|党|dǎng|parti||龸兄|共和党 Gòng hé dǎng;民主党 Mín zhǔ dǎng;黑手党 hēi shǒu dǎng
412|华|huá / huà|splendide ; Chine||化十|华盛顿 Huá shèng dùn;豪华 háo huá;华丽 huá lì
413|城|chéng|ville||土成|城市 chéng shì;城堡 chéng bǎo;费城 Fèi chéng
414|石|shí / dàn|pierre||丆口|石头 shí tou;钻石 zuàn shí;石油 shí yóu
415|级|jí|niveau||纟及|超级 chāo jí;等级 děng jí;升级 shēng jí
416|整|zhěng|entier ; ranger||敕正|整个 zhěng gè;整天 zhěng tiān;整理 zhěng lǐ
417|府|fǔ|administration||广付|政府 zhèng fǔ;市政府 shì zhèng fǔ;首府 shǒu fǔ
418|离|lí|s'éloigner de||禸|离开 lí kāi;距离 jù lí;离婚 lí hūn
419|况|kuàng|situation||冫兄|情况 qíng kuàng;状况 zhuàng kuàng;何况 hé kuàng
420|亚|yà|Asie ; second||一业|亚当 Yà dāng;亚瑟 Yà sè;亚洲 Yà zhōu
421|请|qǐng|prier ; inviter||讠青|邀请 yāo qǐng;申请 shēn qǐng;请求 qǐng qiú
422|技|jì|technique||扌支|技术 jì shù;技巧 jì qiǎo;科技 kē jì
423|际|jì|bord ; entre (国际)||阝示|实际上 shí jì shàng;国际 guó jì;实际 shí jì
424|约|yuē / yāo|environ ; rendez-vous||纟勺|约会 yuē huì;纽约 Niǔ yuē;约翰 Yuē hàn
425|示|shì|montrer||二小|表示 biǎo shì;显示 xiǎn shì;展示 zhǎn shì
426|复|fù|répéter ; complexe||𠂉|恢复 huī fù;复杂 fù zá;修复 xiū fù
427|病|bìng|maladie||疒丙|病人 bìng rén;生病 shēng bìng;病毒 bìng dú
428|息|xī|souffle ; nouvelle||自心|消息 xiāo xi;信息 xìn xī;休息 xiū xi
429|究|jiū|examiner||穴九|研究 yán jiū;究竟 jiū jìng;终究 zhōng jiū
430|线|xiàn|fil, ligne||纟戋|线索 xiàn suǒ;路线 lù xiàn;热线 rè xiàn
431|似|sì|sembler||亻以|似乎 sì hū;似的 shì de;类似 lèi sì
432|官|guān|fonctionnaire||宀㠯|长官 zhǎng guān;法官 fǎ guān;警官 jǐng guān
433|火|huǒ|feu|||火车 huǒ chē;开火 kāi huǒ;火灾 huǒ zāi
434|断|duàn|couper, rompre||斤|不断 bù duàn;判断 pàn duàn;打断 dǎ duàn
435|精|jīng|fin, raffiné ; esprit||米青|精神 jīng shén;精彩 jīng cǎi;精力 jīng lì
436|满|mǎn|plein||氵|充满 chōng mǎn;满足 mǎn zú;满意 mǎn yì
437|支|zhī|soutenir ; classif. stylos||十又|支持 zhī chí;支票 zhī piào;支付 zhī fù
438|视|shì|regarder||礻见|电视 diàn shì;视频 shì pín;监视 jiān shì
439|消|xiāo|disparaître ; annuler||氵肖|消息 xiāo xi;消失 xiāo shī;取消 qǔ xiāo
440|越|yuè|dépasser ; plus… plus||走戉|越来越 yuè lái yuè;穿越 chuān yuè;超越 chāo yuè
441|器|qì|appareil, organe||㗊犬|武器 wǔ qì;机器 jī qì;机器人 jī qì rén
442|容|róng|contenir ; visage||宀谷|容易 róng yì;内容 nèi róng;笑容 xiào róng
443|照|zhào|éclairer ; photo||昭灬|照片 zhào piàn;照顾 zhào gu;按照 àn zhào
444|须|xū|devoir ; barbe||彡页|必须 bì xū;无须 wú xū;胡须 hú xū
445|九|jiǔ|neuf||丿|马英九 Mǎ Yīng jiǔ;九月 Jiǔ yuè;十九 shí jiǔ
446|增|zēng|augmenter||土曾|增加 zēng jiā;新增 xīn zēng;增长 zēng zhǎng
447|研|yán|étudier, broyer||石开|研究 yán jiū;研究生 yán jiū shēng;研发 yán fā
448|写|xiě|écrire||冖与|书写 shū xiě;写信 xiě xìn;写作 xiě zuò
449|称|chēng / chèn / chèng|appeler ; peser||禾尔|称呼 chēng hu;称为 chēng wéi;声称 shēng chēng
450|企|qǐ|entreprise||人止|企业 qǐ yè;企图 qǐ tú;企鹅 qǐ é
451|八|bā|huit|||王八 wáng ba;八卦 bā guà;乱七八糟 luàn qī bā zāo
452|功|gōng|mérite ; efficacité||工力|成功 chéng gōng;功能 gōng néng;功夫 gōng fu
453|吗|mǎ / ma|particule interrogative||口马|干吗 gàn má;吗啡 mǎ fēi;吗哪 mǎ nǎ
454|包|bāo|sac ; envelopper||勹巳|红包 hóng bāo;包括 bāo kuò;面包 miàn bāo
455|片|piàn / piān|tranche ; film|||照片 zhào piàn;图片 tú piàn;唱片 chàng piàn
456|史|shǐ|histoire||中乂|历史 lì shǐ;有史以来 yǒu shǐ yǐ lái;史蒂夫 Shǐ dì fū
457|委|wěi / wēi|confier ; comité||禾女|评委 píng wěi;委员会 wěi yuán huì;委托 wěi tuō
458|乎|hū|particule (écrit)|||似乎 sì hū;几乎 jī hū;在乎 zài hu
459|查|chá / zhā|vérifier||木旦|调查 diào chá;检查 jiǎn chá;查看 chá kàn
460|轻|qīng|léger||车𢀖|年轻 nián qīng;轻松 qīng sōng;年轻人 nián qīng rén
461|易|yì|facile ; changer||日勿|容易 róng yì;交易 jiāo yì;来之不易 lái zhī bù yì
462|早|zǎo|tôt||日十|早上 zǎo shang;早安 zǎo ān;早餐 zǎo cān
463|曾|céng / zēng|déjà (passé)||日|曾经 céng jīng;不曾 bù céng;未曾 wèi céng
464|除|chú|sauf ; enlever||阝余|除了 chú le;除非 chú fēi;除夕 Chú xī
465|农|nóng|agriculture||巾𧘇|农场 nóng chǎng;农民 nóng mín;农历 nóng lì
466|找|zhǎo|chercher||扌戈|找到 zhǎo dào;寻找 xún zhǎo;找回 zhǎo huí
467|装|zhuāng|installer ; costume||壮衣|假装 jiǎ zhuāng;装置 zhuāng zhì;服装 fú zhuāng
468|广|guǎng|large||厂丶|广告 guǎng gào;广场 guǎng chǎng;广州 Guǎng zhōu
469|显|xiǎn|apparent||日业|明显 míng xiǎn;显然 xiǎn rán;显示 xiǎn shì
470|吧|bā / ba|particule de suggestion||口巴|酒吧 jiǔ bā;网吧 wǎng bā;吧唧 bā jī
471|阿|ā / à / a / ē|préfixe (阿姨)||阝可|阿姨 ā yí;迈阿密 Mài ā mì;阿门 ā mén
472|李|lǐ|prune ; Li||木子|行李 xíng li;李宇春 Lǐ Yǔ chūn;行李箱 xíng li xiāng
473|标|biāo|marque, norme||木示|目标 mù biāo;标准 biāo zhǔn;标识 biāo shí
474|谈|tán|parler||讠炎|谈谈 tán tán;谈话 tán huà;谈论 tán lùn
475|吃|chī / jí|manger||口乞|吃饭 chī fàn;好吃 hǎo chī;吃惊 chī jīng
476|图|tú|image ; plan||囗冬|图片 tú piàn;试图 shì tú;地图 dì tú
477|念|niàn|lire à voix haute ; penser à||今心|想念 xiǎng niàn;怀念 huái niàn;纪念 jì niàn
478|六|liù|six||亠八|周六 Zhōu liù;星期六 Xīng qī liù;十六 shí liù
479|引|yǐn|tirer, guider||弓丨|引起 yǐn qǐ;吸引 xī yǐn;引力 yǐn lì
480|历|lì|vivre ; calendrier||厂力|经历 jīng lì;历史 lì shǐ;简历 jiǎn lì
481|首|shǒu|tête ; premier||䒑自|首先 shǒu xiān;首页 shǒu yè;首席 shǒu xí
482|医|yī|médecine||匚矢|医生 yī shēng;医院 yī yuàn;医疗 yī liáo
483|局|jú|bureau ; situation||尸|结局 jié jú;出局 chū jú;局长 jú zhǎng
484|突|tū|soudain||穴犬|突然 tū rán;突破 tū pò;冲突 chōng tū
485|专|zhuān|spécial ; spécialisé||龴|专业 zhuān yè;专家 zhuān jiā;专辑 zhuān jí
486|费|fèi|frais ; dépenser||弗贝|免费 miǎn fèi;浪费 làng fèi;费用 fèi yòng
487|号|hào / háo|numéro ; date||口丂|号码 hào mǎ;信号 xìn hào;符号 fú hào
488|尽|jǐn / jìn|épuiser ; autant que||尺⺀|尽管 jǐn guǎn;尽力 jìn lì;尽快 jǐn kuài
489|另|lìng|autre||口力|另外 lìng wài;另一方面 lìng yī fāng miàn;另当别论 lìng dāng bié lùn
490|周|zhōu|semaine ; tour||田口|周围 zhōu wéi;周末 zhōu mò;周边 zhōu biān
491|较|jiào|relativement||车交|比较 bǐ jiào;计较 jì jiào;较量 jiào liàng
492|注|zhù|noter ; verser||氵主|注意 zhù yì;关注 guān zhù;注定 zhù dìng
493|语|yǔ / yù|langue||讠吾|语言 yǔ yán;英语 Yīng yǔ;法语 Fǎ yǔ
494|仅|jǐn|seulement||亻又|仅仅 jǐn jǐn;不仅 bù jǐn;不仅仅 bù jǐn jǐn
495|考|kǎo|examiner ; examen||耂丂|考虑 kǎo lǜ;考试 kǎo shì;思考 sī kǎo
496|落|luò / là|tomber||艹洛|部落 bù luò;角落 jiǎo luò;降落 jiàng luò
497|青|qīng|bleu-vert ; jeune||龶月|青春 qīng chūn;青年 qīng nián;青少年 qīng shào nián
498|随|suí|suivre||阝迶|随便 suí biàn;随时 suí shí;随着 suí zhe
499|选|xuǎn|choisir||辶先|选择 xuǎn zé;选项 xuǎn xiàng;选手 xuǎn shǒu
500|列|liè|rangée||歹刂|系列 xì liè;列车 liè chē;以色列 Yǐ sè liè
501|武|wǔ|militaire, martial||止|武器 wǔ qì;武术 wǔ shù;武装 wǔ zhuāng
502|红|hóng|rouge||纟工|红包 hóng bāo;红色 hóng sè;大红 dà hóng
503|响|xiǎng|son ; résonner||口向|影响 yǐng xiǎng;影响力 yǐng xiǎng lì;响起 xiǎng qǐ
504|虽|suī|bien que||口虫|虽然 suī rán;虽说 suī shuō;虽败犹荣 suī bài yóu róng
505|推|tuī|pousser||扌隹|推荐 tuī jiàn;推出 tuī chū;推测 tuī cè
506|势|shì|puissance, tendance||执力|姿势 zī shì;优势 yōu shì;形势 xíng shì
507|参|cān / shēn|participer||彡|参加 cān jiā;参与 cān yù;参议员 cān yì yuán
508|希|xī|espérer||乂布|希望 xī wàng;希腊 Xī là;希特勒 Xī tè lè
509|古|gǔ|ancien||十口|古怪 gǔ guài;古老 gǔ lǎo;古巴 Gǔ bā
510|众|zhòng|foule||人|观众 guān zhòng;公众 gōng zhòng;与众不同 yǔ zhòng bù tóng
511|构|gòu|construire||木勾|机构 jī gòu;结构 jié gòu;虚构 xū gòu
512|房|fáng|maison, pièce||户方|房子 fáng zi;房间 fáng jiān;厨房 chú fáng
513|半|bàn|moitié||丷|一半 yī bàn;半夜 bàn yè;大半夜 dà bàn yè
514|节|jié / jiē|fête ; section||艹𰆊|节目 jié mù;春节 Chūn jié;圣诞节 Shèng dàn jié
515|土|tǔ|terre||十一|土地 tǔ dì;土豆 tǔ dòu;国土 guó tǔ
516|投|tóu|jeter ; investir||扌殳|投票 tóu piào;投资 tóu zī;投入 tóu rù
517|某|mǒu|un certain||甘木|某种 mǒu zhǒng;某些 mǒu xiē;某人 mǒu rén
518|案|àn|cas, dossier||安木|案子 àn zi;答案 dá àn;档案 dàng àn
519|黑|hēi|noir||灬|黑暗 hēi àn;黑人 hēi rén;黑色 hēi sè
520|维|wéi|maintenir||纟隹|维持 wéi chí;思维 sī wéi;维护 wéi hù
521|革|gé|cuir ; révolution||廿|革命 gé mìng;改革 gǎi gé;皮革 pí gé
522|划|huà / huá|planifier ; ramer||戈刂|计划 jì huà;策划 cè huà;规划 guī huà
523|敌|dí|ennemi||舌⺙|敌人 dí rén;无敌 wú dí;敌意 dí yì
524|致|zhì|causer ; envoyer||至⺙|导致 dǎo zhì;一致 yī zhì;致命 zhì mìng
525|陈|chén|exposer ; ancien ; Chen||阝东|陈述 chén shù;陈奕迅 Chén Yì xùn;陈年 chén nián
526|律|lǜ|loi||彳聿|律师 lǜ shī;法律 fǎ lǜ;规律 guī lǜ
527|足|zú|pied ; suffisant||口龰|足够 zú gòu;满足 mǎn zú;足球 zú qiú
528|态|tài|attitude||太心|表态 biǎo tài;状态 zhuàng tài;态度 tài du
529|护|hù|protéger||扌户|保护 bǎo hù;护士 hù shi;辩护 biàn hù
530|七|qī|sept||乚一|乱七八糟 luàn qī bā zāo;十七 shí qī;七月 Qī yuè
531|兴|xìng / xīng|prospérer ; intérêt||八|高兴 gāo xìng;兴趣 xìng qù;兴奋 xīng fèn
532|派|pài|envoyer ; faction||氵𠂢|派对 pài duì;帮派 bāng pài;派出 pài chū
533|孩|hái|enfant||子亥|孩子 hái zi;女孩 nǚ hái;男孩 nán hái
534|验|yàn|examiner, tester||马佥|体验 tǐ yàn;经验 jīng yàn;实验室 shí yàn shì
535|责|zé|responsabilité||龶贝|负责 fù zé;责任 zé rèn;职责 zhí zé
536|营|yíng|camp ; gérer||艹|经营 jīng yíng;营地 yíng dì;营养 yíng yǎng
537|星|xīng|étoile||日生|星期 xīng qī;明星 míng xīng;星座 xīng zuò
538|够|gòu|assez||句多|能够 néng gòu;足够 zú gòu;不够 bù gòu
539|章|zhāng|chapitre||立早|勋章 xūn zhāng;文章 wén zhāng;徽章 huī zhāng
540|音|yīn|son||立日|音乐 yīn yuè;声音 shēng yīn;录音 lù yīn
541|跟|gēn|suivre ; avec||⻊艮|跟踪 gēn zōng;跟着 gēn zhe;高跟鞋 gāo gēn xié
542|志|zhì|volonté ; registre||士心|杂志 zá zhì;同志 tóng zhì;标志 biāo zhì
543|底|dǐ / de|fond||广氐|到底 dào dǐ;彻底 chè dǐ;底下 dǐ xia
544|站|zhàn|se tenir ; station||立占|网站 wǎng zhàn;站住 zhàn zhù;车站 chē zhàn
545|严|yán|sévère||亚厂|严重 yán zhòng;严肃 yán sù;严格 yán gé
546|巴|bā|(transcription) ; bus||𠃜乚|巴黎 Bā lí;嘴巴 zuǐ ba;古巴 Gǔ bā
547|例|lì|exemple||亻列|例如 lì rú;例外 lì wài;例子 lì zi
548|防|fáng|prévenir||阝方|消防 xiāo fáng;防止 fáng zhǐ;防守 fáng shǒu
549|族|zú|ethnie, clan||方|家族 jiā zú;种族 zhǒng zú;民族 mín zú
550|供|gōng / gòng|fournir||亻共|提供 tí gōng;供应 gōng yìng;招供 zhāo gòng
551|效|xiào|effet||交⺙|效果 xiào guǒ;有效 yǒu xiào;效劳 xiào láo
552|续|xù|continuer||纟卖|继续 jì xù;连续 lián xù;持续 chí xù
553|施|shī|appliquer||方㐌|措施 cuò shī;实施 shí shī;设施 shè shī
554|留|liú|rester ; garder||卯田|留下 liú xià;留言 liú yán;留给 liú gěi
555|讲|jiǎng|parler, expliquer||讠井|讲话 jiǎng huà;演讲 yǎn jiǎng;讲述 jiǎng shù
556|型|xíng|modèle, type||刑土|机型 jī xíng;发型 fà xíng;造型 zào xíng
557|料|liào|matériau||米斗|资料 zī liào;饮料 yǐn liào;材料 cái liào
558|终|zhōng|fin||纟冬|终于 zhōng yú;最终 zuì zhōng;始终 shǐ zhōng
559|答|dá / dā|répondre||⺮合|回答 huí dá;答应 dā ying;答案 dá àn
560|紧|jǐn|serré ; urgent||糸|紧张 jǐn zhāng;赶紧 gǎn jǐn;紧急 jǐn jí
561|黄|huáng|jaune||龷|黄金 huáng jīn;黄色 huáng sè;黄瓜 huáng guā
562|绝|jué|absolu ; couper||纟色|绝对 jué duì;拒绝 jù jué;绝不 jué bù
563|奇|qí / jī|étrange||大可|奇怪 qí guài;神奇 shén qí;奇迹 qí jì
564|察|chá|observer||宀祭|警察 jǐng chá;观察 guān chá;检察官 jiǎn chá guān
565|母|mǔ|mère|||母亲 mǔ qīn;父母 fù mǔ;字母 zì mǔ
566|京|jīng|capitale||小|北京 Běi jīng;东京 Dōng jīng;南京 Nán jīng
567|段|duàn|section, segment||殳|手段 shǒu duàn;阶段 jiē duàn;片段 piàn duàn
568|依|yī|dépendre ; selon||亻衣|依然 yī rán;依旧 yī jiù;依靠 yī kào
569|批|pī|lot ; critiquer||扌比|批准 pī zhǔn;批评 pī píng;批判 pī pàn
570|群|qún|groupe, foule||君羊|人群 rén qún;群众 qún zhòng;群体 qún tǐ
571|项|xiàng|élément, rubrique||工页|选项 xuǎn xiàng;项目 xiàng mù;项链 xiàng liàn
572|故|gù|raison ; ancien||古⺙|故事 gù shì;故意 gù yì;事故 shì gù
573|按|àn|appuyer ; selon||扌安|按照 àn zhào;按摩 àn mó;按键 àn jiàn
574|河|hé|rivière||氵可|爱河 ài hé;河边 hé biān;河流 hé liú
575|米|mǐ|riz ; mètre||木丷|玉米 yù mǐ;虾米 xiā mǐ;米奇 Mǐ qí
576|围|wéi|entourer||囗韦|周围 zhōu wéi;范围 fàn wéi;围脖 wéi bó
577|江|jiāng|fleuve||氵工|江山 Jiāng shān;江湖 jiāng hú;浙江 Zhè jiāng
578|织|zhī|tisser||纟只|组织 zǔ zhī;针织 zhēn zhī;编织 biān zhī
579|害|hài|nuire||宀|害怕 hài pà;伤害 shāng hài;厉害 lì hai
580|斗|dòu / dǒu|lutter||十⺀|战斗 zhàn dòu;奋斗 fèn dòu;斗争 dòu zhēng
581|双|shuāng|paire||又|双胞胎 shuāng bāo tāi;双方 shuāng fāng;双手 shuāng shǒu
582|境|jìng|frontière ; situation||土竟|环境 huán jìng;处境 chǔ jìng;困境 kùn jìng
583|客|kè|hôte, client||宀各|客户端 kè hù duān;客户 kè hù;客气 kè qi
584|纪|jì|époque ; discipline||纟己|世纪 shì jì;年纪 nián jì;纪念 jì niàn
585|采|cǎi / cài|cueillir||爫木|采取 cǎi qǔ;采访 cǎi fǎng;采用 cǎi yòng
586|举|jǔ|lever ; citer||兴|举行 jǔ xíng;一举 yī jǔ;选举 xuǎn jǔ
587|杀|shā|tuer||乂朩|谋杀 móu shā;杀人 shā rén;杀死 shā sǐ
588|攻|gōng|attaquer||工⺙|攻击 gōng jī;进攻 jìn gōng;攻城 gōng chéng
589|父|fù|père||八乂|父亲 fù qīn;父母 fù mǔ;神父 shén fu
590|苏|sū|ressusciter ; Su||艹办|苏格兰 Sū gé lán;苏联 Sū lián;苏打 sū dá
591|密|mì|dense ; secret||宀𡶇|秘密 mì mì;密码 mì mǎ;亲密 qīn mì
592|低|dī|bas||亻氐|低调 dī diào;降低 jiàng dī;低估 dī gū
593|朝|cháo / zhāo|vers ; dynastie||龺月|朝鲜 Cháo xiǎn;朝着 cháo zhe;今朝 jīn zhāo
594|友|yǒu|ami||𠂇又|朋友 péng you;好友 hǎo yǒu;男朋友 nán péng you
595|诉|sù|raconter ; procès||讠斥|告诉 gào sù;起诉 qǐ sù;诉讼 sù sòng
596|止|zhǐ|arrêter||⺊丄|阻止 zǔ zhǐ;停止 tíng zhǐ;为止 wéi zhǐ
597|细|xì|fin, mince||纟田|仔细 zǐ xì;详细 xiáng xì;细节 xì jié
598|愿|yuàn|souhaiter||原心|愿意 yuàn yì;愿望 yuàn wàng;宁愿 nìng yuàn
599|千|qiān|mille||十|千万 qiān wàn;几千 jǐ qiān;成千上万 chéng qiān shàng wàn
600|值|zhí|valoir||亻直|值得 zhí de;价值 jià zhí;值钱 zhí qián
601|仍|réng||still ; yet ; to remain|亻乃|仍然 réng rán;仍旧 réng jiù;频仍 pín réng
602|男|nán||male|田力|男人 nán rén;男孩 nán hái;男朋友 nán péng you
603|钱|qián||(surname) ; coin ; money|钅戋|钱包 qián bāo;金钱 jīn qián;赚钱 zhuàn qián
604|破|pò||to break ; to split ; broken|石皮|破坏 pò huài;突破 tū pò;打破 dǎ pò
605|网|wǎng||net ; network, a net|冂爻|网络 wǎng luò;网站 wǎng zhàn;上网 shàng wǎng
606|热|rè||heat ; to heat up ; fervent|执灬|热情 rè qíng;热闹 rè nao;热爱 rè ài
607|助|zhù||to help ; to assist|且力|帮助 bāng zhù;助手 zhù shǒu;助理 zhù lǐ
608|倒|dǎo / dào||to fall ; to collapse ; to topple|亻到|倒霉 dǎo méi;倒数 dào shǔ;倒下 dǎo xià
609|育|yù||nourish ; to rear|月|教育 jiào yù;体育 tǐ yù;体育馆 tǐ yù guǎn
610|属|shǔ / zhǔ||belong to ; category ; be subordinate to|尸禹|属于 shǔ yú;金属 jīn shǔ;专属 zhuān shǔ
611|坐|zuò||to sit ; to take a seat ; to take (a bus, airplane etc.)|土从|坐下 zuò xia;坐牢 zuò láo;乘坐 chéng zuò
612|帝|dì||emperor|巾|上帝 Shàng dì;帝国 dì guó;皇帝 huáng dì
613|限|xiàn||limit ; bound|阝艮|无限 wú xiàn;限制 xiàn zhì;限制级 xiàn zhì jí
614|船|chuán||a boat ; vessel ; ship|舟|船长 chuán zhǎng;飞船 fēi chuán;船票 chuán piào
615|脸|liǎn||face|月佥|丢脸 diū liǎn;脸色 liǎn sè;笑脸 xiào liǎn
616|职|zhí||office ; duty|耳只|职业 zhí yè;辞职 cí zhí;职责 zhí zé
617|速|sù||fast ; rapid ; quick|辶束|速度 sù dù;高速 gāo sù;加速 jiā sù
618|刻|kè||quarter (hour) ; (a measure word) ; to carve|亥刂|时刻 shí kè;立刻 lì kè;一刻 yī kè
619|乐|lè / yuè||(surname) ; happy ; laugh|小|快乐 kuài lè;音乐 yīn yuè;俱乐部 jù lè bù
620|否|fǒu / pǐ||to negate ; to deny ; not, clogged|不口|是否 shì fǒu;否则 fǒu zé;能否 néng fǒu
621|刚|gāng||hard ; firm ; strong|冈刂|刚刚 gāng gang;刚才 gāng cái;刚好 gāng hǎo
622|威|wēi||power ; might ; prestige|戌女|威胁 wēi xié;威士忌 wēi shì jì;夏威夷 Xià wēi yí
623|毛|máo||hair ; pore ; fur||毛病 máo bìng;毛衣 máo yī;毛巾 máo jīn
624|状|zhuàng||accusation ; suit ; state|丬犬|状态 zhuàng tài;状况 zhuàng kuàng;症状 zhèng zhuàng
625|率|lǜ / shuài||rate ; frequency, to lead ; command|亠|频率 pín lǜ;效率 xiào lǜ;几率 jī lǜ
626|甚|shèn||very ; extremely ; more (than)|甘匹|甚至 shèn zhì;甚至于 shèn zhì yú;更有甚者 gèng yǒu shèn zhě
627|独|dú||alone ; independent ; single|犭虫|孤独 gū dú;单独 dān dú;独自 dú zì
628|球|qiú||ball ; sphere|王求|地球 dì qiú;星球 xīng qiú;全球 quán qiú
629|般|bān||sort ; kind ; class|舟殳|一般 yī bān;一般来说 yī bān lái shuō;般配 bān pèi
630|普|pǔ||general ; popular ; everywhere|並日|普通 pǔ tōng;普通人 pǔ tōng rén;辛普森 Xīn pǔ sēn
631|怕|pà||to be afraid ; to fear|忄白|害怕 hài pà;可怕 kě pà;恐怕 kǒng pà
632|弹|dàn / tán||crossball ; bullet ; shot|弓单|子弹 zǐ dàn;炸弹 zhà dàn;导弹 dǎo dàn
633|校|xiào / jiào||proofread ; to check ; to compare, school|木交|学校 xué xiào;上校 shàng xiào;校长 xiào zhǎng
634|苦|kǔ||bitter ; intensely ; miserable|艹古|痛苦 tòng kǔ;辛苦 xīn kǔ;艰苦 jiān kǔ
635|创|chuàng / chuāng||a wound ; cut ; injury|仓刂|创造 chuàng zào;创意 chuàng yì;创作 chuàng zuò
636|假|jià / jiǎ||fake ; false ; artificial|亻叚|放假 fàng jià;假装 jiǎ zhuāng;假期 jià qī
637|久|jiǔ||(long) time ; (long) duration of time|勹|多久 duō jiǔ;好久 hǎo jiǔ;不久 bù jiǔ
638|错|cuò||mistake ; error ; blunder|钅昔|不错 bù cuò;错误 cuò wù;错过 cuò guò
639|承|chéng||to bear ; to carry ; to hold|氶三|承认 chéng rèn;承诺 chéng nuò;承受 chéng shòu
640|印|yìn||stamp ; seal ; mark|卩|印象 yìn xiàng;印度 Yìn dù;印第安 Yìn dì ān
641|晚|wǎn||evening ; night ; late|日免|今晚 jīn wǎn;晚上 wǎn shang;晚安 wǎn ān
642|兰|lán||orchid|丷三|弗兰克 Fú lán kè;爱尔兰 ài ěr lán;苏格兰 Sū gé lán
643|试|shì||to test ; to try ; experiment|讠式|测试 cè shì;试图 shì tú;尝试 cháng shì
644|股|gǔ||share ; portion ; section|月殳|屁股 pì gu;股票 gǔ piào;股份 gǔ fèn
645|拿|ná||to hold ; to seize ; to catch|合手|拿走 ná zǒu;拿来 ná lái;加拿大 Jiā ná dà
646|脑|nǎo||brain|月|电脑 diàn nǎo;脑子 nǎo zi;脑袋 nǎo dai
647|预|yù||to advance ; in advance ; beforehand|予页|预测 yù cè;预约 yù yuē;预言 yù yán
648|谁|shéi / shuí||who, who|讠隹|谁知 shéi zhī;谁料 shéi liào;鹿死谁手 lù sǐ shéi shǒu
649|益|yì||benefit ; increase|皿|利益 lì yì;公益 gōng yì;有益 yǒu yì
650|阳|yáng||positive (electric.) ; sun|阝日|太阳 tài yang;阳光 yáng guāng;阳台 yáng tái
651|若|ruò||to seem ; like ; as|艹右|受宠若惊 shòu chǒng ruò jīng;若干 ruò gān;若无其事 ruò wú qí shì
652|哪|nǎ / na / něi||how ; which, (final part. preceded by N), which (followed by M or Num)|口那|哪儿 nǎ r;哪里 nǎ lǐ;哪个 nǎ ge
653|微|wēi||micro ; tiny ; miniature|彳|微笑 wēi xiào;微博客 wēi bó kè;微博 Wēi bó
654|尼|ní||Buddhist nun ; (often used in phonetic spellings)|尸匕|尼玛 Ní mǎ;丹尼 Dān ní;尼克 Ní kè
655|继|jì||to continue ; to follow after ; then|纟|继续 jì xù;继承 jì chéng;继父 jì fù
656|送|sòng||to deliver ; to carry ; to give (as a present)|辶关|送给 sòng gěi;发送 fā sòng;传送 chuán sòng
657|急|jí||hurried ; worried|刍心|紧急 jǐn jí;着急 zháo jí;急救 jí jiù
658|血|xuè / xiě||blood, blood|皿丶|吸血鬼 xī xuè guǐ;血液 xuè yè;流血 liú xuè
659|惊|jīng||to start ; to be frightened ; to be scared|忄京|惊喜 jīng xǐ;惊讶 jīng yà;吃惊 chī jīng
660|伤|shāng||injure ; injury ; wound|亻|伤害 shāng hài;受伤 shòu shāng;伤心 shāng xīn
661|素|sù||plain ; element|龶糸|因素 yīn sù;元素 yuán sù;维生素 wéi shēng sù
662|药|yào||medicine ; drug ; cure|艹约|药物 yào wù;炸药 zhà yào;毒药 dú yào
663|适|shì||to fit ; to suit|辶舌|适合 shì hé;合适 hé shì;适应 shì yìng
664|波|bō||wave ; ripple ; storm|氵皮|波士顿 Bō shì dùn;奔波 bēn bō;波特 Bō tè
665|夜|yè||night|亠|夜间 yè jiān;夜晚 yè wǎn;半夜 bàn yè
666|省|xǐng / shěng||frugal ; save ; to omit|少目|节省 jié shěng;反省 fǎn xǐng;不省人事 bù xǐng rén shì
667|初|chū||at first ; (at the) beginning ; first|衤刀|当初 dāng chū;初一 chū yī;最初 zuì chū
668|喜|xǐ||to be fond of ; to like ; to enjoy|士|喜欢 xǐ huan;惊喜 jīng xǐ;恭喜 gōng xǐ
669|卫|wèi||to guard ; to protect ; to defend|𰆊一|大卫 Dà wèi;卫星 wèi xīng;卫生 wèi shēng
670|源|yuán||root ; source ; origin|氵原|资源 Zī yuán;来源 lái yuán;财源 cái yuán
671|食|shí / sì||animal feed ; eat ; food, to feed|亽艮|食物 shí wù;食品 shí pǐn;美食 měi shí
672|险|xiǎn||danger (ous) ; rugged|阝佥|危险 wēi xiǎn;冒险 mào xiǎn;保险 bǎo xiǎn
673|待|dài / dāi||stay ; delay, wait ; treat|彳寺|期待 qī dài;等待 děng dài;对待 duì dài
674|述|shù||to state ; to tell ; to narrate|辶术|描述 miáo shù;陈述 chén shù;讲述 jiǎng shù
675|陆|lù / liù||six (fraud-proof), (surname) ; shore ; land|阝击|登陆 dēng lù;大陆 Dà lù;着陆 zhuó lù
676|习|xí||to practice ; to study ; habit|亠|习惯 xí guàn;学习 xué xí;练习 liàn xí
677|置|zhì||to install ; to place ; to put|罒直|位置 wèi zhi;难以置信 nán yǐ zhì xìn;装置 zhuāng zhì
678|居|jū||reside|尸古|居然 jū rán;邻居 lín jū;居民 jū mín
679|劳|láo||toil|艹|效劳 xiào láo;麦当劳 Mài dāng láo;疲劳 pí láo
680|财|cái||money ; wealth ; riches|贝才|财富 cái fù;恭喜发财 gōng xǐ fā cái;财产 cái chǎn
681|环|huán||bracelet ; ring (not for finger) ; to surround|王不|环境 huán jìng;连环 lián huán;环节 huán jié
682|排|pái / pǎi||a platoon ; line up, row of logs or boards|扌非|安排 ān pái;排名 pái míng;排队 pái duì
683|福|fú||good fortune|礻畐|幸福 xìng fú;祝福 zhù fú;福尔摩斯 Fú ěr mó sī
684|纳|nà||to accept ; to pay (tax etc.)|纟内|纳粹 Nà cuì;纳米 nà mǐ;维也纳 Wéi yě nà
685|欢|huān||joyous ; happy ; pleased|又欠|喜欢 xǐ huan;欢迎 huān yíng;欢乐 huān lè
686|雷|léi||(surname) ; thunder|雨田|雷达 léi dá;格雷 Gé léi;地雷 dì léi
687|警|jǐng||to alert ; to warn|敬言|警察 jǐng chá;警官 jǐng guān;警方 jǐng fāng
688|获|huò||to catch ; to obtain ; to capture, reap|艹犾|获得 huò dé;获取 huò qǔ;收获 shōu huò
689|模|mó||imitate ; model ; norm|木莫|模特 mó tè;模式 mó shì;模仿 mó fǎng
690|充|chōng||fill ; satisfy ; fulfill|亠允|充满 chōng mǎn;充分 chōng fèn;补充 bǔ chōng
691|负|fù||lose ; negative (math. etc.) ; to bear|⺈贝|负责 fù zé;欺负 qī fu;负担 fù dān
692|云|yún||(classical) to say, cloud ; (abbr.) for Yunnan ; surname|二厶|风云 fēng yún;浮云 fú yún;多云 duō yún
693|停|tíng||to stop ; to halt|亻亭|停止 tíng zhǐ;停下 tíng xià;停车 tíng chē
694|木|mù||tree ; wood|十八|木头 mù tou;木偶 mù ǒu;麻木 má mù
695|游|yóu||to walk ; to tour ; to roam|氵斿|游戏 yóu xì;旅游 lǚ yóu;游泳 yóu yǒng
696|龙|lóng||dragon ; imperial ; Long (a surname)|匕|龙年 lóng nián;龙马精神 lóng mǎ jīng shén;生龙活虎 shēng lóng huó hǔ
697|树|shù||tree|木对|树林 Shù lín;圣诞树 Shèng dàn shù;树枝 shù zhī
698|疑|yí||to doubt ; to misbelieve ; to suspect|𠤕|怀疑 huái yí;毫无疑问 háo wú yí wèn;质疑 zhì yí
699|层|céng||a measure word for layers ; laminated ; repeated|尸云|高层 gāo céng;层次 céng cì;层面 céng miàn
700|冷|lěng||cold|冫令|冷静 lěng jìng;寒冷 hán lěng;冷漠 lěng mò
701|洲|zhōu||continent ; island|氵州|非洲 Fēi zhōu;欧洲 ōu zhōu;亚洲 Yà zhōu
702|冲|chōng / chòng||to rinse ; to collide ; to water|冫中|冲动 chōng dòng;冲浪 chōng làng;冲突 chōng tū
703|射|shè||radio- (chem.) ; shoot|身寸|注射 zhù shè;发射 fā shè;射击 shè jī
704|略|luè||plan ; strategy ; outline|田各|忽略 hū lüè;策略 cè lüè;战略 zhàn lüè
705|范|fàn||pattern ; model ; example|艹氾|范围 fàn wéi;示范 shì fàn;范儿 fàn r
706|竟|jìng||unexpectedly ; actually ; to go so far as to|音儿|竟然 jìng rán;究竟 jiū jìng;毕竟 bì jìng
707|句|jù||(a measure word, for sentences or lines of verse) ; sentence|勹口|句子 jù zi;换句话说 huàn jù huà shuō;句号 jù hào
708|室|shì||room|宀至|办公室 bàn gōng shì;实验室 shí yàn shì;卧室 wò shì
709|异|yì||(interj.) ; raise ; to stop, different|巳艹|异常 yì cháng;异性 yì xìng;怪异 guài yì
710|激|jī||to arouse ; to incite ; to excite|氵敫|激动 jī dòng;感激 gǎn jī;刺激 cì jī
711|汉|hàn||Chinese ; name of a dynasty|氵又|汉堡 Hàn bǎo;汉城 Hàn chéng;流浪汉 liú làng hàn
712|村|cūn||village|木寸|乡村 xiāng cūn;村子 cūn zi;村庄 cūn zhuāng
713|哈|hā / hǎ||laughter ; yawn, a Pekinese ; a pug|口合|哈哈 hā hā;哈里 Hā lǐ;哈利 Hā lì
714|策|cè||method ; plan ; policy|⺮朿|策略 cè lüè;策划 cè huà;政策 zhèng cè
715|演|yǎn||to develop ; to evolve ; to practice|氵寅|表演 biǎo yǎn;演员 yǎn yuán;演出 yǎn chū
716|简|jiǎn||simple|⺮间|简单 jiǎn dān;简直 jiǎn zhí;简历 jiǎn lì
717|卡|kǎ / qiǎ||to check ; to stop ; to block|上卜|卡车 kǎ chē;信用卡 xìn yòng kǎ;卡尔 Kǎ ěr
718|罪|zuì||guilt ; crime ; fault|罒非|犯罪 fàn zuì;罪犯 zuì fàn;罪名 zuì míng
719|判|pàn||to judge ; to sentence ; to discriminate|半刂|审判 shěn pàn;判断 pàn duàn;谈判 tán pàn
720|担|dān / dàn||to undertake ; to carry ; to shoulder|扌旦|担心 dān xīn;承担 chéng dān;负担 fù dān
721|州|zhōu||(United States) state ; province ; sub-prefecture||加州 Jiā zhōu;广州 Guǎng zhōu;德州 Dé zhōu
722|静|jìng||still ; calm ; quiet|青争|冷静 lěng jìng;安静 ān jìng;平静 píng jìng
723|退|tuì||retreat ; to decline ; to move back|辶艮|退出 tuì chū;退后 tuì hòu;退休 tuì xiū
724|既|jì||already ; since ; both... (and...)|旡|既然 jì rán;一如既往 yī rú jì wǎng;既定 jì dìng
725|衣|yī / yì||clothes, gown ; to dress ; to wear|亠𧘇|衣服 yī fu;大衣 dà yī;毛衣 máo yī
726|您|nín||you (formal)|你心|您好 nín hǎo
727|宗|zōng||school ; sect ; purpose|宀示|宗教 zōng jiào;正宗 zhèng zōng;宗师 zōng shī
728|积|jī||to amass ; to accumulate ; to store|禾只|积极 jī jí;积分 jī fēn;面积 miàn jī
729|余|yú||extra ; surplus ; remaining|人|余生 yú shēng;业余 yè yú;其余 qí yú
730|痛|tòng||ache ; pain ; sorrow|疒甬|痛苦 tòng kǔ;头痛 tóu tòng;疼痛 téng tòng
731|检|jiǎn||to check ; to examine ; to inspect|木佥|检查 jiǎn chá;检察官 jiǎn chá guān;检测 jiǎn cè
732|差|chà / chā / chāi / cī||difference ; discrepancy ; to differ|羊工|差不多 chà bu duō;差点 chà diǎn;差劲 chà jìn
733|富|fù||rich|宀畐|财富 cái fù;丰富 fēng fù;富有 fù yǒu
734|灵|líng||alert ; departed soul ; efficacious|彐火|灵魂 líng hún;心灵 xīn líng;灵感 líng gǎn
735|协|xié||cooperate ; harmonize ; to help|十办|协议 xié yì;协会 xié huì;协助 xié zhù
736|角|jué / jiǎo||angle ; horn ; horn-shaped, Chinese musical note|⺈用|角色 jué sè;主角 zhǔ jué;角度 jiǎo dù
737|占|zhàn / zhān||to observe ; to divine, to divine, to occupy ; to constitute|⺊口|占据 zhàn jù;占领 zhàn lǐng;占有 zhàn yǒu
738|配|pèi||to join ; to fit ; to mate|酉己|配合 pèi hé;搭配 dā pèi;匹配 pǐ pèi
739|征|zhēng||attack ; levy (troops or taxes) ; journey|彳正|征服 zhēng fú;象征 xiàng zhēng;特征 tè zhēng
740|修|xiū||to decorate ; to embellish ; to repair||修复 xiū fù;装修 zhuāng xiū;修好 xiū hǎo
741|皮|pí||leather ; skin ; fur|又|皮肤 pí fū;皮带 pí dài;眼皮 yǎn pí
742|挥|huī||scatter ; wield ; wipe away|扌军|发挥 fā huī;指挥 zhǐ huī;指挥官 zhǐ huī guān
743|胜|shèng / shēng||(also sheng4) able to do ; competent enough to, peptide, victorious|月生|胜利 shèng lì;获胜 huò shèng;战胜 zhàn shèng
744|降|jiàng / xiáng||to drop ; to fall ; to come down|阝夅|降临 jiàng lín;下降 xià jiàng;降落 jiàng luò
745|阶|jiē||rank or step ; stairs|阝介|阶段 jiē duàn;台阶 tái jiē;阶梯 jiē tī
746|审|shěn||to examine ; to investigate ; carefully|宀申|陪审团 péi shěn tuán;审判 shěn pàn;审讯 shěn xùn
747|沉|chén||submerge ; immerse ; sink|氵冗|沉默 chén mò;沉重 chén zhòng;沉浸 chén jìn
748|坚|jiān||strong ; solid ; firm|土|坚持 jiān chí;坚强 jiān qiáng;坚定 jiān dìng
749|善|shàn||good|口|慈善 cí shàn;善良 shàn liáng;友善 yǒu shàn
750|妈|mā||ma ; mamma|女马|妈妈 mā ma;老妈 lǎo mā;姨妈 yí mā
751|刘|liú||(surname) ; to kill|文刂|刘备 Liú Bèi;刘海 liú hǎi;刘德华 Liú Dé huá
752|读|dú / dòu||comma ; phrase marked by pause, to read ; to study|讠卖|读书 dú shū;阅读 yuè dú;读者 dú zhě
753|啊|ā / a / á / ǎ / à||(interj.) ; ah, an interjection ; to express doubt or to question|口阿|天啊 tiān a;啊呀 ā yā;啊哟 ā yo
754|超|chāo||to exceed ; overtake ; surpass|走召|超过 chāo guò;超级 chāo jí;超市 chāo shì
755|免|miǎn||to exempt ; to remove ; to avoid|⺈|免费 miǎn fèi;避免 bì miǎn;豁免 huò miǎn
756|压|yā / yà||to press ; to push down ; to keep under (control), in the first place|厂圡|压力 yā lì;压抑 yā yì;血压 xuè yā
757|银|yín||silver|钅艮|银行 yín háng;银子 yín zi;银色 yín sè
758|买|mǎi||buy|头|购买 gòu mǎi;买卖 mǎi mài;买家 mǎi jiā
759|皇|huáng||(surname) ; emperor|白王|皇后 huáng hòu;皇家 huáng jiā;皇冠 huáng guān
760|养|yǎng||give birth ; keep (pets) ; to support||收养 shōu yǎng;营养 yíng yǎng;抚养 fǔ yǎng
761|伊|yī||he ; she ; (surname)|亻尹|伊拉克 Yī lā kè;伊丽莎白 Yī lì shā bái;伊朗 Yī lǎng
762|怀|huái||to think of ; to cherish ; mind|忄不|怀疑 huái yí;怀孕 huái yùn;怀念 huái niàn
763|执|zhí||execute (a plan) ; grasp|扌丸|执行 zhí xíng;执照 zhí zhào;固执 gù zhí
764|副|fù||secondary ; auxiliary ; deputy|畐刂|副作用 fù zuò yòng;副本 fù běn;全副 quán fù
765|乱|luàn||in confusion ; disorderly|舌乚|乱世 luàn shì;混乱 hùn luàn;乱七八糟 luàn qī bā zāo
766|抗|kàng||to resist ; to fight ; to defy|扌亢|反抗 fǎn kàng;对抗 duì kàng;抗议 kàng yì
767|犯|fàn||to violate ; to offend|犭㔾|犯罪 fàn zuì;罪犯 zuì fàn;犯人 fàn rén
768|追|zhuī||pursue (a problem) ; to chase|辶𠂤|追踪 zhuī zōng;追求 zhuī qiú;追查 zhuī chá
769|帮|bāng||to assist ; to support ; to help|邦巾|帮助 bāng zhù;帮忙 bāng máng;黑帮 hēi bāng
770|宣|xuān||to declare (publicly) ; to announce|宀亘|宣布 xuān bù;宣传 xuān chuán;宣誓 xuān shì
771|佛|fó / fú||Buddha ; Buddhism, seemingly|亻弗|仿佛 fǎng fú;佛罗里达 Fó luó lǐ dá;哈佛 Hā fó
772|岁|suì||year ; years old ; (a measure word)|山夕|岁月 suì yuè;万岁 wàn suì;贺岁 hè suì
773|航|háng||boat ; ship ; vessel|舟亢|导航 dǎo háng;航班 háng bān;航空 háng kōng
774|优|yōu||excellent ; superior|亻尤|优秀 yōu xiù;优雅 yōu yǎ;优势 yōu shì
775|怪|guài||queer ; to blame|忄圣|奇怪 qí guài;怪物 guài wu;古怪 gǔ guài
776|香|xiāng||fragrant ; incense ; (of food) savory|禾日|香港 Xiāng gǎng;香槟 xiāng bīn;香蕉 xiāng jiāo
777|著|zhù / zhe|||艹者|著名 zhù míng;显著 xiǎn zhù;土著 tǔ zhù
778|田|tián||(surname) ; field ; farm|囗十|田园 tián yuán;田地 tián dì;田野 tián yě
779|铁|tiě||iron|钅失|地铁 dì tiě;铁路 tiě lù;铁面 tiě miàn
780|控|kòng||to accuse ; to charge ; to control|扌空|控制 kòng zhì;指控 zhǐ kòng;监控 jiān kòng
781|税|shuì||taxes ; duties|禾兑|纳税人 nà shuì rén;税收 shuì shōu;国税局 Guó shuì jú
782|左|zuǒ||left|𠂇工|左右 zuǒ yòu;左边 zuǒ bian;左手 zuǒ shǒu
783|右|yòu||right (-hand)|𠂇口|左右 zuǒ yòu;右边 yòu bian;右手 yòu shǒu
784|份|fèn||(a measure word for gifts, copies of a newspaper) ; copy (of newspaper, magazine, etc.) ; share|亻|身份 shēn fèn;身份证 shēn fèn zhèng;份子 fèn zi
785|穿|chuān||to bore through ; pierce ; perforate|穴牙|穿越 chuān yuè;穿过 chuān guò;穿着 chuān zhuó
786|艺|yì||skill ; art|艹|艺术 yì shù;艺术家 yì shù jiā;文艺 wén yì
787|背|bèi / bēi||carry on one's back, to be burdened ; to carry on the back or shoulder, learn by heart ; the back of the body|北月|背叛 bèi pàn;背后 bèi hòu;背景 bèi jǐng
788|阵|zhèn||disposition of troops ; short period ; wave|阝车|一阵子 yī zhèn zi;一阵 yī zhèn;阵地 zhèn dì
789|草|cǎo||grass ; straw ; draft (of a document)|艹早|草莓 cǎo méi;草根 cǎo gēn;草坪 cǎo píng
790|脚|jiǎo / jué||a kick ; foot ; role, role|月却|脚步 jiǎo bù;手脚 shǒu jiǎo;脚趾 jiǎo zhǐ
791|概|gài||general ; approximate|木既|大概 dà gài;概念 gài niàn;概率 gài lǜ
792|恶|è / ě / wù||nauseated, evil, to hate ; to loathe|亚心|恶心 ě xīn;邪恶 xié è;恶魔 è mó
793|块|kuài / kuāi||piece ; chunk ; lump|土夬|一块儿 yī kuài r;大块头 dà kuài tóu;冰块 bīng kuài
794|顿|dùn||a time ; jerk ; stop|屯页|华盛顿 Huá shèng dùn;波士顿 Bō shì dùn;曼哈顿 Màn hā dùn
795|敢|gǎn||dare|⺙|勇敢 yǒng gǎn;竟敢 jìng gǎn;敢于 gǎn yú
796|守|shǒu||to guard|宀寸|遵守 zūn shǒu;保守 bǎo shǒu;守护 shǒu hù
797|酒|jiǔ||wine ; liquor ; spirits|氵酉|酒吧 jiǔ bā;酒店 jiǔ diàn;啤酒 pí jiǔ
798|岛|dǎo||island|山|青岛 Qīng dǎo;群岛 qún dǎo;半岛 bàn dǎo
799|托|tuō||to hold in one's hand ; to entrust ; to support in one's palm, entrust|扌乇|拜托 bài tuō;摩托车 mó tuō chē;托尼 Tuō ní
800|央|yāng||beg ; center|大冂|央视 Yāng shì;中央 zhōng yāng;央行 yāng háng
801|户|hù||a household ; door ; family|尸丶|客户端 kè hù duān;客户 kè hù;窗户 chuāng hu
802|烈|liè||ardent ; intense ; split|列灬|强烈 qiáng liè;激烈 jī liè;热烈 rè liè
803|洋|yáng||foreign ; ocean|氵羊|海洋 hǎi yáng;洋葱 yáng cōng;太平洋 Tài píng Yáng
804|哥|gē||elder brother|可|哥哥 gē ge;哥们 gē men;墨西哥 Mò xī gē
805|索|suǒ||to search ; to demand ; to ask|糸|线索 xiàn suǒ;搜索 sōu suǒ;探索 tàn suǒ
806|胡|hú||(surname) ; beard ; what why how, beard|古月|胡说 hú shuō;胡子 hú zi;胡扯 hú chě
807|款|kuǎn||section ; paragraph ; funds|欠|新款 xīn kuǎn;贷款 dài kuǎn;捐款 juān kuǎn
808|靠|kào||depend upon ; lean on ; near|⺧啡|靠近 kào jìn;依靠 yī kào;可靠 kě kào
809|评|píng||to discuss ; to comment ; to criticize|讠平|评论 píng lùn;评委 píng wěi;评价 píng jià
810|版|bǎn||a register ; a block of printing ; an edition|片反|版本 bǎn běn;新版 xīn bǎn;出版 chū bǎn
811|宝|bǎo||a jewel or gem ; a treasure ; precious|宀玉|宝贝 bǎo bèi;宝宝 bǎo bao;淘宝 Táo bǎo
812|座|zuò||seat ; base ; stand|广坐|星座 xīng zuò;座位 zuò wèi;天蝎座 Tiān xiē zuò
813|释|shì||explain ; to release|釆|解释 jiě shì;释放 shì fàng;假释 jiǎ shì
814|景|jǐng||bright ; circumstance ; scenery|日京|风景 fēng jǐng;背景 bèi jǐng;场景 chǎng jǐng
815|顾|gù||look after ; take into consideration ; to attend to|厄页|照顾 zhào gu;顾客 gù kè;顾问 gù wèn
816|弟|dì||younger brother|丷𢎨|兄弟 xiōng dì;弟弟 dì di;老弟 lǎo dì
817|登|dēng||scale ; climb ; ascend|癶豆|登录 dēng lù;登陆 dēng lù;登记 dēng jì
818|货|huò||goods ; money ; commodity|化贝|蠢货 chǔn huò;货车 huò chē;年货 nián huò
819|互|hù||mutual|一彑|互相 hù xiāng;相互 xiāng hù;互粉 hù fěn
820|付|fù||pay|亻寸|付出 fù chū;对付 duì fu;应付 yìng fu
821|伯|bó||father's elder brother ; senior ; paternal elder uncle|亻白|伯爵 bó jué;罗伯特 Luó bó tè;阿拉伯 ā lā bó
822|慢|màn||slow|忄曼|慢慢 màn màn;慢慢来 màn màn lái;傲慢 ào màn
823|欧|ōu||Europe|区欠|欧洲 ōu zhōu;欧元 ōu yuán;欧文 ōu wén
824|换|huàn||change ; exchange|扌奂|交换 jiāo huàn;切换 qiē huàn;转换 zhuǎn huàn
825|闻|wén||(surname) ; hear ; sniff at|门耳|新闻 xīn wén;丑闻 chǒu wén;闻到 wén dào
826|危|wēi||danger ; to endanger|⺈厄|危险 wēi xiǎn;危机 wēi jī;危害 wēi hài
827|忙|máng||busy|忄亡|帮忙 bāng máng;忙碌 máng lù;匆忙 cōng máng
828|核|hé||nuclear ; atomic ; stone (of fruit)|木亥|核弹 hé dàn;核心 hé xīn;核桃 hé tao
829|暗|àn||dark ; gloomy ; hidden|日音|黑暗 hēi àn;暗示 àn shì;暗恋 àn liàn
830|姐|jiě||older sister|女且|小姐 xiǎo jie;姐姐 jiě jie;姐妹 jiě mèi
831|介|jiè||introduce ; lie between ; between|人|介意 jiè yì;介绍 jiè shào;介入 jiè rù
832|坏|huài||bad ; spoiled, bad|土不|破坏 pò huài;坏事 huài shì;坏人 huài rén
833|讨|tǎo||ask for ; send punitive expedition ; to demand|讠寸|讨厌 tǎo yàn;讨论 tǎo lùn;讨好 tǎo hǎo
834|丽|lì / lí||Korea, beautiful|一|美丽 měi lì;玛丽 Mǎ lì;华丽 huá lì
835|良|liáng||good ; very ; very much|艮丶|善良 shàn liáng;良好 liáng hǎo;良心 liáng xīn
836|序|xù||order ; sequence ; preface|广予|程序 chéng xù;秩序 zhì xù;顺序 shùn xù
837|升|shēng||to raise ; to hoist ; to promote|艹|升级 shēng jí;直升机 zhí shēng jī;提升 tí shēng
838|监|jiān / jiàn||hard ; strong ; solid|皿|监狱 jiān yù;监视 jiān shì;监控 jiān kòng
839|临|lín||to face ; to overlook ; to arrive||光临 guāng lín;降临 jiàng lín;来临 lái lín
840|亮|liàng||light ; bright|几|漂亮 piào liang;月亮 yuè liang;天亮 tiān liàng
841|露|lù / lòu||to show ; to reveal ; to expos|雨路|暴露 bào lù;透露 tòu lù;泄露 xiè lù
842|永|yǒng||forever ; always ; perpetual (ly)|丶|永远 yǒng yuǎn;永恒 yǒng héng;永不 yǒng bù
843|呼|hū||to call ; to cry ; to shout|口乎|呼吸 hū xī;招呼 zhāo hu;呼叫 hū jiào
844|味|wèi||taste|口未|味道 wèi dao;意味着 yì wèi zhe;美味 měi wèi
845|野|yě||field ; plain ; open space|里予|野蛮 yě mán;野兽 yě shòu;野餐 yě cān
846|架|jià||to support ; frame ; rack|加木|绑架 bǎng jià;吵架 chǎo jià;打架 dǎ jià
847|域|yù||field ; region ; area|土或|区域 qū yù;领域 lǐng yù;地域 dì yù
848|沙|shā||granule ; hoarse ; raspy|氵少|沙发 shā fā;沙漠 shā mò;沙滩 shā tān
849|掉|diào||to drop ; to fall|扌卓|干掉 gàn diào;关掉 guān diào;忘掉 wàng diào
850|括|kuò||enclose ; include|扌舌|包括 bāo kuò;概括 gài kuò;括约肌 kuò yuē jī
851|舰|jiàn||warship|舟见|舰队 jiàn duì;舰长 jiàn zhǎng;战舰 zhàn jiàn
852|鱼|yú||fish|𲰸一|鲨鱼 shā yú;钓鱼 diào yú;鱼肉 yú ròu
853|杂|zá||mixed ; miscellaneous ; various|九朩|杂志 zá zhì;复杂 fù zá;杂种 zá zhǒng
854|误|wù||mistake ; error ; to miss|讠吴|错误 cuò wù;误会 wù huì;误解 wù jiě
855|湾|wān||bay ; gulf|氵弯|台湾 Tái wān;海湾 Hǎi wān;港湾 gǎng wān
856|吉|jí||lucky|士口|大吉 dà jí;大吉大利 dà jí dà lì;吉他 jí tā
857|减|jiǎn||to lower ; to decrease ; to reduce|冫咸|减肥 jiǎn féi;减少 jiǎn shǎo;减轻 jiǎn qīng
858|编|biān||weave ; plait ; organize|纟扁|编辑 biān jí;编剧 biān jù;编排 biān pái
859|楚|chǔ||(surname) ; ancient place name ; distinct|林疋|清楚 qīng chu;一清二楚 yī qīng èr chǔ;痛楚 tòng chǔ
860|肯|kěn||to agree ; to consent ; to be ready (to do sth)|止月|肯定 kěn dìng;林肯 Lín kěn;肯尼迪 Kěn ní dí
861|测|cè||side ; to lean ; to survey|氵则|测试 cè shì;预测 yù cè;检测 jiǎn cè
862|败|bài||be defeated ; to defeat ; loss|贝⺙|失败 shī bài;打败 dǎ bài;击败 jī bài
863|屋|wū||house ; room|尸至|屋子 wū zi;屋顶 wū dǐng;小屋 xiǎo wū
864|跑|pǎo||to run ; to escape|⻊包|逃跑 táo pǎo;跑步 pǎo bù;奔跑 bēn pǎo
865|梦|mèng||to dream|林夕|梦想 mèng xiǎng;噩梦 è mèng;做梦 zuò mèng
866|散|sàn / sǎn||leisurely ; loosen ; powdered medicine|⺙|散步 sàn bù;分散 fēn sàn;解散 jiě sàn
867|温|wēn||(luke)warm ; to review|氵昷|温暖 wēn nuǎn;温柔 wēn róu;温馨 wēn xīn
868|困|kùn / kǔn||a bunch ; tie together, distress ; sleepy|囗木|困难 kùn nan;困扰 kùn rǎo;困惑 kùn huò
869|剑|jiàn||(double-edged) sword|佥刂|剑桥 Jiàn qiáo;刀剑 dāo jiàn;宝剑 bǎo jiàn
870|渐|jiàn / jiān||imbue, gradual ; gradually|氵斩|渐渐 jiàn jiàn;逐渐 zhú jiàn;日渐 rì jiàn
871|封|fēng||to confer ; to grant ; to seal|圭寸|封面 fēng miàn;封锁 fēng suǒ;封闭 fēng bì
872|救|jiù||to save ; to assist ; to rescue|求⺙|拯救 zhěng jiù;救命 jiù mìng;救护车 jiù hù chē
873|贵|guì||expensive ; noble ; your (name)|𠀐贝|珍贵 zhēn guì;贵族 guì zú;宝贵 bǎo guì
874|枪|qiāng||gun ; firearm ; rifle|木仓|开枪 kāi qiāng;枪击 qiāng jī;手枪 shǒu qiāng
875|缺|quē||lack ; scarce ; vacant post|缶夬|缺乏 quē fá;缺点 quē diǎn;缺少 quē shǎo
876|楼|lóu||house with more than 1 story ; storied building ; floor|木娄|大楼 dà lóu;楼下 lóu xià;楼上 lóu shàng
877|县|xiàn||a district ; county|且厶|县城 xiàn chéng;县政府 xiàn zhèng fǔ;县长 xiàn zhǎng
878|尚|shàng||still ; yet ; to value|口|时尚 shí shàng;和尚 hé shang;高尚 gāo shàng
879|毫|háo||hair ; drawing brush ; (in the) least|毛|毫无 háo wú;毫无疑问 háo wú yí wèn;毫不 háo bù
880|移|yí||to move ; to shift ; to change|禾多|移动 yí dòng;转移 zhuǎn yí;移民 yí mín
881|娘|niáng||mother ; young lady, mother ; troubled|女良|姑娘 gū niang;新娘 xīn niáng;老娘 lǎo niáng
882|朋|péng||friend|月|朋友 péng you;男朋友 nán péng you;女朋友 nǚ péng you
883|画|huà||draw ; picture ; painting|一|漫画 màn huà;画面 huà miàn;画画 huà huà
884|班|bān||team ; class ; rank|王|上班 shàng bān;下班 xià bān;航班 háng bān
885|智|zhì||wisdom ; knowledge|知日|智慧 zhì huì;理智 lǐ zhì;明智 míng zhì
886|亦|yì||also|亠|不亦乐乎 bù yì lè hū;反之亦然 fǎn zhī yì rán;人云亦云 rén yún yì yún
887|耳|ěr||ear|㔿二|耳朵 ěr duo;耳机 ěr jī;耳环 ěr huán
888|恩|ēn||kind act (from above)|因心|感恩 gǎn ēn;感恩节 Gǎn ēn jié;肖恩 Xiāo ēn
889|短|duǎn||lack ; short|矢豆|短信 duǎn xìn;短暂 duǎn zàn;短裤 duǎn kù
890|掌|zhǎng||in charge of ; palm of hand|手|掌握 zhǎng wò;鼓掌 gǔ zhǎng;掌声 zhǎng shēng
891|恐|kǒng||afraid ; frightened ; to fear|巩心|恐怖 kǒng bù;恐怕 kǒng pà;恐惧 kǒng jù
892|遗|yí||to lose ; to leave behind|辶贵|遗憾 yí hàn;遗忘 yí wàng;遗嘱 yí zhǔ
893|固|gù||hard ; strong ; solid|囗古|固定 gù dìng;固执 gù zhí;顽固 wán gù
894|席|xí||banquet ; woven mat ; seat|巾|出席 chū xí;主席 zhǔ xí;首席 shǒu xí
895|松|sōng||loose ; pine, loose|木公|放松 fàng sōng;轻松 qīng sōng;松鼠 sōng shǔ
896|秘|mì||secret|禾必|秘密 mì mì;神秘 shén mì;秘书 mì shū
897|谢|xiè||(surname) ; to thank|讠射|谢谢 xiè xie;感谢 gǎn xiè;多谢 duō xiè
898|鲁|lǔ||crass ; place name|鱼日|粗鲁 cū lǔ;布鲁克林 Bù lǔ kè lín;布鲁斯 bù lǔ sī
899|遇|yù||meet with|辶禺|遇到 yù dào;遇见 yù jiàn;机遇 jī yù
900|康|kāng||peaceful ; spongy (of radishes)|广隶|健康 jiàn kāng;康复 kāng fù;安康 ān kāng
901|虑|lǜ||anxiety|虍心|考虑 kǎo lǜ;焦虑 jiāo lǜ;顾虑 gù lǜ
902|幸|xìng||lucky, fortunate ; lucky|土𢆉|幸福 xìng fú;幸运 xìng yùn;不幸 bù xìng
903|均|jūn||equal ; even ; all|土匀|平均 píng jūn;均匀 jūn yún;均衡 jūn héng
904|销|xiāo||to melt ; to do away with ; to sell|钅肖|销售 xiāo shòu;销量 xiāo liàng;促销 cù xiāo
905|钟|zhōng||clock ; time as measured in hours and minutes ; bell|钅中|分钟 fēn zhōng;钟声 zhōng shēng;闹钟 nào zhōng
906|诗|shī||poem ; poetry ; verse|讠寺|诗人 shī rén;诗歌 shī gē;诗意 shī yì
907|藏|cáng / zàng||to hide away ; to conceal ; to harbor|艹臧|隐藏 yǐn cáng;收藏 shōu cáng;宝藏 bǎo zàng
908|赶|gǎn||to catch up ; to overtake ; to hurry|走干|赶紧 gǎn jǐn;赶快 gǎn kuài;赶上 gǎn shàng
909|剧|jù||drama ; play ; show|居刂|悲剧 bēi jù;剧本 jù běn;喜剧 xǐ jù
910|票|piào||bank note ; ticket|覀示|投票 tóu piào;支票 zhī piào;船票 chuán piào
911|损|sǔn||to damage ; injure ; to lose|扌员|损失 sǔn shī;损伤 sǔn shāng;损坏 sǔn huài
912|忽|hū||suddenly|勿心|忽略 hū lüè;忽然 hū rán;忽视 hū shì
913|巨|jù||very large ; huge ; tremendous|匚|巨大 jù dà;巨蟹座 Jù xiè zuò;巨人 jù rén
914|炮|pào||cannon ; gun ; firecracker, gun|火包|鞭炮 biān pào;大炮 dà pào;炮弹 pào dàn
915|旧|jiù||old (opposite of new) ; former|丨日|依旧 yī jiù;旧金山 Jiù jīn shān;仍旧 réng jiù
916|端|duān||end ; extremity ; item|立耑|客户端 kè hù duān;极端 jí duān;开端 kāi duān
917|探|tàn||to explore ; to search out ; to scout|扌罙|侦探 zhēn tàn;探长 tàn zhǎng;探索 tàn suǒ
918|湖|hú||lake|氵胡|湖南 Hú nán;江湖 jiāng hú;湖边 hú biān
919|录|lù||to record ; to hit ; to copy|彐氺|记录 jì lù;登录 dēng lù;录像 lù xiàng
920|叶|yè||(surname) ; leaf ; page|口十|金枝玉叶 jīn zhī yù yè;叶子 yè zi;树叶 shù yè
921|春|chūn||spring (time) ; gay ; joyful|𡗗日|春节 Chūn jié;春晚 Chūn Wǎn;青春 qīng chūn
922|乡|xiāng||country ; village|丿|乡村 xiāng cūn;家乡 jiā xiāng;乡下 xiāng xia
923|附|fù||to add ; to attach ; to be close to|阝付|附近 fù jìn;附加 fù jiā;附带 fù dài
924|吸|xī||to breathe ; to suck in ; to absorb|口及|呼吸 hū xī;吸血鬼 xī xuè guǐ;吸引 xī yǐn
925|予|yǔ / yú||I, to give|龴𠄐|给予 jǐ yǔ;赐予 cì yǔ;赋予 fù yǔ
926|礼|lǐ||gift ; propriety ; rite|礻乚|礼物 lǐ wù;婚礼 hūn lǐ;葬礼 zàng lǐ
927|港|gǎng||harbor ; Hong Kong (abbr.)|氵巷|香港 Xiāng gǎng;港口 gǎng kǒu;香港人 Xiāng gǎng rén
928|雨|yǔ||rain|帀|下雨 xià yǔ;风雨 fēng yǔ;暴风雨 bào fēng yǔ
929|呀|yā / ya||(final part.)|口牙|哎呀 āi yā;啊呀 ā yā;天呀 tiān ya
930|板|bǎn||board ; plank ; plate|木反|老板 lǎo bǎn;地板 dì bǎn;模板 mú bǎn
931|庭|tíng||court ; courtyard|广廷|家庭 jiā tíng;法庭 fǎ tíng;出庭 chū tíng
932|妇|fù||woman|女彐|夫妇 fū fù;妇女 fù nǚ;寡妇 guǎ fu
933|归|guī||to go back ; to return|彐|回归 huí guī;归来 guī lái;无家可归 wú jiā kě guī
934|睛|jīng||eye|目青|眼睛 yǎn jing;点睛 diǎn jīng;目不转睛 mù bù zhuǎn jīng
935|饭|fàn||food ; cuisine ; cooked rice|饣反|吃饭 chī fàn;晚饭 wǎn fàn;午饭 wǔ fàn
936|额|é||volume ; amount ; quantity|客页|额外 é wài;额头 é tóu;金额 jīn é
937|含|hán||to keep ; to contain|今口|含有 hán yǒu;含义 hán yì;包含 bāo hán
938|顺|shùn||to obey ; to follow ; to arrange|川页|顺利 shùn lì;顺便 shùn biàn;顺序 shùn xù
939|输|shū||to transport ; to lose|车俞|输入 shū rù;运输 yùn shū;传输 chuán shū
940|摇|yáo||shake ; to rock|扌|摇滚 yáo gǔn;摇摆 yáo bǎi;摇滚乐 yáo gǔn yuè
941|招|zhāo||provoke ; to recruit|扌召|招呼 zhāo hu;招待 zhāo dài;打招呼 dǎ zhāo hu
942|婚|hūn||to marry ; marriage ; wedding|女昏|结婚 jié hūn;婚礼 hūn lǐ;婚姻 hūn yīn
943|脱|tuō||to shed ; to take off ; to escape|月兑|摆脱 bǎi tuō;逃脱 táo tuō;脱离 tuō lí
944|补|bǔ||to repair ; to patch ; to mend|衤卜|补偿 bǔ cháng;弥补 mí bǔ;补充 bǔ chōng
945|谓|wèi||speak of|讠胃|所谓 suǒ wèi;无所谓 wú suǒ wèi;无谓 wú wèi
946|督|dū||supervise|叔目|基督 Jī dū;监督 jiān dū;督察 dū chá
947|毒|dú||poison ; narcotics|龶母|毒品 dú pǐn;病毒 bìng dú;吸毒 xī dú
948|油|yóu||oil ; sly|氵由|加油 jiā yóu;奶油 nǎi yóu;石油 shí yóu
949|疗|liáo||to treat ; to cure|疒了|治疗 zhì liáo;医疗 yī liáo;疗法 liáo fǎ
950|旅|lǚ||trip ; travel|方|旅行 lǚ xíng;旅馆 lǚ guǎn;旅游 lǚ yóu
951|泽|zé||beneficence ; marsh|氵|新泽西 Xīn zé xī;沼泽 zhǎo zé;光泽 Guāng zé
952|材|cái||material|木才|身材 shēn cái;材料 cái liào;棺材 guān cai
953|灭|miè||extinguish|一火|毁灭 huǐ miè;消灭 xiāo miè;灭亡 miè wáng
954|逐|zhú||to pursue ; to chase ; individually|辶豕|逐渐 zhú jiàn;追逐 zhuī zhú;驱逐 qū zhú
955|莫|mò||do not ; there is none who|艹旲|莫名其妙 mò míng qí miào;莫斯科 Mò sī kē;莫名 mò míng
956|笔|bǐ||pen ; pencil ; writing brush|⺮毛|笔记本 bǐ jì běn;笔记 bǐ jì;铅笔 qiān bǐ
957|亡|wáng||to die ; to perish|匸丶|死亡 sǐ wáng;伤亡 shāng wáng;逃亡 táo wáng
958|鲜|xiān / xiǎn||fresh, few ; rare|鱼羊|新鲜 xīn xiān;鲜花 xiān huā;朝鲜 Cháo xiǎn
959|词|cí||works ; phrases ; classical Chinese poem|讠司|台词 tái cí;证词 zhèng cí;歌词 gē cí
960|圣|shèng||holy ; sacred ; saint|又土|圣诞 Shèng dàn;圣诞节 Shèng dàn jié;圣诞老人 Shèng dàn Lǎo rén
961|择|zé / zhái||to select ; to choose ; to pick, pick over|扌|选择 xuǎn zé;别无选择 bié wú xuǎn zé;抉择 jué zé
962|寻|xún||to search ; to look for ; to seek|彐寸|寻找 xún zhǎo;寻求 xún qiú;寻常 xún cháng
963|厂|chǎng||cliff ; slope ; factory||工厂 gōng chǎng;厂家 chǎng jiā;厂商 chǎng shāng
964|睡|shuì||to sleep|目垂|睡觉 shuì jiào;睡着 shuì zháo;睡眠 shuì mián
965|博|bó||extensive ; ample ; rich|十尃|博士 bó shì;博文 bó wén;微博客 wēi bó kè
966|勒|lè / lēi||rein in, strangle|革力|希特勒 Xī tè lè;泰勒 Tài lè;勒索 lè suǒ
967|烟|yān||cigarette ; tobacco ; smoke|火因|抽烟 chōu yān;烟花 yān huā;吸烟 xī yān
968|授|shòu||to teach ; to instruct ; to award|扌受|教授 jiāo shòu;授权 shòu quán;授予 shòu yǔ
969|诺|nuò||to promise ; to yes|讠若|承诺 chéng nuò;诺言 nuò yán;诺亚 Nuò yà
970|伦|lún||human relationship|亻仑|伦敦 Lún dūn;海伦 Hǎi lún;亚伦 Yà lún
971|岸|àn||bank ; shore ; beach|山厈|海岸 hǎi àn;岸边 àn biān;海岸线 hǎi àn xiàn
972|奥|ào||obscure ; mysterious|大|奥斯卡 ào sī kǎ;奥运会 ào yùn huì;新奥尔良 Xīn ào ěr liáng
973|唐|táng||Tang dynasty (618-907)|广|荒唐 huāng táng;唐山 Táng shān;唐人街 Táng rén Jiē
974|卖|mài||to sell|十买|出卖 chū mài;买卖 mǎi mài;热卖 rè mài
975|俄|é||suddenly ; very soon ; Russian|亻我|俄罗斯 é luó sī;俄国 é guó;俄语 é yǔ
976|炸|zhà / zhá||fry, explode|火乍|爆炸 bào zhà;炸弹 zhà dàn;炸药 zhà yào
977|载|zǎi / zài||year, to carry ; to convey ; to load|𢦏车|下载 xià zǎi;转载 zhuǎn zǎi;记载 jì zǎi
978|洛|luò||(surname) ; name of a river|氵各|洛杉矶 Luò shān jī;海洛因 hǎi luò yīn;夏洛特 Xià luò tè
979|健|jiàn||healthy|亻建|健康 jiàn kāng;健身 jiàn shēn;健身房 jiàn shēn fáng
980|堂|táng||(main) hall ; large room|土|天堂 tiān táng;教堂 jiào táng;课堂 kè táng
981|旁|páng||beside ; one side ; other|方|旁边 páng biān;袖手旁观 xiù shǒu páng guān;一旁 yī páng
982|宫|gōng||palace|宀吕|白宫 Bái gōng;子宫 zǐ gōng;宫殿 gōng diàn
983|喝|hē / hè||my goodness ; to drink, shout applause|口曷|喝酒 hē jiǔ;喝茶 hē chá;喝彩 hè cǎi
984|借|jiè||to lend ; to borrow ; excuse|亻昔|借口 jiè kǒu;借用 jiè yòng;借助 jiè zhù
985|君|jūn||monarch ; lord ; gentleman|尹口|瘾君子 yǐn jūn zǐ;君子 jūn zǐ;君主 jūn zhǔ
986|禁|jìn / jīn||endure, to prohibit ; to forbid|林示|禁止 jìn zhǐ;监禁 jiān jìn;禁忌 jìn jì
987|阴|yīn||(of weather) overcast ; Yin ; feminine|阝月|阴谋 yīn móu;阴影 yīn yǐng;阴道 yīn dào
988|园|yuán||garden|囗元|公园 gōng yuán;乐园 lè yuán;花园 huā yuán
989|谋|móu||to plan ; seek ; scheme|讠某|谋杀 móu shā;谋杀案 móu shā àn;阴谋 yīn móu
990|宋|sòng||(surname) ; name of a dynasty|宀木|宋楚瑜 Sòng Chǔ yú;宋祖英 Sòng Zǔ yīng;宋代 Sòng dài
991|避|bì||avoid ; shun ; flee|辶辟|避免 bì miǎn;逃避 táo bì;躲避 duǒ bì
992|抓|zhuā||to grab ; to catch ; to arrest|扌爪|抓住 zhuā zhù;抓紧 zhuā jǐn;抓狂 zhuā kuáng
993|荣|róng||glory ; honored|艹|荣幸 róng xìng;荣誉 róng yù;光荣 guāng róng
994|姑|gū||paternal aunt|女古|姑娘 gū niang;姑姑 gū gu;姑妈 gū mā
995|孙|sūn||grandson|子小|孙子 Sūn zǐ;孙女 sūn nǚ;子孙 zǐ sūn
996|逃|táo||to escape ; to run away ; to flee|辶兆|逃跑 táo pǎo;逃避 táo bì;逃走 táo zǒu
997|牙|yá||tooth ; ivory|丿|牙齿 yá chǐ;西班牙 Xī bān yá;西班牙语 Xī bān yá yǔ
998|束|shù||bunch ; (a measure word) ; to bind|木口|结束 jié shù;束缚 shù fù;约束 yuē shù
999|跳|tiào||jump ; hop ; skip (a grade)|⻊兆|跳舞 tiào wǔ;心跳 xīn tiào;跳跃 tiào yuè
1000|顶|dǐng||go against ; most ; peak|丁页|屋顶 wū dǐng;顶级 dǐng jí;山顶 shān dǐng
1001|玉|yù||jade|王丶|玉米 yù mǐ;金枝玉叶 jīn zhī yù yè;林黛玉 Lín Dài yù
1002|镇|zhèn||composed ; small town ; to suppress|钅真|小镇 xiǎo zhèn;镇子 zhèn zi;镇定 zhèn dìng
1003|雪|xuě||snow|雨彐|下雪 xià xuě;雪花 xuě huā;滑雪 huá xuě
1004|午|wǔ||11 a.m.-1 p.m. ; 7th earthly branch ; noon|干|下午 xià wǔ;中午 zhōng wǔ;午餐 wǔ cān
1005|练|liàn||to practice ; to train ; to perfect (one's skill)|纟|训练 xùn liàn;教练 jiào liàn;练习 liàn xí
1006|迫|pò||to force ; to compel ; pressing|辶白|强迫 qiǎng pò;被迫 bèi pò;迫不及待 pò bù jí dài
1007|爷|yé||grandpa ; etc. ; old gentleman|父𰆊|爷爷 yé ye;老天爷 lǎo tiān yé;大爷 dà yé
1008|篇|piān||sheet ; piece of writing ; (a measure word)|⺮扁|篇章 piān zhāng;长篇 cháng piān;千篇一律 qiān piān yī lǜ
1009|肉|ròu||meat ; flesh|仌冂|肌肉 jī ròu;牛肉 niú ròu;鸡肉 jī ròu
1010|嘴|zuǐ||mouth|口觜|嘴里 zuǐ lǐ;嘴巴 zuǐ ba;嘴唇 zuǐ chún
1011|馆|guǎn||house ; establishment|饣官|旅馆 lǚ guǎn;餐馆 cān guǎn;图书馆 tú shū guǎn
1012|遍|biàn||a time ; everywhere ; turn|辶扁|普遍 pǔ biàn;遍布 biàn bù;遍地 biàn dì
1013|凡|fán||ordinary ; every ; all|几丶|平凡 píng fán;非凡 fēi fán;凡事 fán shì
1014|础|chǔ||foundation ; base|石出|基础 jī chǔ;基础教育 jī chǔ jiào yù;经济基础 jīng jì jī chǔ
1015|洞|dòng||cave ; hole|氵同|洞穴 dòng xué;漏洞 lòu dòng;黑洞 hēi dòng
1016|卷|juǎn / juàn||to roll (up) ; to sweep up ; to carry on, coil|龹㔾|卷入 juǎn rù;龙卷风 lóng juǎn fēng;试卷 shì juàn
1017|坦|tǎn||flat ; open-hearted ; level|土旦|坦白 tǎn bái;坦诚 tǎn chéng;坦克 tǎn kè
1018|牛|niú||ox ; cow ; bull||牛奶 niú nǎi;牛仔 niú zǎi;牛肉 niú ròu
1019|宁|níng||peaceful ; rather|宀丁|宁愿 nìng yuàn;宁可 nìng kě;宁静 níng jìng
1020|纸|zhǐ||paper|纟氏|报纸 bào zhǐ;壁纸 bì zhǐ;纸条 zhǐ tiáo
1021|诸|zhū||(surname) ; all ; many|讠者|诸葛亮 Zhū gě Liàng;诸位 zhū wèi;诸如此类 zhū rú cǐ lèi
1022|训|xùn||example ; pattern ; to teach|讠川|训练 xùn liàn;教训 jiào xun;培训 péi xùn
1023|私|sī||personal ; private ; selfish|禾厶|私人 sī rén;自私 zì sī;隐私 yǐn sī
1024|庄|zhuāng||farm ; village|广土|村庄 cūn zhuāng;庄园 zhuāng yuán;庄严 zhuāng yán
1025|祖|zǔ||ancestor ; forefather ; grandparents|礻且|祖母 zǔ mǔ;祖国 zǔ guó;祖父 zǔ fù
1026|丝|sī||silk ; thread ; trace|一|粉丝 fěn sī;丝毫 sī háo;丝绸 sī chóu
1027|翻|fān||flit about ; translate ; turn over|番羽|翻箱倒柜 fān xiāng dǎo guì;推翻 tuī fān;翻过 fān guò
1028|暴|bào||sudden ; violent ; cruel|日|暴力 bào lì;暴露 bào lù;风暴 fēng bào
1029|森|sēn||forest|木|森林 sēn lín;辛普森 Xīn pǔ sēn;乔纳森 Qiáo nà sēn
1030|塔|tǎ||pagoda ; tower|土荅|金字塔 jīn zì tǎ;灯塔 dēng tǎ;肯塔基 Kěn tǎ jī
1031|默|mò||silent ; write from memory|黑犬|沉默 chén mò;幽默 yōu mò;默默 mò mò
1032|握|wò||shake hands ; to hold ; to grasp|扌屋|掌握 zhǎng wò;把握 bǎ wò;握手 wò shǒu
1033|戏|xì||trick ; drama ; play|又戈|游戏 yóu xì;戏剧 xì jù;演戏 yǎn xì
1034|隐|yǐn||secret ; hidden ; concealed|阝急|隐藏 yǐn cáng;隐瞒 yǐn mán;隐私 yǐn sī
1035|熟|shú||familiar ; skilled ; ripe|孰灬|成熟 chéng shú;熟悉 shú xī;熟人 shú rén
1036|骨|gǔ||bone|冎月|骨头 gǔ tou;骨折 gǔ zhé;头骨 tóu gǔ
1037|访|fǎng||inquire ; seek ; visit|讠方|采访 cǎi fǎng;拜访 bài fǎng;访问 fǎng wèn
1038|弱|ruò||weak ; feeble ; young||脆弱 cuì ruò;软弱 ruǎn ruò;弱点 ruò diǎn
1039|蒙|méng / mēng / měng||deceive ; cheat ; hoodwink, drizzle|艹冡|荷尔蒙 hé ěr méng;蒙在鼓里 méng zài gǔ lǐ;蒙蔽 méng bì
1040|歌|gē / ge1ge||song|哥欠|唱歌 chàng gē;歌曲 gē qǔ;歌手 gē shǒu
1041|店|diàn||inn ; shop ; store|广占|酒店 jiǔ diàn;商店 shāng diàn;咖啡店 kā fēi diàn
1042|鬼|guǐ||ghost ; sly ; crafty||见鬼 jiàn guǐ;吸血鬼 xī xuè guǐ;魔鬼 mó guǐ
1043|软|ruǎn||soft ; flexible|车欠|软件 ruǎn jiàn;软弱 ruǎn ruò;柔软 róu ruǎn
1044|典|diǎn||canon ; dictionary|曲八|经典 jīng diǎn;典型 diǎn xíng;典礼 diǎn lǐ
1045|欲|yù||desire ; wish, desire ; longing|谷欠|欲望 yù wàng;随心所欲 suí xīn suǒ yù;性欲 xìng yù
1046|萨|sà||(surname) ; Bodhisattva|艹|德克萨斯 Dé kè sà sī;巴萨 Bā sà;比萨 Bǐ sà
1047|伙|huǒ||assistant ; furniture ; partner|亻火|伙计 huǒ ji;家伙 jiā huo;小伙子 xiǎo huǒ zi
1048|遭|zāo||a time ; incident ; meet by chance|辶曹|遭遇 zāo yù;惨遭 cǎn zāo;遭到 zāo dào
1049|盘|pán||big ; wooden tray, dish ; tray|舟皿|地盘 dì pán;盘子 pán zi;硬盘 yìng pán
1050|爸|bà||father ; dad ; pa|父巴|爸爸 bà ba;老爸 lǎo bà;爸妈 bà mā
1051|扩|kuò||enlarge|扌广|扩大 kuò dà;扩建 kuò jiàn;扩散 kuò sàn
1052|盖|gài / gě||lid ; top ; cover|羊皿|膝盖 xī gài;掩盖 yǎn gài;覆盖 fù gài
1053|弄|nòng / lòng||lane ; alley, to do ; to manage|王艹|玩弄 wán nòng;弄清 nòng qīng;愚弄 yú nòng
1054|雄|xióng||heroic ; male|厷隹|英雄 yīng xióng;雄心 xióng xīn;雄性 xióng xìng
1055|稳|wěn||settled ; steady ; stable|禾急|稳定 wěn dìng;安稳 ān wěn;平稳 píng wěn
1056|忘|wàng||to forget ; to overlook ; to neglect|亡心|忘记 wàng jì;忘掉 wàng diào;遗忘 yí wàng
1057|亿|yì||a hundred million ; calculate|亻|亿万 yì wàn;十亿 shí yì;万亿 wàn yì
1058|刺|cì||thorn ; sting ; prick|朿刂|刺激 cì jī;讽刺 fěng cì;刺伤 cì shāng
1059|拥|yōng||(v) gather round ; rush in ; crowd|扌用|拥有 yōng yǒu;拥抱 yōng bào;拥挤 yōng jǐ
1060|徒|tú||apprentice ; disciple|彳走|叛徒 pàn tú;信徒 xìn tú;基督徒 Jī dū tú
1061|姆|mǔ||governess|女母|汤姆 Tāng mǔ;保姆 bǎo mǔ;詹姆斯 Zhān mǔ sī
1062|杨|yáng||(surname) ; poplar|木𠃓|杨致远 Yáng Zhì yuǎn;白杨 bái yáng;杨澜 Yáng Lán
1063|齐|qí||(surname) ; even ; to make even|文|整齐 zhěng qí;一齐 yī qí;齐全 qí quán
1064|赛|sài||to compete ; competition ; match|宀|比赛 bǐ sài;决赛 jué sài;大赛 dà sài
1065|趣|qù||interesting ; to interest|走取|有趣 yǒu qù;兴趣 xìng qù;乐趣 lè qù
1066|曲|qǔ / qū||bent ; crooked ; wrong, tune|井凵|歌曲 gē qǔ;曲子 qǔ zi;扭曲 niǔ qū
1067|刀|dāo||knife|丿|剪刀 jiǎn dāo;刀子 dāo zi;菜刀 cài dāo
1068|床|chuáng||bed ; couch ; (a measure word)|广木|起床 qǐ chuáng;床单 chuáng dān;临床 lín chuáng
1069|迎|yíng||to welcome|辶卬|欢迎 huān yíng;迎接 yíng jiē;迎来 yíng lái
1070|冰|bīng||ice|冫水|冰箱 bīng xiāng;冰淇淋 bīng qí lín;冰激凌 bīng jī líng
1071|虚|xū||devoid of content ; void ; false|虍业|虚伪 xū wěi;空虚 kōng xū;虚构 xū gòu
1072|玩|wán / wàn||curios ; antiques ; to play|王元|玩家 wán jiā;玩笑 wán xiào;玩意 wán yì
1073|析|xī||to separate ; to divide ; to analyze|木斤|分析 fēn xī;解析 jiě xī;分析员 fēn xī yuán
1074|窗|chuāng||shutter ; window|穴囱|窗户 chuāng hu;窗口 chuāng kǒu;窗帘 chuāng lián
1075|醒|xǐng||to wake up ; to be awake|酉星|提醒 tí xǐng;醒来 xǐng lái;清醒 qīng xǐng
1076|妻|qī / qì||wife, to marry off (a daughter)|女|妻子 qī zǐ;夫妻 fū qī;前妻 qián qī
1077|透|tòu||to penetrate ; thorough ; penetrating|辶秀|透露 tòu lù;透过 tòu guò;透明 tòu míng
1078|购|gòu||to buy ; to purchase|贝勾|购物 gòu wù;购买 gòu mǎi;收购 shōu gòu
1079|替|tì||to substitute for ; to take the place of ; to replace|㚘日|代替 dài tì;替代 tì dài;替身 tì shēn
1080|塞|sāi / sè / sài||stop up ; to squeeze in ; to stuff|宀|塞车 sāi chē;哇塞 wā sāi;堵塞 dǔ sè
1081|努|nǔ||to exert ; to strive|奴力|努力 nǔ lì;史努比 Shǐ nǔ bǐ;努尔哈赤 Nǔ ěr hā chì
1082|休|xiū||to rest|亻木|休息 xiū xi;退休 tuì xiū;休闲 xiū xián
1083|虎|hǔ||tiger|虍几|老虎 lǎo hǔ;生龙活虎 shēng lóng huó hǔ;卧虎 wò hǔ
1084|扬|yáng||hurl ; to raise ; to scatter|扌𠃓|表扬 biǎo yáng;赞扬 zàn yáng;宣扬 xuān yáng
1085|途|tú||way ; route ; road|辶余|前途 qián tú;旅途 lǚ tú;途中 tú zhōng
1086|侵|qīn||to invade ; to infringe ; to approach|亻|入侵 rù qīn;侵犯 qīn fàn;侵入 qīn rù
1087|刑|xíng||punishment|开刂|死刑 sǐ xíng;刑事 xíng shì;刑警 xíng jǐng
1088|绿|lǜ||green ; chlorine|纟录|绿色 lǜ sè;绿灯 lǜ dēng;绿宝石 lǜ bǎo shí
1089|兄|xiōng||elder brother|口儿|兄弟 xiōng dì;老兄 lǎo xiōng;弟兄 dì xiong
1090|迅|xùn||rapid|辶卂|迅速 xùn sù;陈奕迅 Chén Yì xùn;迅雷 xùn léi
1091|套|tào||to cover ; covering ; case|大镸|外套 wài tào;手套 shǒu tào;套装 tào zhuāng
1092|贸|mào||commerce ; trade|卯贝|贸易 mào yì;世贸 Shì mào;外贸 wài mào
1093|毕|bì||the whole of ; to finish ; to complete|比十|毕业 bì yè;完毕 wán bì;毕竟 bì jìng
1094|唯|wéi / wěi||-ism ; only ; alone, yes|口隹|唯一 wéi yī;唯有 wéi yǒu;唯美 wéi měi
1095|谷|gǔ / yù||grain ; corn, valley, (surname)|八|峡谷 xiá gǔ;山谷 shān gǔ;谷仓 gǔ cāng
1096|轮|lún||wheel ; gear ; (by) turn|车仑|轮胎 lún tāi;轮椅 lún yǐ;轮子 lún zi
1097|库|kù||warehouse ; storehouse|广车|仓库 cāng kù;车库 chē kù;数据库 shù jù kù
1098|迹|jì / jī||footprint ; mark ; trace|辶亦|奇迹 qí jì;痕迹 hén jì;血迹 xuè jì
1099|尤|yóu||outstanding ; particularly ; especially|尢丶|尤其 yóu qí;尤其是 yóu qí shì;尤物 yóu wù
1100|竞|jìng||to compete ; to contend ; to struggle|立兄|竞争 jìng zhēng;竞选 jìng xuǎn;竞赛 jìng sài
1101|街|jiē||street|彳圭亍|大街 dà jiē;街上 jiē shang;街头 jiē tóu
1102|促|cù||to hurry ; to rush ; to hasten|亻足|促销 cù xiāo;促进 cù jìn;促使 cù shǐ
1103|延|yán||to prolong ; to extend ; to delay|廴𠂛|拖延 tuō yán;延续 yán xù;延长 Yán cháng
1104|震|zhèn||shake ; shock ; sign in trigram|雨辰|震惊 zhèn jīng;地震 dì zhèn;震撼 zhèn hàn
1105|弃|qì||abandon ; relinquish ; to discard|艹|放弃 fàng qì;抛弃 pāo qì;遗弃 yí qì
1106|甲|jiǎ||"A" (in a sequence of examples involving "A", "B", "C", etc.) ; 1st heavenly stem ; 1st in order|冂|指甲 zhǐ jia;甲板 jiǎ bǎn;甲壳 jiǎ qiào
1107|伟|wěi||big ; large ; great|亻韦|伟大 wěi dà;伟人 wěi rén;宏伟 Hóng wěi
1108|麻|má||(to have) pins and needles ; tingling ; hemp|广林|麻烦 má fan;麻将 má jiàng;大麻 dà má
1109|川|chuān||river ; creek ; plain|丨|四川 Sì chuān;冰川 bīng chuān;德川 Dé chuān
1110|申|shēn||(surname) ; 3-5 p.m. ; 9th earthly branch|日丨|申请 shēn qǐng;申领 shēn lǐng;重申 chóng shēn
1111|缓|huǎn||slow ; sluggish ; gradual|纟爰|缓解 huǎn jiě;缓慢 huǎn màn;舒缓 shū huǎn
1112|潜|qián||hidden ; latent ; secret|氵替|潜力 qián lì;潜伏 qián fú;潜水 qián shuǐ
1113|闪|shǎn||flash ; lightning|门人|闪耀 shǎn yào;闪电 shǎn diàn;闪亮 shǎn liàng
1114|售|shòu||to sell|隹口|销售 xiāo shòu;出售 chū shòu;售价 shòu jià
1115|灯|dēng||lamp ; light|火丁|灯笼 dēng lóng;灯光 dēng guāng;红灯 hóng dēng
1116|针|zhēn||injection ; needle ; pin, needle|钅十|针对 zhēn duì;打针 dǎ zhēn;针织 zhēn zhī
1117|哲|zhé||philosophy ; wise|折口|哲学 zhé xué;哲学家 zhé xué jiā;哲理 zhé lǐ
1118|络|luò / lào||small net, net-like|纟各|网络 wǎng luò;联络 lián luò;联络官 lián luò guān
1119|抵|dǐ||hold up ; on the whole ; push against|扌氐|抵抗 dǐ kàng;抵达 dǐ dá;抵押 dǐ yā
1120|朱|zhū||(surname) ; vermilion, vermilion|未|朱利安 Zhū lì ān;朱丽叶 Zhū lì yè;朱诺 Zhū nuò
1121|埃|āi||dirt ; dust ; angstrom|土矣|埃及 āi jí;埃文 āi wén;尘埃 chén āi
1122|抱|bào||to hold ; to carry (in one's arms) ; to hug or embrace|扌包|抱歉 bào qiàn;拥抱 yōng bào;抱怨 bào yuàn
1123|鼓|gǔ||convex ; drum ; to rouse|壴支|鼓励 gǔ lì;鼓掌 gǔ zhǎng;鼓舞 gǔ wǔ
1124|植|zhí||to plant|木直|植物 zhí wù;移植 yí zhí;植入 zhí rù
1125|纯|chún||pure ; simple ; unmixed|纟屯|单纯 dān chún;纯粹 chún cuì;纯洁 chún jié
1126|夏|xià||summer ; Xia (proper name)|𦣻夂|夏天 xià tiān;夏威夷 Xià wēi yí;夏日 xià rì
1127|忍|rěn||to beat ; to endure ; to tolerate|刃心|忍受 rěn shòu;残忍 cán rěn;容忍 róng rěn
1128|页|yè||page ; leaf|丆贝|首页 shǒu yè;主页 zhǔ yè;网页 wǎng yè
1129|杰|jié||hero ; heroic|木灬|杰克 Jié kè;杰夫 Jié fū;罗杰 Luó jié
1130|筑|zhù / zhú||build ; five-string lute|⺮巩|建筑 jiàn zhù;建筑物 jiàn zhù wù;建筑师 jiàn zhù shī
1131|折|zhé / shé||broken (as of rope, stick), tenth (in price) ; to break ; to fold|扌斤|折磨 zhé mó;折腾 zhē teng;骨折 gǔ zhé
1132|郑|zhèng||(surname)|关阝|郑州 Zhèng zhōu;郑重 zhèng zhòng;郑州市 Zhèng zhōu Shì
1133|贝|bèi||cowries ; shell ; valuables|冂人|宝贝 bǎo bèi;贝克 Bèi kè;贝尔 Bèi ěr
1134|尊|zūn||to honor|酋寸|尊重 zūn zhòng;尊敬 zūn jìng;尊严 zūn yán
1135|吴|wú||(surname) ; province of Jiangsu|口天|吴国 Wú guó;东吴 Dōng Wú;吴镇宇 Wú Zhèn yǔ
1136|秀|xiù||handsome ; elegant|禾乃|优秀 yōu xiù;秀发 xiù fà;新秀 xīn xiù
1137|混|hùn / hún||confused ; dirty ; mix, to mix|氵昆|混蛋 hún dàn;混乱 hùn luàn;混合 hùn hé
1138|臣|chén||statesman ; vassal ; courtier|匚|大臣 dà chén;臣服 chén fú;车臣 Chē chén
1139|雅|yǎ||elegant|牙隹|优雅 yōu yǎ;西雅图 Xī yǎ tú;玛雅 Mǎ yǎ
1140|振|zhèn||rouse|扌辰|振作 zhèn zuò;核磁共振 hé cí gòng zhèn;振奋 zhèn fèn
1141|染|rǎn||to catch (a disease) ; dye|氿木|感染 gǎn rǎn;污染 wū rǎn;传染 chuán rǎn
1142|盛|shèng / chéng||to hold ; contain ; to ladle|成皿|华盛顿 Huá shèng dùn;丰盛 fēng shèng;盛大 shèng dà
1143|怒|nù||indignant|奴心|愤怒 fèn nù;怒火 nù huǒ;激怒 jī nù
1144|舞|wǔ||to dance ; to wield ; to brandish|舛|跳舞 tiào wǔ;舞蹈 wǔ dǎo;舞台 wǔ tái
1145|圆|yuán||circle ; round ; circular|囗员|团圆 tuán yuán;圆满 yuán mǎn;方圆 fāng yuán
1146|搞|gǎo||to do ; to make ; to go in for|扌高|搞笑 gǎo xiào;搞定 gǎo dìng;搞好 gǎo hǎo
1147|狂|kuáng||conceited ; mad|犭王|疯狂 fēng kuáng;狂欢 kuáng huān;狂热 kuáng rè
1148|措|cuò||put in order ; arrange ; administer|扌昔|措施 cuò shī;不知所措 bù zhī suǒ cuò;惊慌失措 jīng huāng shī cuò
1149|姓|xìng||surname ; family name ; name|女生|姓名 xìng míng;百姓 bǎi xìng;老百姓 lǎo bǎi xìng
1150|残|cán||destroy ; spoil ; ruin|歹戋|残忍 cán rěn;残酷 cán kù;残留 cán liú
1151|秋|qiū||autumn ; fall ; harvest time|禾火|秋天 qiū tiān;秋季 qiū jì;春秋 Chūn qiū
1152|培|péi||to cultivate ; to earth up|土咅|培养 péi yǎng;培训 péi xùn;培根 péi gēn
1153|迷|mí||bewilder ; crazy about ; fan|辶米|迷人 mí rén;昏迷 hūn mí;迷路 mí lù
1154|诚|chéng||honest ; sincere ; true|讠成|诚实 chéng shí;忠诚 zhōng chéng;真诚 zhēn chéng
1155|宽|kuān||lenient ; wide ; broad|宀苋|宽恕 kuān shù;宽容 kuān róng;宽松 kuān sōng
1156|宇|yǔ||room ; universe|宀于|宇宙 yǔ zhòu;李宇春 Lǐ Yǔ chūn;宇航员 yǔ háng yuán
1157|猛|měng||ferocious ; suddenly ; fierce|犭孟|猛击 měng jī;猛烈 měng liè;猛虎 měng hǔ
1158|摆|bǎi||pendulum ; to place ; to display|扌罢|摆脱 bǎi tuō;摇摆 yáo bǎi;摆平 bǎi píng
1159|梅|méi||plum flower|木每|梅林 Méi lín;梅毒 méi dú;梅西 Méi xī
1160|毁|huǐ||to destroy ; to damage ; to ruin, blaze|殳|毁灭 huǐ miè;摧毁 cuī huǐ;销毁 xiāo huǐ
1161|伸|shēn||to stretch ; to extend|亻申|伸出 shēn chū;伸展 shēn zhǎn;伸手 shēn shǒu
1162|摩|mó||rub|麻手|福尔摩斯 Fú ěr mó sī;按摩 àn mó;摩托车 mó tuō chē
1163|盟|méng||oath ; pledge ; union|明皿|联盟 lián méng;同盟 tóng méng;盟友 méng yǒu
1164|末|mò||end ; final stage ; latter part|木一|周末 zhōu mò;末日 Mò rì;期末 qī mò
1165|乃|nǎi||to be ; thus ; so|丿|木乃伊 mù nǎi yī;乃是 nǎi shì;乃至 nǎi zhì
1166|悲|bēi||sad ; sadness ; sorrow|非心|悲伤 bēi shāng;悲剧 bēi jù;可悲 kě bēi
1167|拍|pāi||to clap ; to pat ; to beat|扌白|拍摄 pāi shè;拍照 pāi zhào;拍卖 pāi mài
1168|丁|dīng||(surname) ; 4th heavenly stem ; a Chinese surname|一亅|马丁 Mǎ dīng;拉丁 lā dīng;布丁 bù dīng
1169|赵|zhào||(surname)|走乂|赵本山 Zhào Běn shān;赵云 Zhào Yún;赵子龙 Zhào Zǐ lóng
1170|硬|yìng||hard ; stiff ; strong|石更|硬币 yìng bì;硬盘 yìng pán;强硬 qiáng yìng
1171|麦|mài||(surname) ; wheat ; barley|龶夂|麦克 Mài kè;麦当劳 Mài dāng láo;麦克风 mài kè fēng
1172|蒋|jiǎng||(surname)|艹将|蒋介石 Jiǎng Jiè shí;蒋经国 Jiǎng Jīng guó;蒋公 Jiǎng gōng
1173|操|cāo||to hold ; to drill ; to exercise|扌喿|操作 cāo zuò;操心 cāo xīn;操纵 cāo zòng
1174|耶|yē||(final part.) ; (phonetic)|耳阝|耶稣 Yē sū;耶鲁 Yē lǔ;耶路撒冷 Yē lù sā lěng
1175|阻|zǔ||to hinder ; to block ; to obstruct|阝且|阻止 zǔ zhǐ;阻碍 zǔ ài;阻挡 zǔ dǎng
1176|订|dìng||to agree ; to conclude ; to draw up|讠丁|订婚 dìng hūn;订阅 dìng yuè;预订 yù dìng
1177|彩|cǎi||(bright) color ; variety ; applause|采彡|精彩 jīng cǎi;彩色 cǎi sè;彩排 cǎi pái
1178|抽|chōu||to draw out ; to smoke (cigarettes) ; to pump|扌由|抽烟 chōu yān;抽奖 chōu jiǎng;抽屉 chōu ti
1179|赞|zàn||to praise, to patronize ; to support ; to praise|兟贝|赞成 zàn chéng;赞美 zàn měi;赞助 zàn zhù
1180|魔|mó||devil|麻鬼|恶魔 è mó;魔法 mó fǎ;魔鬼 mó guǐ
1181|纷|fēn||numerous ; confused ; disorderly|纟分|缤纷 bīn fēn;纷纷 fēn fēn;纠纷 jiū fēn
1182|沿|yán / yàn||along, riverside (with -r)|氵|沿着 yán zhe;沿途 yán tú;前沿 qián yán
1183|喊|hǎn||call ; cry ; to shout|口咸|大喊大叫 dà hǎn dà jiào;呐喊 nà hǎn;叫喊 jiào hǎn
1184|违|wéi||to disobey ; to violate ; to separate|辶韦|违反 wéi fǎn;违法 wéi fǎ;违背 wéi bèi
1185|妹|mèi||younger sister|女未|妹妹 mèi mei;姐妹 jiě mèi;表妹 biǎo mèi
1186|浪|làng||wave ; breaker ; unrestrained|氵良|浪费 làng fèi;浪漫 làng màn;新浪 Xīn làng
1187|汇|huì||remit ; to converge (of rivers) ; to exchange, class|氵匚|汇报 huì bào;百老汇 Bǎi lǎo huì;词汇 cí huì
1188|币|bì||money ; coins ; currency|巾|金币 jīn bì;硬币 yìng bì;人民币 rén mín bì
1189|丰|fēng||buxom ; good-looking ; appearance and carriage of a person, (surname)|三丨|丰富 fēng fù;丰盛 fēng shèng;丰厚 fēng hòu
1190|蓝|lán / la||kohlrabi, blue|艹监|蓝色 lán sè;蓝天 lán tiān;蓝图 lán tú
1191|殊|shū||unique|歹朱|特殊 tè shū;悬殊 xuán shū;殊荣 shū róng
1192|献|xiàn||to offer|南犬|贡献 gòng xiàn;奉献 fèng xiàn;捐献 juān xiàn
1193|桌|zhuō||table|木|桌子 zhuō zi;桌面 zhuō miàn;餐桌 cān zhuō
1194|啦|lā / la||(onomat.) ; (phonetic), (an auxiliary word performing the grammatical functions of mood) ; fusion of le + a|口拉|啦啦队 lā lā duì;噼里啪啦 pī li pā lā;稀里哗啦 xī li huā lā
1195|瓦|wǎ||tile|丶|瓦斯 wǎ sī;萨尔瓦多 Sà ěr wǎ duō;哈瓦那 Hā wǎ nà
1196|莱|lái||Chenopodium album|艹来|好莱坞 Hǎo lái wù;克莱尔 Kè lái ěr;布莱恩 Bù lái ēn
1197|援|yuán||to help ; to assist ; to aid|扌爰|援助 yuán zhù;支援 zhī yuán;救援 jiù yuán
1198|译|yì||to translate ; to interpret|讠|翻译 fān yì;破译 pò yì;直译 zhí yì
1199|夺|duó||rob ; snatch|大寸|争夺 zhēng duó;剥夺 bō duó;掠夺 lüè duó
1200|汽|qì||steam ; vapor|氵气|汽车 qì chē;汽油 qì yóu;汽水 qì shuǐ
1201|烧|shāo||to burn ; to cook ; to stew|火尧|燃烧 rán shāo;发烧 fā shāo;烧烤 shāo kǎo
1202|距|jù||at a distance of ; distance ; to be apart|⻊巨|距离 jù lí;差距 chā jù;相距 xiāng jù
1203|裁|cái||cut out (as a dress) ; cut ; trim|𢦏衣|裁判 cái pàn;总裁 zǒng cái;裁决 cái jué
1204|偏|piān||one-sided ; to lean ; to slant|亻扁|偏见 piān jiàn;偏偏 piān piān;偏离 piān lí
1205|符|fú||mark ; sign ; talisman|⺮付|符合 fú hé;符号 fú hào;相符 xiāng fú
1206|勇|yǒng||brave|龴男|勇敢 yǒng gǎn;勇气 yǒng qì;勇士 yǒng shì
1207|触|chù||knock against ; touch ; to feel|角虫|接触 jiē chù;触摸 chù mō;触动 chù dòng
1208|课|kè||subject ; class ; lesson|讠果|上课 shàng kè;课程 kè chéng;功课 gōng kè
1209|敬|jìng||to respect ; to venerate ; to salute|苟⺙|尊敬 zūn jìng;致敬 zhì jìng;敬礼 jìng lǐ
1210|哭|kū||to cry ; to weep|吅犬|哭泣 kū qì;痛哭 tòng kū;哭声 kū shēng
1211|懂|dǒng||to understand ; to know|忄董|懂得 dǒng de;懂事 dǒng shì;看懂 kàn dǒng
1212|墙|qiáng||wall|土啬|墙壁 qiáng bì;防火墙 fáng huǒ qiáng;城墙 chéng qiáng
1213|袭|xí||inherit ; raid ; suit of clothes|龙衣|袭击 xí jī;突袭 tū xí;来袭 lái xí
1214|召|zhào / shào||(surname) ; name of an ancient state, to call together ; to summon|刀口|召唤 zhào huàn;召集 zhào jí;召开 zhào kāi
1215|罚|fá||to punish ; to penalize|罒|惩罚 chéng fá;处罚 chǔ fá;罚款 fá kuǎn
1216|侠|xiá||heroic|亻夹|大侠 dà xiá;游侠 yóu xiá;神雕侠侣 Shén diāo Xiá lǚ
1217|厅|tīng||(reception) hall ; office|厂丁|餐厅 cān tīng;大厅 dà tīng;客厅 kè tīng
1218|拜|bài||to pay respect ; worship ; visit|龵|拜托 bài tuō;拜年 bài nián;崇拜 chóng bài
1219|巧|qiǎo||opportunely ; coincidentally ; as it happens|工丂|巧克力 qiǎo kè lì;技巧 jì qiǎo;巧合 qiǎo hé
1220|侧|cè / zhāi||the side ; to incline towards ; to lean|亻则|侧面 cè miàn;左侧 zuǒ cè;右侧 yòu cè
1221|韩|hán||South Korea ; Korean ; Japan-annexed Korea|龺韦|韩国 Hán guó;韩寒 Hán Hán;韩城 Hán chéng
1222|冒|mào||brave ; bold ; to cover|冃目|冒险 mào xiǎn;感冒 gǎn mào;冒犯 mào fàn
1223|债|zhài||debt|亻责|债务 zhài wù;债券 zhài quàn;还债 huán zhài
1224|曼|màn||handsome ; large ; long|日|曼哈顿 Màn hā dùn;阿曼 ā màn;曼谷 Màn gǔ
1225|融|róng||harmonious ; melt ; mild|鬲虫|融入 róng rù;融化 róng huà;金融 jīn róng
1226|惯|guàn||accustomed to ; used to|忄贯|习惯 xí guàn;惯例 guàn lì;习惯性 xí guàn xìng
1227|享|xiǎng||enjoy|子|分享 fēn xiǎng;享受 xiǎng shòu;享用 xiǎng yòng
1228|戴|dài||to put on ; to respect ; to bear|𢦏異|戴维 Dài wéi;戴尔 Dài ěr;戴维斯 Dài wéi sī
1229|童|tóng||(surname) ; boy ; child|立里|儿童 ér tóng;童年 tóng nián;童话 tóng huà
1230|犹|yóu||Jew ; as if ; still|犭尤|犹太人 Yóu tài rén;犹太 Yóu tài;犹豫 yóu yù
1231|乘|chéng||ride ; mount ; make use of|禾北|乘客 chéng kè;乘坐 chéng zuò;搭乘 dā chéng
1232|挂|guà||hang ; suspend, to hang ; to put up|扌圭|牵挂 qiān guà;挂念 guà niàn;挂住 guà zhù
1233|奖|jiǎng||prize ; award ; encouragement|大|奖励 jiǎng lì;大奖 dà jiǎng;奖品 jiǎng pǐn
1234|绍|shào||connect ; to introduce|纟召|介绍 jiè shào;比绍 Bǐ shào;绍兴 Shào xīng
1235|厚|hòu||generous ; thick (for flat things)|子|丰厚 fēng hòu;厚道 hòu dao;深厚 shēn hòu
1236|纵|zòng / zōng||vertical, even if ; release|纟从|操纵 cāo zòng;纵火 zòng huǒ;放纵 fàng zòng
1237|障|zhàng||to block ; to hinder ; to obstruct|阝章|障碍 zhàng ài;故障 gù zhàng;保障 bǎo zhàng
1238|讯|xùn||to question ; to ask ; to interrogate|讠卂|审讯 shěn xùn;通讯 tōng xùn;资讯 zī xùn
1239|涉|shè||involve ; concern ; wade|氵步|涉及 shè jí;干涉 gān shè;涉嫌 shè xián
1240|彻|chè||pervade ; penetrate ; pass through|彳切|彻底 chè dǐ;彻头彻尾 chè tóu chè wěi;彻夜 chè yè
1241|刊|kān||to print ; publish|干刂|周刊 zhōu kān;刊登 kān dēng;期刊 qī kān
1242|丈|zhàng||ten feet|十乂|丈夫 zhàng fu;丈母娘 zhàng mǔ niáng;一落千丈 yī luò qiān zhàng
1243|爆|bào||to crack ; to explode or burst|火暴|爆炸 bào zhà;爆发 bào fā;引爆 yǐn bào
1244|乌|wū||a crow ; black|一|乌龟 wū guī;乌鸦 wū yā;乌克兰 Wū kè lán
1245|役|yì||service|彳殳|战役 zhàn yì;服役 fú yì;退役 tuì yì
1246|描|miáo||depict ; to trace (a drawing) ; to copy|扌苗|描述 miáo shù;扫描 sǎo miáo;描绘 miáo huì
1247|洗|xǐ||to wash ; to bathe|氵先|洗澡 xǐ zǎo;洗手间 xǐ shǒu jiān;清洗 qīng xǐ
1248|玛|mǎ||agate ; cornelian|王马|尼玛 Ní mǎ;玛丽 Mǎ lì;玛利亚 Mǎ lì yà
1249|患|huàn||misfortune ; suffer (from illness) ; trouble|串心|患者 huàn zhě;患有 huàn yǒu;隐患 yǐn huàn
1250|妙|miào||clever ; wonderful|女少|美妙 měi miào;不妙 bù miào;奇妙 qí miào
1251|镜|jìng||mirror|钅竟|镜头 jìng tóu;眼镜 yǎn jìng;镜子 jìng zi
1252|唱|chàng||sing ; to call loudly ; to chant|口昌|唱歌 chàng gē;演唱 yǎn chàng;唱片 chàng piàn
1253|烦|fán||feel vexed ; to bother|火页|麻烦 má fan;烦恼 fán nǎo;惹麻烦 rě má fan
1254|签|qiān||sign one's name, a note ; a stick ; sign one's name|⺮佥|签名 qiān míng;签到 qiān dào;签字 qiān zì
1255|仙|xiān||immortal|亻山|仙女 xiān nǚ;神仙 shén xiān;仙境 xiān jìng
1256|彼|bǐ||that ; those ; (one) another)|彳皮|彼此 bǐ cǐ;彼得 Bǐ dé;彼岸 bǐ àn
1257|弗|fú||not|弓|弗兰克 Fú lán kè;弗吉尼亚 Fú jí ní yà;弗洛伊德 Fú luò yī dé
1258|症|zhèng / zhēng||obstruction of bowels, disease ; illness|疒正|癌症 ái zhèng;症状 zhèng zhuàng;综合症 zōng hé zhèng
1259|仿|fǎng||to imitate ; to copy, imitate, seemingly|亻方|模仿 mó fǎng;仿佛 fǎng fú;仿真 fǎng zhēn
1260|倾|qīng||to overturn ; to collapse ; to lean|亻顷|倾向 qīng xiàng;倾听 qīng tīng;倾诉 qīng sù
1261|牌|pái||cards ; game pieces ; signboard|片卑|品牌 pǐn pái;牌子 pái zi;打牌 dǎ pái
1262|陷|xiàn||to fall ; trap|阝臽|陷入 xiàn rù;陷阱 xiàn jǐng;陷害 xiàn hài
1263|鸟|niǎo||bird|一|小鸟 xiǎo niǎo;鸟儿 niǎo r;雷鸟 léi niǎo
1264|轰|hōng||explosion ; bang ; boom|车双|轰炸 hōng zhà;轰动 hōng dòng;轰轰烈烈 hōng hōng liè liè
1265|咱|zá / zán||we (incl.), we (incl.)|口自|咱们 zán men;咱俩 zán liǎ;咱家 zá jiā
1266|菜|cài||dish (type of food) ; vegetables|艹采|蔬菜 shū cài;菜单 cài dān;菜刀 cài dāo
1267|闭|bì||to close ; stop up ; shut|门才|关闭 guān bì;封闭 fēng bì;闭上 bì shang
1268|奋|fèn||exert oneself|大田|兴奋 xīng fèn;奋斗 fèn dòu;勤奋 qín fèn
1269|庆|qìng||celebrate|广大|庆祝 qìng zhù;庆幸 qìng xìng;重庆 Chóng qìng
1270|撤|chè||remove ; take away ; withdraw|扌|撤退 chè tuì;撤销 chè xiāo;撤离 chè lí
1271|泪|lèi||tears|氵目|眼泪 yǎn lèi;流泪 liú lèi;泪水 lèi shuǐ
1272|茶|chá||tea ; tea plant|艹|奶茶 nǎi chá;喝茶 hē chá;茶叶 chá yè
1273|疾|jí||sickness ; disease ; hate|疒矢|疾病 jí bìng;残疾 cán jí;残疾人 cán jí rén
1274|缘|yuán||along ; predestined affinity ; reason|纟彖|边缘 biān yuán;缘分 yuán fèn;缘故 yuán gù
1275|播|bō||sow ; scatter ; spread|扌番|直播 zhí bō;广播 guǎng bō;播放 bō fàng
1276|朗|lǎng||clear ; bright|月|伊朗 Yī lǎng;布朗 Bù lǎng;开朗 kāi lǎng
1277|杜|dù||(surname) ; fabricate ; restrict|木土|杜威 Dù Wēi;杜绝 dù jué;杜撰 dù zhuàn
1278|奶|nǎi||breast ; lady ; milk|女乃|奶奶 nǎi nai;牛奶 niú nǎi;奶酪 nǎi lào
1279|季|jì||season ; period|禾子|冬季 dōng jì;季节 jì jié;赛季 sài jì
1280|丹|dān||red ; pellet ; powder|冂亠|丹尼 Dān ní;丹尼斯 Dān ní sī;丹尼尔 Dān ní ěr
1281|狗|gǒu||dog|犭句|狗屁 gǒu pì;热狗 rè gǒu;狗腿 gǒu tuǐ
1282|尾|wěi||tail|尸毛|尾巴 wěi ba;结尾 jié wěi;鸡尾酒 jī wěi jiǔ
1283|仪|yí||apparatus ; rites ; appearance|亻义|仪式 yí shì;仪器 yí qì;礼仪 lǐ yí
1284|偷|tōu||to steal ; to pilfer|亻俞|偷偷 tōu tōu;小偷 xiǎo tōu;偷窃 tōu qiè
1285|奔|bēn / bèn||to hurry or rush ; to run quickly ; to elope, go to|大卉|奔放 bēn fàng;奔波 bēn bō;奔跑 bēn pǎo
1286|珠|zhū||bead ; pearl|王朱|珠宝 zhū bǎo;明珠 míng zhū;珍珠 zhēn zhū
1287|虫|chóng||insect ; worm, an animal ; an invertebrate|中|虫子 chóng zi;昆虫 kūn chóng;寄生虫 jì shēng chóng
1288|驻|zhù||resident in ; stationed in ; located at|马主|驻扎 zhù zhā;驻足 zhù zú;进驻 jìn zhù
1289|孔|kǒng||(surname) ; hole|子乚|面孔 miàn kǒng;毛孔 máo kǒng;鼻孔 bí kǒng
1290|宜|yí||proper ; should ; suitable|宀且|便宜 biàn yí;宜家 Yí jiā;适宜 shì yí
1291|艾|ài||(surname) ; Artemisia vulgaris ; Chinese mugwort|艹乂|艾迪 ài dí;艾滋病 ài zī bìng;艾滋 ài zī
1292|桥|qiáo||bridge|木乔|大桥 Dà Qiáo;桥梁 qiáo liáng;天桥 Tiān qiáo
1293|淡|dàn||insipid ; diluted ; weak|氵炎|平淡 píng dàn;淡定 dàn dìng;淡淡 dàn dàn
1294|翼|yì||wing|羽異|小心翼翼 xiǎo xīn yì yì;右翼 yòu yì;左翼 zuǒ yì
1295|恨|hèn||to hate|忄艮|仇恨 chóu hèn;憎恨 zēng hèn;怨恨 yuàn hèn
1296|繁|fán||complicated ; many ; in great numbers|敏糸|频繁 pín fán;繁忙 fán máng;繁华 fán huá
1297|寒|hán||cold ; poor ; to tremble|宀|韩寒 Hán Hán;寒假 hán jià;寒冷 hán lěng
1298|伴|bàn||a partner ; companion or associate ; to accompany|亻半|伙伴 huǒ bàn;陪伴 péi bàn;同伴 tóng bàn
1299|叹|tàn||to sigh|口又|叹息 tàn xī;感叹 gǎn tàn;惊叹 jīng tàn
1300|旦|dàn||dawn ; morning ; day-break|日一|一旦 yī dàn;撒旦 Sā dàn;元旦 Yuán dàn
1301|愈|yù||heal ; the more...the more ; to recover|俞心|治愈 zhì yù;痊愈 quán yù;愈合 yù hé
1302|潮|cháo||tide ; current ; damp|氵朝|潮流 cháo liú;高潮 gāo cháo;潮湿 cháo shī
1303|粮|liáng||provisions|米良|粮食 liáng shi;粗粮 cū liáng;五粮液 Wǔ liáng yè
1304|缩|suō||to withdraw ; to pull back ; to contract|纟宿|缩小 suō xiǎo;退缩 tuì suō;缩写 suō xiě
1305|罢|bà / ba||to stop ; cease ; dismiss|罒去|罢了 bà le;罢工 bà gōng;罢休 bà xiū
1306|聚|jù||form gathering ; gather|取乑|聚会 jù huì;聚集 jù jí;团聚 tuán jù
1307|径|jìng||path|彳𢀖|口径 kǒu jìng;途径 tú jìng;捷径 jié jìng
1308|恰|qià||exactly ; just|忄合|恰好 qià hǎo;恰当 qià dàng;恰恰 qià qià
1309|挑|tiāo / tiǎo||carry on a pole ; choose, incite|扌兆|挑战 tiǎo zhàn;挑选 tiāo xuǎn;挑剔 tiāo ti
1310|袋|dài||a pouch ; bag ; sack|代衣|脑袋 nǎo dai;口袋 kǒu dài;袋子 dài zi
1311|灰|huī||gray ; ash|𠂇火|灰色 huī sè;骨灰 gǔ huī;灰姑娘 Huī gū niang
1312|捕|bǔ||to catch ; to seize ; to capture|扌甫|逮捕 dài bǔ;被捕 bèi bǔ;追捕 zhuī bǔ
1313|徐|xú||slow ; gentle ; Xu (a surname)|彳余|徐州 Xú zhōu;徐志摩 Xú Zhì mó;徐家汇 Xú jiā huì
1314|珍|zhēn||precious thing ; treasure|王㐱|珍惜 zhēn xī;珍贵 zhēn guì;珍珠 zhēn zhū
1315|幕|mù||stage curtain ; tent|艹|屏幕 píng mù;幕后 mù hòu;字幕 zì mù
1316|映|yìng||reflect ; shine|日央|上映 shàng yìng;反映 fǎn yìng;放映 fàng yìng
1317|裂|liè||crack ; split|列衣|分裂 fēn liè;裂缝 liè fèng;破裂 pò liè
1318|泰|tài||safe ; peaceful ; most|𡗗氺|泰勒 Tài lè;泰国 Tài guó;泰迪 tài dí
1319|隔|gé||to separate ; to stand or lie between ; to divide|阝鬲|隔壁 gé bì;隔离 gé lí;时隔 shí gé
1320|启|qǐ||to open ; to start|户口|启动 qǐ dòng;开启 kāi qǐ;启程 qǐ chéng
1321|尖|jiān||point (of needle) ; sharp ; shrewd|小大|尖叫 jiān jiào;顶尖 dǐng jiān;脚尖 jiǎo jiān
1322|忠|zhōng||loyal|中心|忠诚 zhōng chéng;忠实 zhōng shí;忠告 zhōng gào
1323|累|lěi / léi / lèi||cumbersome, accumulate, implicate ; tired|田糸|积累 jī lěi;累积 lěi jī;拖累 tuō lěi
1324|炎|yán||flame ; inflammation ; -itis|火|发炎 fā yán;肺炎 fèi yán;关节炎 guān jié yán
1325|暂|zàn||temporarily|斩日|暂时 zàn shí;短暂 duǎn zàn;暂停 zàn tíng
1326|估|gū / gù||estimate, old ; second-hand (clothes)|亻古|估计 gū jì;评估 píng gū;低估 dī gū
1327|泛|fàn||broad ; vast ; float|氵乏|广泛 guǎng fàn;泛滥 fàn làn;泛美 Fàn měi
1328|荒|huāng||out of practice ; uncultivated|芒|荒谬 huāng miù;荒唐 huāng táng;荒野 huāng yě
1329|偿|cháng||to compensate ; pay back ; to recompense|亻尝|补偿 bǔ cháng;赔偿 péi cháng;偿还 cháng huán
1330|横|héng / hèng||horizontal ; across ; (horizontal character stroke), unruly|木黄|横行 héng xíng;才华横溢 cái huá héng yì;纵横 zòng héng
1331|拒|jù||to resist ; to repel ; to refuse|扌巨|拒绝 jù jué;抗拒 kàng jù;拒之门外 jù zhī mén wài
1332|瑞|ruì||lucky ; auspicious ; propitious|王耑|瑞士 Ruì shì;杰瑞 Jié ruì;瑞典 Ruì diǎn
1333|忆|yì||remember|忄|记忆 jì yì;回忆 huí yì;记忆力 jì yì lì
1334|孤|gū||lone ; lonely|子瓜|孤独 gū dú;孤单 gū dān;孤儿 gū ér
1335|鼻|bí||nose|自畀|鼻子 bí zi;鼻涕 bí tì;鼻孔 bí kǒng
1336|闹|nào||make noise or disturbance|门市|热闹 rè nao;闹钟 nào zhōng;胡闹 hú nào
1337|羊|yáng||(surname) ; sheep|丷|白羊座 Bái yáng zuò;羊毛 yáng máo;山羊 shān yáng
1338|呆|dāi||foolish ; stupid ; no expression|口木|发呆 fā dāi;呆子 dāi zi;书呆子 shū dāi zi
1339|厉|lì||severe|厂万|厉害 lì hai;严厉 yán lì;变本加厉 biàn běn jiā lì
1340|衡|héng||to weigh ; weight ; measure|彳亍|平衡 píng héng;衡量 héng liáng;均衡 jūn héng
1341|胞|bāo||the placenta ; womb|月包|细胞 xì bāo;双胞胎 shuāng bāo tāi;同胞 tóng bāo
1342|零|líng||remnant ; zero|雨令|零食 líng shí;零件 líng jiàn;零钱 líng qián
1343|穷|qióng||exhausted ; poor|穴力|穷人 qióng rén;贫穷 pín qióng;无穷 wú qióng
1344|舍|shě / shè||give up ; abandon, residence|人|宿舍 sù shè;舍得 shě de;施舍 shī shě
1345|码|mǎ||a weight ; number ; yard|石马|号码 hào mǎ;密码 mì mǎ;起码 qǐ mǎ
1346|赫|hè||(surname) ; awe-inspiring|赤|赫尔 Hè ěr;显赫 xiǎn hè;巴赫 Bā hè
1347|婆|pó||grandmother ; matron ; mother-in-law|波女|老婆 lǎo pó;外婆 wài pó;婆婆 pó po
1348|魂|hún||soul|云鬼|灵魂 líng hún;鬼魂 guǐ hún;惊魂 jīng hún
1349|灾|zāi||disaster ; calamity|宀火|灾难 zāi nàn;火灾 huǒ zāi;幸灾乐祸 xìng zāi lè huò
1350|洪|hóng||flood|氵共|洪水 hóng shuǐ;洪都拉斯 Hóng dū lā sī;洪流 hóng liú
1351|腿|tuǐ||leg|月退|大腿 dà tuǐ;火腿 huǒ tuǐ;狗腿 gǒu tuǐ
1352|胆|dǎn||the gall ; the nerve ; courage|月旦|胆小鬼 dǎn xiǎo guǐ;大胆 dà dǎn;胆小 dǎn xiǎo
1353|津|jīn||Tianjin ; ferry|氵聿|天津 Tiān jīn;牛津 Niú jīn;津贴 jīn tiē
1354|俗|sú||vulgar|亻谷|习俗 xí sú;粗俗 cū sú;世俗 shì sú
1355|辩|biàn||dispute ; debate ; argue|辛讠|辩护 biàn hù;辩论 biàn lùn;辩解 biàn jiě
1356|胸|xiōng||chest ; bosom ; heart|月匈|胸部 xiōng bù;胸口 xiōng kǒu;胸罩 xiōng zhào
1357|晓|xiǎo||dawn ; to know ; to tell (sb sth)|日尧|晓得 xiǎo de;揭晓 jiē xiǎo;知晓 zhī xiǎo
1358|劲|jìn / jìng||strength, stalwart ; sturdy|𢀖力|对劲 duì jìn;差劲 chà jìn;使劲 shǐ jìn
1359|贫|pín||poor|分贝|贫穷 pín qióng;贫困 pín kùn;贫血 pín xuè
1360|仁|rén||humane|亻二|仁慈 rén cí;杏仁 xìng rén;果仁 guǒ rén
1361|偶|ǒu||accidental ; image ; pair|亻禺|偶像 ǒu xiàng;偶尔 ǒu ěr;偶然 ǒu rán
1362|辑|jí||gather up ; collect ; edit|车咠|专辑 zhuān jí;编辑 biān jí;逻辑 luó ji
1363|邦|bāng||a state ; country or nation|丰阝|联邦 lián bāng;邦德 Bāng dé;乌托邦 wū tuō bāng
1364|恢|huī||to restore ; to recover ; great|忄灰|恢复 huī fù;恢复期 huī fù qī;恢恢 huī huī
1365|赖|lài||disclaim ; rely ; to blame|束负|依赖 yī lài;不赖 bù lài;信赖 xìn lài
1366|圈|quān / juān / juàn||to confine ; enclose, pen (pig) ; a fold, circle|囗卷|圈子 quān zi;圈套 quān tào;黑眼圈 hēi yǎn quān
1367|摸|mō / mó||feel with the hand ; to touch ; to stroke|扌莫|触摸 chù mō;抚摸 fǔ mō;偷偷摸摸 tōu tōu mō mō
1368|仰|yǎng||look up|亻卬|信仰 xìn yǎng;仰望 yǎng wàng;仰慕 yǎng mù
1369|润|rùn||smooth ; moist|氵闰|利润 lì rùn;滋润 zī rùn;湿润 shī rùn
1370|堆|duī||a pile ; a mass ; heap|土隹|垃圾堆 lā jī duī;堆积 duī jī;反应堆 fǎn yìng duī
1371|碰|pèng||to touch ; to meet with ; to bump|石並|碰到 pèng dào;碰上 pèng shàng;碰巧 pèng qiǎo
1372|艇|tǐng||small boat|舟廷|游艇 yóu tǐng;潜艇 qián tǐng;飞艇 fēi tǐng
1373|稍|shāo||somewhat ; a little|禾肖|稍微 shāo wēi;稍后 shāo hòu;稍稍 shāo shāo
1374|迟|chí||late ; delayed ; slow|辶尺|迟到 chí dào;迟早 chí zǎo;推迟 tuī chí
1375|辆|liàng||(a measure word for vehicles)|车两|车辆 chē liàng;机动车辆 jī dòng chē liàng;装甲车辆 zhuāng jiǎ chē liàng
1376|废|fèi||abolish ; crippled|广发|废话 fèi huà;废物 fèi wù;废弃 fèi qì
1377|净|jìng||clean, clean ; completely ; only|冫争|干净 gān jìng;洗净 xǐ jìng;净化 jìng huà
1378|凶|xiōng||fierce, fierce ; terrible ; ominous|凵乂|凶手 xiōng shǒu;凶器 xiōng qì;凶杀 xiōng shā
1379|署|shǔ||office ; bureau|罒者|签署 qiān shǔ;部署 bù shǔ;警署 jǐng shǔ
1380|壁|bì||wall ; rampart|辟土|隔壁 gé bì;壁纸 bì zhǐ;赤壁 Chì bì
1381|御|yù||defend ; imperial ; to drive, defend|彳卸|防御 fáng yù;抵御 dǐ yù;御用 yù yòng
1382|奉|fèng||to receive (from superior) ; to offer ; to revere|𡗗|奉献 fèng xiàn;无可奉告 wú kě fèng gào;奉陪 fèng péi
1383|旋|xuán / xuàn||revolve, lathe ; specially for an occasion|方|旋转 xuán zhuǎn;凯旋 kǎi xuán;旋律 xuán lǜ
1384|冬|dōng||winter|夂⺀|冬天 dōng tiān;冬季 dōng jì;冬装 dōng zhuāng
1385|矿|kuàng||ore ; mine|石广|矿工 kuàng gōng;矿泉水 kuàng quán shuǐ;金矿 jīn kuàng
1386|抬|tái||to lift ; to raise ; (of two or more persons) to carry|扌台|抬头 tái tóu;抬高 tái gāo;抬起 tái qǐ
1387|蛋|dàn||egg ; oval shaped|疋虫|混蛋 hún dàn;蛋糕 dàn gāo;笨蛋 bèn dàn
1388|晨|chén||morning ; dawn ; daybreak|日辰|早晨 zǎo chén;凌晨 líng chén;清晨 qīng chén
1389|伏|fú||conceal (ambush) ; prostrate ; submit|亻犬|潜伏 qián fú;伏特 fú tè;埋伏 mái fú
1390|吹|chuī||to blow ; blast ; puff|口欠|吹牛 chuī niú;吹嘘 chuī xū;吹风机 chuī fēng jī
1391|鸡|jī||fowl ; chicken|又鸟|鸡蛋 jī dàn;鸡肉 jī ròu;火鸡 huǒ jī
1392|倍|bèi||(two, three, etc) -fold ; times (multiplier) ; double|亻咅|加倍 jiā bèi;倍感 bèi gǎn;倍儿 bèi r
1393|糊|hú / hù||muddled ; paste ; scorched, paste|米胡|糊涂 hú tu;模糊 mó hu;一塌糊涂 yī tā hú tu
1394|秦|qín||(surname) ; name of a dynasty|𡗗禾|秦始皇 Qín Shǐ huáng;秦朝 Qín cháo;秦皇岛 Qín huáng dǎo
1395|盾|dùn||shield|⺁𥃭|矛盾 máo dùn;盾牌 dùn pái;后盾 hòu dùn
1396|杯|bēi||cup ; a measure word|木不|干杯 gān bēi;杯子 bēi zi;奖杯 jiǎng bēi
1397|租|zū||rent ; taxes|禾且|出租车 chū zū chē;房租 fáng zū;出租 chū zū
1398|骑|qí||to ride (an animal or bike) ; to sit astride|马奇|骑士 qí shì;骑马 qí mǎ;骑车 qí chē
1399|乏|fá||short of ; tired|之|缺乏 quē fá;乏味 fá wèi;乏力 fá lì
1400|隆|lóng / lōng||sound of drums, grand ; intense ; prosperous|阝|克隆 kè lóng;隆重 lóng zhòng;兴隆 Xīng lóng
1401|诊|zhěn||examine or treat medically|讠㐱|诊所 zhěn suǒ;诊断 zhěn duàn;急诊室 jí zhěn shì
1402|奴|nú||slave|女又|奴隶 nú lì;奴役 nú yì;奴隶制 nú lì zhì
1403|摄|shè||assist ; collect ; absorb|扌聂|拍摄 pāi shè;摄影师 shè yǐng shī;摄影 shè yǐng
1404|丧|sàng / sāng||mourning ; funeral, lose (by death)||沮丧 jǔ sàng;丧失 sàng shī;丧命 sàng mìng
1405|污|wū||see 污, dirt ; filth|氵亏|污染 wū rǎn;玷污 diàn wū;污点 wū diǎn
1406|渡|dù||to cross ; to pass through ; to ferry|氵度|渡过 dù guò;过渡 guò dù;偷渡 tōu dù
1407|旗|qí||banner ; flag|方|旗下 qí xià;旗帜 qí zhì;国旗 guó qí
1408|甘|gān||(surname) ; sweet|艹二|甘心 gān xīn;心甘情愿 xīn gān qíng yuàn;甘愿 gān yuàn
1409|耐|nài||to be unbearable ; unable to endure|而寸|耐心 nài xīn;忍耐 rěn nài;能耐 néng nài
1410|凭|píng||lean against ; proof ; to rely on|任几|凭空 píng kōng;凭借 píng jiè;文凭 wén píng
1411|扎|zā / zhā / zhá||to tie ; to bind, tie with string or ribbon ; bind with rope or cord|扌乚|挣扎 zhēng zhá;包扎 bāo zā;莫扎特 Mò zhā tè
1412|抢|qiǎng / qiāng||against wind, fight over ; to rush ; to scramble|扌仓|抢劫 qiǎng jié;抢走 qiǎng zǒu;抢救 qiǎng jiù
1413|绪|xù||beginnings ; clues ; mental state|纟者|情绪 qíng xù;头绪 tóu xù;就绪 jiù xù
1414|粗|cū||coarse ; rough ; thick|米且|粗鲁 cū lǔ;粗暴 cū bào;粗糙 cū cāo
1415|肩|jiān||shoulder|户月|肩膀 jiān bǎng;并肩 bìng jiān;并肩作战 bìng jiān zuò zhàn
1416|梁|liáng||(surname) ; beam of roof ; bridge, beam of roof|木|桥梁 qiáo liáng;横梁 héng liáng;鼻梁 bí liáng
1417|幻|huàn||fantasy|幺|幻想 huàn xiǎng;幻觉 huàn jué;梦幻 mèng huàn
1418|菲|fēi||rich ; luxurious ; phenanthrene (chemical)|艹非|王菲 Wáng Fēi;苏菲 Sū fēi;菲利普 Fēi lì pǔ
1419|皆|jiē||all ; each and every ; in all cases|比白|皆大欢喜 Jiē dà huān xǐ;比比皆是 bǐ bǐ jiē shì;人人皆知 rén rén jiē zhī
1420|碎|suì||to break down ; to break into pieces ; fragmentary|石卒|碎片 suì piàn;心碎 xīn suì;打碎 dǎ suì
1421|宙|zhòu||universe|宀由|宇宙 yǔ zhòu;宙斯 Zhòu sī;宇宙飞船 yǔ zhòu fēi chuán
1422|叔|shū||uncle in direct address|尗又|叔叔 shū shu;大叔 dà shū;叔父 shū fù
1423|岩|yán||cliff ; rock, cliff|山石|岩石 yán shí;岩浆 yán jiāng;熔岩 róng yán
1424|荡|dàng||a pond ; pool ; wash|艹汤|荡妇 dàng fù;游荡 yóu dàng;淫荡 yín dàng
1425|综|zōng||to sum up|纟宗|综合症 zōng hé zhèng;综合 zōng hé;综合征 zōng hé zhēng
1426|爬|pá||crawl ; climb|爪巴|爬上 pá shàng;爬山 pá shān;爬行 pá xíng
1427|荷|hé / hè||lotus, peppermint ; to carry burden|艹何|荷兰 Hé lán;薄荷 bò he;荷尔蒙 hé ěr méng
1428|悉|xī||in all cases ; know|釆心|熟悉 shú xī;悉尼 Xī ní;获悉 huò xī
1429|蒂|dì||stem (of fruit)|艹帝|凯蒂 Kǎi dì;史蒂夫 Shǐ dì fū;斯蒂芬 Sī dì fēn
1430|返|fǎn||to return (to)|辶反|返回 fǎn huí;重返 chóng fǎn;返校 fǎn xiào
1431|井|jǐng||warn ; well|二|油井 yóu jǐng;矿井 kuàng jǐng;井井有条 jǐng jǐng yǒu tiáo
1432|壮|zhuàng||to strengthen ; strong ; robust|丬士|强壮 qiáng zhuàng;壮观 zhuàng guān;健壮 jiàn zhuàng
1433|薄|bó / bò / báo||mean ; slight ; thin, thin|艹溥|刻薄 kè bó;微薄 wēi bó;薄荷 bò he
1434|悄|qiāo / qiǎo||quiet ; sad|忄肖|悄悄 qiāo qiāo;悄然 qiǎo rán;悄悄话 qiāo qiao huà
1435|扫|sǎo / sào||to sweep, broom|扌彐|打扫 dǎ sǎo;扫描 sǎo miáo;扫地 sǎo dì
1436|敏|mǐn||keen|每⺙|敏感 mǐn gǎn;过敏 guò mǐn;敏锐 mǐn ruì
1437|碍|ài||to hinder ; to obstruct ; to block|石㝵|障碍 zhàng ài;妨碍 fáng ài;阻碍 zǔ ài
1438|殖|zhí||grow ; reproduce|歹直|殖民地 zhí mín dì;繁殖 fán zhí;生殖器 shēng zhí qì
1439|详|xiáng||detailed ; comprehensive|讠羊|详细 xiáng xì;详情 xiáng qíng;详见 xiáng jiàn
1440|迪|dí||direct ; follow|辶由|迪克 Dí kè;艾迪 ài dí;肯尼迪 Kěn ní dí
1441|矛|máo||spear ; lance ; pike|龴|矛盾 máo dùn;矛头 máo tóu;长矛 cháng máo
1442|霍|huò||(surname) ; cholera|雨隹|霍华德 Huò huá dé;挥霍 huī huò;霍乱 huò luàn
1443|允|yǔn||just ; fair ; to permit|厶儿|允许 yǔn xǔ;允诺 yǔn nuò;应允 yīng yǔn
1444|幅|fú||(measure word for textile or picture) ; width ; roll|巾畐|大幅 dà fú;幅度 fú dù;横幅 héng fú
1445|撒|sā / sǎ||let go, to scatter|扌散|撒谎 sā huǎng;撒旦 Sā dàn;撒尿 sā niào
1446|剩|shèng||have as remainder|乘刂|剩下 shèng xià;剩余 shèng yú;剩菜 shèng cài
1447|凯|kǎi||triumphant ; victorious|岂几|凯文 Kǎi wén;凯特 Kǎi tè;凯蒂 Kǎi dì
1448|颗|kē||(measure word for small spheres)|果页|颗粒 kē lì;颗粒物 kē lì wù;颗粒无收 kē lì wú shōu
1449|骂|mà||scold ; abuse|吅马|骂人 mà rén;咒骂 zhòu mà;辱骂 rǔ mà
1450|赏|shǎng||enjoy the beauty of ; give|贝|欣赏 xīn shǎng;赏金 shǎng jīn;奖赏 jiǎng shǎng
1451|液|yè||liquid ; fluid|氵夜|血液 xuè yè;液体 yè tǐ;精液 jīng yè
1452|番|fān / pān||(measure word for acts) ; deeds ; foreign, (surname)|釆田|番茄 fān qié;番茄酱 fān qié jiàng;番薯 fān shǔ
1453|箱|xiāng||box ; trunk ; chest|⺮相|箱子 xiāng zi;冰箱 bīng xiāng;保险箱 bǎo xiǎn xiāng
1454|贴|tiē||to stick ; to paste ; to keep close to|贝占|贴心 tiē xīn;体贴 tǐ tiē;贴身 tiē shēn
1455|漫|màn||free ; unrestrained ; inundate|氵曼|浪漫 làng màn;漫画 màn huà;漫长 màn cháng
1456|酸|suān||sour ; sore ; ache|酉夋|酸奶 suān nǎi;心酸 xīn suān;酸痛 suān tòng
1457|郎|láng||(surname) ; a youth|阝|女郎 nǚ láng;新郎 xīn láng;伴郎 bàn láng
1458|腰|yāo||waist|月|腰带 yāo dài;腰部 yāo bù;弯腰 wān yāo
1459|舒|shū||(surname) ; relax|舍予|舒服 shū fu;舒适 shū shì;舒缓 shū huǎn
1460|眉|méi||eyebrow ; upper margin|𠃜目|眉毛 méi mao;眉眼 méi yǎn;眉头 méi tóu
1461|忧|yōu||worried|忄尤|忧伤 yōu shāng;忧郁 yōu yù;担忧 dān yōu
1462|浮|fú||to float|氵孚|浮云 fú yún;浮现 fú xiàn;漂浮 piāo fú
1463|辛|xīn||8th heavenly stem ; tired|立十|辛苦 xīn kǔ;辛亥 xīn hài;辛普森 Xīn pǔ sēn
1464|恋|liàn||feel attached to ; long for ; love|亦心|同性恋 tóng xìng liàn;恋人 liàn rén;恋爱 liàn ài
1465|餐|cān||eat ; meal|𣦼食|晚餐 wǎn cān;早餐 zǎo cān;餐厅 cān tīng
1466|吓|xià||to frighten ; to scare ; to intimidate|口下|吓坏 xià huài;吓人 xià rén;恐吓 kǒng hè
1467|挺|tǐng||be straight and stiff ; rather (good)|扌廷|挺身而出 tǐng shēn ér chū;力挺 lì tǐng;挺好 tǐng hǎo
1468|励|lì||exhort|厉力|奖励 jiǎng lì;鼓励 gǔ lì;激励 jī lì
1469|辞|cí||bid farewell ; diction ; resign|舌辛|辞职 cí zhí;言辞 yán cí;说辞 shuō cí
1470|艘|sāo / sōu||measure word for warships (Taiwan pronunciation), measure word for boats and ships (mainland pronunciation)|舟叟|
1471|键|jiàn||(door lock) key|钅建|关键 guān jiàn;按键 àn jiàn;键盘 jiàn pán
1472|伍|wǔ||associate with ; five ; company|亻五|队伍 duì wǔ;退伍 tuì wǔ;入伍 rù wǔ
1473|峰|fēng||peak ; summit|山夆|高峰 gāo fēng;巅峰 diān fēng;顶峰 dǐng fēng
1474|尺|chǐ||a Chinese foot (M) ; one-third of a meter ; a ruler|尸|英尺 yīng chǐ;尺寸 chǐ cun;咫尺 zhǐ chǐ
1475|昨|zuó||yesterday|日乍|昨天 zuó tiān;昨晚 zuó wǎn;昨日 zuó rì
1476|黎|lí||(surname) ; black ; abbreviation for Lebanon||巴黎 Bā lí;黎明 lí míng;波多黎各 Bō duō Lí gè
1477|辈|bèi||contemporaries ; generation ; lifetime|非车|辈子 bèi zi;一辈子 yī bèi zi;半辈子 bàn bèi zi
1478|贯|guàn||pierce ; to string|毌贝|一贯 yī guàn;贯穿 guàn chuān;全神贯注 quán shén guàn zhù
1479|侦|zhēn||to scout ; to spy|亻贞|侦探 zhēn tàn;侦察 zhēn chá;侦查 zhēn chá
1480|滑|huá / gǔ||comical, comical ; cunning ; slippery|氵骨|滑雪 huá xuě;滑稽 huá jī;滑板 huá bǎn
1481|券|quàn||deed ; bond ; contract|龹刀|优惠券 yōu huì quàn;证券 zhèng quàn;债券 zhài quàn
1482|崇|chóng||high ; dignified ; lofty|山宗|崇拜 chóng bài;崇高 chóng gāo;崇拜者 chóng bài zhě
1483|扰|rǎo||disturb|扌尤|打扰 dǎ rǎo;困扰 kùn rǎo;骚扰 sāo rǎo
1484|宪|xiàn||statute ; constitution|宀先|宪法 xiàn fǎ;宪章 xiàn zhāng;宪兵 xiàn bīng
1485|绕|rào||go around ; to wind (around)|纟尧|围绕 wéi rào;绕道 rào dào;环绕 huán rào
1486|趋|qū||to hasten ; to hurry ; walk fast|走刍|趋势 qū shì;趋向 qū xiàng;趋于 qū yú
1487|慈|cí||compassionate ; gentle ; merciful|兹心|慈善 cí shàn;仁慈 rén cí;慈悲 cí bēi
1488|乔|qiáo||tall|夭|乔治 Qiáo zhì;乔丹 Qiáo dān;乔纳森 Qiáo nà sēn
1489|阅|yuè||peruse ; review ; to read|门兑|阅读 yuè dú;订阅 dìng yuè;查阅 chá yuè
1490|汗|hàn||perspiration ; sweat|氵干|阿富汗 ā fù hàn;汗水 hàn shuǐ;流汗 liú hàn
1491|枝|zhī||branch ; (a measure word)|木支|金枝玉叶 jīn zhī yù yè;树枝 shù zhī;荔枝 lì zhī
1492|拖|tuō||dragging (brush stroke in painting) ; to drag along|扌㐌|拖车 tuō chē;拖延 tuō yán;拖鞋 tuō xié
1493|墨|mò||China ink ; ink stick|黑土|墨西哥 Mò xī gē;墨迹 mò jì;墨水 mò shuǐ
1494|胁|xié||side of body ; threaten|月办|威胁 wēi xié;胁迫 xié pò;胁持 xié chí
1495|插|chā||insert ; stick in ; pierce|扌臿|插手 chā shǒu;插入 chā rù;插曲 chā qǔ
1496|箭|jiàn||arrow|⺮前|火箭 huǒ jiàn;弓箭 gōng jiàn;箭头 jiàn tóu
1497|腊|là||preserved (meat), December ; preserved (meat)|月昔|希腊 Xī là;腊月 Là yuè;腊肠 là cháng
1498|粉|fěn||dust ; powder|米分|粉丝 fěn sī;粉红 fěn hóng;互粉 hù fěn
1499|泥|ní / nì||mud ; paste ; pulp, restrained|氵尼|水泥 shuǐ ní;泥土 ní tǔ;泥巴 ní ba
1500|氏|shì||clan name ; maiden name||华氏 Huá shì;姓氏 xìng shì;无名氏 wú míng shì
1501|彭|péng||(surname)|壴彡|彭斯 Péng sī;彭博社 Péng bó shè;彭博 Péng bó
1502|拔|bá||pull up ; pull out ; select|扌犮|拔掉 bá diào;选拔 xuǎn bá;自拔 zì bá
1503|骗|piàn||to cheat ; to swindle ; to deceive|马扁|骗子 piàn zi;欺骗 qī piàn;骗人 piàn rén
1504|凤|fèng||phoenix|几又|凤凰 Fèng huáng;龙凤呈祥 lóng fèng chéng xiáng;龙飞凤舞 lóng fēi fèng wǔ
1505|慧|huì||intelligent|彗心|智慧 zhì huì;聪慧 cōng huì;慧眼 huì yǎn
1506|媒|méi||medium ; intermediary ; matchmaker|女某|媒体 méi tǐ;传媒 chuán méi;媒介 méi jiè
1507|佩|pèi||to respect ; wear (belt, etc.), girdle ornaments|亻|佩服 pèi fú;敬佩 jìng pèi;钦佩 qīn pèi
1508|愤|fèn||indignant ; anger ; resentment|忄贲|愤怒 fèn nù;气愤 qì fèn;愤世嫉俗 fèn shì jí sú
1509|扑|pū||to rush at ; to throw oneself on, rush on|扌卜|扑克 pū kè;扑街 pū jiē;扑灭 pū miè
1510|龄|líng||age|齿令|年龄 nián líng;保龄球 bǎo líng qiú;同龄 tóng líng
1511|驱|qū||to expel ; to urge on ; to drive|马区|驱逐 qū zhú;驱使 qū shǐ;驱动 qū dòng
1512|惜|xī||pity, regret, rue, begrudge|忄昔|可惜 kě xī;珍惜 zhēn xī;不惜 bù xī
1513|豪|háo||grand ; heroic|豕|自豪 zì háo;豪华 háo huá;富豪 fù háo
1514|掩|yǎn||cover up ; to surprise|扌奄|掩护 yǎn hù;掩盖 yǎn gài;掩饰 yǎn shì
1515|兼|jiān||double ; twice ; simultaneous|䒑|兼职 jiān zhí;兼顾 jiān gù;兼容 jiān róng
1516|跃|yuè||to jump ; to leap|⻊夭|跳跃 tiào yuè;活跃 huó yuè;龙腾虎跃 lóng téng hǔ yuè
1517|尸|shī||corpse|丨|尸体 shī tǐ;僵尸 jiāng shī;验尸 yàn shī
1518|肃|sù||Gansu ; respectful|⺺|严肃 yán sù;肃静 sù jìng;甘肃 Gān sù
1519|帕|pà||handkerchief|巾白|帕特里克 Pà tè lǐ kè;手帕 shǒu pà;卡帕 kǎ pà
1520|驶|shǐ||hasten ; proceed to ; sail a vessel|马史|驾驶 jià shǐ;行驶 xíng shǐ;驾驶员 jià shǐ yuán
1521|堡|bǎo / pù||an earthwork ; castle ; position of defense|保土|汉堡 Hàn bǎo;城堡 chéng bǎo;汉堡包 hàn bǎo bāo
1522|届|jiè||arrive at (place or time) ; period ; to become due|尸由|届时 jiè shí;本届 běn jiè;下届 xià jiè
1523|欣|xīn||happy|斤欠|欣赏 xīn shǎng;欣慰 xīn wèi;欣喜 xīn xǐ
1524|惠|huì||favor ; kind act (from above)|心|优惠 yōu huì;优惠券 yōu huì quàn;实惠 shí huì
1525|册|cè||book ; a measure word for books ; booklet||相册 xiàng cè;注册 zhù cè;手册 shǒu cè
1526|储|chǔ||savings ; to save ; to deposit|亻诸|存储 cún chǔ;储藏室 chǔ cáng shì;储存 chǔ cún
1527|飘|piāo||to float|票风|飘逸 piāo yì;飘雪 piāo xuě;飘飘 piāo piāo
1528|桑|sāng||mulberry tree|叒木|沧桑 cāng sāng;桑德拉 Sāng dé lā;桑拿 sāng ná
1529|闲|xián||to stay idle ; to be unoccupied ; not busy|门木|休闲 xiū xián;闲逛 xián guàng;闲聊 xián liáo
1530|惨|cǎn||miserable ; wretched ; cruel|忄参|惨遭 cǎn zāo;悲惨 bēi cǎn;惨不忍睹 cǎn bù rěn dǔ
1531|洁|jié||clean|氵吉|清洁 qīng jié;纯洁 chún jié;清洁工 qīng jié gōng
1532|踪|zōng||footprint ; trace ; tracks|⻊宗|失踪 shī zōng;跟踪 gēn zōng;追踪 zhuī zōng
1533|勃|bó||flourishing ; prosperous ; suddenly|孛力|克格勃 Kè gé bó;哈勃 Hā bó;蓬勃 péng bó
1534|宾|bīn||visitor ; guest|宀兵|宾馆 bīn guǎn;嘉宾 jiā bīn;来宾 Lái bīn
1535|频|pín||frequency ; frequently ; repetitious|步页|视频 shì pín;频道 pín dào;频率 pín lǜ
1536|仇|chóu / qiú||hatred ; animosity ; enmity|亻九|复仇 fù chóu;报仇 bào chóu;仇恨 chóu hèn
1537|磨|mó / mò||to sharpen ; to delay ; hardship|麻石|折磨 zhé mó;琢磨 zhuó mó;磨坊 mò fáng
1538|递|dì||to hand over ; to pass ; to give|辶弟|快递 kuài dì;传递 chuán dì;递给 dì gěi
1539|邪|xié||demonical ; iniquitous ; nefarious|牙阝|邪恶 xié è;邪教 xié jiào;改邪归正 gǎi xié guī zhèng
1540|撞|zhuàng||to hit ; to strike ; to meet by accident|扌童|撞击 zhuàng jī;撞车 zhuàng chē;碰撞 pèng zhuàng
1541|拟|nǐ||plan to|扌以|模拟 mó nǐ;虚拟 xū nǐ;草拟 cǎo nǐ
1542|滚|gǔn||to boil ; to roll|氵衮|摇滚 yáo gǔn;滚开 gǔn kāi;滚蛋 gǔn dàn
1543|奏|zòu||present a memorial|𡗗天|演奏 yǎn zòu;节奏 jié zòu;奏效 zòu xiào
1544|巡|xún||to patrol ; to make one's rounds|辶巛|巡逻 xún luó;巡演 xún yǎn;巡回 xún huí
1545|颜|yán||(surname) ; color ; countenance|彦页|颜色 yán sè;颜料 yán liào;容颜 róng yán
1546|剂|jì||dose|齐刂|镇静剂 zhèn jìng jì;剂量 jì liàng;药剂 yào jì
1547|绩|jì / jī||merit ; accomplishment|纟责|成绩 chéng jì;业绩 yè jì;成绩单 chéng jì dān
1548|贡|gòng||tribute ; gifts|工贝|贡献 gòng xiàn;西贡 Xī gòng;贡品 gòng pǐn
1549|疯|fēng||insane ; mad ; wild|疒风|疯狂 fēng kuáng;疯子 fēng zi;发疯 fā fēng
1550|坡|pō||slope|土皮|新加坡 Xīn jiā pō;山坡 shān pō;斜坡 xié pō
1551|瞧|qiáo||look at|目焦|走着瞧 zǒu zhe qiáo;瞧见 qiáo jiàn;瞧不起 qiáo bù qǐ
1552|截|jié||a section ; cut off (a length)|𢦏隹|拦截 lán jié;截然不同 jié rán bù tóng;截止 jié zhǐ
1553|燃|rán||burn ; combustion|火然|燃烧 rán shāo;点燃 diǎn rán;燃料 rán liào
1554|焦|jiāo||burnt ; scorched ; worried|隹灬|焦虑 jiāo lǜ;焦点 jiāo diǎn;聚焦 jù jiāo
1555|殿|diàn||palace hall|𡱒殳|殿下 diàn xià;宫殿 gōng diàn;神殿 shén diàn
1556|伪|wěi||false ; fake ; forged|亻为|伪装 wěi zhuāng;伪造 wěi zào;虚伪 xū wěi
1557|柳|liǔ||willow ; Liu (a surname)|木卯|柳州 Liǔ zhōu;柳树 liǔ shù;柳暗花明 liǔ àn huā míng
1558|锁|suǒ||to lock up ; to lock|钅|封锁 fēng suǒ;锁定 suǒ dìng;门锁 mén suǒ
1559|逼|bī||close to ; compel, force ; compel|辶畐|傻逼 shǎ bī;牛逼 niú bī;逼迫 bī pò
1560|颇|pō||quite ; rather ; uneven|皮页|颇为 pō wéi;偏颇 piān pō;颇具 pō jù
1561|昏|hūn||muddle-headed ; twilight ; to faint|氏日|昏迷 hūn mí;黄昏 huáng hūn;昏倒 hūn dǎo
1562|劝|quàn||to advise ; to urge ; to try to persuade|又力|劝说 quàn shuō;劝告 quàn gào;奉劝 fèng quàn
1563|呈|chéng||to assume (a form) ; to submit ; to petition|口王|呈现 chéng xiàn;龙凤呈祥 lóng fèng chéng xiáng;辞呈 cí chéng
1564|搜|sōu||to search|扌叟|搜查 sōu chá;搜索 sōu suǒ;搜寻 sōu xún
1565|勤|qín||diligent ; frequent|堇力|勤奋 qín fèn;辛勤 xīn qín;外勤 wài qín
1566|戒|jiè||swear off ; warn against|戈艹|戒指 jiè zhi;钻戒 zuàn jiè;戒酒 jiè jiǔ
1567|驾|jià||to drive ; to draw ; to harness|加马|驾驶 jià shǐ;驾照 jià zhào;驾车 jià chē
1568|漂|piāo / piào / piǎo||to float ; to drift, to bleach, elegant ; polished|氵票|漂亮 piào liang;漂移 piāo yí;漂流 piāo liú
1569|饮|yǐn||drink|饣欠|饮料 yǐn liào;饮食 yǐn shí;饮酒 yǐn jiǔ
1570|曹|cáo||a company ; a class ; a generation|日|曹操 Cáo Cāo;曹植 Cáo Zhí;曹雪芹 Cáo Xuě qín
1571|朵|duǒ||M for flowers|几木|耳朵 ěr duo;花朵 huā duǒ;云朵 yún duǒ
1572|仔|zǎi / zǐ / zī||duty ; responsibility, minutely ; young|亻子|仔细 zǐ xì;牛仔 niú zǎi;牛仔裤 niú zǎi kù
1573|柔|róu||soft|矛木|温柔 wēn róu;柔软 róu ruǎn;柔和 róu hé
1574|俩|liǎ / liǎng||(a numeral-measure word) two ; both, craft ; cunning|亻两|伎俩 jì liǎng;咱俩 zán liǎ;哥俩 gē liǎ
1575|孟|mèng||first month ; eldest brother ; (surname)|子皿|孟菲斯 Mèng fēi sī;孟买 Mèng mǎi;孟加拉 Mèng jiā lā
1576|腐|fǔ||decay ; rotten|府肉|豆腐 dòu fu;腐败 fǔ bài;腐烂 fǔ làn
1577|幼|yòu||young|幺力|幼稚 yòu zhì;幼儿园 yòu ér yuán;年幼 nián yòu
1578|践|jiàn||fulfill (a promise) ; tread ; walk|⻊戋|实践 shí jiàn;践踏 jiàn tà;作践 zuò jiàn
1579|籍|jí||(surname) ; record ; register|⺮耤|书籍 shū jí;秘籍 mì jí;国籍 guó jí
1580|牧|mù||shepherd|牛⺙|牧师 mù shī;牧场 mù chǎng;牧羊人 mù yáng rén
1581|凉|liáng||cool ; cold|冫京|凄凉 qī liáng;凉快 liáng kuai;清凉 qīng liáng
1582|牲|shēng||domestic animal|牛生|牺牲 xī shēng;牺牲品 xī shēng pǐn;牲口 shēng kou
1583|佳|jiā||excellent|亻圭|最佳 zuì jiā;佳人 jiā rén;佳节 jiā jié
1584|娜|nà / nuó||elegant ; graceful|女那|安娜 ān nà;汉娜 Hàn nà;娜娜 Nà nà
1585|浓|nóng||concentrated ; dense|氵农|浓度 nóng dù;浓缩 nóng suō;浓密 nóng mì
1586|芳|fāng||fragrant|艹方|芳香 fāng xiāng;芳心 fāng xīn;芬芳 fēn fāng
1587|稿|gǎo||manuscript ; draft ; stalk of grain|禾高|手稿 shǒu gǎo;投稿 tóu gǎo;稿子 gǎo zi
1588|竹|zhú||bamboo|亅|爆竹 bào zhú;竹子 zhú zi;炮竹 pào zhú
1589|腹|fù||abdomen ; stomach ; belly|月复|腹部 fù bù;腹泻 fù xiè;腹肌 fù jī
1590|跌|diē||to drop ; to fall ; to tumble|⻊失|跌倒 diē dǎo;下跌 xià diē;跌落 diē luò
1591|逻|luó||logic ; patrol|辶罗|逻辑 luó ji;巡逻 xún luó;巡逻队 xún luó duì
1592|垂|chuí||to hang (down) ; droop ; dangle|艹|垂直 chuí zhí;垂死 chuí sǐ;下垂 xià chuí
1593|遵|zūn||to observe ; to obey ; to follow|辶尊|遵守 zūn shǒu;遵命 zūn mìng;遵循 zūn xún
1594|脉|mài||mountain range ; pulse|月永|动脉 dòng mài;脉搏 mài bó;静脉 jìng mài
1595|貌|mào||appearance|豸皃|礼貌 lǐ mào;貌似 mào sì;美貌 měi mào
1596|柏|bǎi / bò||(surname) ; cedar ; cypress, cypress|木白|柏林 Bó lín;柏拉图 Bó lā tú;都柏林 Dū bó lín
1597|狱|yù||prison|犭|监狱 jiān yù;地狱 dì yù;越狱 yuè yù
1598|猜|cāi||to guess|犭青|猜测 cāi cè;猜想 cāi xiǎng;竞猜 jìng cāi
1599|怜|lián||to pity|忄令|可怜 kě lián;怜悯 lián mǐn;可怜虫 kě lián chóng
1600|惑|huò||confuse|或心|诱惑 yòu huò;困惑 kùn huò;迷惑 mí huo
1601|陶|táo||pottery, (surname) ; pleased ; pottery|阝匋|陶醉 táo zuì;陶瓷 táo cí;立陶宛 Lì táo wǎn
1602|兽|shòu||beast ; quadruped|丷|怪兽 guài shòu;野兽 yě shòu;禽兽 qín shòu
1603|帐|zhàng||account ; mosquito net ; tent|巾长|帐篷 zhàng peng;帐号 zhàng hào;蚊帐 wén zhàng
1604|饰|shì||adorn ; ornaments|饣|装饰 zhuāng shì;掩饰 yǎn shì;服饰 fú shì
1605|贷|dài||lend on interest ; borrow ; loan|代贝|贷款 dài kuǎn;高利贷 gāo lì dài;信贷 xìn dài
1606|昌|chāng||prosperous ; flourish|日|南昌 Nán chāng;武昌 Wǔ chāng;宜昌 Yí chāng
1607|叙|xù||narrate ; abbreviation for Syria|余又|叙述 xù shù;叙利亚 Xù lì yà;叙旧 xù jiù
1608|躺|tǎng||to recline ; to lie down|身尚|躺下 tǎng xià;躺椅 tǎng yǐ;躺倒 tǎng dǎo
1609|钢|gāng||steel|钅冈|钢琴 gāng qín;钢铁 gāng tiě;钢笔 gāng bǐ
1610|沟|gōu||ditch ; gutter|氵勾|沟通 gōu tōng;水沟 shuǐ gōu;阴沟 yīn gōu
1611|寄|jì||lodge at ; to mail ; to send|宀奇|寄生虫 jì shēng chóng;寄托 jì tuō;寄宿 jì sù
1612|扶|fú||to support with hand ; to help sb. up ; to help|扌夫|扶手 fú shǒu;扶持 fú chí;救死扶伤 jiù sǐ fú shāng
1613|铺|pù / pū||to spread, a store, a bed ; a store|钅甫|店铺 diàn pù;铺盖 pū gài;当铺 dàng pù
1614|邓|dèng||Deng (Xiaoping)|又阝|邓小平 Dèng Xiǎo píng;邓迪 Dèng dí;邓丽君 Dèng Lì jūn
1615|寿|shòu||(long) life|丰寸|寿命 shòu mìng;寿司 shòu sī;长寿 Cháng shòu
1616|惧|jù||to fear|忄具|恐惧 kǒng jù;畏惧 wèi jù;恐惧症 kǒng jù zhèng
1617|询|xún||inquire|讠旬|询问 xún wèn;咨询 zī xún;查询 chá xún
1618|汤|tāng||(surname) ; soup|氵𠃓|汤姆 Tāng mǔ;泡汤 pào tāng;汤圆 tāng yuán
1619|盗|dào||steal ; rob ; plunder|次皿|海盗 hǎi dào;强盗 qiáng dào;盗窃 dào qiè
1620|肥|féi||loose-fitting ; fat ; fertile|月巴|减肥 jiǎn féi;肥皂 féi zào;肥胖 féi pàng
1621|尝|cháng||indicator of past tense ; to taste ; flavor|龸云|尝试 cháng shì;品尝 pǐn cháng;何尝 hé cháng
1622|匆|cōng||hurried ; hasty|勿丶|匆忙 cōng máng;匆匆 cōng cōng;急匆匆 jí cōng cōng
1623|辉|huī||bright ; glorious|光军|辉煌 huī huáng;光辉 guāng huī;蓬荜生辉 péng bì shēng huī
1624|奈|nài||how can one help|大示|无奈 wú nài;香奈儿 Xiāng nài ér;奈何 nài hé
1625|扣|kòu||10 percent ; button ; detain, button|扌口|折扣 zhé kòu;纽扣 niǔ kòu;扣子 kòu zi
1626|廷|tíng||palace courtyard|廴壬|阿根廷 ā gēn tíng;宫廷 gōng tíng;朝廷 cháo tíng
1627|澳|ào||Australia ; deep bay ; cove|氵奥|澳大利亚 ào dà lì yà;澳洲 ào zhōu;澳门 ào mén
1628|嘛|ma||(a modal particle)|口麻|干嘛 gàn má;喇嘛 lǎ ma;达赖喇嘛 Dá lài Lǎ ma
1629|董|dǒng||(surname) ; supervise ; to direct|艹重|董事会 dǒng shì huì;古董 gǔ dǒng;董事 dǒng shì
1630|迁|qiān||to move ; to shift|辶千|升迁 shēng qiān;迁徙 qiān xǐ;迁就 qiān jiù
1631|凝|níng||congeal ; concentrate attention|冫疑|凝视 níng shì;凝固 níng gù;混凝土 hùn níng tǔ
1632|慰|wèi||reassure|尉心|安慰 ān wèi;欣慰 xīn wèi;慰问 wèi wèn
1633|厌|yàn||loathe|厂犬|讨厌 tǎo yàn;厌倦 yàn juàn;厌恶 yàn wù
1634|脏|zàng / zāng||dirty ; filthy, viscera|月庄|心脏 xīn zàng;心脏病 xīn zàng bìng;肮脏 āng zāng
1635|腾|téng||to soar ; to gallop ; to rise|月|折腾 zhē teng;奔腾 Bēn téng;腾讯 Téng xùn
1636|幽|yōu||quiet ; secluded|山𢆶|幽默 yōu mò;幽灵 yōu líng;幽魂 yōu hún
1637|怨|yuàn||blame ; complain|夗心|抱怨 bào yuàn;恩怨 ēn yuàn;怨恨 yuàn hèn
1638|鞋|xié||shoe|革圭|鞋子 xié zi;高跟鞋 gāo gēn xié;拖鞋 tuō xié
1639|丢|diū||to lose ; to put aside ; to throw|壬厶|丢掉 diū diào;丢脸 diū liǎn;丢人 diū rén
1640|埋|mái / mán||bury, to blame|土里|埋葬 mái zàng;埋伏 mái fú;埋怨 mán yuàn
1641|泉|quán||fountain ; spring|白水|温泉 Wēn quán;喷泉 pēn quán;矿泉水 kuàng quán shuǐ
1642|涌|yǒng||bubble up ; rush forth|氵甬|涌泉 yǒng quán;汹涌 xiōng yǒng;涌动 yǒng dòng
1643|辖|xiá||have jurisdiction over|车害|管辖 guǎn xiá;辖区 xiá qū;直辖市 zhí xiá shì
1644|躲|duǒ||avoid ; get out of way ; to hide|身朵|躲避 duǒ bì;躲开 duǒ kāi;躲藏 duǒ cáng
1645|晋|jìn||name of a dynasty|亚日|晋级 jìn jí;晋升 jìn shēng;晋江 Jìn jiāng
1646|紫|zǐ||purple|此糸|紫色 zǐ sè;紫外线 zǐ wài xiàn;紫罗兰 zǐ luó lán
1647|艰|jiān||difficult ; hard ; hardship|又艮|艰难 jiān nán;艰苦 jiān kǔ;艰巨 jiān jù
1648|魏|wèi||(surname) ; name of a dynasty|委鬼|魏国 Wèi guó;魏晋 Wèi Jìn;北魏 Běi Wèi
1649|吾|wú||I ; my|五口|吾辈 wú bèi;支支吾吾 zhī zhī wú wú;支吾 zhī wú
1650|慌|huāng||nervous|忄荒|恐慌 kǒng huāng;惊慌 jīng huāng;慌张 huāng zhāng
1651|祝|zhù||invoke ; pray to ; wish|礻兄|祝福 zhù fú;庆祝 qìng zhù;祝贺 zhù hè
1652|邮|yóu||post (office) ; mail|由阝|邮件 yóu jiàn;邮箱 yóu xiāng;包邮 bāo yóu
1653|吐|tù / tǔ||to spit, vomit|口土|呕吐 ǒu tù;吐槽 tǔ cáo;吐血 tù xiě
1654|狠|hěn||fierce ; very|犭艮|狠狠 hěn hěn;狠心 hěn xīn;凶狠 xiōng hěn
1655|鉴|jiàn||example ; mirror ; to view|金|鉴于 jiàn yú;鉴定 jiàn dìng;年鉴 nián jiàn
1656|曰|yuē||to speak ; to say|口一|美其名曰 měi qí míng yuē;子曰 zǐ yuē;号曰 hào yuē
1657|械|xiè||tools|木戒|机械 jī xiè;枪械 qiāng xiè;器械 qì xiè
1658|咬|yǎo||bite ; nip|口交|咬牙 yǎo yá;咬牙切齿 yǎo yá qiè chǐ;咬紧牙关 yǎo jǐn yá guān
1659|邻|lín||neighbor ; adjacent ; close to|令阝|邻居 lín jū;邻家 lín jiā;邻里 lín lǐ
1660|赤|chì||red ; scarlet ; bare|土|赤壁 Chì bì;赤裸 chì luǒ;赤裸裸 chì luǒ luǒ
1661|挤|jǐ||crowded ; to squeeze|扌齐|拥挤 yōng jǐ;挤出 jǐ chū;排挤 pái jǐ
1662|弯|wān||bend ; bent|亦弓|转弯 zhuǎn wān;弯曲 wān qū;弯腰 wān yāo
1663|椅|yǐ||chair|木奇|椅子 yǐ zi;轮椅 lún yǐ;座椅 zuò yǐ
1664|陪|péi||to accompany ; to keep sb. company|阝咅|陪审团 péi shěn tuán;失陪 shī péi;陪伴 péi bàn
1665|割|gē||cut off|害刂|割断 gē duàn;切割 qiē gē;割伤 gē shāng
1666|揭|jiē||lift off (a cover) ; divulge|扌曷|揭晓 jiē xiǎo;揭露 jiē lù;揭开 jiē kāi
1667|韦|wéi||(surname) ; soft leather|丨|韦德 Wéi dé;韦伯 Wéi bó;吕不韦 Lǚ Bù wéi
1668|悟|wù||comprehend|忄吾|感悟 gǎn wù;领悟 lǐng wù;醒悟 xǐng wù
1669|聪|cōng||quick at hearing ; wise ; clever|耳总|聪明 cōng ming;自作聪明 zì zuò cōng míng;聪慧 cōng huì
1670|雾|wù||fog ; mist|雨务|烟雾 yān wù;大雾 dà wù;迷雾 mí wù
1671|锋|fēng||point or edge of a tool|钅夆|先锋 xiān fēng;锋利 fēng lì;锋芒 fēng máng
1672|梯|tī||ladder|木弟|电梯 diàn tī;楼梯 lóu tī;梯子 tī zi
1673|猫|māo||cat ; pussy|犭苗|熊猫 xióng māo;猫头鹰 māo tóu yīng;野猫 yě māo
1674|祥|xiáng||auspicious ; propitious|礻羊|吉祥 jí xiáng;吉祥物 jí xiáng wù;祥和 xiáng hé
1675|阔|kuò||rich ; wide ; broad|门活|广阔 guǎng kuò;开阔 kāi kuò;宽阔 kuān kuò
1676|誉|yù||reputation|兴言|荣誉 róng yù;名誉 míng yù;声誉 shēng yù
1677|筹|chóu||a tally ; counter ; ticket|⺮寿|筹码 chóu mǎ;筹款 chóu kuǎn;筹备 chóu bèi
1678|丛|cóng||cluster ; collection ; collection of books|从一|丛林 cóng lín;树丛 shù cóng;灌木丛 guàn mù cóng
1679|牵|qiān||lead along|大|牵挂 qiān guà;牵扯 qiān chě;牵涉 qiān shè
1680|鸣|míng||to cry (of birds)|口鸟|共鸣 gòng míng;一鸣惊人 yī míng jīng rén;雷鸣 léi míng
1681|沈|chén / shěn||sink, (surname) ; place name|氵冘|沈阳 Shěn yáng;沈阳市 Shěn yáng Shì;沈从文 Shěn Cóng wén
1682|阁|gé||council-chamber ; shelf|门各|阁下 gé xià;阁楼 gé lóu;内阁 nèi gé
1683|穆|mù||(surname) ; solemn|禾㣎|穆斯林 Mù sī lín;穆罕默德 Mù hǎn mò dé;穆迪 Mù dí
1684|屈|qū||bent ; feel wronged|尸出|委屈 wěi qu;屈服 qū fú;不屈 bù qū
1685|旨|zhǐ||imperial decree ; purport ; aim|匕日|旨意 zhǐ yì;宗旨 zōng zhǐ;主旨 zhǔ zhǐ
1686|袖|xiù||sleeve|衤由|领袖 lǐng xiù;袖手旁观 xiù shǒu páng guān;袖子 xiù zi
1687|猎|liè||hunting|犭昔|猎人 liè rén;打猎 dǎ liè;猎物 liè wù
1688|臂|bì||arm|辟月|手臂 shǒu bì;双臂 shuāng bì;臂弯 bì wān
1689|蛇|shé||snake ; serpent|虫它|毒蛇 dú shé;眼镜蛇 yǎn jìng shé;响尾蛇 xiǎng wěi shé
1690|贺|hè||congratulate|加贝|祝贺 zhù hè;贺岁 hè suì;贺卡 hè kǎ
1691|柱|zhù||pillar|木主|支柱 zhī zhù;柱子 zhù zi;脊柱 jǐ zhù
1692|抛|pāo||to throw ; to toss ; to fling|扌𠠵|抛弃 pāo qì;抛开 pāo kāi;抛锚 pāo máo
1693|鼠|shǔ||rat ; mouse|臼|老鼠 lǎo shǔ;松鼠 sōng shǔ;鼠标 shǔ biāo
1694|瑟|sè||(mus. instr.)|玨必|亚瑟 Yà sè;凯瑟琳 Kǎi sè lín;约瑟夫 Yuē sè fū
1695|戈|gē||(surname) ; spear|一丶|探戈 tàn gē;伊戈尔 Yī gē ěr;戈培尔 Gē péi ěr
1696|牢|láo||firm ; fast|宀牛|坐牢 zuò láo;牢房 láo fáng;牢牢 láo láo
1697|逊|xùn||to yield|辶孙|约翰逊 Yuē hàn xùn;麦迪逊 Mài dí xùn;杰克逊 Jié kè xùn
1698|迈|mài||take a step|辶万|迈阿密 Mài ā mì;迈克尔 Mài kè ěr;迈出 mài chū
1699|欺|qī||take unfair advantage of ; to deceive ; to cheat|其欠|欺骗 qī piàn;欺负 qī fu;欺诈 qī zhà
1700|吨|dūn / dùn||ton, ton|口屯|吨位 dūn wèi;吨数 dūn shù;公吨 gōng dūn
1701|琴|qín||(mus. instr.)|玨今|钢琴 gāng qín;小提琴 xiǎo tí qín;弹琴 tán qín
1702|衰|shuāi / cuī||mourning garments, weak ; feeble ; decline|衣|衰老 shuāi lǎo;衰竭 shuāi jié;衰退 shuāi tuì
1703|瓶|píng||bottle ; (a measure word) ; vase|并瓦|水瓶座 Shuǐ píng zuò;瓶子 píng zi;花瓶 huā píng
1704|恼|nǎo||get mad|忄|烦恼 fán nǎo;恼火 nǎo huǒ;苦恼 kǔ nǎo
1705|燕|yàn / yān||(surname) ; place name, swallow (a type of bird)|灬|燕子 yàn zi;燕麦 yàn mài;燕尾服 yàn wěi fú
1706|仲|zhòng||2nd in seniority|亻中|仲裁 zhòng cái;仲夏 zhòng xià;杜仲 dù zhòng
1707|诱|yòu||entice ; tempt|讠秀|诱惑 yòu huò;引诱 yǐn yòu;诱人 yòu rén
1708|狼|láng||wolf|犭良|色狼 sè láng;狼狈 láng bèi;天狼星 Tiān láng xīng
1709|池|chí||pond ; reservoir|氵也|电池 diàn chí;游泳池 yóu yǒng chí;泳池 yǒng chí
1710|疼|téng||(it) hurts ; love fondly ; ache|疒冬|头疼 tóu téng;疼痛 téng tòng;心疼 xīn téng
1711|卢|lú||(surname)|⺊尸|卢卡斯 Lú kǎ sī;卢瑟 lú sè;卢比 lú bǐ
1712|仗|zhàng||battle|亻丈|打仗 dǎ zhàng;炮仗 pào zhang;胜仗 shèng zhàng
1713|冠|guān / guàn||hat ; crown ; crest|冖㝴|冠军 guàn jūn;皇冠 huáng guān;衣冠 yī guān
1714|粒|lì||a grain ; a granule|米立|粒子 lì zǐ;微粒 wēi lì;颗粒 kē lì
1715|遥|yáo||distant ; remote ; far|爫|遥远 yáo yuǎn;逍遥法外 xiāo yáo fǎ wài;遥控 yáo kòng
1716|吕|lǚ||(surname)|口|吕布 Lǚ Bù;吕不韦 Lǚ Bù wéi;吕蒙 Lǚ Méng
1717|玄|xuán||black ; mysterious|亠幺|玄机 xuán jī;玄妙 xuán miào;玄乎 xuán hū
1718|尘|chén||dust ; dirt ; earth|小土|灰尘 huī chén;吸尘器 xī chén qì;红尘 hóng chén
1719|冯|féng|||冫马|冯骥才 Féng Jì cái;冯友兰 Féng Yǒu lán;冯玉祥 Féng Yù xiáng
1720|抚|fǔ||to comfort ; touch gently with hand|扌无|抚养 fǔ yǎng;抚摸 fǔ mō;安抚 ān fǔ
1721|浅|qiǎn / jiān||sound of moving water, shallow|氵戋|肤浅 fū qiǎn;浅薄 qiǎn bó;搁浅 gē qiǎn
1722|敦|dūn||kind-hearted, kind-hearted ; place name|享⺙|伦敦 Lún dūn;休斯敦 Xiū sī dūn;乔治敦 Qiáo zhì dūn
1723|纠|jiū||gather together ; to investigate ; to entangle|纟丩|纠结 jiū jié;纠缠 jiū chán;纠正 jiū zhèng
1724|钻|zuàn / zuān||enter (a hole) ; probe, an auger ; diamond|钅占|钻石 zuàn shí;钻戒 zuàn jiè;钻头 zuàn tóu
1725|晶|jīng||crystal|日|水晶 shuǐ jīng;水晶球 shuǐ jīng qiú;结晶 jié jīng
1726|岂|qǐ||how can it be that|山己|岂止 qǐ zhǐ;岂有此理 qǐ yǒu cǐ lǐ;岂料 qǐ liào
1727|峡|xiá||gorge|山夹|峡谷 xiá gǔ;三峡 Sān xiá;海峡 hǎi xiá
1728|苍|cāng||dark blue ; fly ; musca|艹仓|苍蝇 cāng ying;苍白 cāng bái;苍天 cāng tiān
1729|喷|pēn / pèn||to puff ; to spout ; to spray|口贲|喷泉 pēn quán;喷射 pēn shè;喷嚏 pēn tì
1730|耗|hào||mouse ; new ; to waste|耒毛|消耗 xiāo hào;耗子 hào zi;耗尽 hào jìn
1731|凌|líng||encroach ; soar ; thick ice|冫夌|凌晨 líng chén;凌辱 líng rǔ;冰激凌 bīng jī líng
1732|敲|qiāo||extort ; knock ; to strike|高攴|敲门 qiāo mén;敲诈 qiāo zhà;敲响 qiāo xiǎng
1733|菌|jūn / jùn||germ ; bacteria, bacteria ; mold|艹囷|细菌 xì jūn;病菌 bìng jūn;杆菌 gǎn jūn
1734|赔|péi||lose in trade ; pay damage|贝咅|赔偿 péi cháng;索赔 suǒ péi;赔偿金 péi cháng jīn
1735|涂|tú||to smear ; daub, (surname) ; to smear|氵余|糊涂 hú tu;一塌糊涂 yī tā hú tu;涂鸦 tú yā
1736|粹|cuì||pure ; unmixed ; essence|米卒|纯粹 chún cuì;纳粹 Nà cuì;国粹 guó cuì
1737|扁|biǎn / piān||flat ; tablet ; inscription, (surname)|户𠕁|扁桃体 biǎn táo tǐ;扁豆 biǎn dòu;扁平 biǎn píng
1738|亏|kuī||deficiency ; deficit|二|多亏 duō kuī;幸亏 xìng kuī;吃亏 chī kuī
1739|寂|jì||lonesome|宀叔|寂寞 jì mò;寂静 jì jìng;孤寂 gū jì
1740|煤|méi||coal|火某|煤气 méi qì;煤矿 méi kuàng;煤炭 méi tàn
1741|熊|xióng||bear ; to scold ; to rebuke|能灬|熊猫 xióng māo;浣熊 huàn xióng;熊熊 xióng xióng
1742|恭|gōng||respectful|共㣺|恭喜 gōng xǐ;恭喜发财 gōng xǐ fā cái;恭维 gōng wei
1743|湿|shī||moist ; wet|氵显|潮湿 cháo shī;保湿 bǎo shī;湿润 shī rùn
1744|循|xún||to follow ; to adhere to ; to abide by|彳盾|循环 xún huán;遵循 zūn xún;循规蹈矩 xún guī dǎo jǔ
1745|暖|nuǎn||warm|日爰|温暖 wēn nuǎn;保暖 bǎo nuǎn;暖暖 Nuǎn nuǎn
1746|糖|táng||sugar ; sweets ; candy|米唐|糖果 táng guǒ;口香糖 kǒu xiāng táng;糖尿病 táng niào bìng
1747|赋|fù||poetic essay ; taxation ; bestow on|贝武|天赋 tiān fù;赋予 fù yǔ;赋税 fù shuì
1748|抑|yì||to restrain ; to restrict ; to keep down|扌卬|压抑 yā yì;抑郁 yì yù;抑制 yì zhì
1749|秩|zhì||order ; orderliness|禾失|秩序 zhì xù;秩序井然 zhì xù jǐng rán;公共秩序 gōng gòng zhì xù
1750|帽|mào||hat ; cap|巾冒|帽子 mào zi;衣帽间 yī mào jiān;礼帽 lǐ mào
1751|哀|āi||sorrow ; grief ; pity|衣口|悲哀 bēi āi;哀悼 āi dào;节哀 jié āi
1752|宿|sù / xiǔ / xiù||lodge for the night ; old ; former, (a) night, constellation|宀佰|宿舍 sù shè;归宿 guī sù;寄宿 jì sù
1753|踏|tà||step on|⻊沓|踏实 tā shi;踏上 tà shàng;踢踏舞 tī tà wǔ
1754|烂|làn||overcooked ; rotten ; soft|火兰|灿烂 càn làn;腐烂 fǔ làn;破烂 pò làn
1755|袁|yuán||(surname)|土|袁绍 Yuán Shào;袁世凯 Yuán Shì kǎi;袁隆平 Yuán Lóng píng
1756|侯|hóu||marquis|亻|侯爵 hóu jué;诸侯 zhū hóu;侯赛因 Hóu sài yīn
1757|抖|dǒu||shake out ; tremble|扌斗|发抖 fā dǒu;颤抖 chàn dǒu;抖动 dǒu dòng
1758|夹|jiā / jiá||clip ; folder ; hold between|夫丷|夹克 jiā kè;夹子 jiā zi;皮夹 pí jiā
1759|昆|kūn||Kunlun mountains, descendant ; elder brother|日比|昆虫 kūn chóng;昆明 Kūn míng;昆廷 Kūn tíng
1760|肝|gān||liver|月干|肝脏 gān zàng;心肝 xīn gān;肝炎 gān yán
1761|擦|cā||to wipe ; to erase ; rubbing (brush stroke in painting)|扌察|摩擦 mó cā;擦伤 cā shāng;擦掉 cā diào
1762|猪|zhū||hog ; pig ; swine|犭者|猪肉 zhū ròu;猪头 zhū tóu;猪排 zhū pái
1763|炼|liàn||refine ; smelt, refine|火|锻炼 duàn liàn;修炼 xiū liàn;炼狱 liàn yù
1764|恒|héng||permanent|忄亘|永恒 yǒng héng;恒久 héng jiǔ;持之以恒 chí zhī yǐ héng
1765|慎|shèn||cautious|忄真|谨慎 jǐn shèn;慎重 shèn zhòng;小心谨慎 xiǎo xīn jǐn shèn
1766|搬|bān||remove ; transport ; move|扌般|搬家 bān jiā;搬走 bān zǒu;搬运 bān yùn
1767|纽|niǔ||to turn ; to wrench ; button|纟丑|纽约 Niǔ yuē;纽扣 niǔ kòu;纽约州 Niǔ yuē zhōu
1768|纹|wén||line ; trace ; mark|纟文|指纹 zhǐ wén;皱纹 zhòu wén;条纹 tiáo wén
1769|玻|bō||glass|王皮|玻璃 bō li;玻利维亚 Bō lì wéi yà;玻璃杯 bō li bēi
1770|渔|yú||fisherman ; to fish|氵鱼|渔夫 yú fū;渔船 yú chuán;渔民 yú mín
1771|磁|cí||magnetic ; magnetism ; porcelain|石兹|磁带 cí dài;核磁共振 hé cí gòng zhèn;电磁 diàn cí
1772|铜|tóng||copper|钅同|铜牌 tóng pái;青铜 qīng tóng;铜板 tóng bǎn
1773|齿|chǐ||tooth|止|牙齿 yá chǐ;齿轮 chǐ lún;锯齿 jù chǐ
1774|跨|kuà||step across ; step astride|⻊夸|跨越 kuà yuè;跨年 kuà nián;跨过 kuà guò
1775|押|yā||detain in custody|扌甲|抵押 dǐ yā;关押 guān yā;扣押 kòu yā
1776|怖|bù||terror ; terrified ; afraid|忄布|恐怖 kǒng bù;恐怖片 kǒng bù piàn;恐怖主义 kǒng bù zhǔ yì
1777|漠|mò||desert ; unconcerned|氵莫|沙漠 shā mò;冷漠 lěng mò;漠不关心 mò bù guān xīn
1778|疲|pí||weary|疒皮|疲惫 pí bèi;疲劳 pí láo;疲倦 pí juàn
1779|叛|pàn||to betray ; to rebel ; to revolt|半反|背叛 bèi pàn;叛徒 pàn tú;叛逆 pàn nì
1780|遣|qiǎn||dispatch|辶𠳋|消遣 xiāo qiǎn;派遣 pài qiǎn;差遣 chāi qiǎn
1781|兹|zī||herewith|䒑𢆶|华尔兹 huá ěr zī;利兹 Lì zī;洛佩兹 Luò pèi zī
1782|祭|jì / zhài||offer sacrifice, (surname)|示|祭品 jì pǐn;祭祀 jì sì;祭坛 jì tán
1783|醉|zuì||intoxicated|酉卒|麻醉 má zuì;灌醉 guàn zuì;陶醉 táo zuì
1784|拳|quán||fist|龹手|拳击 quán jī;拳头 quán tou;拳王 quán wáng
1785|弥|mí||full ; to fill, overflowing|弓尔|弥补 mí bǔ;阿弥陀佛 ē mí tuó Fó;弥漫 mí màn
1786|斜|xié||slanting|余斗|倾斜 qīng xié;斜坡 xié pō;斜眼 xié yǎn
1787|档|dàng||cross-piece ; official records ; grade (of goods)|木当|搭档 dā dàng;档案 dàng àn;高档 gāo dàng
1788|稀|xī||diluted ; sparse|禾希|稀有 xī yǒu;稀饭 xī fàn;稀罕 xī han
1789|捷|jié||victory ; triumph ; quick|扌疌|快捷 kuài jié;捷径 jié jìng;敏捷 mǐn jié
1790|肤|fū||skin|月夫|皮肤 pí fū;肌肤 jī fū;肤色 fū sè
1791|疫|yì||epidemic ; plague|疒殳|免疫 miǎn yì;疫苗 yì miáo;瘟疫 wēn yì
1792|肿|zhǒng||swollen|月中|肿么 zhǒng me;肿瘤 zhǒng liú;肿胀 zhǒng zhàng
1793|豆|dòu||bean ; peas, bean ; sacrificial vessel|𠮛䒑|土豆 tǔ dòu;豆腐 dòu fu;豆子 dòu zi
1794|削|xuē / xiāo||to scrape, to reduce ; to pare (away) ; to cut (down)|肖刂|削减 xuē jiǎn;剥削 bō xuē;削弱 xuē ruò
1795|岗|gǎng||mound ; policeman's beat|山冈|岗位 gǎng wèi;下岗 xià gǎng;上岗 shàng gǎng
1796|晃|huàng / huǎng||dazzle, sway ; to shade|日光|摇晃 yáo huàng;晃悠 huàng you;晃动 huàng dòng
1797|吞|tūn||to swallow ; to take|天口|吞噬 tūn shì;狼吞虎咽 láng tūn hǔ yàn;私吞 sī tūn
1798|宏|hóng||spacious|宀厷|王力宏 Wáng Lì hóng;宏伟 Hóng wěi;宏图 hóng tú
1799|癌|ái / yán||cancer, cancer (old pronuniation) ; carcinoma|疒嵒|癌症 ái zhèng;肺癌 fèi ái;乳腺癌 rǔ xiàn ái
1800|肚|dù / dǔ||tripe, belly|月土|肚子 dù zi;拉肚子 lā dù zi;肚皮 dù pí
1801|隶|lì||attached to ; scribe|⺺氺|奴隶 nú lì;隶属 lì shǔ;奴隶制 nú lì zhì
1802|履|lǚ||shoe ; to tread on|尸復|履行 lǚ xíng;履历 lǚ lì;西装革履 xī zhuāng gé lǚ
1803|涨|zhǎng / zhàng||to rise (of prices, rivers), to swell ; distend|氵张|飞涨 fēi zhǎng;上涨 shàng zhǎng;涨价 zhǎng jià
1804|耀|yào||brilliant ; glorious|光翟|闪耀 shǎn yào;荣耀 róng yào;炫耀 xuàn yào
1805|扭|niǔ||to turn ; to twist ; to grab|扌丑|扭曲 niǔ qū;别扭 biè niu;扭转 niǔ zhuǎn
1806|坛|tán||altar|土云|论坛 lùn tán;祭坛 jì tán;乐坛 yuè tán
1807|拨|bō||to push aside ; to appropriate (money) ; to move|扌发|拨打 bō dǎ;拨号 bō hào;拨通 bō tōng
1808|沃|wò||fertile ; rich|氵夭|沃尔玛 Wò ěr mǎ;密尔沃基 Mì ěr wò jī;沃伦 Wò lún
1809|绘|huì||to draw ; to paint|纟会|绘画 huì huà;描绘 miáo huì;绘制 huì zhì
1810|伐|fá||(v) cut down; fell ; (v) dispatch an expedition against; descend upon|亻戈|步伐 bù fá;伐木 fá mù;巴伐利亚 Bā fá lì yà
1811|堪|kān||endure|土甚|难堪 nán kān;不堪 bù kān;堪称 kān chēng
1812|仆|pú / pū||fall prostrate, servant|亻卜|仆人 pú rén;女仆 nǚ pú;公仆 gōng pú
1813|郭|guō||(surname) ; outer city wall|享阝|郭敬明 Guō Jìng míng;东郭 Dōng guō;郭晶晶 Guō Jīng jīng
1814|牺|xī||sacrifice|牛西|牺牲 xī shēng;牺牲品 xī shēng pǐn;牺牲者 xī shēng zhě
1815|歼|jiān||annihilate|歹千|歼灭 jiān miè;全歼 quán jiān;歼击机 jiān jī jī
1816|墓|mù||tomb|莫土|坟墓 fén mù;墓地 mù dì;墓碑 mù bēi
1817|雇|gù||hire|户隹|解雇 jiě gù;雇佣 gù yōng;雇员 gù yuán
1818|廉|lián||incorrupt ; inexpensive|广兼|威廉 Wēi lián;廉价 lián jià;廉耻 lián chǐ
1819|契|qì||contract|㓞大|契约 qì yuē;默契 mò qì;契合 qì hé
1820|拼|pīn||piece together ; stake (all) ; spell|扌并|拼命 pīn mìng;拼图 pīn tú;拼搏 pīn bó
1821|惩|chéng||punish ; discipline|征心|惩罚 chéng fá;惩戒 chéng jiè;严惩 yán chéng
1822|捉|zhuō||to clutch ; to grab ; to capture|扌足|捕捉 bǔ zhuō;捉弄 zhuō nòng;捉住 zhuō zhù
1823|覆|fù||to cover ; to overflow ; to reply to a letter|覀復|覆盖 fù gài;颠覆 diān fù;翻来覆去 fān lái fù qù
1824|刷|shuā / shuà||brush, to select|𡰯刂|刷新 shuā xīn;刷牙 shuā yá;牙刷 yá shuā
1825|劫|jié||plunder|去力|抢劫 qiǎng jié;劫持 jié chí;劫匪 jié fěi
1826|嫌|xián||to dislike ; to suspect|女兼|嫌犯 xián fàn;嫌疑犯 xián yí fàn;嫌疑人 xián yí rén
1827|瓜|guā||melon ; claw ; gourd|厶|傻瓜 shǎ guā;黄瓜 huáng guā;南瓜 nán guā
1828|歇|xiē||to rest|曷欠|米歇尔 Mǐ xiē ěr;马歇尔 Mǎ xiē ěr;歇斯底里 xiē sī dǐ lǐ
1829|雕|diāo||engrave, engrave ; shrewd, golden eagle|周隹|雕像 diāo xiàng;雕塑 diāo sù;雕刻 diāo kè
1830|闷|mèn / mēn||smother ; stuffy, melancholy|门心|郁闷 yù mèn;纳闷 nà mèn;沉闷 chén mèn
1831|乳|rǔ||breast ; milk|孚乚|乳房 rǔ fáng;乳头 rǔ tóu;乳酪 rǔ lào
1832|串|chuàn||to string together ; to mix up ; to conspire|中|一连串 yī lián chuàn;客串 kè chuàn;串门 chuàn mén
1833|娃|wá||baby ; doll|女圭|娃娃 wá wa;伊娃 Yī wá;洋娃娃 yáng wá wa
1834|缴|jiǎo||hand in ; hand over|纟敫|缴获 jiǎo huò;缴税 jiǎo shuì;缴费 jiǎo fèi
1835|唤|huàn||to call|口奂|召唤 zhào huàn;唤醒 huàn xǐng;呼唤 hū huàn
1836|赢|yíng||to beat ; to win ; to profit|𣎆贝|赢得 yíng dé;输赢 shū yíng;赢家 yíng jiā
1837|莲|lián||lotus|艹连|莲花 lián huā;榴莲 liú lián;莲藕 lián ǒu
1838|霸|bà||feudal chief ; rule by force ; tyrant|雨䩗|争霸 zhēng bà;霸气 bà qì;霸道 bà dào
1839|桃|táo||peach|木兆|樱桃 yīng táo;桃花运 táo huā yùn;桃花 táo huā
1840|妥|tuǒ||secure ; sound|爫女|妥协 tuǒ xié;不妥 bù tuǒ;妥当 tuǒ dang
1841|瘦|shòu||tight ; thin ; lean|疒叟|瘦身 shòu shēn;瘦子 shòu zi;瘦小 shòu xiǎo
1842|搭|dā||build (scaffolding) ; take (boat, train) ; hang|扌荅|搭档 dā dàng;搭配 dā pèi;搭讪 dā shàn
1843|赴|fù||go towards ; go to ; attend (a banquet, etc.)|走卜|全力以赴 quán lì yǐ fù;赴汤蹈火 fù tāng dǎo huǒ;赴约 fù yuē
1844|岳|yuè||(surname) ; mountain ; wife's father, mountain|丘山|岳父 yuè fù;岳母 yuè mǔ;岳阳 Yuè yáng
1845|嘉|jiā||excellent|士|嘉宾 jiā bīn;嘉年华 jiā nián huá;嘉奖 jiā jiǎng
1846|舱|cāng||cabin ; the hold of a ship or airplane|舟仓|头等舱 tóu děng cāng;驾驶舱 jià shǐ cāng;机舱 jī cāng
1847|俊|jùn||smart ; eminent ; handsome|亻夋|英俊 yīng jùn;林俊杰 Lín Jùn jié;俊俏 jùn qiào
1848|址|zhǐ||location ; site|土止|地址 dì zhǐ;住址 zhù zhǐ;网址 wǎng zhǐ
1849|庞|páng||(surname) ; huge ; enormous|广龙|庞大 páng dà;庞德 Páng Dé;脸庞 liǎn páng
1850|耕|gēng||to plow ; to till|耒井|耕耘 gēng yún;耕种 gēng zhòng;耕地 gēng dì
1851|锐|ruì||acute|钅兑|敏锐 mǐn ruì;尖锐 jiān ruì;锐利 ruì lì
1852|缝|féng / fèng||to sew ; to stitch, crack ; seam|纟逢|裂缝 liè fèng;缝合 féng hé;裁缝 cái féng
1853|悔|huǐ||regret|忄每|后悔 hòu huǐ;忏悔 chàn huǐ;悔恨 huǐ hèn
1854|邀|yāo||invite to come|辶敫|邀请 yāo qǐng;诚邀 chéng yāo;邀请函 yāo qǐng hán
1855|玲|líng||(used in compounds) ; tinkling of gem-pendants|王令|玲珑 líng lóng;张爱玲 Zhāng ài líng;林志玲 Lín Zhì líng
1856|惟|wéi||-ism ; only|忄隹|惟有 wéi yǒu;惟一 wéi yī;惟妙惟肖 wéi miào wéi xiào
1857|斥|chì||blame ; reprove ; reprimand|斤丶|排斥 pái chì;充斥 chōng chì;训斥 xùn chì
1858|宅|zhái||residence|宀乇|住宅 zhù zhái;民宅 mín zhái;住宅区 zhù zhái qū
1859|添|tiān||to add ; to increase ; to replenish|氵忝|添加 tiān jiā;添麻烦 tiān má fan;增添 zēng tiān
1860|挖|wā||to dig ; to excavate ; to scoop out|扌穵|挖掘 wā jué;挖苦 wā kǔ;开挖 kāi wā
1861|呵|hē / ā||(phonetic particle), expel breath ; my goodness|口可|呵呵 hē hē;呵护 hē hù;一气呵成 yī qì hē chéng
1862|讼|sòng||litigation|讠公|诉讼 sù sòng;诉讼法 sù sòng fǎ;讼案 sòng àn
1863|氧|yǎng||oxygen|气羊|氧气 yǎng qì;氧化 yǎng huà;二氧化碳 èr yǎng huà tàn
1864|浩|hào||grand ; vast (water)|氵告|浩劫 hào jié;浩瀚 hào hàn;浩大 hào dà
1865|羽|yǔ||feather|习|羽绒服 yǔ róng fú;羽毛 yǔ máo;关羽 Guān Yǔ
1866|斤|jīn||catty ; weight equal to 0.5 kg|⺁丅|公斤 gōng jīn;斤斤计较 jīn jīn jì jiào;千斤顶 qiān jīn dǐng
1867|酷|kù||ruthless ; strong (as of wine) ; (slang loan from English) cool, great|酉告|残酷 cán kù;冷酷 lěng kù;炫酷 xuàn kù
1868|掠|luè / luě||plunder|扌京|掠夺 lüè duó;掠过 lüè guò;抢掠 qiǎng lüè
1869|妖|yāo||goblin ; witch ; devil|女夭|妖精 yāo jing;妖怪 yāo guài;妖孽 yāo niè
1870|祸|huò||disaster|礻呙|车祸 chē huò;幸灾乐祸 xìng zāi lè huò;罪魁祸首 zuì kuí huò shǒu
1871|侍|shì||attend on|亻寺|侍者 shì zhě;服侍 fú shi;侍应 shì yìng
1872|乙|yǐ||"B" (in a sequence of examples involving "A", "B", "C", etc.) ; 2nd heavenly stem ; 2nd in order||乙醇 yǐ chún;乙烯 yǐ xī;聚乙烯 jù yǐ xī
1873|妨|fáng||hinder ; harm|女方|妨碍 fáng ài;不妨 bù fáng;无妨 wú fáng
1874|贪|tān||greedy|今贝|贪婪 tān lán;贪心 tān xīn;贪污 tān wū
1875|挣|zhèng / zhēng||struggle, to earn ; to make (money)|扌争|挣扎 zhēng zhá;挣钱 zhèng qián;挣脱 zhèng tuō
1876|汪|wāng||(surname) ; expanse of water ; ooze|氵王|汪汪 wāng wāng;汪洋 wāng yáng;泪汪汪 lèi wāng wāng
1877|尿|niào / suī||urinate ; urine|尸水|尿布 niào bù;撒尿 sā niào;糖尿病 táng niào bìng
1878|莉|lì||jasmine|艹利|茉莉 mò lì;萝莉 luó lì;朱莉娅 Zhū lì yà
1879|悬|xuán||hang ; suspend|且|悬崖 xuán yá;悬赏 xuán shǎng;悬念 xuán niàn
1880|唇|chún||lip|辰口|嘴唇 zuǐ chún;唇膏 chún gāo;兔唇 tù chún
1881|翰|hàn||pen|龺|约翰 Yuē hàn;约翰逊 Yuē hàn xùn;伯明翰 Bó míng hàn
1882|仓|cāng||barn ; granary ; storehouse|人㔾|仓库 cāng kù;清仓 qīng cāng;谷仓 gǔ cāng
1883|轨|guǐ||course ; path ; track|车九|轨道 guǐ dào;出轨 chū guǐ;正轨 zhèng guǐ
1884|枚|méi||M for small objects|木⺙|不胜枚举 bù shèng méi jǔ;枚举 méi jǔ;不可枚举 bù kě méi jǔ
1885|盐|yán||salt|圤皿|盐湖城 Yán hú chéng;盐水 yán shuǐ;椒盐 jiāo yán
1886|览|lǎn||look over ; to view|见|展览 zhǎn lǎn;浏览 liú lǎn;浏览器 liú lǎn qì
1887|傅|fù||(surname) ; tutor|亻尃|师傅 shī fu;傅作义 Fù Zuò yì;傅立叶 Fù lì yè
1888|帅|shuài||handsome ; graceful ; smart|巾|帅哥 shuài gē;帅气 shuài qi;元帅 yuán shuài
1889|庙|miào||temple ; monastery|广由|庙会 miào huì;寺庙 sì miào;神庙 shén miào
1890|芬|fēn||fragrant|艹分|斯蒂芬 Sī dì fēn;贝多芬 Bèi duō fēn;芬兰 Fēn lán
1891|屏|píng / bǐng||get rid of ; put aside ; reject|尸并|屏幕 píng mù;屏蔽 píng bì;刷屏 shuā píng
1892|寺|sì||Buddhist temple|土寸|寺庙 sì miào;少林寺 Shào lín Sì;清真寺 qīng zhēn sì
1893|胖|pàng||fat ; plump|月半|胖子 pàng zi;肥胖 féi pàng;发胖 fā pàng
1894|璃|lí||colored glaze ; glass|王离|玻璃 bō li;玻璃杯 bō li bēi;琉璃 liú li
1895|愚|yú||stupid|禺心|愚蠢 yú chǔn;愚弄 yú nòng;愚昧 yú mèi
1896|滴|dī||a drop ; to drip|氵啇|点滴 diǎn dī;点点滴滴 diǎn diǎn dī dī;滴答 dī dā
1897|疏|shū||negligent ; sparse ; thin|⺪㐬|疏散 shū sǎn;疏远 shū yuǎn;疏忽 shū hu
1898|萧|xiāo||mournful|艹肃|萧条 xiāo tiáo;萧山 Xiāo shān;萧瑟 xiāo sè
1899|姿|zī||beauty ; disposition ; looks|次女|姿势 zī shì;姿态 zī tài;舞姿 wǔ zī
1900|颤|chàn / zhàn||to tremble ; to shiver ; to shake|亶页|颤抖 chàn dǒu;颤动 chàn dòng;颤栗 zhàn lì
1901|丑|chǒu||2nd Earthly Branch ; clown ; Chou (surname), shameful|刀二|小丑 xiǎo chǒu;丑陋 chǒu lòu;丑闻 chǒu wén
1902|劣|liè||inferior|少力|恶劣 è liè;卑劣 bēi liè;劣质 liè zhì
1903|柯|kē||(surname) ; handle of axe ; stem|木可|柯达 Kē dá;柯林斯 Kē lín sī;柯林 Kē lín
1904|寸|cùn||a unit of length ; inch ; thumb|丶|英寸 yīng cùn;尺寸 chǐ cun;手无寸铁 shǒu wú cùn tiě
1905|扔|rēng||throw|扌乃|扔掉 rēng diào;扔下 rēng xià;乱扔 luàn rēng
1906|盯|dīng||stare ; gaze|目丁|盯住 dīng zhù;盯梢 dīng shāo;紧盯 jǐn dīng
1907|辱|rǔ||disgrace ; insult|辰寸|侮辱 wǔ rǔ;凌辱 líng rǔ;羞辱 xiū rǔ
1908|匹|pǐ / pī||mate ; one of a pair, (measure word for horses, mules, a bolt of cloth) ; ordinary person|匚儿|匹配 pǐ pèi;阿司匹林 ā sī pǐ lín;奥林匹克 ào lín pǐ kè
1909|俱|jù / jū||entirely ; without exception, a social club|亻具|俱乐部 jù lè bù;与生俱来 yǔ shēng jù lái;俱全 jù quán
1910|辨|biàn||distinguish ; recognize|辛|分辨 fēn biàn;辨认 biàn rèn;辨别 biàn bié
1911|饿|è||to be hungry ; hungry|饣我|饥饿 jī è;饿死 è sǐ;挨饿 ái è
1912|蜂|fēng||bee ; wasp|虫夆|蜜蜂 mì fēng;蜂蜜 fēng mì;黄蜂 huáng fēng
1913|哦|ò / é / ó||to chant, oh is that so|口我|哦豁 ò huō;哦买嘎 ò mǎi gā;吟哦 yín é
1914|腔|qiāng||cavity of body ; tune|月空|娘娘腔 niáng niang qiāng;口腔 kǒu qiāng;胸腔 xiōng qiāng
1915|郁|yù||(surname) ; elegant, dense (growth) ; melancholy|有阝|郁闷 yù mèn;忧郁 yōu yù;抑郁 yì yù
1916|溃|kuì||be dispersed ; break down|氵贵|崩溃 bēng kuì;溃疡 kuì yáng;击溃 jī kuì
1917|谨|jǐn||cautious|讠堇|谨慎 jǐn shèn;严谨 yán jǐn;小心谨慎 xiǎo xīn jǐn shèn
1918|糟|zāo||dregs ; to waste ; spoil, to waste|米曹|糟糕 zāo gāo;一团糟 yī tuán zāo;乱七八糟 luàn qī bā zāo
1919|葛|gé / gě||coarse grass linen, (surname)|艹曷|诸葛亮 Zhū gě Liàng;瓜葛 guā gé;纠葛 jiū gé
1920|苗|miáo||(surname) ; Miao tribe ; sprout|艹田|疫苗 yì miáo;苗条 miáo tiao;火苗 huǒ miáo
1921|肠|cháng||intestines|月𠃓|香肠 xiāng cháng;肠子 cháng zi;肠胃 cháng wèi
1922|忌|jì||avoid as taboo ; jealous|己心|威士忌 wēi shì jì;禁忌 jìn jì;妒忌 dù jì
1923|溜|liū||slip away ; to skate|氵留|溜走 liū zǒu;溜冰 liū bīng;溜达 liū da
1924|鸿|hóng||eastern bean goose ; great ; large|氵|鸿运 hóng yùn;鸿门宴 Hóng mén yàn;鸿沟 hóng gōu
1925|爵|jué||nobility ; (ancient wine holder with 3 legs and loop handle)|爫|爵士 jué shì;公爵 gōng jué;伯爵 bó jué
1926|鹏|péng||large fabulous bird|朋鸟|李亚鹏 Lǐ Yà péng;大鹏 Dà péng;李鹏 Lǐ Péng
1927|鹰|yīng||eagle ; falcon ; hawk|䧹鸟|老鹰 lǎo yīng;飞鹰 fēi yīng;猫头鹰 māo tóu yīng
1928|笼|lóng||basket ; cage|⺮龙|灯笼 dēng lóng;笼子 lóng zi;笼罩 lǒng zhào
1929|丘|qiū||Confucius ; given name ; mound, earthenware, earthenware vessel|斤一|山丘 shān qiū;沙丘 shā qiū;丘吉尔 Qiū jí ěr
1930|桂|guì||Cinnamonum cassia|木圭|桂林 Guì lín;肉桂 ròu guì;桂冠 guì guān
1931|滋|zī||excite ; nourish ; this|氵兹|滋味 zī wèi;滋润 zī rùn;艾滋病 ài zī bìng
1932|聊|liáo||to chat ; to have a chat ; to kill time|耳卯|无聊 wú liáo;聊天 liáo tiān;闲聊 xián liáo
1933|挡|dǎng / dàng||hinder ; resist ; obstruct|扌当|挡住 dǎng zhù;阻挡 zǔ dǎng;抵挡 dǐ dǎng
1934|纲|gāng||head rope of a fishing net ; guiding principle ; key link|纟冈|大纲 dà gāng;提纲 tí gāng;纲领 gāng lǐng
1935|肌|jī||flesh ; muscle|月几|肌肉 jī ròu;肌肤 jī fū;腹肌 fù jī
1936|茨|cí||Tribulus terrestris ; thatched hut|艹次|盖茨 Gài cí;霍格沃茨 Huò gé wò cí;罗伯茨 Luó bó cí
1937|壳|ké / qiào||shell, shell|士冗|外壳 wài ké;弹壳 dàn ké;贝壳 bèi ké
1938|痕|hén||scar ; traces|疒艮|痕迹 hén jì;伤痕 shāng hén;疤痕 bā hén
1939|碗|wǎn||bowl ; cup|石宛|饭碗 fàn wǎn;洗碗 xǐ wǎn;洗碗机 xǐ wǎn jī
1940|穴|xué||hole ; cave|宀八|洞穴 dòng xué;巢穴 cháo xué;穴居 xué jū
1941|膀|bǎng / páng / bàng / pāng||upper arm ; wing, to flirt, puffed (swollen), bladder|月旁|肩膀 jiān bǎng;翅膀 chì bǎng;膀胱 páng guāng
1942|卓|zhuó||(surname) ; outstanding|⺊早|安卓 ān zhuó;卓越 zhuó yuè;卓别林 Zhuó bié lín
1943|贤|xián||worthy (person)|贝|贤惠 xián huì;圣贤 shèng xián;贤内助 xián nèi zhù
1944|卧|wò||to lie ; to crouch|臣卜|卧室 wò shì;卧底 wò dǐ;卧虎 wò hǔ
1945|膜|mó||(n) membrane; film|月莫|面膜 miàn mó;膜拜 mó bài;视网膜 shì wǎng mó
1946|毅|yì||perseverance|豙殳|毅力 yì lì;坚毅 jiān yì;毅然 yì rán
1947|锦|jǐn||brocade ; embroidered work ; bright|钅帛|锦标赛 jǐn biāo sài;集锦 jí jǐn;什锦 shí jǐn
1948|欠|qiàn||deficient ; owe ; to lack|⺈人|欠债 qiàn zhài;欠缺 qiàn quē;亏欠 kuī qiàn
1949|哩|lī / lǐ / li||(onomat.), mile, (part. for continued state)|口里|咖哩 kā lǐ;啫哩 zhě lí;哔哩哔哩 Bī lī bī lī
1950|函|hán||envelope ; case ; letter|凵|邀请函 yāo qǐng hán;函数 hán shù;信函 xìn hán
1951|茫|máng||vague ; vast|艹汒|迷茫 mí máng;茫茫 máng máng;茫然 máng rán
1952|昂|áng||high ; raise (head), high ; soaring|日卬|昂贵 áng guì;里昂 Lǐ áng;高昂 gāo áng
1953|薛|xuē||(surname) ; wormwood|艹|薛宝钗 Xuē Bǎo chāi;薛城 Xuē chéng;薛仁贵 Xuē Rén guì
1954|皱|zhòu||to wrinkle ; wrinkled ; to crease|刍皮|皱纹 zhòu wén;褶皱 zhě zhòu;皱眉 zhòu méi
1955|夸|kuā||to boast|大亏|夸张 kuā zhāng;夸奖 kuā jiǎng;夸大 kuā dà
1956|豫|yù||beforehand ; prepare|予象|犹豫 yóu yù;毫不犹豫 háo bù yóu yù;犹豫不决 yóu yù bù jué
1957|胃|wèi||stomach|田月|胃口 wèi kǒu;开胃 kāi wèi;胃痛 wèi tòng
1958|舌|shé||tongue|千口|舌头 shé tou;饶舌 ráo shé;口舌 kǒu shé
1959|剥|bō / bāo||peel ; to skin|录刂|剥夺 bō duó;剥削 bō xuē;生吞活剥 shēng tūn huó bō
1960|傲|ào||proud ; overbearing ; insolent|亻敖|骄傲 jiāo ào;傲慢 ào màn;高傲 gāo ào
1961|拾|shí||pick up ; ten (fraud-proof)|扌合|收拾 shōu shi;不可收拾 bù kě shōu shi;拾掇 shí duo
1962|窝|wō||nest|穴呙|被窝 bèi wō;窝囊废 wō nang fèi;窝心 wō xīn
1963|睁|zhēng||to open (eye)|目争|眼睁睁 yǎn zhēng zhēng;睁开 zhēng kāi;睁眼 zhēng yǎn
1964|携|xié||to carry ; to take along ; to bring along|扌隽|携带 xié dài;携手 xié shǒu;便携式 biàn xié shì
1965|陵|líng||mound ; tomb ; hill|阝夌|金陵 Jīn líng;陵墓 líng mù;格陵兰 Gé líng lán
1966|哼|hēng / hng||hum, (interj. of contempt)|口亨|嗯哼 en hēng;哼唱 hēng chàng;哼唧 hēng ji
1967|棉|mián||cotton|木帛|棉花 mián hua;棉衣 mián yī;石棉 Shí mián
1968|晴|qíng||clear ; fine (weather)|日青|晴天 qíng tiān;晴朗 qíng lǎng;晴空 qíng kōng
1969|铃|líng||(small) bell|钅令|铃声 líng shēng;门铃 mén líng;马铃薯 mǎ líng shǔ
1970|填|tián||to fill in|土真|填补 tián bǔ;填写 tián xiě;填充 tián chōng
1971|饲|sì||to raise ; to rear ; to feed|饣司|饲料 sì liào;饲养 sì yǎng;饲养员 sì yǎng yuán
1972|渴|kě||thirsty|氵曷|渴望 kě wàng;口渴 kǒu kě;饥渴 jī kě
1973|吻|wěn||kiss ; mouth|口勿|接吻 jiē wěn;吻合 wěn hé;亲吻 qīn wěn
1974|扮|bàn||to disguise oneself ; to dress up ; adorn|扌分|打扮 dǎ ban;扮演 bàn yǎn;装扮 zhuāng bàn
1975|逆|nì||contrary ; opposite ; backwards|辶屰|叛逆 pàn nì;逆转 nì zhuǎn;逆境 nì jìng
1976|脆|cuì||crisp ; brittle ; clear and loud voice|月危|脆弱 cuì ruò;干脆 gān cuì;清脆 qīng cuì
1977|喘|chuǎn||to gasp ; to pant ; asthma|口耑|哮喘 xiào chuǎn;喘气 chuǎn qì;喘息 chuǎn xī
1978|罩|zhào||cover ; fish trap (basket) ; shade|罒卓|胸罩 xiōng zhào;面罩 miàn zhào;笼罩 lǒng zhào
1979|卜|bo / bǔ||turnip, to divine ; foretell|丨丶|萝卜 luó bo;胡萝卜 hú luó bo;占卜 zhān bǔ
1980|炉|lú||stove|火户|微波炉 wēi bō lú;出炉 chū lú;壁炉 bì lú
1981|柴|chái||(surname) ; firewood|此木|火柴 huǒ chái;柴火 chái huo;柴油 chái yóu
1982|愉|yú||pleased|忄俞|愉快 yú kuài;愉悦 yú yuè;欢愉 huān yú
1983|绳|shéng||rope|纟黾|绳子 shéng zi;绳索 shéng suǒ;绳之以法 shéng zhī yǐ fǎ
1984|胎|tāi||fetus ; litter|月台|双胞胎 shuāng bāo tāi;轮胎 lún tāi;怪胎 guài tāi
1985|蓄|xù||to store|艹畜|积蓄 jī xù;蓄意 xù yì;储蓄 chǔ xù
1986|眠|mián||sleep|目民|失眠 shī mián;睡眠 shuì mián;催眠 cuī mián
1987|竭|jié||exhaust|立曷|竭尽全力 jié jìn quán lì;竭尽 jié jìn;衰竭 shuāi jié
1988|喂|wèi||(interjection) hello ; to feed (someone or some animal) ; hey|口畏|喂养 wèi yǎng;喂奶 wèi nǎi;喂食 wèi shí
1989|傻|shǎ||foolish|亻|傻瓜 shǎ guā;傻子 shǎ zi;傻逼 shǎ bī
1990|慕|mù||admire|莫㣺|羡慕 xiàn mù;爱慕 ài mù;仰慕 yǎng mù
1991|浑|hún||muddy|氵军|浑身 hún shēn;浑蛋 hún dàn;浑浊 hún zhuó
1992|奸|jiān||traitor, adultery|女干|强奸 qiáng jiān;强奸犯 qiáng jiān fàn;通奸 tōng jiān
1993|扇|shàn / shān||to fan, (a measure word for doors, windows, etc.)|户羽|风扇 fēng shàn;扇子 shàn zi;扇贝 shàn bèi
1994|柜|guì / jǔ||cupboard ; cabinet ; wardrobe, Salix multinervis|木巨|柜子 guì zi;衣柜 yī guì;柜台 guì tái
1995|悦|yuè||pleased|忄兑|愉悦 yú yuè;喜悦 xǐ yuè;取悦 qǔ yuè
1996|拦|lán||cut off ; hinder|扌兰|拦住 lán zhù;拦截 lán jié;阻拦 zǔ lán
1997|诞|dàn||birth ; birthday ; brag|讠延|圣诞 Shèng dàn;圣诞节 Shèng dàn jié;圣诞老人 Shèng dàn Lǎo rén
1998|饱|bǎo||to eat till full ; satisfied|饣包|吃饱 chī bǎo;饱受 bǎo shòu;饱满 bǎo mǎn
1999|乾|qián / gān||dry, (surname) ; male ; strong|龺乞|乾坤 qián kūn;扭转乾坤 niǔ zhuǎn qián kūn;乾隆 Qián lóng
2000|泡|pào / pāo||puffed ; swollen, to steep ; soak|氵包|泡泡 pào pao;泡菜 pào cài;泡沫 pào mò
`;

export const CHARS = RAW.trim().split('\n').map((l) => {
  const [rank, hanzi, pinyin, fr, en, comps, words] = l.split('|');
  return {
    rank: Number(rank), hanzi, pinyin, meaning: fr || en, meaningLang: fr ? 'fr' : 'en', comps: Array.from(comps),
    words: words ? words.split(';').map((w) => { const i = w.indexOf(' '); return { w: w.slice(0, i), p: w.slice(i + 1) }; }) : [],
  };
});
