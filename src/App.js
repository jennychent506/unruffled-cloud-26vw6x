import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Mic, Keyboard, Trophy, Star, ArrowRight, RotateCcw, Check, X, BookOpen, BrainCircuit, Sparkles, Zap, RefreshCcw, Info, PenTool, Link2, User, Send } from 'lucide-react';

/**
 * ==========================================
 * 🌐 教師設定區：Google Sheets 整合設定
 * ==========================================
 */
const GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycby8ByrQ7y0ZnP_0ffrtYAGEU5mMlLtIsFYOxi-BwQnJZAEJ3hoVPRzFTB3IgnNVsPNkMQ/exec"; 

/**
 * ==========================================
 * 🔧 Book 2 Lesson 1: The Heart of a Champion
 * ==========================================
 * - 加入 inPdf: true 屬性，用以標示在課本中出現的粗體衍生字
 */
const vocabList = [
  {
    id: 1,
    word: "Champion",
    type: "n.",
    definition: "The winner of a sports event or a competition.",
    sentence: "Howard will be crowned the world chess champion after winning the final next Monday.",
    ipa: "/ˈtʃæm.pi.ən/",
    syllables: ["cham", "pi", "on"],
    stressIndex: 0,
    tips: "重音在第一音節。'ch' 發 /tʃ/ 的音。",
    collocations: [
      { en: "world champion", cn: "世界冠軍" },
      { en: "defending champion", cn: "衛冕冠軍" }
    ],
    wordFamily: [
      { 
        word: "championship", type: "n.", meaning: "錦標賽、冠軍頭銜", inPdf: false,
        fillBlank: {
          sentence: "After winning the regional tournament, the team is now preparing for the national _____.",
          answer: "championship", translation: "贏得區域錦標賽後，該隊現在正為全國錦標賽做準備。"
        }
      }
    ],
    fillBlank: {
      sentence: "After years of rigorous training, he was finally crowned the _____ in heavyweight boxing.",
      answer: "world champion",
      translation: "經過多年嚴格的訓練，他終於在重量級拳擊賽中獲得了世界冠軍的殊榮。"
    }
  },
  {
    id: 2,
    word: "Dedication",
    type: "n.",
    definition: "The time, effort, and hard work one puts into achieving a certain goal.",
    sentence: "Doctor Parker shows total dedication to this project.",
    ipa: "/ˌded.əˈkeɪ.ʃən/",
    syllables: ["ded", "i", "ca", "tion"],
    stressIndex: 2,
    tips: "重音在 'ca'。結尾 tion 發 /ʃən/。",
    collocations: [
      { en: "show total dedication to", cn: "展現對...的完全投入" },
      { en: "dedicate oneself to", cn: "全心投入於..." }
    ],
    wordFamily: [
      { 
        word: "dedicate", type: "v.", meaning: "奉獻、投入", inPdf: true,
        fillBlank: {
          sentence: "The young doctor decided to _____ her life to finding a cure for the rare disease.",
          answer: "dedicate", translation: "這位年輕的醫生決定將她的一生奉獻於尋找這種罕見疾病的解藥。"
        }
      },
      { 
        word: "dedicated", type: "adj.", meaning: "盡心盡力的", inPdf: false,
        fillBlank: {
          sentence: "He is a very _____ teacher who always stays late to help his students with their questions.",
          answer: "dedicated", translation: "他是一位非常盡心的老師，總是留到很晚來幫助學生解答問題。"
        }
      }
    ],
    fillBlank: {
      sentence: "The manager praised the team, noting that they needed to _____ to the project to finish it on time.",
      answer: "show total dedication",
      translation: "經理讚揚了團隊，指出他們需要對該專案展現完全的投入才能按時完成。"
    }
  },
  {
    id: 3,
    word: "Medal",
    type: "n.",
    definition: "A flat piece of metal awarded to someone that has won a race or competition.",
    sentence: "Liz dreamed of coming in first in the race and wearing a shiny gold medal around her neck.",
    ipa: "/ˈmed.əl/",
    syllables: ["med", "al"],
    stressIndex: 0,
    tips: "母音 'e' 發短音 /ɛ/。",
    collocations: [
      { en: "gold medal", cn: "金牌" },
      { en: "silver medal", cn: "銀牌" }
    ],
    wordFamily: [
      { 
        word: "medalist", type: "n.", meaning: "獎牌得主", inPdf: false,
        fillBlank: {
          sentence: "The Olympic gold _____ was welcomed home by thousands of cheering fans at the airport.",
          answer: "medalist", translation: "這位奧運金牌得主在機場受到了成千上萬歡呼球迷的歡迎。"
        }
      }
    ],
    fillBlank: {
      sentence: "The talented young athlete trained every single day with the hope of winning a _____ at the upcoming Olympic Games.",
      answer: "gold medal",
      translation: "這位才華橫溢的年輕運動員每天訓練，希望能即將到來的奧運會上贏得金牌。"
    }
  },
  {
    id: 4,
    word: "Injury",
    type: "n.",
    definition: "Physical damage or harm done to one's body, especially in an accident or attack.",
    sentence: "After suffering a serious injury in her last race, the cyclist has no chance of becoming a world champion this time.",
    ipa: "/ˈɪn.dʒər.i/",
    syllables: ["in", "ju", "ry"],
    stressIndex: 0,
    tips: "重音在第一音節。注意 'j' 發 /dʒ/。",
    collocations: [
      { en: "suffer a serious injury", cn: "遭受嚴重的受傷" },
      { en: "escape without injury", cn: "毫髮無傷" }
    ],
    wordFamily: [
      { 
        word: "injure", type: "v.", meaning: "使...受傷", inPdf: true,
        fillBlank: {
          sentence: "Be careful not to _____ yourself while moving those heavy boxes downstairs.",
          answer: "injure", translation: "把那些沉重的箱子搬下樓時，小心別讓自己受傷了。"
        }
      },
      { 
        word: "injured", type: "adj.", meaning: "受傷的", inPdf: false,
        fillBlank: {
          sentence: "The _____ passengers were immediately taken to the nearest hospital for proper medical treatment.",
          answer: "injured", translation: "受傷的乘客立刻被送往最近的醫院接受適當的醫療。"
        }
      }
    ],
    fillBlank: {
      sentence: "The basketball player had to leave the court immediately because he happened to _____ during the final match.",
      answer: "suffer a serious injury",
      translation: "這名籃球員必須立刻離開球場，因為他碰巧在決賽中遭受了嚴重的受傷。"
    }
  },
  {
    id: 5,
    word: "Success",
    type: "n.",
    definition: "The fact that someone achieves something or does a job very well.",
    sentence: "Monica had great success in her work and became a famous singer.",
    ipa: "/səkˈses/",
    syllables: ["suc", "cess"],
    stressIndex: 1,
    tips: "重音在第二音節。第一個 c 發 /k/，第二個 c 發 /s/。",
    collocations: [
      { en: "have success in", cn: "在...獲得成功" },
      { en: "succeed in", cn: "成功做到..." }
    ],
    wordFamily: [
      { 
        word: "succeed", type: "v.", meaning: "成功辦到", inPdf: true,
        fillBlank: {
          sentence: "If you work hard and never give up on your dreams, you will eventually _____ in reaching your goals.",
          answer: "succeed", translation: "如果你努力工作且永不放棄夢想，你最終會成功達成你的目標。"
        }
      },
      { 
        word: "successful", type: "adj.", meaning: "成功的", inPdf: true,
        fillBlank: {
          sentence: "The company's new product launch was highly _____, bringing in millions of dollars in profit.",
          answer: "successful", translation: "該公司新產品的發表非常成功，帶來了數百萬美元的利潤。"
        }
      }
    ],
    fillBlank: {
      sentence: "If you want to _____ this demanding industry, you must be willing to learn continuously and adapt to changes.",
      answer: "have success in",
      translation: "如果你想在這個要求嚴格的行業中獲得成功，你必須願意不斷學習並適應變化。"
    }
  },
  {
    id: 6,
    word: "Pain",
    type: "n.",
    definition: "What you feel when you are hurt, injured, or sick.",
    sentence: "Alex experienced a sharp pain in his leg while hiking.",
    ipa: "/peɪn/",
    syllables: ["pain"],
    stressIndex: 0,
    tips: "ai 發長母音 /eɪ/。",
    collocations: [
      { en: "a sharp pain", cn: "一陣劇痛" },
      { en: "suffer from pain", cn: "遭受疼痛" }
    ],
    wordFamily: [
      { 
        word: "painful", type: "adj.", meaning: "痛苦的", inPdf: true,
        fillBlank: {
          sentence: "Saying goodbye to her best friend at the train station was a very _____ experience for her.",
          answer: "painful", translation: "在火車站向她最好的朋友道別，對她來說是一次非常痛苦的經歷。"
        }
      },
      { 
        word: "painfully", type: "adv.", meaning: "痛苦地", inPdf: true,
        fillBlank: {
          sentence: "In spite of her sore wrist, Mrs. Davis _____ turned the tight handle until the door opened.",
          answer: "painfully", translation: "儘管手腕痠痛，戴維斯太太還是痛苦地轉動緊繃的把手直到門打開。"
        }
      },
      { 
        word: "painless", type: "adj.", meaning: "無痛的", inPdf: false,
        fillBlank: {
          sentence: "The dentist promised the nervous boy that the tooth extraction would be completely _____.",
          answer: "painless", translation: "牙醫向緊張的男孩保證，拔牙將會是完全無痛的。"
        }
      }
    ],
    fillBlank: {
      sentence: "As soon as the hiker twisted his ankle on the rocky trail, he began to _____.",
      answer: "suffer from a sharp pain",
      translation: "這名登山客在佈滿岩石的步道上扭傷腳踝後，便開始遭受一陣劇痛。"
    }
  },
  {
    id: 7,
    word: "Immediately",
    type: "adv.",
    definition: "Right away or without delay.",
    sentence: "I need to leave immediately, or I'll miss my plane.",
    ipa: "/ɪˈmiː.di.ət.li/",
    syllables: ["im", "me", "di", "ate", "ly"],
    stressIndex: 1,
    tips: "重音在第二音節 'me'。是個長單字，慢慢唸。",
    collocations: [
      { en: "take immediate action", cn: "採取立即行動" }
    ],
    wordFamily: [
      { 
        word: "immediate", type: "adj.", meaning: "立即的", inPdf: true,
        fillBlank: {
          sentence: "The factory manager called an _____ meeting to discuss the urgent problem with the machines.",
          answer: "immediate", translation: "工廠經理召開了一次緊急(立即的)會議，討論機器的緊急問題。"
        }
      }
    ],
    fillBlank: {
      sentence: "Because the situation was getting worse, the government decided to _____ to protect the safety of the citizens.",
      answer: "take immediate action",
      translation: "因為情況變得越來越糟，政府決定採取立即行動以保護公民的安全。"
    }
  },
  {
    id: 8,
    word: "Collapse",
    type: "vi.",
    definition: "To fall down, especially when one faints or feels very weak.",
    sentence: "The woman felt dizzy after the seven-hour train journey and suddenly collapsed.",
    ipa: "/kəˈlæps/",
    syllables: ["col", "lapse"],
    stressIndex: 1,
    tips: "重音在 'lapse'。注意結尾 'pse' 的氣音。",
    collocations: [
      { en: "sudden collapse", cn: "突然倒塌" }
    ],
    wordFamily: [
      { 
        word: "collapse", type: "n.", meaning: "倒塌", inPdf: true,
        fillBlank: {
          sentence: "The heavy snow and strong winds caused the sudden _____ of the old stadium's roof.",
          answer: "collapse", translation: "大雪和強風導致舊體育場屋頂突然倒塌。"
        }
      },
      { 
        word: "collapsible", type: "adj.", meaning: "可摺疊的", inPdf: false,
        fillBlank: {
          sentence: "For our camping trip, we bought a _____ table that is very easy to fold and carry around.",
          answer: "collapsible", translation: "為了我們的露營之旅，我們買了一張很容易摺疊和攜帶的可摺疊桌。"
        }
      }
    ],
    fillBlank: {
      sentence: "The devastating earthquake that struck the city at midnight led to the _____ of several poorly constructed old buildings.",
      answer: "sudden collapse",
      translation: "午夜襲擊該市的毀滅性地震導致幾棟結構不良的舊建築突然倒塌。"
    }
  },
  {
    id: 9,
    word: "Medical",
    type: "adj.",
    definition: "Related to the study and treatment of injury or disease.",
    sentence: "Lisa plans to attend medical school and become a doctor in the future.",
    ipa: "/ˈmed.ɪ.kəl/",
    syllables: ["med", "i", "cal"],
    stressIndex: 0,
    tips: "重音在第一音節 'med'。",
    collocations: [
      { en: "medical school", cn: "醫學院" }
    ],
    wordFamily: [
      { 
        word: "medicine", type: "n.", meaning: "藥物、醫學", inPdf: false,
        fillBlank: {
          sentence: "You should take this _____ three times a day after meals to get better soon.",
          answer: "medicine", translation: "為了早日康復，你應該在飯後每天服用這種藥物三次。"
        }
      },
      { 
        word: "medically", type: "adv.", meaning: "醫學上地", inPdf: false,
        fillBlank: {
          sentence: "The doctor stated that the patient is _____ unfit to travel by plane at this moment.",
          answer: "medically", translation: "醫生聲明，該名患者目前在醫學上不適合搭乘飛機。"
        }
      }
    ],
    fillBlank: {
      sentence: "After graduating from high school with top grades, she decided to attend _____ to pursue her dream of becoming a surgeon.",
      answer: "medical school",
      translation: "以優異成績從高中畢業後，她決定就讀醫學院以追求成為外科醫生的夢想。"
    }
  },
  {
    id: 10,
    word: "Staff",
    type: "n.",
    definition: "A group or team of workers or employees.",
    sentence: "The hotel staff greets all guests in a polite way.",
    ipa: "/stæf/",
    syllables: ["staff"],
    stressIndex: 0,
    tips: "母音 'a' 發蝴蝶音 /æ/ (嘴巴張大)。",
    collocations: [
      { en: "hotel staff", cn: "飯店員工" }
    ],
    wordFamily: [
      { 
        word: "understaffed", type: "adj.", meaning: "人手不足的", inPdf: false,
        fillBlank: {
          sentence: "The local hospital is currently _____, so the nurses have to work many extra hours.",
          answer: "understaffed", translation: "當地醫院目前人手不足，所以護士們必須加班很多小時。"
        }
      },
      { 
        word: "overstaffed", type: "adj.", meaning: "人員過剩的", inPdf: false,
        fillBlank: {
          sentence: "The restaurant was _____ during the slow winter season, so they had to let some employees go.",
          answer: "overstaffed", translation: "這家餐廳在冬季淡季時人員過剩，所以他們不得不解僱一些員工。"
        }
      }
    ],
    fillBlank: {
      sentence: "The manager hired additional _____ to ensure that all the guests received excellent service during the busy holiday season.",
      answer: "hotel staff",
      translation: "經理雇用了額外的飯店員工，以確保所有客人在繁忙的假期期間都能獲得優質的服務。"
    }
  },
  {
    id: 11,
    word: "Courage",
    type: "n.",
    definition: "The ability to face a difficult, painful, or dangerous situation.",
    sentence: "It takes courage for first-time swimmers to put their heads under the water.",
    ipa: "/ˈkʌr.ɪdʒ/",
    syllables: ["cour", "age"],
    stressIndex: 0,
    tips: "字首 'cour' 發 /kʌr/，不要唸成 'co'。",
    collocations: [
      { en: "take courage to", cn: "需要勇氣去..." },
      { en: "pluck up courage", cn: "鼓起勇氣" }
    ],
    wordFamily: [
      { 
        word: "courageous", type: "adj.", meaning: "勇敢的", inPdf: false,
        fillBlank: {
          sentence: "It was a very _____ act for the young boy to stand up to the bullies and defend his classmate.",
          answer: "courageous", translation: "這個小男孩勇敢地挺身而出對抗霸凌者並保護他的同學，這是一個非常勇敢的行為。"
        }
      },
      { 
        word: "encourage", type: "v.", meaning: "鼓勵", inPdf: false,
        fillBlank: {
          sentence: "My parents always _____ me to follow my dreams and never give up when facing difficulties.",
          answer: "encourage", translation: "我的父母總是鼓勵我追隨自己的夢想，在面對困難時永不放棄。"
        }
      }
    ],
    fillBlank: {
      sentence: "Although he was terrified of heights, he managed to _____ and jump from the diving board into the pool.",
      answer: "pluck up courage",
      translation: "雖然他非常怕高，但他還是設法鼓起勇氣從跳水板跳入池中。"
    }
  },
  {
    id: 12,
    word: "Strength",
    type: "n.",
    definition: "Will power or courage, usually shown under challenging conditions.",
    sentence: "It's important for a player to have enough mental strength to handle the stress.",
    ipa: "/streŋθ/",
    syllables: ["strength"],
    stressIndex: 0,
    tips: "注意結尾 'gth'，舌頭要伸出來發 /θ/。",
    collocations: [
      { en: "mental strength", cn: "意志力" },
      { en: "build up strength", cn: "增強體力" }
    ],
    wordFamily: [
      { 
        word: "strong", type: "adj.", meaning: "強壯的", inPdf: false,
        fillBlank: {
          sentence: "You need to be physically _____ to lift these heavy weights without hurting your back.",
          answer: "strong", translation: "你需要身體強壯才能舉起這些重物而不傷到背部。"
        }
      },
      { 
        word: "strengthen", type: "v.", meaning: "強化", inPdf: true,
        fillBlank: {
          sentence: "Doing yoga and running regularly will help _____ your core muscles and improve your health.",
          answer: "strengthen", translation: "規律地做瑜伽和跑步有助於強化你的核心肌群並改善健康。"
        }
      }
    ],
    fillBlank: {
      sentence: "To succeed in long-distance running, an athlete must build up physical endurance and maintain strong _____ throughout the race.",
      answer: "mental strength",
      translation: "要在長跑中獲得成功，運動員必須增強體力，並在整個比賽過程中保持堅強的意志力。"
    }
  },
  {
    id: 13,
    word: "Support",
    type: "n.",
    definition: "Backing or encouragement for someone to help him or her deal with something.",
    sentence: "The crowd cheered loudly to show their support for the tennis player.",
    ipa: "/səˈpɔːrt/",
    syllables: ["sup", "port"],
    stressIndex: 1,
    tips: "重音在 'port'。第一個音節是輕音 /sə/。",
    collocations: [
      { en: "show support for", cn: "表現對...的支持" },
      { en: "emotional support", cn: "情感支持" }
    ],
    wordFamily: [
      { 
        word: "support", type: "v.", meaning: "支持 (動詞)", inPdf: true,
        fillBlank: {
          sentence: "My parents always _____ me in all my decisions, no matter how difficult they are.",
          answer: "support", translation: "我的父母總是在我所有的決定上支持我，不管它們有多困難。"
        }
      },
      { 
        word: "supportive", type: "adj.", meaning: "鼎力支持的", inPdf: false,
        fillBlank: {
          sentence: "I am so lucky to have such a _____ family who always stands by my side no matter what happens.",
          answer: "supportive", translation: "我真幸運能有一個如此鼎力支持的家庭，無論發生什麼事都總是站在我這邊。"
        }
      },
      { 
        word: "supporter", type: "n.", meaning: "支持者", inPdf: false,
        fillBlank: {
          sentence: "He has been a loyal _____ of the local baseball team since he was a little child.",
          answer: "supporter", translation: "他從小就是當地棒球隊的忠實支持者。"
        }
      }
    ],
    fillBlank: {
      sentence: "When she went through a very difficult time in her life, her close friends provided her with much-needed _____.",
      answer: "emotional support",
      translation: "當她經歷人生中非常艱難的時期時，她的密友為她提供了急需的情感支持。"
    }
  },
  {
    id: 14,
    word: "Struggle",
    type: "vi.",
    definition: "To move with great difficulty.",
    sentence: "With a heavy load in back, the truck struggled slowly up the steep hill.",
    ipa: "/ˈstrʌɡ.əl/",
    syllables: ["strug", "gle"],
    stressIndex: 0,
    tips: "母音 'u' 發短音 /ʌ/。注意 str 的連音。",
    collocations: [
      { en: "struggle for", cn: "奮力爭取..." },
      { en: "struggle to", cn: "努力去做..." }
    ],
    wordFamily: [
      { 
        word: "struggle", type: "n.", meaning: "奮鬥、努力", inPdf: true,
        fillBlank: {
          sentence: "It was a long and difficult _____ to get the new environmental law passed by the government.",
          answer: "struggle", translation: "要讓政府通過這項新的環保法案，是一場漫長而艱難的奮鬥。"
        }
      },
      { 
        word: "struggling", type: "adj.", meaning: "苦苦掙扎的", inPdf: false,
        fillBlank: {
          sentence: "The local government decided to provide special financial aid to _____ businesses during the pandemic.",
          answer: "struggling", translation: "當地政府決定在疫情期間向苦苦掙扎的企業提供特別的經濟援助。"
        }
      }
    ],
    fillBlank: {
      sentence: "The workers had to _____ their basic human rights and better working conditions during the long and difficult strike.",
      answer: "struggle for",
      translation: "在漫長而艱難的罷工期間，工人們必須為他們的基本人權和更好的工作條件奮力爭取。"
    }
  },
  {
    id: 15,
    word: "Pride",
    type: "n.",
    definition: "Satisfaction or pleasure in one's achievements.",
    sentence: "Neil took pride in his brother's determination when he saw him complete the marathon.",
    ipa: "/praɪd/",
    syllables: ["pride"],
    stressIndex: 0,
    tips: "母音 'i' 發雙母音 /aɪ/。",
    collocations: [
      { en: "take pride in", cn: "以...為榮" },
      { en: "be proud of", cn: "為...感到驕傲" }
    ],
    wordFamily: [
      { 
        word: "proud", type: "adj.", meaning: "驕傲的、得意的", inPdf: true,
        fillBlank: {
          sentence: "Her parents were extremely _____ of her when she finally graduated from medical school with top honors.",
          answer: "proud", translation: "當她終於以最高榮譽從醫學院畢業時，她的父母為她感到無比驕傲。"
        }
      }
    ],
    fillBlank: {
      sentence: "The parents watched the ceremony with tears in their eyes, because they _____ their daughter's outstanding academic achievements.",
      answer: "take pride in",
      translation: "父母眼含淚水看著典禮，因為他們對女兒傑出的學術成就引以為榮。"
    }
  },
  {
    id: 16,
    word: "Emotional",
    type: "adj.",
    definition: "Having or showing strong feelings.",
    sentence: "Mr. Jones got very emotional and struggled to hold back the tears.",
    ipa: "/ɪˈmoʊ.ʃən.əl/",
    syllables: ["e", "mo", "tion", "al"],
    stressIndex: 1,
    tips: "重音在 'mo'。'tion' 發 /ʃən/。",
    collocations: [
      { en: "emotional support", cn: "情感上的支持" },
      { en: "express emotions", cn: "表達情緒" }
    ],
    wordFamily: [
      { 
        word: "emotion", type: "n.", meaning: "情緒、情感", inPdf: true,
        fillBlank: {
          sentence: "He found it very difficult to express his true _____ when his beloved pet dog passed away.",
          answer: "emotion", translation: "當他心愛的寵物狗去世時，他發現很難表達自己真實的情緒。"
        }
      },
      { 
        word: "emotionally", type: "adv.", meaning: "情緒上地", inPdf: false,
        fillBlank: {
          sentence: "The scary and dramatic movie left her feeling completely _____ drained by the end of the night.",
          answer: "emotionally", translation: "這部恐怖又充滿戲劇性的電影讓她到了晚上結束時感到情緒上完全被掏空。"
        }
      }
    ],
    fillBlank: {
      sentence: "As a highly sensitive person, she often finds it very difficult to properly _____ when confronted with sudden stressful situations.",
      answer: "express emotions",
      translation: "作為一個高度敏感的人，她經常發現在面臨突發的壓力情況時，很難適當地表達情緒。"
    }
  },
  {
    id: 17,
    word: "Admiration",
    type: "n.",
    definition: "A feeling of deep approval for someone or something.",
    sentence: "Fans showed their admiration for the amazing actor by throwing flowers.",
    ipa: "/ˌæd.məˈreɪ.ʃən/",
    syllables: ["ad", "mi", "ra", "tion"],
    stressIndex: 2,
    tips: "重音在 'ra'。注意有四個音節。",
    collocations: [
      { en: "show admiration for", cn: "展現對...的欽佩" },
      { en: "have admiration for", cn: "對...抱有欽佩" }
    ],
    wordFamily: [
      { 
        word: "admire", type: "v.", meaning: "欽佩、欣賞", inPdf: true,
        fillBlank: {
          sentence: "I really _____ her for her amazing bravery and determination in the face of great danger.",
          answer: "admire", translation: "我真的非常欽佩她面對巨大危險時展現的驚人勇氣與決心。"
        }
      },
      { 
        word: "admirable", type: "adj.", meaning: "令人欽佩的", inPdf: false,
        fillBlank: {
          sentence: "His lifelong dedication to helping homeless people find shelter is truly _____.",
          answer: "admirable", translation: "他畢生致力於幫助無家可歸者尋找庇護所，這真是令人欽佩。"
        }
      }
    ],
    fillBlank: {
      sentence: "After the spectacular performance, the enthusiastic audience clapped loudly for ten minutes to _____ the incredibly talented young musician.",
      answer: "show admiration for",
      translation: "在精彩的表演之後，熱情的觀眾大聲鼓掌了十分鐘，以展現對這位才華橫溢的年輕音樂家的欽佩。"
    }
  },
  {
    id: 18,
    word: "Respect",
    type: "n.",
    definition: "A feeling of admiration for one's qualities, experience, or achievements.",
    sentence: "Mike had great respect for the wise old man and always treated him politely.",
    ipa: "/rɪˈspekt/",
    syllables: ["re", "spect"],
    stressIndex: 1,
    tips: "重音在 'spect'。're' 發 /rɪ/。",
    collocations: [
      { en: "have respect for", cn: "尊敬..." },
      { en: "show respect", cn: "表示尊重" }
    ],
    wordFamily: [
      { 
        word: "respect", type: "v.", meaning: "尊敬 (動詞)", inPdf: true,
        fillBlank: {
          sentence: "We must always _____ the rules of the game and play fairly against our opponents.",
          answer: "respect", translation: "我們必須始終遵守(尊重)比賽規則，並公平地與對手比賽。"
        }
      },
      { 
        word: "respectful", type: "adj.", meaning: "恭敬的、尊重的", inPdf: false,
        fillBlank: {
          sentence: "The students were very quiet and _____ while the visiting speaker was giving her presentation.",
          answer: "respectful", translation: "當來訪的演講者在做簡報時，學生們非常安靜且充滿敬意。"
        }
      },
      { 
        word: "respectable", type: "adj.", meaning: "值得尊敬的", inPdf: false,
        fillBlank: {
          sentence: "After years of hard work, he built a highly _____ career in the banking and finance industry.",
          answer: "respectable", translation: "經過多年的努力，他在銀行與金融業建立了一個非常值得尊敬的職業生涯。"
        }
      }
    ],
    fillBlank: {
      sentence: "As a new employee in the company, you should always _____ your experienced colleagues and learn from them.",
      answer: "have respect for",
      translation: "作為公司的新進員工，你應該始終對經驗豐富的同事抱有極大的尊敬並向他們學習。"
    }
  }
];

// 計算不同題型的總題庫數
const TOTAL_SPEAK = vocabList.length; // 發音僅測驗 18 核心單字

const getSpellTasksCount = () => {
  let spellCount = 0;
  let seen = new Set();
  vocabList.forEach(item => {
    const w = item.word.toLowerCase();
    if (!seen.has(w)) { spellCount++; seen.add(w); }
    if (item.wordFamily) {
      item.wordFamily.forEach(fam => {
        const fw = fam.word.toLowerCase();
        // 拼字遊戲：僅收錄 inPdf 為 true，且不與主單字重複的衍生字 (共29題)
        if (fam.inPdf && !seen.has(fw)) { spellCount++; seen.add(fw); }
      });
    }
  });
  return spellCount;
};
const TOTAL_SPELL = getSpellTasksCount(); 

const TOTAL_FILL = vocabList.reduce((acc, item) => {
  let count = item.fillBlank ? 1 : 0;
  if(item.wordFamily) count += item.wordFamily.filter(f => f.fillBlank).length;
  return acc + count;
}, 0); // 約 52 題

const QUESTIONS_PER_ROUND = 15; // 每次測驗隨機抽取的題數 (減輕負擔)

// 等級計算邏輯
const calculateLevel = (xp) => Math.floor(xp / 100) + 1;

// 共用樣式：多巴胺風格按鈕
const BrutalButton = ({ onClick, children, color = "bg-white", className = "", disabled = false }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`${color} ${disabled ? 'opacity-50 cursor-not-allowed' : 'active:shadow-none active:translate-x-[2px] active:translate-y-[2px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'} border-2 border-black transition-all rounded-xl font-bold py-3 px-6 flex items-center justify-center gap-2 ${className}`}
  >
    {children}
  </button>
);

// 共用的結算畫面組件
const GameCompletionScreen = ({ gameName, xpEarned, onSubmit, onExit }) => {
  const [hasSubmitted, setHasSubmitted] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center h-full animate-fade-in">
      <div className="bg-white border-4 border-black p-8 rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-3 bg-yellow-400"></div>
        <div className="w-24 h-24 bg-yellow-400 border-4 border-black rounded-full mx-auto flex items-center justify-center mb-6 mt-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <Trophy size={48} className="text-black" />
        </div>
        <h2 className="text-3xl font-black text-black mb-2 uppercase leading-tight">Challenge<br/>Complete!</h2>
        <p className="text-slate-500 font-bold mb-6">Excellent! You've mastered {QUESTIONS_PER_ROUND} words.</p>
        
        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-xl p-4 mb-8">
           <p className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-1">Total XP Earned</p>
           <p className="text-4xl font-black text-indigo-600">+{xpEarned}</p>
        </div>

        <BrutalButton 
          onClick={() => {
            onSubmit(gameName, xpEarned);
            setHasSubmitted(true);
          }} 
          disabled={hasSubmitted}
          color="bg-green-400 text-black" 
          className="w-full text-lg py-4 mb-3"
        >
          <Send size={20} /> {hasSubmitted ? "已傳送至教師端" : "上傳成績"}
        </BrutalButton>

        <BrutalButton 
          onClick={onExit} 
          color="bg-white text-slate-700" 
          className="w-full text-lg py-3 border-slate-300 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)]"
        >
          <RotateCcw size={18} /> 再玩一次 (返回選單)
        </BrutalButton>
      </div>
    </div>
  );
};

/**
 * ==========================================
 * 🧑‍🎓 登入畫面組件
 * ==========================================
 */
const LoginScreen = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('104');
  const [studentId, setStudentId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin({ name, className, id: studentId || 'N/A' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFDEE9] bg-gradient-to-b from-[#FFF2D7] to-[#FFDEE9] flex items-center justify-center p-4">
      <div className="fixed inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'radial-gradient(#FF57B9 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>
      
      <div className="bg-white border-4 border-black p-8 rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full max-w-sm z-10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-3 bg-pink-500"></div>
        
        <div className="flex flex-col items-center mb-8 mt-2">
          <div className="w-20 h-20 bg-yellow-300 border-4 border-black rounded-full flex items-center justify-center mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Zap size={40} className="fill-white text-black" />
          </div>
          <h1 className="text-3xl font-black italic tracking-tighter text-indigo-600">
            VOCAB<span className="text-pink-500">POP</span>
          </h1>
          <p className="text-sm font-bold text-slate-500 mt-1 uppercase tracking-widest">Student Login</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex gap-4">
             <div className="flex-1">
                <label className="block text-xs font-black mb-1 uppercase text-slate-700">Class (班級) *</label>
                <select 
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  className="w-full border-2 border-black p-3 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-500 transition-colors font-bold appearance-none cursor-pointer"
                >
                  <option value="104">104</option>
                  <option value="108">108</option>
                  <option value="117">117</option>
                </select>
             </div>
             <div className="flex-1">
                <label className="block text-xs font-black mb-1 uppercase text-slate-700">No. (座號) *</label>
                <input 
                  required
                  type="number" 
                  min="1"
                  max="99"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full border-2 border-black p-3 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-500 transition-colors font-bold"
                  placeholder="e.g. 15"
                />
             </div>
          </div>
          <div>
            <label className="block text-xs font-black mb-1 uppercase text-slate-700">Name (姓名) *</label>
            <input 
              required
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border-2 border-black p-3 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-500 transition-colors font-bold"
              placeholder="e.g. 王小明"
            />
          </div>
          <BrutalButton color="bg-indigo-500 text-white" className="mt-4 text-lg">
            START JOURNEY <ArrowRight />
          </BrutalButton>
        </form>
      </div>
    </div>
  );
};

const App = () => {
  const [student, setStudent] = useState(null);
  const [activeTab, setActiveTab] = useState('learn');
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    setLevel(calculateLevel(xp));
  }, [xp]);

  const addXp = (amount) => {
    setXp(prev => prev + amount);
    showNotification(`+${amount} XP`);
  };

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  const submitScoreToSheet = async (gameName, xpEarned) => {
    if (!GOOGLE_SHEET_WEBHOOK_URL) {
      showNotification(`📝 已本機紀錄！(請老師設定 Google Sheet 網址)`);
      return;
    }
    showNotification("上傳成績中...");
    try {
      await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: student.name,
          className: student.className,
          studentId: student.id,
          game: gameName,
          xp: xpEarned,
          timestamp: new Date().toLocaleString()
        })
      });
      setTimeout(() => showNotification(`✅ 成功上傳成績！幹得好！`), 1000);
    } catch (err) {
      setTimeout(() => showNotification("❌ 上傳失敗，請檢查網路連線。"), 1000);
    }
  };

  if (!student) {
    return <LoginScreen onLogin={setStudent} />;
  }

  return (
    <div className="min-h-screen bg-[#FFDEE9] bg-gradient-to-b from-[#FFF2D7] to-[#FFDEE9] font-sans text-slate-900 flex flex-col items-center overflow-x-hidden relative">
      <div className="fixed inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'radial-gradient(#FF57B9 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>

      <header className="w-full max-w-md p-4 sticky top-0 z-20">
        <div className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-2xl p-3 flex justify-between items-center mb-4">
          <div className="flex flex-col">
            <h1 className="text-xl font-black italic tracking-tighter text-indigo-600 flex items-center gap-1 leading-none">
              <Zap size={20} className="fill-yellow-400 text-black" />VOCAB<span className="text-pink-500">POP</span>
            </h1>
            <span className="text-[10px] font-bold text-slate-400 uppercase mt-1 flex items-center gap-1">
              <User size={10} /> {student.className}班 {student.id}號 {student.name}
            </span>
          </div>
          <div className="flex items-center gap-2 bg-black text-white px-3 py-1 rounded-full border-2 border-black font-mono text-sm">
            <span className="text-yellow-400">★</span>
            <span>LV.{level}</span>
            <span className="text-slate-500">|</span>
            <span>{xp} XP</span>
          </div>
        </div>

        <div className="flex gap-2">
          <BrutalButton onClick={() => setActiveTab('learn')} color={activeTab === 'learn' ? 'bg-cyan-300' : 'bg-white'} className="flex-1 text-sm px-2">
            <BookOpen size={16} /> LEARN
          </BrutalButton>
          <BrutalButton onClick={() => setActiveTab('game')} color={activeTab === 'game' ? 'bg-pink-300' : 'bg-white'} className="flex-1 text-sm px-2">
            <BrainCircuit size={16} /> COACH
          </BrutalButton>
        </div>
      </header>

      <main className="w-full max-w-md p-4 pb-24 flex-1 z-10">
        {notification && (
          <div className="fixed top-24 left-1/2 transform -translate-x-1/2 bg-yellow-400 border-2 border-black text-black px-6 py-2 rounded-full font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-bounce z-50 whitespace-nowrap">
            {notification}
          </div>
        )}
        {activeTab === 'learn' ? (
          <LearnMode vocabList={vocabList} addXp={addXp} />
        ) : (
          <GameMode vocabList={vocabList} addXp={addXp} student={student} submitScoreToSheet={submitScoreToSheet} />
        )}
      </main>
    </div>
  );
};

/**
 * ==========================================
 * 📖 學習模式
 * ==========================================
 */
const LearnMode = ({ vocabList, addXp }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentWord = vocabList[currentIndex];

  const handleNext = () => {
    addXp(5);
    setCurrentIndex((prev) => (prev + 1) % vocabList.length);
  };

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white border-2 border-black rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="bg-indigo-600 p-8 text-white flex flex-col items-center justify-center relative pattern-grid-lg">
          <span className="absolute top-4 left-4 bg-black text-white px-3 py-1 text-xs font-bold rounded-full border border-white/20">
            {currentWord.type}
          </span>
          <div className="mb-2 text-indigo-200 font-mono text-sm tracking-wide bg-indigo-800/50 px-2 py-1 rounded">
            {currentWord.ipa}
          </div>
          <h2 className="text-4xl font-black mb-2 text-center drop-shadow-md">{currentWord.word}</h2>
          <div className="flex gap-1 mb-4">
            {currentWord.syllables.map((syl, i) => (
              <span key={i} className={`text-sm px-2 py-0.5 rounded-md border ${i === currentWord.stressIndex ? 'bg-yellow-400 text-black font-black border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.5)] transform -translate-y-1' : 'bg-white/20 text-white/80 border-white/10'}`}>
                {syl}
              </span>
            ))}
          </div>
          <button onClick={() => speak(currentWord.word)} className="mt-1 p-3 bg-white text-black border-2 border-black rounded-full hover:bg-yellow-300 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[2px] active:shadow-none">
            <Volume2 size={24} />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-6">
          <div>
            <h3 className="font-black text-lg mb-1 flex items-center gap-2">
              <span className="bg-yellow-300 w-3 h-3 block rounded-full border border-black"></span> Meaning
            </h3>
            <p className="text-slate-700 font-medium leading-relaxed border-l-4 border-slate-200 pl-3">
              {currentWord.definition}
            </p>
          </div>
          
          {currentWord.wordFamily && currentWord.wordFamily.length > 0 && (
            <div className="bg-indigo-50 border border-indigo-200 p-3 rounded-xl flex flex-wrap gap-2 items-center">
              <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider flex items-center gap-1">
                <Link2 size={14} /> Word Family:
              </span>
              {currentWord.wordFamily.map((familyWord, idx) => (
                <div key={idx} className={`bg-white border ${familyWord.inPdf ? 'border-pink-400 border-2' : 'border-indigo-200'} px-2 py-1 rounded text-sm text-indigo-900 shadow-sm flex items-center gap-1`}>
                  <span className="font-bold">{familyWord.word}</span>
                  <span className="text-xs text-slate-400">({familyWord.type})</span>
                  <span className="text-xs text-indigo-400">{familyWord.meaning}</span>
                </div>
              ))}
            </div>
          )}

          <div>
             <h3 className="font-black text-lg mb-1 flex items-center gap-2">
              <span className="bg-green-400 w-3 h-3 block rounded-full border border-black"></span> Example
            </h3>
             <p className="text-slate-500 italic bg-slate-50 p-3 rounded-xl border border-slate-200 text-sm">
               "{currentWord.sentence}"
             </p>
          </div>

          <div className="bg-pink-50 p-4 rounded-2xl border-2 border-pink-200">
            <h3 className="font-black text-pink-600 mb-3 flex items-center gap-2">
              <Sparkles size={18} /> Mini Match
            </h3>
            <CollocationMatchGame collocations={currentWord.collocations} />
          </div>
        </div>
      </div>
      <BrutalButton onClick={handleNext} color="bg-black text-white" className="w-full text-lg py-4">
        NEXT WORD <ArrowRight />
      </BrutalButton>
    </div>
  );
};

const CollocationMatchGame = ({ collocations }) => {
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);

  useEffect(() => {
    const newItems = [];
    collocations.forEach((col, index) => {
      newItems.push({ id: `en-${index}`, text: col.en, type: 'en', matchId: index });
      newItems.push({ id: `cn-${index}`, text: col.cn, type: 'cn', matchId: index });
    });
    setItems(newItems.sort(() => Math.random() - 0.5));
    setMatchedIds([]);
    setSelectedId(null);
  }, [collocations]);

  const handleClick = (item) => {
    if (matchedIds.includes(item.id)) return;
    if (!selectedId) {
      setSelectedId(item.id);
    } else {
      const first = items.find(i => i.id === selectedId);
      const second = item;
      if (first.id === second.id) { setSelectedId(null); return; }
      if (first.matchId === second.matchId && first.type !== second.type) {
        setMatchedIds(prev => [...prev, first.id, second.id]);
        setSelectedId(null);
      } else {
        setSelectedId(second.id);
      }
    }
  };

  if (matchedIds.length === items.length && items.length > 0) {
    return (
      <div className="text-center py-4 animate-bounce">
        <span className="text-4xl">🎉</span>
        <p className="font-bold text-pink-600 mt-2">All Matched!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map(item => {
        const isMatched = matchedIds.includes(item.id);
        const isSelected = selectedId === item.id;
        if (isMatched) return null;
        return (
          <button key={item.id} onClick={() => handleClick(item)} className={`p-2 text-xs font-bold rounded-lg border-2 transition-all min-h-[50px] flex items-center justify-center text-center ${isSelected ? 'bg-yellow-300 border-black translate-y-[1px] shadow-none' : 'bg-white border-pink-200 shadow-[2px_2px_0px_0px_rgba(255,192,203,1)] hover:border-pink-400'}`}>
            {item.text}
          </button>
        );
      })}
    </div>
  );
};

/**
 * ==========================================
 * 🎮 遊戲模式首頁
 * ==========================================
 */
const GameMode = ({ vocabList, addXp, student, submitScoreToSheet }) => {
  const [gameType, setGameType] = useState(null);

  if (!gameType) {
    return (
      <div className="flex flex-col gap-4 h-full justify-center">
        <BrutalButton onClick={() => setGameType('speak')} color="bg-green-300" className="flex-row h-24 gap-4 text-xl justify-start px-6">
          <Mic size={36} className="text-black" />
          <div className="flex flex-col items-start">
            <span className="font-black leading-tight">PRO SPEAK</span>
            <span className="text-xs font-normal text-slate-800">發音挑戰 (隨機 {QUESTIONS_PER_ROUND} 題)</span>
          </div>
        </BrutalButton>

        <BrutalButton onClick={() => setGameType('spell')} color="bg-indigo-300" className="flex-row h-24 gap-4 text-xl justify-start px-6">
          <Keyboard size={36} className="text-white" />
          <div className="flex flex-col items-start text-white">
            <span className="font-black leading-tight">SPELL IT</span>
            <span className="text-xs font-normal opacity-80">課本單字聽寫 (題庫抽 {QUESTIONS_PER_ROUND} 題)</span>
          </div>
        </BrutalButton>

        <BrutalButton onClick={() => setGameType('fill')} color="bg-orange-300" className="flex-row h-24 gap-4 text-xl justify-start px-6 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-orange-400 rounded-full opacity-50"></div>
          <PenTool size={36} className="text-black" />
          <div className="flex flex-col items-start text-black">
            <span className="font-black leading-tight">FILL IN</span>
            <span className="text-xs font-normal opacity-80">搭配詞克漏字 (題庫抽 {QUESTIONS_PER_ROUND} 題)</span>
          </div>
        </BrutalButton>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <button onClick={() => setGameType(null)} className="self-start mb-4 bg-white border-2 border-black rounded-lg px-3 py-1 font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-[2px] flex items-center gap-2 text-sm">
        <RotateCcw size={14} /> EXIT
      </button>
      
      {gameType === 'speak' && <SpeakingGame vocabList={vocabList} addXp={addXp} submitScoreToSheet={submitScoreToSheet} onExit={() => setGameType(null)} />}
      {gameType === 'spell' && <SpellingGame vocabList={vocabList} addXp={addXp} submitScoreToSheet={submitScoreToSheet} onExit={() => setGameType(null)} />}
      {gameType === 'fill'  && <FillBlankGame vocabList={vocabList} addXp={addXp} submitScoreToSheet={submitScoreToSheet} onExit={() => setGameType(null)} />}
    </div>
  );
};

// 🗣️ 發音遊戲 (隨機抽題)
const SpeakingGame = ({ vocabList, addXp, submitScoreToSheet, onExit }) => {
  const [shuffledVocab, setShuffledVocab] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState(null); 
  const [transcript, setTranscript] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [gameXpEarned, setGameXpEarned] = useState(0);

  const recognitionRef = useRef(null);

  useEffect(() => {
    setShuffledVocab([...vocabList].sort(() => Math.random() - 0.5).slice(0, QUESTIONS_PER_ROUND));
  }, [vocabList]);

  const currentWord = shuffledVocab[currentIdx];

  useEffect(() => {
    if(!currentWord) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = 'en-US';
      recognitionRef.current.interimResults = false;
      recognitionRef.current.maxAlternatives = 1;

      recognitionRef.current.onresult = (event) => {
        const spokenWord = event.results[0][0].transcript.toLowerCase().trim();
        const cleanSpoken = spokenWord.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
        const targetWord = currentWord.word.toLowerCase();
        setTranscript(cleanSpoken);
        setIsListening(false);
        if (cleanSpoken === targetWord) { 
          setFeedback('correct'); 
          addXp(20); 
          setGameXpEarned(prev => prev + 20);
        } else { 
          setFeedback('incorrect'); 
          setShowHint(true); 
        }
      };
      recognitionRef.current.onerror = () => { setIsListening(false); setFeedback('error'); };
      recognitionRef.current.onend = () => { if (feedback === 'listening') setIsListening(false); }
    } else { setFeedback('unsupported'); }
  }, [currentWord]);

  if (shuffledVocab.length === 0) return null;
  if (isFinished) return <GameCompletionScreen gameName="Pro Speak (發音)" xpEarned={gameXpEarned} onSubmit={submitScoreToSheet} onExit={onExit} />;

  const toggleListening = () => {
    if (isListening) { recognitionRef.current?.stop(); setIsListening(false); } 
    else { setFeedback('listening'); setTranscript(""); setShowHint(false); recognitionRef.current?.start(); setIsListening(true); }
  };

  const nextWord = () => { 
    if (currentIdx + 1 >= shuffledVocab.length) {
      setIsFinished(true);
    } else {
      setFeedback(null); setTranscript(""); setShowHint(false); setCurrentIdx(prev => prev + 1); 
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 py-4 h-full relative">
      <div className="w-full text-center bg-white border-2 border-black p-6 rounded-3xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative">
        <span className="absolute top-4 right-4 text-xs font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded-full">
          {currentIdx + 1} / {shuffledVocab.length}
        </span>
        <h2 className="text-4xl font-black text-black mt-2 mb-2">{currentWord.word}</h2>
        <div className="flex flex-col items-center gap-2 mb-2">
           <span className="font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">{currentWord.ipa}</span>
           <div className="flex gap-1">
            {currentWord.syllables.map((syl, i) => (
              <span key={i} className={`text-xs px-2 py-1 rounded border ${i === currentWord.stressIndex ? 'bg-yellow-300 text-black font-bold border-black' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                {syl.toUpperCase()}
              </span>
            ))}
           </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center w-full z-10 min-h-[160px]">
        {feedback === 'correct' ? (
          <div className="animate-bounce-in text-center">
            <div className="w-20 h-20 bg-green-400 border-2 border-black rounded-full flex items-center justify-center mx-auto mb-2 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"><Check size={40} strokeWidth={4} /></div>
            <p className="text-green-700 font-black text-xl uppercase italic">Perfect!</p>
          </div>
        ) : feedback === 'incorrect' ? (
           <div className="text-center w-full">
            <div className="w-20 h-20 bg-red-400 border-2 border-black rounded-full flex items-center justify-center mx-auto mb-2 text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"><X size={40} strokeWidth={4} /></div>
            <p className="text-red-600 font-black text-xl uppercase italic">Keep Trying!</p>
            <div className="bg-white/80 px-4 py-2 rounded-lg border-2 border-dashed border-red-300 mt-2 inline-block">
              <p className="text-xs text-slate-500 uppercase font-bold">You said:</p><p className="text-lg font-bold text-black">"{transcript || '...'}"</p>
            </div>
          </div>
        ) : (
          <div className={`transition-all duration-300 ${isListening ? 'scale-110' : 'scale-100'}`}>
            <button onClick={toggleListening} className={`w-28 h-28 rounded-full border-4 border-black flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all ${isListening ? 'bg-pink-500 text-white animate-pulse' : 'bg-yellow-400 text-black hover:bg-yellow-300'}`}><Mic size={40} /></button>
            <p className="text-center mt-4 text-black font-black bg-white inline-block px-3 py-1 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-xs">{isListening ? "LISTENING..." : "TAP TO RECORD"}</p>
          </div>
        )}
      </div>
      {(showHint || feedback === 'incorrect') && (
        <div className="w-full bg-blue-100 border-2 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
           <div className="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
           <h4 className="font-black text-blue-800 text-sm flex items-center gap-2 mb-1"><Info size={16} /> COACH'S TIP</h4>
           <p className="text-sm font-medium text-blue-900 leading-snug">{currentWord.tips}</p>
        </div>
      )}
      <div className="w-full space-y-3 mt-auto">
        {feedback === 'incorrect' && <BrutalButton onClick={() => {setFeedback(null); setTranscript("");}} color="bg-yellow-400" className="w-full"><RefreshCcw size={20} /> TRY AGAIN</BrutalButton>}
        {(feedback === 'correct' || feedback === 'incorrect') && <BrutalButton onClick={nextWord} color="bg-black text-white" className="w-full">{currentIdx + 1 >= shuffledVocab.length ? "FINISH" : "NEXT WORD"} <ArrowRight size={20} /></BrutalButton>}
      </div>
    </div>
  );
};

// ⌨️ 拼字遊戲 (嚴格過濾：僅考出現在 PDF 中的粗體字，包含主要單字及 PDF 明列之衍生字)
const SpellingGame = ({ vocabList, addXp, submitScoreToSheet, onExit }) => {
  const [shuffledTasks, setShuffledTasks] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("playing");
  const [isFinished, setIsFinished] = useState(false);
  const [gameXpEarned, setGameXpEarned] = useState(0);

  const inputRef = useRef(null);

  useEffect(() => {
    let tasks = [];
    let seenWords = new Set(); // 避免動詞與名詞同形的單字重複出題
    
    vocabList.forEach(item => {
      const mainLower = item.word.toLowerCase();
      if (!seenWords.has(mainLower)) {
         tasks.push({ word: item.word, definition: item.definition, type: item.type, isMain: true, mainWord: item.word });
         seenWords.add(mainLower);
      }
      
      if (item.wordFamily) {
        item.wordFamily.forEach(fam => {
          const famLower = fam.word.toLowerCase();
          // 只收錄 inPdf 為 true 且沒出過題的單字
          if (fam.inPdf && !seenWords.has(famLower)) {
            tasks.push({ word: fam.word, definition: fam.meaning, type: fam.type, isMain: false, mainWord: item.word });
            seenWords.add(famLower);
          }
        });
      }
    });
    setShuffledTasks(tasks.sort(() => Math.random() - 0.5).slice(0, QUESTIONS_PER_ROUND));
  }, [vocabList]);

  const currentTask = shuffledTasks[currentIdx];

  useEffect(() => {
    if(status === 'playing' && !isFinished && currentTask) {
        setTimeout(() => window.speechSynthesis.speak(new SpeechSynthesisUtterance(currentTask.word)), 500);
        inputRef.current?.focus();
    }
  }, [currentIdx, status, currentTask, isFinished]);

  if (shuffledTasks.length === 0) return null;
  if (isFinished) return <GameCompletionScreen gameName="Spell It (拼字)" xpEarned={gameXpEarned} onSubmit={submitScoreToSheet} onExit={onExit} />;

  const checkAnswer = (e) => {
    e.preventDefault();
    if (input.trim().toLowerCase() === currentTask.word.toLowerCase()) {
      setStatus('correct'); 
      addXp(30); 
      setGameXpEarned(prev => prev + 30);
      window.speechSynthesis.speak(new SpeechSynthesisUtterance("Correct!"));
    } else { setStatus('wrong'); }
  };

  const nextWord = () => { 
    if (currentIdx + 1 >= shuffledTasks.length) {
      setIsFinished(true);
    } else {
      setInput(""); setStatus("playing"); setCurrentIdx(prev => prev + 1); 
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 py-6 h-full">
        <div className="w-full text-center flex-1 flex flex-col justify-center bg-white border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative">
            <span className="absolute top-4 right-4 text-xs font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded-full">
              {currentIdx + 1} / {shuffledTasks.length}
            </span>
            <button onClick={() => window.speechSynthesis.speak(new SpeechSynthesisUtterance(currentTask.word))} className="mx-auto w-20 h-20 bg-cyan-300 border-2 border-black rounded-full flex items-center justify-center text-black mb-6 hover:bg-cyan-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[1px] active:shadow-none"><Volume2 size={32} /></button>
            
            <p className="text-slate-800 font-bold px-4 mb-2 min-h-[3rem]">{currentTask.definition}</p>
            
            <div className="text-xs font-bold text-white bg-black py-1 px-3 rounded-full self-center mb-8 inline-block">
                {currentTask.type} • {currentTask.word.length} letters
                {!currentTask.isMain && <span className="ml-2 text-yellow-300">({currentTask.mainWord} 衍生字)</span>}
            </div>

            <form onSubmit={checkAnswer} className="w-full relative">
                <input ref={inputRef} type="text" value={input} onChange={(e) => { setInput(e.target.value); if(status==='wrong') setStatus('playing'); }} disabled={status === 'correct'} className={`w-full text-center text-3xl font-black py-4 bg-slate-50 border-b-4 focus:outline-none transition-colors rounded-t-lg ${status === 'correct' ? 'border-green-500 text-green-600 bg-green-50' : status === 'wrong' ? 'border-red-500 text-red-500 bg-red-50' : 'border-slate-300 focus:border-indigo-500 text-black'}`} placeholder="Type here..." autoCorrect="off" spellCheck="false" />
            </form>
            {status === 'correct' && <div className="mt-4 text-green-600 font-black flex items-center justify-center gap-2 animate-bounce"><Check size={20} strokeWidth={4} /> CORRECT! +30 XP</div>}
            {status === 'wrong' && <div className="mt-4 text-red-500 font-black flex items-center justify-center gap-2"><X size={20} strokeWidth={4} /> INCORRECT</div>}
        </div>
        {status === 'correct' ? <BrutalButton onClick={nextWord} color="bg-green-400" className="w-full text-lg">{currentIdx + 1 >= shuffledTasks.length ? "FINISH" : "NEXT WORD"}</BrutalButton> : <BrutalButton onClick={checkAnswer} color="bg-black text-white" className="w-full text-lg">CHECK ANSWER</BrutalButton>}
    </div>
  );
};

/**
 * 🆕 填空遊戲 (視覺化：首字母 + 格數填空)
 */
const FillBlankGame = ({ vocabList, addXp, submitScoreToSheet, onExit }) => {
  const [shuffledQs, setShuffledQs] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("playing");
  const [showTrans, setShowTrans] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [gameXpEarned, setGameXpEarned] = useState(0); 
  
  const inputRef = useRef(null);

  useEffect(() => {
    let qs = [];
    vocabList.forEach(item => {
        if (item.fillBlank) qs.push({ ...item.fillBlank, category: 'Collocation', mainWord: item.word });
        if (item.wordFamily) {
            item.wordFamily.forEach(fam => {
                if(fam.fillBlank) qs.push({ ...fam.fillBlank, category: 'Derivative', mainWord: item.word });
            });
        }
    });
    setShuffledQs(qs.sort(() => Math.random() - 0.5).slice(0, QUESTIONS_PER_ROUND));
  }, [vocabList]);

  useEffect(() => {
    if(status === 'playing' && !isFinished) {
      inputRef.current?.focus();
    }
  }, [currentIdx, status, isFinished]);

  if (shuffledQs.length === 0) return null;
  if (isFinished) return <GameCompletionScreen gameName="Fill In (填空)" xpEarned={gameXpEarned} onSubmit={submitScoreToSheet} onExit={onExit} />;

  const currentQ = shuffledQs[currentIdx];

  const checkAnswer = (e) => {
    e.preventDefault();
    const cleanInput = input.trim().toLowerCase().replace(/[.,!]/g, '');
    const cleanAnswer = currentQ.answer.toLowerCase().replace(/[.,!]/g, '');
    
    if (cleanInput === cleanAnswer) {
      setStatus('correct');
      addXp(40);
      setGameXpEarned(prev => prev + 40);
    } else {
      setStatus('wrong');
    }
  };

  const nextQuestion = () => {
    if (currentIdx + 1 >= shuffledQs.length) {
      setIsFinished(true);
    } else {
      setInput("");
      setStatus("playing");
      setShowTrans(false);
      setCurrentIdx((prev) => prev + 1);
    }
  };

  // 生成首字母與底線視覺化格數的函數
  const renderSentence = () => {
    const parts = currentQ.sentence.split("_____");
    if (parts.length <= 1) return currentQ.sentence;

    return (
      <span className="leading-loose text-xl">
        {parts.map((part, index) => (
          <React.Fragment key={index}>
            {part}
            {index < parts.length - 1 && (
              <span className="inline-flex mx-2 align-middle gap-3">
                {status === 'correct' ? (
                  <span className="text-green-600 font-bold border-b-4 border-green-500 px-2 leading-none pb-1">{currentQ.answer}</span>
                ) : (
                  currentQ.answer.split(' ').map((word, wIdx) => (
                    <span key={wIdx} className="flex gap-[3px]">
                      {word.split('').map((char, cIdx) => {
                        // 忽略符號，只渲染字母的底線格
                        const isLetter = /[a-zA-Z]/.test(char);
                        if (!isLetter) {
                          return <span key={cIdx} className="font-bold text-slate-800 self-end pb-1">{char}</span>;
                        }
                        return (
                          <span 
                            key={cIdx} 
                            className={`w-4 border-b-4 ${status === 'wrong' ? 'border-red-500 text-red-500' : 'border-slate-800 text-slate-800'} inline-flex justify-center items-end text-lg font-black pb-0.5 transition-colors`}
                          >
                            {cIdx === 0 ? char : '\u00A0'}
                          </span>
                        );
                      })}
                    </span>
                  ))
                )}
              </span>
            )}
          </React.Fragment>
        ))}
      </span>
    );
  };

  return (
    <div className="flex flex-col items-center gap-6 py-4 h-full">
      <div className="w-full flex-1 flex flex-col justify-start bg-white border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <span className={`font-black text-xs px-2 py-1 rounded border ${currentQ.category === 'Collocation' ? 'bg-orange-100 text-orange-700 border-orange-300' : 'bg-purple-100 text-purple-700 border-purple-300'}`}>
            {currentQ.category === 'Collocation' ? 'Collocation Challenge' : `${currentQ.mainWord} 衍生字`}
          </span>
          <span className="text-xs text-slate-400 font-bold bg-slate-100 px-2 py-1 rounded-full">
            Q {currentIdx + 1} / {shuffledQs.length}
          </span>
        </div>

        <div className="font-medium text-slate-800 mb-6 flex-1 flex flex-col justify-center">
          {renderSentence()}
        </div>

        <button 
          onClick={() => setShowTrans(!showTrans)}
          className="self-start text-sm text-blue-600 font-bold mb-4 hover:underline"
        >
          {showTrans ? "Hide Translation" : "Show Translation (Hint)"}
        </button>
        
        {showTrans && (
          <div className="bg-slate-50 border-l-4 border-blue-400 p-3 mb-4 text-sm font-medium text-slate-600 rounded-r">
            {currentQ.translation}
          </div>
        )}

        <form onSubmit={checkAnswer} className="w-full relative mt-auto">
            <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => {
                    setInput(e.target.value);
                    if (status === 'wrong') setStatus('playing');
                }}
                disabled={status === 'correct'}
                className={`w-full text-center text-xl font-bold py-4 bg-orange-50 border-2 focus:outline-none transition-colors rounded-xl ${
                    status === 'correct' ? 'border-green-500 text-green-600 bg-green-50' :
                    status === 'wrong' ? 'border-red-500 text-red-500' :
                    'border-black focus:border-orange-500 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                }`}
                placeholder="Type the missing phrase..."
                autoCorrect="off"
                spellCheck="false"
            />
            
            {status === 'wrong' && (
              <div className="text-xs text-red-500 mt-2 text-center font-bold animate-pulse">
                Incorrect. Hint: Look at the initials in the blank slots above.
              </div>
            )}
        </form>
      </div>

      {status === 'correct' ? (
          <BrutalButton onClick={nextQuestion} color="bg-green-400" className="w-full text-lg">
            <Check size={20} /> {currentIdx + 1 >= shuffledQs.length ? "FINISH" : "NEXT"} +40 XP
          </BrutalButton>
      ) : (
          <BrutalButton onClick={checkAnswer} color="bg-black text-white" className="w-full text-lg">
              CHECK ANSWER
          </BrutalButton>
      )}
    </div>
  );
};

export default App;