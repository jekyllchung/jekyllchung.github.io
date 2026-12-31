// Coordinates in the portrait (percent), followed by the label position in the map.
const areas = [
 {id:'mind',icon:'Brain',point:[45,5.9],label:[18,10],name:['知識','Mind'],title:['知識版圖','Fields of inquiry'],body:['AI 怎麼操作電腦？一顆晶片又是怎麼運算的？沿著這些問題，可以從軟體一路走到材料。','How does AI use a computer? How does a chip compute? One question leads from software to hardware and on to materials.']},
 {id:'eye',icon:'Eye',point:[54,6.8],label:[82,6],name:['觀察','Observe'],title:['觀察與洞察','Observations'],body:['看著 AI 在螢幕上一步步移動滑鼠，我想到一個問題。人類花了幾十年讓電腦更容易操作，AI 也要走同一條路嗎？','Watching AI move a cursor made me wonder. We spent decades making computers easier for people to use. Does AI need the same interface?'],refs:[3,0],intro:[0],more:{ref:3,text:['年底換成看股市。我手上那檔股票，像一顆困在牆裡的球，越撞越急。有了比喻還不夠，得拿數據來對一對。','Late in the year I turned to the stock market. One stock I held moved like a ball trapped between closing walls. A metaphor is only a start, so I checked it against the data.']}},
 {id:'voice',icon:'MessagesSquare',point:[57,10.1],label:[88,21],name:['溝通','Voice'],title:['溝通與表達','Communication'],body:['要怎麼向沒寫過程式的人解釋平行運算？我選了一桌滿漢全席，讓主廚、鍋子、菜單和冰箱各自扮演一個角色。','How do you explain parallel computing to someone who has never written code? I started with a banquet, a chef, some pans, a recipe book and a fridge.'],refs:[1]},
 {id:'heart',icon:'Heart',point:[54.5,25.8],label:[16,30],name:['信念','Values'],title:['在意的事','What matters'],body:['「探索科技的邊界，也探索人生的可能。」','“Exploring the frontiers of technology and the possibilities of life.”'],note:['這句話寫在 Jekyll Research 首頁，也把這張地圖的兩端連了起來。一端是研究，一端是日常。','The line on the Jekyll Research homepage connects the two ends of this map, research and everyday life.'],refs:[5]},
 {id:'body',icon:'Activity',point:[50,41.6],label:[84,44],name:['體能','Fitness'],title:['運動與身體','Movement and fitness'],body:['我原本是不運動的上班族，坐一整天，每天腰酸背痛。連續運動兩年，身體到底變了多少？我把四種身體數字攤開來，看看每一種能相信到什麼程度。','I used to sit at a desk all day and never exercised. My back ached every day. After two years of steady training, what has changed? I looked at four body measurements and how far each can be trusted.'],refs:[4]},
 {id:'hands',icon:'Hand',point:[31,52.5],label:[13,56],name:['實作','Create'],title:['動手做的事','Making things'],body:['把廚房的比喻做成 64 秒動畫，讓畫面裡的鍋子一起動起來。從主廚分配工作，到冰箱供應食材，每一幕都對應一個運算概念。','Turning the kitchen analogy into a 64-second animation meant making each scene explain one part of computing, from assigning tasks to moving data.'],refs:[2,1],intro:[1],more:{ref:2,text:['專案一多，我又把晶圓廠的九點晨會搬回來，請 AI 做了一張儀表板，替我整理各個專案的進度。','As my projects multiplied, I brought back the wafer fab’s morning meeting. This time AI built me a dashboard that gathers the progress of every project.']}},
 {id:'world',icon:'Earth',point:[56.5,75],label:[81,77],name:['足跡','Places'],title:['世界足跡','Places and stories'],body:['每個地方都可以留下一段故事。','Every place can hold a story.']}
];
const readings=[
 {key:'ai-operates-computers',date:'2026.12.17',short:['AI 操作電腦','AI agents'],title:['當 AI 開始使用電腦，鍵盤與滑鼠還重要嗎？','When AI Operates Computers, Do We Still Need Keyboards and Mice?']},
 {key:'cpu-gpu-kitchen',date:'2026.12.18',short:['CPU 與 GPU','CPU & GPU'],title:['CPU 是主廚，GPU 是萬鍋廚房','CPU: The Head Chef. GPU: The Thousand-Stove Kitchen.']},
 {key:'ai-coordinator',date:'2026.12.22',area:'hands',short:['AI 大總管','AI coordinator'],title:['當眾多AI Agents開始工作，需要一個Coordinator儀表板來管理','How I Use a Coordinator Dashboard to Manage Multiple AI Agents']},
 {key:'ai-turbulence-taiwan-stocks',date:'2026.12.30',area:'eye',short:['AI 亂流與台股','AI & Taiwan stocks'],title:['2026年末 AI亂流與台灣股市震盪分析','AI Turbulence and Taiwan’s Stock Market Swings in Late 2026']},
 {key:'body-as-a-factory',date:'2026.12.31',area:'body',short:['身體工廠','Body as a factory'],title:['身體是一座工廠，血液循環是它的公路','The Body Is a Factory, and Circulation Is Its Highway']},
 {key:'2026-year-in-review',date:'2026.12.31',area:'heart',short:['2026 年度回顧','2026 in review'],title:['2026，我和 AI 都走出了對話框','2026: AI and I Both Stepped Out of the Chat Box']}
];
const fields=[
 {icon:'BrainCircuit',name:['人工智慧','AI'],refs:[5,2,1,0]},
 {icon:'Cpu',name:['半導體','Chips'],refs:[1]},
 {icon:'Atom',name:['量子科技','Quantum'],refs:[],note:['如果能控制材料每一層的排列，電子的行為會怎麼改變？','How might changing the stacking order of a material affect its electrons?']}
];
