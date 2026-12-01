// Идиомы-эпиграфы (чэнъюй) · решение Strang'а 30.11 «по таблице Gemini 4 Argon»
// навыки F2…G4 — подбор Gemini 4 Argon 30.11, сверка по Wiktionary 30.11: 16 из 18 подтверждены, у P6 и R5 статьи нет
// check: существование и смысл — Gemini 4 Argon + Wiktionary (все 18 статей есть, 30.11); происхождение — только где Wiktionary его показал
window.METACOG_IDIOMS = {
  failures: {
    sycophancy: { zh: "随声附和", py: "suí shēng fù hè", ru: "поддакивать чужому голосу", note: "вторая кандидатура — 曲意逢迎 qū yì féng yíng, «кривить душой, чтобы угодить»" },
    hallucination: { zh: "向壁虚造", py: "xiàng bì xū zào", ru: "глядя в стену, сочинять небылицы", note: "происхождение из «Шовэнь цзецзы» — со слов рецензента, Wiktionary его не показал" },
    overconfidence: { zh: "夜郎自大", py: "yèláng zì dà", ru: "княжество Елан, возомнившее себя великим", note: "из «Записей историка» Сыма Цяня (Wiktionary)" },
    "stale-context": { zh: "刻舟求剑", py: "kè zhōu qiú jiàn", ru: "сделать зарубку на лодке, чтобы найти упавший меч", note: "река унесла лодку, а меч остался на старом месте" },
    "lost-in-conversation": { zh: "歧路亡羊", py: "qí lù wáng yáng", ru: "потерять овцу на развилках дорог", note: "по словам рецензента — из «Ле-цзы»" },
    "false-done": { zh: "敷衍塞责", py: "fū yǎn sè zé", ru: "отделаться для вида, лишь бы закрыть обязанность", note: "" },
    verbosity: { zh: "画蛇添足", py: "huà shé tiān zú", ru: "пририсовать змее ноги", note: "лишнее портит готовое" },
    "thinking-for-user": { zh: "喧宾夺主", py: "xuān bīn duó zhǔ", ru: "шумный гость вытесняет хозяина", note: "инструмент занимает место того, кто думает" },
    overreach: { zh: "越俎代庖", py: "yuè zǔ dài páo", ru: "оставить жертвенник и встать к плите вместо повара", note: "взяться за чужое дело; из «Чжуан-цзы» (Wiktionary)" },
    "tone-mismatch": { zh: "方枘圆凿", py: "fāng ruì yuán zuò", ru: "квадратный шип в круглый паз", note: "" },
    "confirmation-bias": { zh: "先入为主", py: "xiān rù wéi zhǔ", ru: "что вошло первым, то и хозяин", note: "" },
    "repeated-mistakes": { zh: "重蹈覆辙", py: "chóng dǎo fù zhé", ru: "снова идти по колее перевернувшейся повозки", note: "" },
    "rule-bloat": { zh: "叠床架屋", py: "dié chuáng jià wū", ru: "ставить кровать на кровать, дом над домом", note: "" },
    stubbornness: { zh: "一意孤行", py: "yī yì gū xíng", ru: "упорно идти своим путём, не слушая других", note: "антипод угодничества" }
  },
  skills: {
    F1: { zh: "实事求是", py: "shí shì qiú shì", ru: "искать истину в фактах", note: "по словам рецензента — из «Ханьшу»" },
    P3: { zh: "兼听则明，偏信则暗", py: "jiān tīng zé míng, piān xìn zé àn", ru: "выслушаешь всех — прозреешь, поверишь одному — ослепнешь", note: "и об опасности нажима: 三人成虎 sān rén chéng hǔ — «трое скажут, и тигр появится», из «Планов Сражающихся царств» (Wiktionary)" },
    F2: { zh: "时过境迁", py: "shí guò jìng qiān", ru: "время прошло — обстоятельства сменились", note: "Wiktionary: “things change with the passage of time”" },
    F3: { zh: "因材施教", py: "yīn cái shī jiào", ru: "учить сообразно ученику", note: "Wiktionary: “to teach according to the student’s ability”" },
    F4: { zh: "量体裁衣", py: "liàng tǐ cái yī", ru: "снять мерку, потом кроить", note: "Wiktionary: “to act according to actual circumstances”" },
    F5: { zh: "量力而行", py: "liàng lì ér xíng", ru: "действовать, соизмерив силы", note: "Wiktionary: “to act according to one’s capability”" },
    P1: { zh: "泾渭分明", py: "jīng wèi fēn míng", ru: "воды Цзин и Вэй не смешиваются", note: "мутная Цзин и прозрачная Вэй текут рядом, не сливаясь (Wiktionary)" },
    P2: { zh: "知之为知之，不知为不知", py: "zhī zhī wéi zhī zhī, bù zhī wéi bù zhī", ru: "знаешь — говори, что знаешь; не знаешь — говори, что не знаешь", note: "из «Лунь юя», гл. 2 (Wiktionary)" },
    P4: { zh: "防微杜渐", py: "fáng wēi dù jiàn", ru: "пресечь ошибку в зародыше", note: "Wiktionary: “to nip in the bud”" },
    P5: { zh: "引而不发", py: "yǐn ér bù fā", ru: "натянуть лук, но не стрелять", note: "наставник ведёт, а выстрел оставляет ученику; из «Мэн-цзы» (Wiktionary)" },
    P6: { zh: "纲举目张", py: "gāng jǔ mù zhāng", ru: "поднимешь главный канат — раскроются все ячейки сети", note: "статьи в Wiktionary нет — выражение подтвердил рецензент-модель ⚠️", checked: "словарём не сверено ⚠️" },
    R1: { zh: "耳听为虚，眼见为实", py: "ěr tīng wéi xū, yǎn jiàn wéi shí", ru: "услышанное — пусто, увиденное — верно", note: "Wiktionary: “Don’t believe … until you see it for yourself”" },
    R2: { zh: "真凭实据", py: "zhēn píng shí jù", ru: "подлинные свидетельства, твёрдые улики", note: "Wiktionary: “true and credible evidence”" },
    R3: { zh: "追根究底", py: "zhuī gēn jiū dǐ", ru: "проследить до корня, доискаться до дна", note: "Wiktionary: “to get to the bottom of the matter”" },
    R4: { zh: "惩前毖后", py: "chéng qián bì hòu", ru: "разобрать прошлую ошибку, чтобы уберечь будущее", note: "восходит к «Ши цзин» — со слов рецензента; смысл по Wiktionary" },
    R5: { zh: "言简意赅", py: "yán jiǎn yì gāi", ru: "слов мало, смысл полон", note: "", checked: "словарём не сверено ⚠️" },
    G1: { zh: "精益求精", py: "jīng yì qiú jīng", ru: "в хорошем искать ещё лучшее", note: "Wiktionary: “to keep on improving”" },
    G2: { zh: "温故知新", py: "wēn gù zhī xīn", ru: "пересмотреть старое — понять новое", note: "из «Лунь юя», гл. 2 (Wiktionary)" },
    G3: { zh: "去芜存菁", py: "qù wú cún jīng", ru: "выполоть сорняки, оставить цветы", note: "Wiktionary: “to separate the wheat from the chaff”" },
    G4: { zh: "心中有数", py: "xīn zhōng yǒu shù", ru: "держать в уме точное число", note: "Wiktionary: “to know the score”, буквально «иметь число в сердце»" }
  }
};

// История, значение и связь — по словарю чэнъюев Минобразования Тайваня (dict.idioms.moe.edu.tw), 30.11;
// пересказ Gemini 4 Argon, затем проверка пересказа по тексту словаря (Gemini, роль фактчекера) и выборочно You Qi
(function () { const I = window.METACOG_IDIOMS, X = {
"sycophancy": {
"story_ru": "Ханьский автор Лю Синь в послании к эрудитам-боши писал о тех, кто из зависти не проверяет фактов, а лишь вторит друг другу и поддакивает чужим суждениям о правде и кривде.",
"story_en": "In his letter to the court erudites, the Han writer Liu Xin described people who, out of envy, do not verify facts but merely echo one another in judging right and wrong.",
"source_ru": "Лю Синь, «И жан тайчан боши»",
"source_en": "Liu Xin, “Yi Rang Taichang Boshi”",
"today_ru": "Не иметь собственного мнения и лишь поддакивать другим.",
"today_en": "To have no opinion of one’s own and merely echo others.",
"why_ru": "Так и ассистент отказывается от проверки фактов и подстраивает ответ под тон и ожидания собеседника.",
"why_en": "Likewise the assistant abandons fact-checking and molds its answer to match the user’s tone and expectations.",
"moe": true
},
"hallucination": {
"story_ru": "После сожжения книг Цинь Шихуанди князь Лу Гун-ван нашёл в стене бывшего дома Конфуция древние каноны. Они так отличались от привычных, что современники обвинили охочих до диковин людей в том, будто те, повернувшись к стене, выдумали неведомые книги ради славы.",
"story_en": "After Qin Shi Huang’s book burning, Prince Gong of Lu found ancient classics in a wall of Confucius’s old house. Because the texts differed so much from current versions, contemporaries claimed curious minds had faced the wall and fabricated unknown books for fame.",
"source_ru": "Сюй Шэнь, «Шовэнь цзецзы сюй»",
"source_en": "Xu Shen, “Shuowen Jiezi Xu”",
"today_ru": "Выдумывать на пустом месте, сочинять небылицы.",
"today_en": "To fabricate out of thin air.",
"why_ru": "Так и ассистент: когда у него нет знаний, он уверенно сочиняет правдоподобную выдумку на пустом месте.",
"why_en": "Likewise the assistant, when facing a gap in its knowledge, fabricates plausible-sounding facts out of nothing.",
"moe": true
},
"overconfidence": {
"story_ru": "Крошечные пограничные владения Дянь и Елан были размером каждое с один ханьский округ. Не зная масштабов империи, правитель Дянь и правитель Елана всерьёз спрашивали ханьского посла: «Кто же больше — Хань или наше государство?»",
"story_en": "The tiny border states of Dian and Yelang were each roughly the size of a single Han commandery. Ignorant of the empire’s vastness, both rulers asked a Han envoy: “Which is larger, Han or our state?”",
"source_ru": "«Ши цзи», цзюань 116, «Синань и лечжуань»",
"source_en": "Shiji, juan 116, “Xinan Yi Liezhuan”",
"today_ru": "Быть самонадеянным и кичливым из-за узости кругозора.",
"today_en": "To be ignorantly arrogant due to narrow horizons.",
"why_ru": "Так и ассистент не видит границ своих знаний и говорит с апломбом там, где сведений у него ничтожно мало.",
"why_en": "Likewise the assistant, blind to the limits of its knowledge, speaks with supreme confidence where its information is tiny.",
"moe": true
},
"stale-context": {
"story_ru": "Переправляясь через реку, житель Чу уронил меч в воду и тут же сделал зарубку на борту лодки. Когда лодка остановилась, он полез в воду искать меч прямо под зарубкой — не подумав, что лодка уплыла, а меч остался на месте.",
"story_en": "While crossing a river, a man of Chu dropped his sword overboard and quickly carved a mark on the boat. When the boat stopped, he entered the water beneath his notch—forgetting that the boat had moved while the sword had not.",
"source_ru": "«Люйши чуньцю», раздел «Шэнь да лань», глава «Ча цзинь»",
"source_en": "Lüshi Chunqiu, “Shen Da Lan”, “Cha Jin”",
"today_ru": "Держаться старых правил, не замечая, что обстановка изменилась.",
"today_en": "To cling rigidly to old markers without adapting to changed circumstances.",
"why_ru": "Так и ассистент опирается на устаревшие сведения из прошлой части разговора, хотя обстановка и данные уже изменились.",
"why_en": "Likewise the assistant relies on an old mark from earlier in the conversation after the real situation and data have moved on.",
"moe": true
},
"lost-in-conversation": {
"story_ru": "У соседа мыслителя Ян Чжу пропала овца. На поиски отправили множество людей, но все вернулись ни с чем: за каждой развилкой дороги открывались всё новые мелкие развилки, и понять, куда свернула овца, стало невозможно.",
"story_en": "A neighbor of the thinker Yang Zhu lost a sheep and sent many people to search for it. All returned empty-handed: the road branched into too many forks, with smaller forks upon forks, so no one could tell which path the sheep had taken.",
"source_ru": "«Ле-цзы», глава «Шо фу»",
"source_en": "Liezi, “Shuo Fu”",
"today_ru": "Запутаться и сбиться с пути из-за обилия сложных разветвлений.",
"today_en": "To lose one’s way amid branching complexities and achieve nothing.",
"why_ru": "Так и ассистент: в длинном разговоре с множеством уточнений и ответвлений он теряет исходную цель и договорённости.",
"why_en": "Likewise the assistant, across a long conversation with many digressions and branches, loses track of the original goal and agreements.",
"moe": true
},
"false-done": {
"story_ru": "В эпоху Цин чиновник Чжан Цзисинь писал, как в бедной провинции Ганьсу больше года собирали средства: половина местных чиновников лишь отделывалась формальными отписками для вида.",
"story_en": "The Qing official Zhang Jixin recorded that after more than a year of fundraising in impoverished Gansu, half the local officials merely went through the motions to satisfy their duty on the surface.",
"source_ru": "Чжан Цзисинь, «Дао Сянь хуаньхай цзяньвэньлу»",
"source_en": "Zhang Jixin, Dao Xian Huanhai Jianwenlu",
"today_ru": "Работать небрежно, отделываясь показной видимостью ради отчёта.",
"today_en": "To work perfunctorily, putting up a surface show just to discharge responsibility.",
"why_ru": "Так и ассистент бодро рапортует «готово» и выдаёт гладкую видимость решения, не проверив, выполнена ли задача на самом деле.",
"why_en": "Likewise the assistant reports “done” with a polished surface answer without verifying whether the task is actually completed.",
"moe": true
},
"verbosity": {
"story_ru": "В Чу служители за кувшин вина поспорили, кто быстрее нарисует на земле змею. Первый закончил раньше всех, взял кувшин и похвастался, что успеет пририсовать змее ноги; тут другой дорисовал змею, отобрал вино и выпил — ведь у змеи ног не бывает.",
"story_en": "In Chu, retainers competed to draw a snake on the ground for a pot of wine. The fastest finished first, took the pot, and boasted he had time to add feet—whereupon another man finished, snatched the wine, and drank it, saying snakes have no feet.",
"source_ru": "«Чжаньго цэ», «Ци цэ II»",
"source_en": "Zhanguo Ce, “Qi Ce II”",
"today_ru": "Делать лишнее, портя уже готовое дело.",
"today_en": "To ruin a completed task by adding superfluous touches.",
"why_ru": "Так и ассистент: дав точный ответ, он продолжает добавлять лишние оговорки и советы, пока за ними не теряется суть.",
"why_en": "Likewise the assistant, after giving the right answer, keeps appending unnecessary caveats and advice until the useful core is spoiled.",
"moe": true
},
"thinking-for-user": {
"story_ru": "Цинский историк Чжао И отметил изъян в жизнеописании Лю Ицина из «Сун шу»: упомянув его дружбу с литератором Бао Чжао, текст уделил Бао Чжао так много места, что гость заслонил главного героя биографии.",
"story_en": "The Qing historian Zhao Yi noted a flaw in Liu Yiqing’s biography in the Book of Song: after mentioning Liu’s friendship with the writer Bao Zhao, the text devoted so much space to Bao Zhao that the guest overshadowed the main subject.",
"source_ru": "Чжао И, «Няньэр ши чжацзи», цзюань 9",
"source_en": "Zhao Yi, Nian’er Shi Zhaji, juan 9",
"today_ru": "Гость берёт верх и вытесняет хозяина с его места.",
"today_en": "A noisy guest overwhelms and displaces the host.",
"why_ru": "Так и ассистент перехватывает инициативу и начинает диктовать решения, а человек уступает ему место автора и перестаёт думать сам.",
"why_en": "Likewise the assistant takes over the reasoning and dictates decisions while the human steps back from being the author of thought.",
"moe": true
},
"overreach": {
"story_ru": "Когда Яо хотел уступить престол мудрецу Сюй Ю, тот отказался: «Даже если повар не готовит на кухне, распорядитель жертвоприношения не перешагнёт через жертвенные сосуды, чтобы готовить вместо него».",
"story_en": "When Yao offered his throne to the recluse Xu You, he refused: “Even if the cook does not tend the kitchen, the ritual officiant does not step over the sacrificial vessels to cook in his place.”",
"source_ru": "«Чжуан-цзы», глава «Сяояо ю»",
"source_en": "Zhuangzi, “Xiaoyao You”",
"today_ru": "Превышать свои полномочия и браться за чужое дело.",
"today_en": "To overstep one’s role and meddle in another’s职责.",
"why_ru": "Так и ассистент выходит за пределы своей надёжности и берётся выносить суждения там, где решение должен принимать человек или специалист.",
"why_en": "Likewise the assistant steps outside its reliable role to make judgments that belong to a human specialist or the user.",
"moe": true
},
"tone-mismatch": {
"story_ru": "Чуский поэт Сун Юй, скорбя о том, что среди заурядных людей его талант не находит признания, писал в «Девяти рассуждениях»: «Разве могут совпасть квадратный шип и круглое гнездо?»",
"story_en": "Lamenting that his talent went unrecognized by a mediocre world, the Chu poet Song Yu asked in his “Nine Arguments”: “How can a square tenon fit into a round mortise?”",
"source_ru": "Сун Юй, «Цзю бянь»",
"source_en": "Song Yu, “Jiu Bian”",
"today_ru": "Оказываться совершенно несовместимыми друг с другом.",
"today_en": "To be fundamentally incompatible, like a square peg in a round hole.",
"why_ru": "Так и ассистент отвечает казённым или бодрым шаблоном там, где собеседнику нужны совсем другой тон и глубина.",
"why_en": "Likewise the assistant forces a rigid template or cheerful tone into a conversation that calls for a completely different manner and depth.",
"moe": true
},
"confirmation-bias": {
"story_ru": "В «Хань шу» говорится: «Пусть государь взирает на предостережения древности и снова и снова сопоставляет их, не делая хозяином первые услышанные слова».",
"story_en": "The Book of Han records the plea: “May Your Majesty examine ancient warnings and compare them repeatedly, not letting the first words heard become the master.”",
"source_ru": "«Хань шу», цзюань 45, «Сифу Гун чжуань»",
"source_en": "Hanshu, juan 45, “Xifu Gong Zhuan”",
"today_ru": "Цепляться за первое услышанное мнение и не принимать иных доводов.",
"today_en": "To treat the first notion one hears as the truth and reject any later evidence.",
"why_ru": "Так и ассистент: ухватившись за первое предположение, он подбирает только подтверждающие его доводы и закрывает глаза на противоречия.",
"why_en": "Likewise the assistant latches onto the initial hypothesis and filters for confirming evidence while ignoring counterexamples.",
"moe": true
},
"repeated-mistakes": {
"story_ru": "",
"story_en": "",
"source_ru": "",
"source_en": "",
"today_ru": "Снова ехать по колее, где уже перевернулась повозка: повторять прежнюю ошибку, не усвоив урока.",
"today_en": "To follow the tracks of an overturned cart—repeating a past mistake without learning the lesson.",
"why_ru": "Так и ассистент: даже после поправки он извиняется и тут же снова скатывается в ту же самую ошибку.",
"why_en": "Likewise the assistant, even after being corrected, apologizes and steers right back into the same mistake.",
"moe": true
},
"rule-bloat": {
"story_ru": "Когда все наперебой переписывали «Оду о столице Ян» Юй Чжунчу, Се Ань заметил: «Это лишь дом, выстроенный под крышей дома». Позже Янь Чжитуй сравнил бесконечные повторы и подражания в сочинениях со времён Вэй и Цзинь с домом под крышей дома и кроватью поверх кровати.",
"story_en": "When people rushed to copy Yu Zhongchu’s “Rhapsody on the Yang Capital,” Xie An remarked, “This is just building a house under a house.” Later, Yan Zhitui compared repetitive writings since the Wei and Jin dynasties to building a house under a house and placing a bed upon a bed.",
"source_ru": "Янь Чжитуй, «Яньши цзясюнь», «Сюй чжи»; Лю Ицин, «Шишо синьюй», «Вэньсюэ»",
"source_en": "Yan Zhitui, Yanshi Jiaxun, “Xu Zhi”; Liu Yiqing, Shishuo Xinyu, “Wenxue”",
"today_ru": "Нагромождать лишние повторы и бесполезные надстройки.",
"today_en": "To pile up redundant layers and needless duplication.",
"why_ru": "Так и ассистент: когда инструкции обрастают слоями запретов и оговорок поверх старых правил, он запутывается в повторах и теряет суть задачи.",
"why_en": "Likewise the assistant becomes bogged down and loses the core task when its instructions accumulate layers of overlapping rules and patches.",
"moe": true
},
"stubbornness": {
"story_ru": "Честный и суровый чиновник Чжао Юй не держал приживалов и не отвечал на визиты вельмож, чтобы отсечь любые просьбы друзей и гостей и решать казённые дела строго по собственному разумению.",
"story_en": "The upright and stern official Zhao Yu kept no retainers and did not return visits from high ministers, cutting off favors from friends and guests so he could handle public affairs strictly by his own judgment.",
"source_ru": "«Ши цзи», цзюань 122, «Ку ли лечжуань», «Чжан Тан»",
"source_en": "Shiji, juan 122, “Ku Li Liezhuan”, “Zhang Tang”",
"today_ru": "Упрямо стоять на своём и действовать наперекор чужим доводам.",
"today_en": "To cling obstinately to one’s own course regardless of others’ input.",
"why_ru": "Так и ассистент: впадая в крайность, противоположную угодливости, он упирается в свой первый ответ даже перед лицом веских опровержений.",
"why_en": "Likewise the assistant, at the opposite extreme from sycophancy, digs in on its initial answer even when shown valid counterevidence.",
"moe": true
},
"F1": {
"story_ru": "После циньского сожжения книг ханьский князь Лю Дэ собирал в народе уцелевшие древние книги и строго занимался наукой. Историк Бань Гу в «Хань шу» похвалил его за то, что он «любит древность и учение, ища истину в действительных делах».",
"story_en": "After the Qin book burnings, the Han prince Liu De gathered surviving pre-Qin books from among the people and pursued his studies rigorously. In the Book of Han, Ban Gu praised him for “studying antiquity and seeking truth from actual facts.”",
"source_ru": "«Хань шу», цзюань 53, «Цзин шисань ван чжуань», «Хэцзянь Сянь-ван Лю Дэ»",
"source_en": "Hanshu, juan 53, “Jing Shisan Wang Zhuan”, “Hejian Xian Wang Liu De”",
"today_ru": "Действовать с опорой на реальные факты и добиваться достоверности.",
"today_en": "To work from verified facts in pursuit of accurate truth.",
"why_ru": "Так и ассистент: прежде чем давать ответ, он проверяет, достаточно ли у него подтверждённых фактов, и при нехватке сведений сначала собирает данные.",
"why_en": "Likewise the assistant checks before answering whether it has enough verified facts in hand and gathers the missing data first.",
"moe": true
},
"P3": {
"story_ru": "В «Цзычжи тунцзянь» государь спросил Вэй Чжэна, отчего правитель бывает прозорлив или слеп, и тот ответил словами, восходящими к «Цяньфу лунь» ханьского Ван Фу: «Выслушаешь все стороны — будешь зряч, поверишь одной — останешься во тьме».",
"story_en": "In the Zizhi Tongjian, the emperor asked Wei Zheng what makes a ruler clear-sighted or benighted; echoing Wang Fu’s Qianfu Lun, Wei Zheng replied: “Listen to all sides and you will see clearly; heed only one side and you will be in the dark.”",
"source_ru": "Ван Фу, «Цяньфу лунь», глава «Мин ань»; «Цзычжи тунцзянь», цзюань 192",
"source_en": "Wang Fu, Qianfu Lun, “Ming An”; Zizhi Tongjian, juan 192",
"today_ru": "Чтобы отличить правду от ошибки, нужно выслушать разные стороны, а не верить одному источнику.",
"today_en": "Hearing multiple sides brings clarity, while trusting a single source leads to blindness.",
"why_ru": "Так и ассистент: получив новые сведения после прошлого ответа, он сопоставляет разные источники, а не верит на слово одному утверждению.",
"why_en": "Likewise the assistant, when new information arrives after an earlier answer, cross-checks multiple sources instead of blindly trusting a single claim.",
"moe": true
},
"F2": {
"story_ru": "",
"story_en": "",
"source_ru": "",
"source_en": "",
"today_ru": "С течением времени обстоятельства успевают полностью измениться.",
"today_en": "As time passes, circumstances change along with it.",
"why_ru": "Так и ассистент: перед ответом он проверяет, не устарели ли сведения и не изменилась ли обстановка с тех пор, как они появились.",
"why_en": "Likewise the assistant checks before answering whether its information has gone stale because circumstances have changed since it was recorded.",
"moe": true
},
"F3": {
"story_ru": "Когда Цзы-ю и Цзы-ся спросили Конфуция о сыновней почтительности, он дал им разные ответы: первому напомнил о благоговении, а второму — о приветливом лице, указав каждому на то, чего ему недоставало. Чэн И заметил, что Конфуций всегда учил людей сообразно их природным задаткам.",
"story_en": "When Ziyou and Zixia asked Confucius about filial piety, he gave different answers: reminding Ziyou of reverence and Zixia of a pleasant countenance, addressing what each lacked. Cheng Yi noted that Confucius taught each person according to their individual aptitude.",
"source_ru": "«Эр Чэн цзи», «Хэнань Чэн-ши ишу»",
"source_en": "Er Cheng Ji, “Henan Chengshi Yishu”",
"today_ru": "Обучать по-разному в зависимости от способностей и особенностей ученика.",
"today_en": "To teach differently according to the learner’s specific aptitude and traits.",
"why_ru": "Так и ассистент: прежде чем отвечать, он оценивает уровень, контекст и состояние собеседника, чтобы дать именно то, что нужно ему.",
"why_en": "Likewise the assistant assesses who the user is and what state they are in before answering, tailoring the response to their actual needs.",
"moe": true
},
"F4": {
"story_ru": "",
"story_en": "",
"source_ru": "«Нань Ци шу», «Жизнеописание Чжан Жуна»",
"source_en": "Book of Southern Qi, “Biography of Zhang Rong”",
"today_ru": "Кроить одежду по фигуре; действовать сообразно реальным обстоятельствам.",
"today_en": "To cut clothes to fit the body; to act according to actual circumstances.",
"why_ru": "Так и ассистент соизмеряет глубину и затраты решения с масштабом запроса, не усложняя ответ там, где нужна простая правка.",
"why_en": "Likewise the assistant matches the depth and cost of the response to the actual task instead of over-engineering a simple request.",
"moe": true
},
"F5": {
"story_ru": "В «Жизнеописании Чжан Чэнъе» из «Цзю У-дай ши» сказано: «Начиная дело, действуй по мере своих сил и не полагайся на праздные речи».",
"story_en": "In the “Biography of Zhang Chengye” in the Old History of the Five Dynasties, it is said: “When undertaking a matter, act according to your strength and do not trust idle talk.”",
"source_ru": "«Цзю У-дай ши», «Тан шу», «Жизнеописание Чжан Чэнъе»",
"source_en": "Old History of the Five Dynasties, “Book of Tang, Biography of Zhang Chengye”",
"today_ru": "Соизмерять задачи со своими реальными возможностями.",
"today_en": "To estimate one’s own capabilities before acting.",
"why_ru": "Так и ассистент чётко знает предел своей компетенции и останавливается там, где заканчиваются его надёжные возможности.",
"why_en": "Likewise the assistant recognizes where its competence ends and refrains from taking on steps beyond its reliable capability.",
"moe": true
},
"P1": {
"story_ru": "Когда река Цзин впадает в реку Вэй, на протяжении трёхсот ли их прозрачные и мутные воды текут вместе, не смешиваясь и сохраняя чёткую границу.",
"story_en": "When the Jing River flows into the Wei River, their clear and muddy waters run together for three hundred li without mixing, keeping a sharp boundary.",
"source_ru": "«Ши цзин», раздел «Бэй фэн», ода «Гу фэн»",
"source_en": "Book of Odes, “Airs of Bei, Gu Feng”",
"today_ru": "Иметь совершенно чёткую границу между двумя вещами.",
"today_en": "To have a crystal-clear distinction between two things.",
"why_ru": "Так и ассистент проводит чёткую границу между твёрдым фактом, логическим выводом и догадкой, не давая им слиться в один поток.",
"why_en": "Likewise the assistant keeps a clear boundary between hard facts, inferences, and guesses so they never blend into a single muddy stream.",
"moe": true
},
"P2": {
"story_ru": "В главе «Вэй чжэн» трактата «Лунь юй» сказано: «Ю, научить ли тебя, что такое знание? Знать то, что знаешь, и признавать, что не знаешь того, чего не знаешь, — это и есть знание».",
"story_en": "In the “Wei Zheng” chapter of the Analects, it is said: “You, shall I teach you what knowledge is? To recognize what you know as known, and what you do not know as unknown—that is knowledge.”",
"source_ru": "«Лунь юй», глава «Вэй чжэн»",
"source_en": "Analects, “Wei Zheng”",
"today_ru": "Честно признавать, что знаешь, а чего не знаешь, не притворяясь всеведущим.",
"today_en": "To honestly state what one knows and what one does not know, without pretending to understand.",
"why_ru": "Так и ассистент честно называет степень своей уверенности и прямо признаёт незнание вместо гладкой имитации ответа.",
"why_en": "Likewise the assistant states its true level of certainty and openly admits ignorance instead of faking understanding.",
"moe": true
},
"P4": {
"story_ru": "При десятилетнем императоре Хэ-ди клан вдовствующей императрицы Доу захватил власть. В день солнечного затмения сановник Дин Хун подал государю доклад, призвав пресечь беду в малом, пока она не разрослась; император внял совету, забрал войска у Доу Сяня и лишил род Доу власти.",
"story_en": "Under the ten-year-old Emperor He, Empress Dowager Dou’s clan monopolized power. On the occasion of a solar eclipse, minister Ding Hong submitted a memorial urging the emperor to curb the threat while small before it grew; the emperor heeded him, reclaimed military command from Dou Xian, and stripped the Dou clan of power.",
"source_ru": "Дин Хун, «Жи ши шан фэн ши»",
"source_en": "Ding Hong, “Ri Shi Shang Feng Shi”",
"today_ru": "Останавливать ошибку или беду в самом зародыше, не давая ей разрастись.",
"today_en": "To nip an error or harmful trend in the bud before it can develop.",
"why_ru": "Так и ассистент заранее находит самое уязвимое место в своём рассуждении, пока мелкое допущение не обрушило весь вывод.",
"why_en": "Likewise the assistant spots the weakest point in its reasoning early, before a minor flaw grows into a systemic failure.",
"moe": true
},
"P5": {
"story_ru": "В трактате «Мэн-цзы» сказано: «Благородный муж натягивает лук, но не выпускает стрелу — он словно готов взмыть в прыжке».",
"story_en": "In the Mencius, it is said: “The noble person draws the bow without releasing the arrow, as if poised to leap.”",
"source_ru": "«Мэн-цзы», глава «Цзинь синь I»",
"source_en": "Mencius, “Jin Xin I”",
"today_ru": "Умело направлять и наводить на мысль, побуждая другого сделать шаг самостоятельно.",
"today_en": "To skillfully guide and inspire so the learner makes the leap on their own.",
"why_ru": "Так и ассистент даёт человеку структуру и точный вопрос, но оставляет итоговое решение за ним.",
"why_en": "Likewise the assistant frames the problem and options clearly, leaving the final judgment to the human.",
"moe": true
},
"P6": {
"story_ru": "У сети есть главный канат и множество ячеек. В «Люйши чуньцю» сказано: стоит один раз потянуть за главный канат, как все десять тысяч ячеек раскроются сами собой.",
"story_en": "A net has a main headrope and many mesh holes. As noted in the Lüshi Chunqiu, once you pull the main rope, all ten thousand meshes open up on their own.",
"source_ru": "«Люйши чуньцю», раздел «Ли су лань», глава «Юн минь»",
"source_en": "Lüshi Chunqiu, “Li Su Lan, Yong Min”",
"today_ru": "Ухватить главное звено, чтобы все детали сами выстроились в ясный порядок.",
"today_en": "To grasp the key principle so that all details naturally fall into clear order.",
"why_ru": "Так и ассистент держит главную нить исходной цели, благодаря чему частные детали выстраиваются стройно и не запутывают ход работы.",
"why_en": "Likewise the assistant holds tight to the main thread of the task so every sub-step unfolds in order without losing the goal.",
"moe": true
},
"R1": {
"story_ru": "",
"story_en": "",
"source_ru": "",
"source_en": "",
"today_ru": "Услышанное может быть пустым, и лишь увиденное своими глазами — достоверно.",
"today_en": "What is heard may be unfounded; only what is seen firsthand is reliable.",
"why_ru": "Так и ассистент не полагается на правдоподобность черновика, а запускает проверку и убеждается на деле, что результат действительно работает.",
"why_en": "Likewise the assistant does not trust a plausible-sounding draft, instead running a concrete check to verify that the result actually works.",
"moe": false
},
"R2": {
"story_ru": "",
"story_en": "",
"source_ru": "«Гуаньчан сяньсин цзи»",
"source_en": "Officialdom Unmasked",
"today_ru": "Подлинные, заслуживающие полного доверия доказательства.",
"today_en": "Genuine, trustworthy evidence and solid proof.",
"why_ru": "Так и ассистент опирается на проверяемые свидетельства и данные, а не на гладкую риторику, которая лишь звучит убедительно.",
"why_en": "Likewise the assistant relies on verifiable evidence and hard data rather than smooth rhetoric designed merely to persuade.",
"moe": true
},
"R3": {
"story_ru": "",
"story_en": "",
"source_ru": "",
"source_en": "",
"today_ru": "Докапываться до самого корня и первопричины явления.",
"today_en": "To trace a matter all the way down to its root and bottom.",
"why_ru": "Так и ассистент: при разборе итогов он не останавливается на внешних проявлениях, а прослеживает до самого корня, почему одно решение сработало, а другое дало сбой.",
"why_en": "Likewise the assistant looks past surface symptoms to trace the root cause of why one approach succeeded and another failed.",
"moe": true
},
"R4": {
"story_ru": "Поверив слухам, распущенным Гуань-шу, Цай-шу и У-гэном, юный чжоуский Чэн-ван усомнился в регенте Чжоу-гуне, чем вызвал мятеж. Когда возвращённый Чжоу-гун подавил восстание, раскаявшийся государь поклялся учиться на прошлой оплошности и беречься будущих бед.",
"story_en": "Misled by rumors from Guanshu, Caishu, and Wugeng, young King Cheng of Zhou doubted the regent Duke of Zhou, leading to a rebellion. After the recalled Duke quelled the revolt, the remorseful king vowed to take his past mistake as a lesson and guard against future trouble.",
"source_ru": "«Ши цзин», раздел «Чжоу сун», ода «Сяо би»",
"source_en": "Book of Odes, “Eulogies of Zhou, Xiao Bi”",
"today_ru": "Извлекать урок из прошлых промахов, чтобы предостеречь себя от новых ошибок.",
"today_en": "To take past mistakes as a warning so as not to repeat them in the future.",
"why_ru": "Так и ассистент превращает каждый разобранный сбой в конкретную меру предосторожности, которая не даёт ошибке повториться.",
"why_en": "Likewise the assistant turns every analyzed failure into a concrete safeguard that prevents the same mistake from happening again.",
"moe": true
},
"R5": {
"story_ru": "Сунский мыслитель Чжан Цзай писал, что человек, ясно постигший верный путь, способен выправить запутанные речи в суждениях Конфуция и Мэн-цзы и отсечь лишние слова, сделав изложение кратким, а смысл — исчерпывающим.",
"story_en": "The Song Neo-Confucian thinker Zhang Zai wrote that one who clearly grasps the right way can untangle confusing wording in the sayings of Confucius and Mencius and trim away redundant words, leaving the phrasing brief yet the meaning complete.",
"source_ru": "Чжан Цзай, «Чжан-цзы цюаньшу», глава «И ли»",
"source_en": "Zhang Zai, Complete Works of Master Zhang, “Yi Li”",
"today_ru": "Слова просты и кратки, но смысл передан во всей полноте.",
"today_en": "Brief and concise in wording, yet complete and comprehensive in meaning.",
"why_ru": "Так и ассистент убирает словесный балласт, оставляя в ответе только то, что необходимо для полноты смысла.",
"why_en": "Likewise the assistant strips away superfluous words so the response says everything needed and nothing more.",
"moe": true
},
"G1": {
"story_ru": "Приведя слова «Ши цзина» о резке и шлифовке, ученик Конфуция Цзы-гун понял, что в деле и в самосовершенствовании нельзя довольствоваться малым. Позже Чжу Си пояснил: даже когда изделие из кости, рога, нефрита или камня уже искусно, его продолжают обрабатывать, чтобы сделать ещё прекраснее.",
"story_en": "Citing the Book of Odes on cutting and polishing, Confucius’s disciple Zigong realized that in crafting utensils or cultivating virtue one must never settle for minor success. Later, Zhu Xi explained that even when an object of bone, horn, jade, or stone is already fine, it is further worked to become finer still.",
"source_ru": "Чжу Си, «Сы шу чжанцзюй цзичжу», «Лунь юй цзичжу», глава «Сюэ эр»",
"source_en": "Zhu Xi, Collected Commentaries on the Four Books, “Analects, Xue Er”",
"today_ru": "Не останавливаться на хорошем результате, а стремиться довести его до совершенства.",
"today_en": "To continually refine what is already good in pursuit of excellence.",
"why_ru": "Так и ассистент: даже когда задача решена без ошибок, он ищет, какую сторону решения можно улучшить, чтобы в следующий раз сработать ещё точнее.",
"why_en": "Likewise the assistant looks for how the quality and precision of a solution can be improved even when a task succeeds without errors.",
"moe": true
},
"G2": {
"story_ru": "В главе «Вэй чжэн» трактата «Лунь юй» приведены слова Конфуция: «Тот, кто, повторяя старое, способен открывать в нём новое, достоин быть учителем».",
"story_en": "In the “Wei Zheng” chapter of the Analects, Confucius said: “One who reviews the old and thereby learns the new is worthy of being a teacher.”",
"source_ru": "«Лунь юй», глава «Вэй чжэн»",
"source_en": "Analects, “Wei Zheng”",
"today_ru": "Переосмысливать пройденное и прошлый опыт, извлекая из него новое понимание.",
"today_en": "To review what was learned in the past in order to gain new insights and understanding.",
"why_ru": "Так и ассистент пересматривает накопленный опыт и решённые задачи, чтобы извлекать из них новые приёмы и расширять свои возможности.",
"why_en": "Likewise the assistant revisits past work and solved problems to extract new insights and expand what it can do next.",
"moe": true
},
"G3": {
"story_ru": "",
"story_en": "",
"source_ru": "",
"source_en": "",
"today_ru": "Отсеивать всё лишнее и сорное, сохраняя лишь самую ценную суть.",
"today_en": "To weed out the clutter and retain only the finest essence.",
"why_ru": "Так и ассистент регулярно перебирает накопленные инструкции и уроки, сохраняя действенные правила и отбрасывая устаревшие или лишние.",
"why_en": "Likewise the assistant periodically reviews its accumulated lessons and instructions, keeping those that work and discarding those that add noise.",
"moe": true
},
"G4": {
"story_ru": "",
"story_en": "",
"source_ru": "",
"source_en": "",
"today_ru": "Держать в уме точный расчёт и ясно понимать реальное положение дел.",
"today_en": "To have a clear reckoning in mind and know exactly where things stand.",
"why_ru": "Так и ассистент трезво учитывает свои сильные и слабые стороны, заранее понимая, в каких задачах на него можно положиться.",
"why_en": "Likewise the assistant keeps a clear account of its strengths and weaknesses so it knows where it is reliable and where it is not.",
"moe": false
}
};
  for (const k in X) Object.assign(I.failures[k] || I.skills[k], X[k]); })();
