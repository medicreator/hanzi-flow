// Textes gradués. `glossary` sert à la segmentation et à l'affichage pinyin/sens au clic.
// Les mots absents du glossaire sont cherchés dans le deck, puis découpés en caractères
// (pinyin automatique via pinyin-pro).

export const SEED_TEXTS = [
  {
    id: 'seed-my-family',
    title: '我的家',
    subtitle: 'Ma famille',
    level: 'HSK 1',
    content:
      '我叫小明，我是学生。我家有四口人：爸爸、妈妈、姐姐和我。爸爸是医生，他在医院工作。妈妈是老师，她的学校离我家很近。姐姐今年二十岁，她在北京学习汉语。星期天我们都在家，一起吃饭，一起看电视。我很喜欢我的家。',
    translation:
      "Je m'appelle Xiaoming, je suis élève. Nous sommes quatre à la maison : papa, maman, ma grande sœur et moi. Papa est médecin, il travaille à l'hôpital. Maman est enseignante, son école est près de chez nous. Ma sœur a vingt ans cette année, elle étudie le chinois à Pékin. Le dimanche, nous sommes tous à la maison, nous mangeons ensemble et regardons la télévision ensemble. J'aime beaucoup ma famille.",
    glossary: {
      小明: ['Xiǎo míng', 'Xiaoming (prénom)'],
      口: ['kǒu', 'bouche ; classificateur (membres de la famille)'],
      姐姐: ['jiě jie', 'grande sœur'],
      今年: ['jīn nián', 'cette année'],
      二十: ['èr shí', 'vingt'],
      星期天: ['xīng qī tiān', 'dimanche'],
      一起: ['yì qǐ', 'ensemble'],
      吃饭: ['chī fàn', 'manger, prendre un repas'],
      离: ['lí', 'à distance de'],
      近: ['jìn', 'proche'],
    },
    questions: [
      { q: '小明家有几口人？', a: '四口人（爸爸、妈妈、姐姐和小明）。' },
      { q: '爸爸在哪儿工作？', a: '在医院工作，他是医生。' },
      { q: '姐姐在北京做什么？', a: '她在北京学习汉语。' },
      { q: '星期天他们一起做什么？', a: '一起吃饭，一起看电视。' },
    ],
  },
  {
    id: 'seed-call-mum',
    title: '给妈妈打电话',
    subtitle: 'Appeler maman',
    level: 'HSK 2',
    content:
      '今天是星期六，天气很好。下午我给妈妈打电话。妈妈问我：“你最近忙不忙？身体怎么样？”我说：“工作有点儿忙，但是身体很好。”妈妈说：“下个月是你爸爸的生日，你回家吗？”我说：“当然回！我想给爸爸买一块手表。”妈妈笑了，她说：“你爸爸一定很高兴。别忘了多休息！”',
    translation:
      "Aujourd'hui c'est samedi, il fait très beau. L'après-midi, j'appelle maman. Maman me demande : « Tu es occupé ces temps ? Comment va ta santé ? » Je réponds : « Le travail est un peu chargé, mais je vais très bien. » Maman dit : « Le mois prochain c'est l'anniversaire de ton papa, tu rentres à la maison ? » Je dis : « Bien sûr ! Je veux acheter une montre à papa. » Maman rit et dit : « Ton papa sera sûrement très content. N'oublie pas de te reposer ! »",
    glossary: {
      星期六: ['xīng qī liù', 'samedi'],
      最近: ['zuì jìn', 'ces derniers temps'],
      忙不忙: ['máng bu máng', 'occupé ou pas ?'],
      有点儿: ['yǒu diǎnr', 'un peu (nuance négative)'],
      但是: ['dàn shì', 'mais'],
      下个月: ['xià ge yuè', 'le mois prochain'],
      当然: ['dāng rán', 'bien sûr'],
      一块: ['yí kuài', 'un(e) (classificateur montre, morceau)'],
      一定: ['yí dìng', 'sûrement, certainement'],
      忘: ['wàng', 'oublier'],
      多: ['duō', 'beaucoup ; davantage'],
    },
    questions: [
      { q: '今天星期几？天气怎么样？', a: '今天星期六，天气很好。' },
      { q: '“我”工作忙吗？', a: '有点儿忙，但是身体很好。' },
      { q: '下个月是谁的生日？', a: '爸爸的生日。' },
      { q: '“我”想给爸爸买什么？', a: '一块手表。' },
    ],
  },
];
