// =========================================================================
// คลังคำถามหลาย Tense (MULTI-TENSE QUESTION BANK) — แก้ไข/เพิ่มโจทย์ได้ที่นี่
// =========================================================================
// รูปแบบข้อมูลแต่ละ Tense:
//   label   : ชื่อแสดงผลของ Tense
//   short   : ป้ายย่อบนจอเรดาร์
//   regular : โจทย์เอเลี่ยนทั่วไป (บอกเล่า / ปฏิเสธ)
//   boss    : โจทย์บอสทุก 5 เวฟ (ประโยคคำถาม / ประโยคยาว)
// =========================================================================

const TENSE_BANK = {
  past_simple: {
    label: "Past Simple",
    short: "PAST SIMPLE",
    regular: [
      { sentence: "I _____ to school yesterday.", answer: "walked", choices: ["walk", "walked", "walking", "walks"], clue: "yesterday", explain: "yesterday = เมื่อวาน ใช้ Past Simple (V2: walked)" },
      { sentence: "She _____ a movie last night.", answer: "watched", choices: ["watch", "watches", "watched", "watching"], clue: "last night", explain: "last night = เมื่อคืน ใช้ V2 (watched)" },
      { sentence: "They _____ football two days ago.", answer: "played", choices: ["play", "played", "playing", "plays"], clue: "two days ago", explain: "ago = ที่ผ่านมา ใช้ V2 (played)" },
      { sentence: "Tom _____ to Bangkok yesterday.", answer: "went", choices: ["go", "goes", "went", "going"], clue: "yesterday", explain: "go ผันเป็น V2 คือ went" },
      { sentence: "My mom _____ a cake last night.", answer: "made", choices: ["make", "makes", "made", "making"], clue: "last night", explain: "make ผันเป็น V2 คือ made" },
      { sentence: "I _____ a shooting star two nights ago.", answer: "saw", choices: ["see", "saw", "seen", "seeing"], clue: "two nights ago", explain: "see ผันเป็น V2 คือ saw" },
      { sentence: "She _____ a new phone last week.", answer: "bought", choices: ["buy", "buys", "bought", "buying"], clue: "last week", explain: "buy ผันเป็น V2 คือ bought" },
      { sentence: "Lisa _____ very happy yesterday.", answer: "was", choices: ["is", "was", "were", "are"], clue: "yesterday", explain: "ประธานเอกพจน์ในอดีตใช้ was" },
      { sentence: "They _____ at the library last Monday.", answer: "were", choices: ["was", "were", "are", "is"], clue: "last Monday", explain: "ประธานพหูพจน์ในอดีตใช้ were" },
      { sentence: "I _____ go to the party last night.", answer: "didn't", choices: ["don't", "doesn't", "didn't", "wasn't"], clue: "last night", explain: "ปฏิเสธ Past Simple หน้า V1 ใช้ didn't" },
      { sentence: "She didn't _____ her lunch yesterday.", answer: "eat", choices: ["eat", "ate", "eaten", "eating"], clue: "yesterday", explain: "หลัง didn't ต้องตามด้วยกริยาช่อง 1 (eat)" }
    ],
    boss: [
      { sentence: "_____ you visit the museum yesterday?", answer: "Did", choices: ["Do", "Does", "Did", "Were"], clue: "yesterday", explain: "คำถาม Past Simple ที่มี V1 (visit) ขึ้นต้นด้วย Did" },
      { sentence: "Did she _____ to the concert last night?", answer: "go", choices: ["go", "went", "goes", "going"], clue: "last night", explain: "โครงสร้าง Did + S + V1? ดังนั้นใช้ go" },
      { sentence: "What _____ you do last weekend?", answer: "did", choices: ["do", "does", "did", "was"], clue: "last weekend", explain: "Wh-question ในอดีต: What + did + S + V1?" },
      { sentence: "Where did he _____ his wallet yesterday?", answer: "find", choices: ["found", "find", "finds", "finding"], clue: "yesterday", explain: "หลัง did + ประธาน ต้องใช้ V1 (find)" }
    ]
  },

  present_simple: {
    label: "Present Simple",
    short: "PRESENT SIMPLE",
    regular: [
      { sentence: "He _____ to school every day.", answer: "walks", choices: ["walk", "walks", "walked", "walking"], clue: "every day", explain: "every day + ประธานเอกพจน์ (He) กริยาเติม -s (walks)" },
      { sentence: "They _____ coffee every morning.", answer: "drink", choices: ["drink", "drinks", "drank", "drinking"], clue: "every morning", explain: "ประธานพหูพจน์ (They) ใช้ V1 ไม่เติม s (drink)" },
      { sentence: "The sun _____ in the east.", answer: "rises", choices: ["rise", "rises", "rose", "rising"], clue: "east", explain: "ความจริงทั่วไป ใช้ Present Simple (The sun เอกพจน์ -> rises)" },
      { sentence: "She usually _____ TV after dinner.", answer: "watches", choices: ["watch", "watches", "watched", "watching"], clue: "usually", explain: "usually + She เอกพจน์ กริยาลงท้าย ch เติม -es (watches)" },
      { sentence: "We _____ play games on Mondays.", answer: "don't", choices: ["don't", "doesn't", "didn't", "aren't"], clue: "on Mondays", explain: "ปฏิเสธ Present Simple กับ We ใช้ don't" },
      { sentence: "Tom _____ like spicy food.", answer: "doesn't", choices: ["don't", "doesn't", "didn't", "isn't"], clue: "Tom", explain: "ปฏิเสธ Present Simple กับ Tom (เอกพจน์) ใช้ doesn't" },
      { sentence: "Cats always _____ milk.", answer: "love", choices: ["love", "loves", "loved", "loving"], clue: "always", explain: "Cats (พหูพจน์) + always ใช้ V1 (love)" },
      { sentence: "My dad _____ in a hospital.", answer: "works", choices: ["work", "works", "worked", "working"], clue: "My dad", explain: "My dad (เอกพจน์) ใช้ works" }
    ],
    boss: [
      { sentence: "_____ she speak English fluently?", answer: "Does", choices: ["Do", "Does", "Did", "Is"], clue: "speak", explain: "คำถาม Present Simple กับประธานเอกพจน์ (she) ใช้ Does" },
      { sentence: "Do you usually _____ up early on Sundays?", answer: "wake", choices: ["wake", "wakes", "woke", "waking"], clue: "usually", explain: "Do + S + V1? ใช้ wake" },
      { sentence: "Does your brother _____ the guitar every week?", answer: "play", choices: ["plays", "play", "played", "playing"], clue: "every week", explain: "มี Does แล้ว กริยาหลักใช้ V1 ไม่เติม s (play)" }
    ]
  },

  present_continuous: {
    label: "Present Continuous",
    short: "PRESENT CONT.",
    regular: [
      { sentence: "Look! It _____ right now.", answer: "is raining", choices: ["rains", "is raining", "rained", "rain"], clue: "Look!", explain: "Look! / right now = กำลังเกิดขึ้น ใช้ is/am/are + V-ing" },
      { sentence: "They _____ football at the moment.", answer: "are playing", choices: ["play", "played", "are playing", "is playing"], clue: "at the moment", explain: "at the moment + They ใช้ are playing" },
      { sentence: "I _____ my homework now.", answer: "am doing", choices: ["do", "am doing", "is doing", "did"], clue: "now", explain: "now + I ใช้ am doing" },
      { sentence: "Listen! Someone _____ at the door.", answer: "is knocking", choices: ["knock", "knocks", "is knocking", "knocked"], clue: "Listen!", explain: "Listen! = กำลังเกิดขึ้น ใช้ is knocking" },
      { sentence: "She _____ a book right now.", answer: "is reading", choices: ["reads", "is reading", "read", "are reading"], clue: "right now", explain: "She + right now ใช้ is reading" },
      { sentence: "We _____ for the bus at present.", answer: "are waiting", choices: ["wait", "waited", "are waiting", "is waiting"], clue: "at present", explain: "at present + We ใช้ are waiting" },
      { sentence: "He isn't _____ today.", answer: "working", choices: ["work", "works", "worked", "working"], clue: "today", explain: "หลัง isn't ใน Present Cont. ใช้ V-ing (working)" }
    ],
    boss: [
      { sentence: "_____ they watching the rocket launch right now?", answer: "Are", choices: ["Do", "Are", "Is", "Did"], clue: "right now", explain: "คำถาม Present Cont. กับ they + V-ing ใช้ Are" },
      { sentence: "What is she _____ in the kitchen at the moment?", answer: "cooking", choices: ["cook", "cooks", "cooked", "cooking"], clue: "at the moment", explain: "What + is + S + V-ing? ใช้ cooking" },
      { sentence: "Why _____ you running so fast right now?", answer: "are", choices: ["do", "are", "is", "were"], clue: "right now", explain: "Why + are + you + V-ing? ใช้ are" }
    ]
  },

  future_simple: {
    label: "Future Simple",
    short: "FUTURE SIMPLE",
    regular: [
      { sentence: "I _____ you tomorrow.", answer: "will call", choices: ["call", "called", "will call", "calling"], clue: "tomorrow", explain: "tomorrow = พรุ่งนี้ ใช้ Future Simple (will + V1)" },
      { sentence: "She _____ to Japan next month.", answer: "will travel", choices: ["travels", "traveled", "will travel", "traveling"], clue: "next month", explain: "next month = เดือนหน้า ใช้ will travel" },
      { sentence: "They _____ a new house next year.", answer: "will buy", choices: ["buy", "bought", "will buy", "buys"], clue: "next year", explain: "next year = ปีหน้า ใช้ will buy" },
      { sentence: "Don't worry, it _____ rain soon.", answer: "won't", choices: ["isn't", "didn't", "won't", "doesn't"], clue: "soon", explain: "ปฏิเสธ Future Simple (will not) รูปย่อคือ won't" },
      { sentence: "We will _____ the match tonight.", answer: "win", choices: ["win", "won", "wins", "winning"], clue: "tonight", explain: "หลัง will ต้องตามด้วยกริยาช่อง 1 (win)" },
      { sentence: "He _____ be 18 years old next week.", answer: "will", choices: ["will", "is", "was", "did"], clue: "next week", explain: "next week บอกอนาคต หน้า be ใช้ will" },
      { sentence: "The robots _____ help us in the future.", answer: "will", choices: ["will", "did", "were", "are"], clue: "in the future", explain: "in the future = ในอนาคต ใช้ will + V1" }
    ],
    boss: [
      { sentence: "_____ you join our space team tomorrow?", answer: "Will", choices: ["Do", "Did", "Will", "Are"], clue: "tomorrow", explain: "คำถามอนาคต (tomorrow) + V1 (join) ขึ้นต้นด้วย Will" },
      { sentence: "What will they _____ at the meeting next week?", answer: "discuss", choices: ["discuss", "discussed", "discusses", "discussing"], clue: "next week", explain: "โครงสร้าง What + will + S + V1? ใช้ discuss" },
      { sentence: "Where _____ we meet later tonight?", answer: "will", choices: ["will", "did", "were", "are"], clue: "later tonight", explain: "Where + will + we + meet (V1)" }
    ]
  },

  present_perfect: {
    label: "Present Perfect",
    short: "PRESENT PERF.",
    regular: [
      { sentence: "I _____ already finished my work.", answer: "have", choices: ["have", "has", "had", "am"], clue: "already", explain: "I + already ใช้ have + V3" },
      { sentence: "She _____ lived here since 2020.", answer: "has", choices: ["have", "has", "is", "was"], clue: "since 2020", explain: "since 2020 + She (เอกพจน์) ใช้ has + V3" },
      { sentence: "They have _____ to Paris twice.", answer: "been", choices: ["be", "was", "been", "being"], clue: "twice", explain: "have + V3 ของ be คือ been" },
      { sentence: "He has just _____ a new song.", answer: "written", choices: ["write", "wrote", "written", "writing"], clue: "just", explain: "has just + V3 ของ write คือ written" },
      { sentence: "We _____ known each other for 5 years.", answer: "have", choices: ["have", "has", "are", "did"], clue: "for 5 years", explain: "for 5 years + We ใช้ have + V3" },
      { sentence: "Tom hasn't _____ his lunch yet.", answer: "eaten", choices: ["eat", "ate", "eaten", "eating"], clue: "yet", explain: "hasn't + V3 ของ eat คือ eaten" },
      { sentence: "I have never _____ a real alien!", answer: "seen", choices: ["see", "saw", "seen", "seeing"], clue: "never", explain: "have never + V3 ของ see คือ seen" }
    ],
    boss: [
      { sentence: "_____ you ever visited Chiang Mai before?", answer: "Have", choices: ["Did", "Have", "Has", "Do"], clue: "ever", explain: "ever + V3 (visited) กับ you ใช้ Have" },
      { sentence: "Has she _____ the report yet?", answer: "sent", choices: ["send", "sends", "sent", "sending"], clue: "yet", explain: "Has + S + V3? (send -> sent)" },
      { sentence: "How long have they _____ in this city?", answer: "worked", choices: ["work", "works", "worked", "working"], clue: "How long", explain: "How long + have + S + V3? ใช้ worked" }
    ]
  }
};

