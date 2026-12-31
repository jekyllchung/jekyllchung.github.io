// Coordinates in the portrait (percent), followed by the label position in the map.
// lead + body introduce the person on their own; facts are short figures; refs list related essays.
const areas = [
 {id:'mind',icon:'Brain',point:[45,5.9],label:[18,10],name:['知識','Mind'],title:['知識版圖','Fields of inquiry'],lead:['從材料出發，一路走到 AI。','From materials all the way to AI.'],body:['我是做半導體研究出身的，後來進了產業，現在每天和 AI 一起工作。點下面三個領域，看看我在做什麼。','I trained as a semiconductor researcher, moved into industry, and now work with AI every day. Select a field to see what I do in it.']},
 {id:'eye',icon:'Eye',point:[54,6.8],label:[82,6],name:['觀察','Observe'],title:['觀察與洞察','Observations'],lead:['先找一個比喻，再拿數據來檢驗它。','Find a metaphor, then test it with data.'],body:['看 AI 一步步移動滑鼠，我會想，它為什麼要學人類的方法？看一檔股票上下震盪，我覺得它像一顆困在牆裡的球，接著就去算，牆是不是真的越來越窄。我是做研究出身的，有了比喻，下一步是想辦法檢驗它。','When I watch AI move a cursor, I ask why it should work the way people do. When a stock swings up and down, I picture a ball trapped between walls, then calculate whether the walls are really closing in. That is my research training. A metaphor is where the checking begins.'],refs:[3,0]},
 {id:'voice',icon:'MessagesSquare',point:[57,10.1],label:[88,21],name:['溝通','Voice'],title:['溝通與表達','Communication'],lead:['再難的題目，也要講到沒學過的人聽得懂。','Hard ideas should make sense to newcomers.'],body:['我用一桌滿漢全席解釋 CPU 和 GPU，用工廠和公路解釋身體。2025 年，我規定自己參加活動每場都要舉手發言。一年後，我已經常常站在台上了。','I explain CPUs and GPUs with a banquet, and the body with a factory and its highways. In 2025 I made myself raise a hand at every event I attended. A year later, I was often the one on stage.'],facts:[['123',['場演講與課程','talks and courses']],['20',['次站上台主講','times as speaker']]],factNote:['2026 年','In 2026'],refs:[1]},
 {id:'heart',icon:'Heart',point:[54.5,25.8],label:[16,30],name:['信念','Values'],title:['在意的事','What matters'],lead:['「探索科技的邊界，也探索人生的可能。」','“Exploring the frontiers of technology and the possibilities of life.”'],body:['2024 年底，我待的公司解散了。之後兩年，我到處聽演講、和 AI 一起做事，慢慢把自己打開。AI 可以幫我跑得更快，往哪裡跑，還是我說了算。答案可以請 AI 幫忙找，問題還是要自己開口問。','In late 2024 the company I worked for closed. I spent the next two years going to talks, working with AI and opening myself up. AI can help me run faster, but I decide where to go. It can help find answers, but I still have to ask the questions.'],refs:[5]},
 {id:'body',icon:'Activity',point:[50,41.6],label:[84,44],name:['體能','Fitness'],title:['運動與身體','Movement and fitness'],lead:['從每天腰酸背痛，到一年運動 388 次。','From daily back pain to 388 workouts a year.'],body:['我原本是坐一整天的上班族，不運動。連續運動兩年，體重只少 1 公斤，身體卻換了一副。我常上踏板、飛輪和瑜珈課，2027 年想把重訓補回來。','I used to sit at a desk all day and never exercised. After two years of steady training I weigh only 1 kg less, but my body composition has changed. You will often find me in step, cycling and yoga classes. In 2027 I want to get back to lifting.'],facts:[['363',['小時運動','hours of exercise']],['247',['萬步','× 10,000 steps']]],factNote:['2026 年，算到 12 月 25 日','2026, through December 25'],refs:[4]},
 {id:'hands',icon:'Hand',point:[31,52.5],label:[13,56],name:['實作','Create'],title:['動手做的事','Making things'],lead:['想到了，就先做一個出來看看。','If I can picture it, I build a first version.'],body:['我不是軟體工程師，但我可以把想要的東西說清楚，和 AI 一起把它做出來。我做過 64 秒的廚房動畫、族譜網站和健康儀表板，也研究提琴的音色。專案一多，又做了一位大總管「阿福」，替我整理各案的進度。','I am not a software engineer, but I can describe what I want and build it with AI. So far that includes a 64-second kitchen animation, a family history site and a health dashboard, and I also study what shapes a violin’s sound. When the projects piled up, I made a coordinator called A-Fu to keep track of them.'],facts:[['15',['個和 AI 一起做的專案','projects built with AI']],['3',['個上線的網站','websites launched']]],factNote:['2026 年','In 2026'],refs:[2,1]},
 {id:'world',icon:'Earth',point:[56.5,75],label:[81,77],name:['足跡','Places'],title:['世界足跡','Places and stories'],lead:['研究帶我出國，演講帶我走進人群。','Research took me abroad. Speaking brought me closer to people.'],body:['點地圖上的標記，看看我在那裡做了什麼。','Select a pin to see what I did there.']}
];
const places=[
 {id:'cleveland',lat:41.5,lon:-81.7,title:['克里夫蘭','Cleveland'],note:['讀博士班時，到美國做交換研究。','Exchange research in the US during my PhD.']},
 {id:'boston',lat:42.4,lon:-71.1,title:['波士頓','Boston'],note:['以交換學者的身分，再到美國做研究。','Back in the US as a visiting scholar.']},
 {id:'valley',lat:37.4,lon:-122.1,title:['矽谷','Silicon Valley'],note:['從研究室走出來，學習怎麼把技術變成生意。','Out of the lab, learning how technology becomes a business.']},
 {id:'benelux',lat:50.9,lon:4.7,title:['荷蘭與比利時','The Netherlands and Belgium'],note:['2017 年跟著台灣商貿團，到荷蘭、比利時和 IMEC 進行創業商貿活動。','With a Taiwanese trade mission in 2017, for startup and business meetings, including at IMEC.']},
 {id:'fgs',lat:22.8,lon:120.4,title:['佛光山','Fo Guang Shan'],note:['2026 年 5 月主講 AI，把生成式 AI 和唯識學放在一起談。','A talk on AI in May 2026, pairing generative AI with Yogacara Buddhist thought.']}
];
// The timeline lists major life events only; essays stay in the areas' refs.
// area (with an optional field index or place id) is where a click takes the reader.
const moments=[
 {key:'phd',date:'2008',area:'mind',field:1,title:['取得電機博士，研究薄膜與聲波元件','PhD in electrical engineering, on thin films and acoustic devices']},
 {key:'benelux',date:'2017',area:'world',place:'benelux',title:['隨台灣商貿團到荷蘭、比利時','Joined a Taiwanese trade mission to the Netherlands and Belgium']},
 {key:'industry',date:'2018',area:'mind',field:1,title:['從研究室走進半導體產業','Moved from the lab into the semiconductor industry']},
 {key:'production',date:'2019',area:'mind',field:1,title:['帶領事業團隊，把產品做到量產','Led a business team and took products into mass production']},
 {key:'restart',date:'2024.11',area:'heart',title:['公司解散，重新出發','My company closed, and I started over']},
 {key:'with-ai',date:'2026.12',area:'hands',title:['和 AI 一起做了 15 個專案，三個網站上線','Fifteen projects built with AI, three websites launched']}
];
const readings=[
 {key:'ai-operates-computers',date:'2026.12.17',title:['當 AI 開始使用電腦，鍵盤與滑鼠還重要嗎？','When AI Operates Computers, Do We Still Need Keyboards and Mice?']},
 {key:'cpu-gpu-kitchen',date:'2026.12.18',title:['CPU 是主廚，GPU 是萬鍋廚房','CPU: The Head Chef. GPU: The Thousand-Stove Kitchen.']},
 {key:'ai-coordinator',date:'2026.12.22',title:['當眾多AI Agents開始工作，需要一個Coordinator儀表板來管理','How I Use a Coordinator Dashboard to Manage Multiple AI Agents']},
 {key:'ai-turbulence-taiwan-stocks',date:'2026.12.30',title:['2026年末 AI亂流與台灣股市震盪分析','AI Turbulence and Taiwan’s Stock Market Swings in Late 2026']},
 {key:'body-as-a-factory',date:'2026.12.31',title:['身體是一座工廠，血液循環是它的公路','The Body Is a Factory, and Circulation Is Its Highway']},
 {key:'2026-year-in-review',date:'2026.12.31',title:['2026，我和 AI 都走出了對話框','2026: AI and I Both Stepped Out of the Chat Box']}
];
const fields=[
 {icon:'BrainCircuit',name:['人工智慧','AI'],note:['2026 年，我和 Gemini、GPT、Claude 三個夥伴一起做事，題目從族譜、提琴到健康數據都有。我也常站上台講 AI，教人怎麼開始用。','In 2026 I worked with three partners, Gemini, GPT and Claude, on everything from family history to violins and health data. I also give talks that help people start using AI.'],refs:[5,2,1,0]},
 {icon:'Cpu',name:['半導體','Chips'],note:['我從薄膜和元件的研究做起，後來在晶圓廠當主管，帶領產品進入量產。現在的題目，是把 AI 導入半導體產業。','I started with thin films and devices, then managed a team in a wafer fab and took products into mass production. My current topic is bringing AI into the semiconductor industry.'],refs:[1]},
 {icon:'Atom',name:['量子科技','Quantum'],note:['材料薄到只剩幾層原子時，換一種堆疊方式，電子的行為就可能改變。我正在讀二維材料，也在學量子程式設計。','When a material is only a few atoms thick, stacking it differently can change how its electrons behave. I am reading about 2D materials and learning quantum programming.'],refs:[]}
];
