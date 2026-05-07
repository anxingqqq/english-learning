/**
 * 英语升学考试学习网站 - 内容数据
 * 你可以直接修改这个文件里的内容，不需要懂代码
 */

const SITE_DATA = {
  // ========== 网站信息 ==========
  siteInfo: {
    name: '英语升学考试',
    subtitle: '零基础 · 从0到1学英语',
    description: '专为考研英语、专升本英语设计的在线学习平台，从零基础开始，循序渐进掌握英语。'
  },

  // ========== 课程模块 ==========
  modules: [
    {
      id: 'writing',
      title: '写作练习',
      icon: '✍️',
      description: '从零开始练习英语写作，包含考研、专升本各类题型',
      status: 'active',
      color: '#4F46E5'
    },
    {
      id: 'reading',
      title: '阅读练习',
      icon: '📖',
      description: '精读与泛读训练，提升阅读理解能力',
      status: 'coming-soon',
      color: '#0891B2'
    },
    {
      id: 'translation',
      title: '翻译练习',
      icon: '🔄',
      description: '英译中、中译英双向训练',
      status: 'coming-soon',
      color: '#059669'
    },
    {
      id: 'vocabulary',
      title: '词汇学习',
      icon: '📚',
      description: '高频词汇积累，词根词缀记忆法',
      status: 'coming-soon',
      color: '#D97706'
    }
  ],

  // ========== 写作题库 ==========
  writingPrompts: [
    // ---- 考研英语 ----
    {
      id: 'ky-001',
      examType: '考研英语',
      title: '环境保护与个人责任',
      prompt: 'Write an essay of 160-200 words based on the following drawing. In your essay, you should:\n1) describe the drawing briefly,\n2) interpret its intended meaning, and\n3) give your comments.',
      description: '描述一幅关于环保的漫画，阐述其寓意并发表评论',
      imageDesc: '漫画描述：一个人正在捡起地上的垃圾，身后留下一串干净的脚印。远处有工厂正在排放浓烟。',
      wordTarget: '160-200',
      difficulty: 'medium',
      sample: 'As is vividly shown in the cartoon, a young man is picking up the garbage on the ground, leaving a trail of clean footprints behind him. In the distance, factories are emitting heavy smoke into the sky, which sharply contrasts with the man\'s behavior.\n\nThe intended meaning of this drawing is thought-provoking. It highlights the significance of individual actions in environmental protection. While many people tend to wait for government policies or large-scale campaigns, the cartoon reminds us that every small effort counts. If everyone took the initiative to protect the environment, the cumulative effect would be remarkable.\n\nFrom my perspective, environmental protection is not only the responsibility of governments and corporations but also the duty of every individual. We should start with small actions in our daily lives, such as reducing waste, recycling, and conserving energy. Only by working together can we create a cleaner and more sustainable world.',
      tips: [
        '首段描述漫画内容，注意时态使用一般现在时',
        '第二段解读漫画寓意，提出论点',
        '第三段发表个人评论，给出建议或展望',
        '注意连接词的使用，使文章连贯'
      ],
      scoringCriteria: {
        content: '内容完整，涵盖题目要求的所有要点',
        organization: '结构清晰，段落之间衔接自然',
        language: '语法正确，词汇丰富，句式多样',
        accuracy: '拼写和标点正确'
      }
    },
    {
      id: 'ky-002',
      examType: '考研英语',
      title: '网络时代的社交关系',
      prompt: 'Write an essay of 160-200 words based on the following statement:\n"Social media has changed the way people communicate with each other."\nDo you agree or disagree? Use specific reasons and examples to support your answer.',
      description: '论述社交媒体如何改变了人们的社交方式',
      wordTarget: '160-200',
      difficulty: 'medium',
      sample: 'The advent of social media has undoubtedly revolutionized interpersonal communication. From my perspective, while it has brought convenience, it has also posed challenges to genuine human connection.\n\nOn the one hand, social media platforms enable us to maintain relationships across vast distances. We can instantly share our lives with friends and family through photos, messages, and video calls. This instant connectivity is especially valuable for those who live far from their loved ones.\n\nOn the other hand, the quality of online interaction often fails to match face-to-face communication. People tend to present idealized versions of themselves online, leading to superficial relationships. Moreover, excessive screen time has been linked to decreased empathy and increased loneliness.\n\nIn conclusion, social media is a double-edged sword. It has made communication more convenient but potentially less meaningful. I believe we should harness its benefits while remaining mindful of maintaining authentic connections in the real world.',
      tips: [
        '首段明确提出你的观点（同意/不同意/辩证看待）',
        '主体段分别讨论利弊，每段一个中心论点',
        '使用具体例子支持论点',
        '结尾总结并重申观点'
      ],
      scoringCriteria: {
        content: '论点明确，论据充分',
        'organization': '逻辑清晰，段落层次分明',
        'language': '词汇和句式丰富多样',
        'accuracy': '语法准确，表达地道'
      }
    },
    {
      id: 'ky-003',
      examType: '考研英语',
      title: '大学生选择专业',
      prompt: 'Write an essay of 160-200 words based on the following chart. The chart shows the factors that college students consider when choosing their majors: interest (45%), job prospects (30%), parents\' advice (15%), and others (10%).',
      description: '根据图表分析大学生选择专业的考虑因素',
      wordTarget: '160-200',
      difficulty: 'hard',
      sample: 'The bar chart above illustrates the primary factors that influence college students\' choice of majors. According to the data, personal interest accounts for the largest proportion at 45%, followed by job prospects at 30%. Parental advice and other factors constitute 15% and 10% respectively.\n\nThe chart reveals a positive trend: most students prioritize their genuine interests when selecting majors. This is encouraging because passion for one\'s field of study often leads to better academic performance and long-term career satisfaction. However, it is also noteworthy that nearly one-third of students place job prospects first, reflecting the practical pressures of today\'s competitive job market.\n\nIn my opinion, students should strike a balance between interest and practicality. While following one\'s passion is important, it is equally crucial to consider career opportunities and market demand. Universities should provide more career guidance to help students make informed decisions.',
      tips: [
        '首段描述图表数据，注意数据引用要准确',
        '第二段分析数据背后的原因和趋势',
        '第三段给出个人看法和建议',
        '描述数据时使用占比表达：account for / constitute / represent'
      ],
      scoringCriteria: {
        content: '准确描述图表数据，分析到位',
        'organization': '结构完整，信息呈现有序',
        'language': '图表描述用语准确，表达多样',
        'accuracy': '数据引用准确，语法正确'
      }
    },
    {
      id: 'ky-004',
      examType: '考研英语',
      title: '科技与传统文化',
      prompt: 'Write an essay of 160-200 words based on the following topic:\n"How can technology help preserve traditional culture?"\nProvide specific examples to illustrate your points.',
      description: '论述科技如何帮助保护传统文化',
      wordTarget: '160-200',
      difficulty: 'hard',
      sample: 'In an era of rapid technological advancement, the preservation of traditional culture has taken on new dimensions. I firmly believe that technology, rather than threatening cultural heritage, can serve as a powerful tool for its preservation and promotion.\n\nFirst and foremost, digital technology enables us to document and archive cultural artifacts in unprecedented detail. Museums around the world are using 3D scanning to create digital replicas of precious relics, ensuring that even if the originals are damaged, their digital records will endure. Similarly, intangible cultural heritage such as folk music and traditional crafts can be recorded and shared through audio and video platforms.\n\nFurthermore, the internet and social media provide new channels for cultural education and dissemination. Young people who might never visit a traditional opera can watch performances online, sparking their interest in these art forms. Online courses and virtual reality experiences make cultural learning more accessible than ever before.\n\nIn conclusion, technology offers unprecedented opportunities for cultural preservation. The key lies in using these tools thoughtfully and purposefully.',
      tips: [
        '首段明确立场——科技是保护而非威胁',
        '主体段用具体例证支持论点（数字化、互联网等）',
        '注意不要偏题——重点在"保护"而非"冲击"',
        '使用过渡词使文章流畅'
      ],
      scoringCriteria: {
        content: '论点有力，例证具体充分',
        'organization': '逻辑连贯，论证层层递进',
        'language': '词汇丰富，句式多样',
        'accuracy': '表达准确，语言地道'
      }
    },
    {
      id: 'ky-005',
      examType: '考研英语',
      title: '大学生创业',
      prompt: 'Write an essay of 160-200 words based on the following topic:\n"Should college students start their own businesses or find regular jobs?"\nGive reasons and examples to support your opinion.',
      description: '论述大学生应该创业还是就业',
      wordTarget: '160-200',
      difficulty: 'easy',
      sample: 'The question of whether college students should start businesses or seek employment has sparked heated debate. In my view, while entrepreneurship offers valuable opportunities, finding a regular job is a more practical choice for most graduates.\n\nStarting a business can be an exciting journey. It allows young people to pursue their passions, develop leadership skills, and potentially achieve financial independence. Some successful entrepreneurs, such as Mark Zuckerberg, started their ventures while still in college.\n\nHowever, entrepreneurship also involves considerable risks. Most startups fail within the first few years, and students often lack the experience, capital, and networks necessary for success. A regular job, by contrast, provides stable income, professional training, and valuable industry experience that can serve as a solid foundation for future career development.\n\nIn summary, while entrepreneurship suits a small number of well-prepared students, most graduates should first gain work experience before considering starting their own businesses.',
      tips: [
        '开头段引出话题并表明观点',
        '主体段用对比结构：创业的优点 vs 就业的优点',
        '使用名人例子增加说服力',
        '结尾给出明确建议'
      ],
      scoringCriteria: {
        content: '观点明确，论证合理',
        'organization': '结构清晰，对比鲜明',
        'language': '表达准确，词汇恰当',
        'accuracy': '语法正确，无明显错误'
      }
    },

    // ---- 专升本英语 ----
    {
      id: 'zsb-001',
      examType: '专升本英语',
      title: '我最好的朋友',
      prompt: 'Write a composition of about 100-120 words describing your best friend. Include:\n1) who this person is,\n2) what he/she is like,\n3) why you value this friendship.',
      description: '描述你最好的朋友，包括身份、性格特点和友谊的价值',
      wordTarget: '100-120',
      difficulty: 'easy',
      sample: 'My best friend is Li Ming, whom I have known since primary school. He is a tall and outgoing person with a warm smile that makes everyone feel comfortable.\n\nLi Ming is not only kind-hearted but also very reliable. Whenever I encounter difficulties, he is always the first person to offer help. He has a great sense of humor and can always cheer me up when I feel down.\n\nI value this friendship because we trust and understand each other completely. We have shared both happy and sad moments together, and our bond has grown stronger over time. A true friend like Li Ming is indeed a precious treasure in my life.',
      tips: [
        '使用简单句和并列句，避免过于复杂的句式',
        '注意形容词的使用，让人物更生动',
        '结尾表达对友谊的感悟',
        '字数控制在100-120词之间'
      ],
      scoringCriteria: {
        content: '完整描述了朋友的三个要点',
        'organization': '段落分明，逻辑通顺',
        'language': '用词准确，句式基本正确',
        'accuracy': '语法和拼写基本正确'
      }
    },
    {
      id: 'zsb-002',
      examType: '专升本英语',
      title: '我的家乡',
      prompt: 'Write a composition of about 100-120 words introducing your hometown. You should:\n1) describe the location and scenery,\n2) mention local food or customs,\n3) explain why you love your hometown.',
      description: '介绍你的家乡，包括地理位置、风土人情和你的感受',
      wordTarget: '100-120',
      difficulty: 'easy',
      sample: 'My hometown is a small city in Shandong Province, located near the coast. It is known for its beautiful beaches and fresh sea air. The streets are lined with tall trees, and the scenery changes with the seasons.\n\nOne thing I love most about my hometown is the local food. The seafood is fresh and delicious, especially the steamed fish and grilled squid. During festivals, we have traditional performances and make special snacks that I cannot find anywhere else.\n\nI love my hometown because it is where I grew up and where my family lives. Every time I return, I feel a sense of peace and belonging. No matter where I go, my hometown will always be a special place in my heart.',
      tips: [
        '先写地理位置和自然风光',
        '介绍1-2个特色食物或风俗',
        '结尾表达情感——为什么爱家乡',
        '可以用比较级让描述更生动'
      ],
      scoringCriteria: {
        content: '涵盖地点、特色和个人感受三个方面',
        'organization': '结构完整，内容衔接自然',
        'language': '词汇使用恰当，句型基本正确',
        'accuracy': '无明显语法错误'
      }
    },
    {
      id: 'zsb-003',
      examType: '专升本英语',
      title: '手机对生活的影响',
      prompt: 'Write a composition of about 120-150 words on the topic "The Impact of Mobile Phones on Our Life". You should:\n1) describe how mobile phones are used in daily life,\n2) discuss both the advantages and disadvantages,\n3) give your own opinion.',
      description: '论述手机对日常生活的影响，包括利弊和你的看法',
      wordTarget: '120-150',
      difficulty: 'medium',
      sample: 'Mobile phones have become an indispensable part of our daily lives. From communication to entertainment, these devices serve multiple purposes and have significantly changed the way we live.\n\nOn the positive side, mobile phones make communication convenient and instant. We can call, text, or video chat with people anywhere in the world. They also provide access to a wealth of information and services, such as online banking, navigation, and education. For students, learning apps on smartphones offer new ways to study English and other subjects.\n\nHowever, mobile phones also have drawbacks. Many people, especially young people, spend too much time on their phones, which affects their study and sleep. Staring at screens for long hours is also harmful to our eyes.\n\nIn my opinion, mobile phones are useful tools, but we should use them wisely. It is important to set limits and not let our phones control our lives.',
      tips: [
        '开头介绍手机的普遍性和重要性',
        '分别讨论利弊，每个方面写2-3句',
        '结尾给出自己的看法和建议',
        '使用on one hand / on the other hand等连接词'
      ],
      scoringCriteria: {
        content: '全面讨论手机的利弊',
        'organization': '层次分明，观点明确',
        'language': '词汇和句型使用恰当',
        'accuracy': '语法基本准确'
      }
    },
    {
      id: 'zsb-004',
      examType: '专升本英语',
      title: '健康的生活方式',
      prompt: 'Write a composition of about 120-150 words on how to live a healthy life. Include:\n1) the importance of a balanced diet,\n2) the benefits of regular exercise,\n3) other healthy habits you recommend.',
      description: '论述如何保持健康的生活方式',
      wordTarget: '120-150',
      difficulty: 'medium',
      sample: 'Living a healthy lifestyle is essential for both physical and mental well-being. In my opinion, a healthy life consists of three key elements: balanced diet, regular exercise, and good habits.\n\nFirst, a balanced diet is the foundation of good health. We should eat more fruits, vegetables, and whole grains while reducing the intake of junk food and sugary drinks. Drinking enough water every day is also very important.\n\nSecond, regular exercise helps us stay fit and energetic. Even simple activities like walking, jogging, or cycling for 30 minutes a day can make a big difference. Exercise not only strengthens our body but also relieves stress.\n\nThird, we should develop good habits such as getting enough sleep, managing stress, and avoiding smoking and excessive drinking. These habits contribute to long-term health.\n\nIn conclusion, by maintaining a balanced diet, exercising regularly, and cultivating good habits, everyone can enjoy a healthier and happier life.',
      tips: [
        '开头总起——健康生活的重要性',
        '主体段分三个方面，每段一个主题',
        '使用first / second / third等顺序词',
        '结尾简单总结'
      ],
      scoringCriteria: {
        content: '涵盖饮食、运动和其他习惯三个方面',
        'organization': '条理清晰，内容充实',
        'language': '表达流畅，用词恰当',
        'accuracy': '语法正确，拼写无误'
      }
    },
    {
      id: 'zsb-005',
      examType: '专升本英语',
      title: '难忘的一天',
      prompt: 'Write a composition of about 100-120 words about an unforgettable day in your life. You should:\n1) describe when and where it happened,\n2) explain what made it special,\n3) tell how you felt about it.',
      description: '描述你生活中难忘的一天',
      wordTarget: '100-120',
      difficulty: 'easy',
      sample: 'One of the most unforgettable days in my life was the day I received my college admission letter. It was a hot summer afternoon in July, and I was at home waiting anxiously.\n\nWhen the postman arrived with the letter, my heart was beating fast. I opened it with trembling hands and saw the words "Congratulations! You have been admitted." I could not believe my eyes at first. Tears of joy streamed down my face as I ran to tell my parents the good news.\n\nThat day was special because all my hard work had paid off. It marked the beginning of a new chapter in my life. The feeling of accomplishment and happiness is something I will never forget.',
      tips: [
        '选择有真情实感的经历',
        '使用过去时态叙述',
        '描写细节让读者有画面感',
        '结尾升华——这件事对你的意义'
      ],
      scoringCriteria: {
        content: '叙事完整，细节生动',
        'organization': '时间顺序清晰',
        'language': '时态正确，用词恰当',
        'accuracy': '语法和拼写基本正确'
      }
    }
  ],

  // ========== 学习资源 ==========
  learningTips: [
    {
      title: '零基础如何开始',
      tips: [
        '先从26个英文字母和基本发音开始',
        '每天背5-10个基础词汇',
        '学习最基本的语法：be动词、一般现在时',
        '尝试用英语写1-2句话的日记'
      ]
    },
    {
      title: '写作提升技巧',
      tips: [
        '多读范文，积累好词好句',
        '先模仿后创作，从改写开始',
        '注意文章结构：开头-主体-结尾',
        '写完检查：内容是否完整？语法是否正确？'
      ]
    },
    {
      title: '备考建议',
      tips: [
        '了解考试大纲和评分标准',
        '每周至少练习写作2-3篇',
        '积累各类话题的常用表达',
        '找老师或同学帮忙修改作文'
      ]
    }
  ],

  // ========== 考试信息 ==========
  examInfo: {
    '考研英语': {
      fullName: '全国硕士研究生入学统一考试英语',
      sections: ['完形填空', '阅读理解', '翻译', '写作'],
      writingFormat: '大作文（160-200词）+ 小作文（约100词）',
      totalScore: 100,
      writingScore: 30
    },
    '专升本英语': {
      fullName: '专升本考试英语',
      sections: ['词汇语法', '阅读理解', '翻译', '写作'],
      writingFormat: '短文写作（100-150词）',
      totalScore: 150,
      writingScore: 30
    }
  }
};
