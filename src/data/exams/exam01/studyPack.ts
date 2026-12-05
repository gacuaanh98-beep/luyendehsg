import type { GrammarPoint, ReadingFlowMap, VocabExercises, VocabItem } from '../../../types/exam.ts';

/**
 * Gói ôn tập sau nộp bài cho Đề 1 (HSG Anh 12 THPT Hoàng Quốc Việt 2025–2026):
 * - Từ vựng & cụm từ C1–C2 trích trực tiếp từ đề
 * - 3 dạng bài tập từ vựng có chấm điểm (nối nghĩa, điền từ, trắc nghiệm)
 * - Ngữ pháp trọng tâm xuất hiện trong đề
 * - Mạch thông tin từng bài đọc (EN trái — VI phải, hỗ trợ chế độ ẩn từ khóa)
 */
export const EXAM_01_VOCABULARY: VocabItem[] = [
  {
    id: 'v1',
    term: 'ever-evolving',
    ipa: '/ˌev.ər ɪˈvɒl.vɪŋ/',
    partOfSpeech: 'adj',
    meaningVi: 'không ngừng biến đổi, phát triển liên tục',
    collocations: ['ever-evolving landscape', 'ever-evolving surroundings', 'ever-evolving technology'],
    exampleEn: 'Urban residents need resilience to adapt to ever-evolving, high-tech surroundings.',
    exampleVi: 'Cư dân đô thị cần sức bền bỉ để thích nghi với môi trường công nghệ cao không ngừng biến đổi.',
    questionRef: 'Câu 17',
  },
  {
    id: 'v2',
    term: 'roll out',
    ipa: '/rəʊl aʊt/',
    partOfSpeech: 'phrasal verb',
    meaningVi: 'triển khai, chính thức tung ra (chương trình, sáng kiến, sản phẩm)',
    collocations: ['roll out initiatives', 'roll out a new policy', 'roll out across the country'],
    exampleEn: 'Urban planners should roll out initiatives aimed at creating green spaces.',
    exampleVi: 'Các nhà quy hoạch đô thị nên triển khai những sáng kiến hướng tới tạo không gian xanh.',
    questionRef: 'Câu 18',
  },
  {
    id: 'v3',
    term: 'spearhead',
    ipa: '/ˈspɪə.hed/',
    partOfSpeech: 'verb',
    meaningVi: 'dẫn đầu, tiên phong thúc đẩy (nỗ lực, chiến dịch)',
    collocations: ['spearhead efforts', 'spearhead a campaign', 'spearhead reform'],
    exampleEn: 'Leaders must spearhead efforts to unite communities across demographic lines.',
    exampleVi: 'Các nhà lãnh đạo cần tiên phong thúc đẩy nỗ lực gắn kết các cộng đồng.',
    questionRef: 'Câu 19',
  },
  {
    id: 'v4',
    term: 'equilibrium',
    ipa: '/ˌiː.kwɪˈlɪb.ri.əm/',
    partOfSpeech: 'noun',
    meaningVi: 'trạng thái cân bằng ổn định (giữa các lực/yếu tố)',
    collocations: ['achieve equilibrium', 'ecological equilibrium', 'maintain a delicate equilibrium'],
    exampleEn: 'Sustainable cities rely on an equilibrium between technological progress and social equity.',
    exampleVi: 'Thành phố bền vững dựa vào sự cân bằng giữa tiến bộ công nghệ và công bằng xã hội.',
    questionRef: 'Câu 21',
  },
  {
    id: 'v5',
    term: 'inequity',
    ipa: '/ɪnˈek.wə.ti/',
    partOfSpeech: 'noun',
    meaningVi: 'sự bất công, bất bình đẳng',
    collocations: ['address inequities', 'social/economic inequities', 'inequities in access'],
    exampleEn: 'Addressing inequities in urban access is crucial for fostering inclusive growth.',
    exampleVi: 'Giải quyết những bất bình đẳng trong tiếp cận đô thị là then chốt để tăng trưởng bao trùm.',
    questionRef: 'Câu 22',
  },
  {
    id: 'v6',
    term: 'warm to (something)',
    ipa: '/wɔːm tuː/',
    partOfSpeech: 'phrasal verb',
    meaningVi: 'dần yêu thích, cởi mở đón nhận điều gì đó',
    collocations: ['warm to an idea', 'warm to new technologies', 'quickly warm to someone'],
    exampleEn: 'Professionals must warm to new technologies rather than resisting change.',
    exampleVi: 'Người đi làm cần cởi mở đón nhận công nghệ mới thay vì chống lại sự thay đổi.',
    questionRef: 'Câu 24',
  },
  {
    id: 'v7',
    term: 'synergy',
    ipa: '/ˈsɪn.ə.dʒi/',
    partOfSpeech: 'noun',
    meaningVi: 'sức mạnh cộng hưởng (kết hợp tạo hiệu quả vượt trội)',
    collocations: ['create synergy between A and B', 'creative synergy', 'team synergy'],
    exampleEn: 'The synergy between human expertise and artificial intelligence defines modern productivity.',
    exampleVi: 'Sự cộng hưởng giữa chuyên môn con người và AI định hình năng suất thời hiện đại.',
    questionRef: 'Câu 27',
  },
  {
    id: 'v8',
    term: 'untangle',
    ipa: '/ʌnˈtæŋ.ɡəl/',
    partOfSpeech: 'verb',
    meaningVi: 'tháo gỡ (vấn đề phức tạp rối rắm)',
    collocations: ['untangle complex problems', 'untangle a mystery', 'untangle legal issues'],
    exampleEn: 'Companies must untangle complex problems through systematic analysis.',
    exampleVi: 'Doanh nghiệp cần tháo gỡ các vấn đề phức tạp bằng phân tích có hệ thống.',
    questionRef: 'Câu 28',
  },
  {
    id: 'v9',
    term: 'cut and dried',
    ipa: '/ˌkʌt ən ˈdraɪd/',
    partOfSpeech: 'idiom (adj)',
    meaningVi: 'rành mạch, dứt khoát, định sẵn không cần bàn cãi',
    collocations: ['cut and dried opinions', 'a cut-and-dried case', 'nothing is cut and dried'],
    exampleEn: 'Many people feel entitled to hold cut and dried opinions about their mother tongue.',
    exampleVi: 'Nhiều người cho rằng mình có quyền giữ quan điểm cứng nhắc, dứt khoát về tiếng mẹ đẻ.',
    questionRef: 'Câu 29',
  },
  {
    id: 'v10',
    term: 'work on the premise that',
    ipa: '/ˈprem.ɪs/',
    partOfSpeech: 'collocation',
    meaningVi: 'làm việc/lập luận dựa trên tiền đề, giả định rằng',
    collocations: ['on the premise that', 'false premise', 'basic premise'],
    exampleEn: 'Eighteenth-century linguists worked on the premise that English derived from Latin grammar.',
    exampleVi: 'Các nhà ngôn ngữ thế kỷ 18 đã làm việc dựa trên tiền đề rằng ngữ pháp Anh bắt nguồn từ tiếng Latin.',
    questionRef: 'Câu 31',
  },
  {
    id: 'v11',
    term: 'engender',
    ipa: '/ɪnˈdʒen.dər/',
    partOfSpeech: 'verb (formal)',
    meaningVi: 'sản sinh ra, gây ra (thái độ, cảm xúc, tình trạng)',
    collocations: ['engender trust', 'engender a lazy approach', 'engender hostility'],
    exampleEn: 'Some argue that the speed of email communication engenders a lazy approach to writing.',
    exampleVi: 'Một số người cho rằng tốc độ của email tạo ra thói quen viết lách cẩu thả.',
    questionRef: 'Câu 33',
  },
  {
    id: 'v12',
    term: 'stick-in-the-mud',
    ipa: '/ˌstɪk.ɪn.ðəˈmʌd/',
    partOfSpeech: 'idiom (adj/n)',
    meaningVi: 'bảo thủ, cổ hủ, ngại đổi mới',
    collocations: ['stick-in-the-mud mentality', 'an old stick-in-the-mud'],
    exampleEn: 'Critics who reject all language change may be guilty of a stick-in-the-mud mentality.',
    exampleVi: 'Những người bác bỏ mọi biến đổi ngôn ngữ có thể mắc phải tư duy bảo thủ.',
    questionRef: 'Câu 35',
  },
  {
    id: 'v13',
    term: 'back down',
    ipa: '/bæk daʊn/',
    partOfSpeech: 'phrasal verb',
    meaningVi: 'nhượng bộ, rút lui khỏi lập trường ban đầu',
    collocations: ['refuse to back down', 'have no thoughts of backing down'],
    exampleEn: 'When Bloomfield disputed the claim, the doctor had no thoughts of backing down.',
    exampleVi: 'Khi Bloomfield phản bác nhận định đó, vị bác sĩ chẳng hề có ý định nhượng bộ.',
    questionRef: 'Câu 36',
  },
  {
    id: 'v14',
    term: 'put on a pedestal',
    ipa: '/pʊt ɒn ə ˈped.ɪ.stəl/',
    partOfSpeech: 'idiom',
    meaningVi: 'tôn sùng, ngưỡng mộ thái quá (coi như hoàn hảo)',
    collocations: ['be put on a pedestal', 'place someone on a pedestal'],
    exampleEn: 'Celebrity couples are often put on a pedestal by fans on social media.',
    exampleVi: 'Các cặp đôi nổi tiếng thường bị người hâm mộ trên mạng xã hội tôn sùng quá mức.',
    questionRef: 'Câu 53',
  },
  {
    id: 'v15',
    term: 'bristle',
    ipa: '/ˈbrɪs.əl/',
    partOfSpeech: 'verb',
    meaningVi: 'nổi cáu, tỏ thái độ khó chịu bực tức ngay lập tức',
    collocations: ['bristle at criticism', 'bristle with anger', 'bristle when asked'],
    exampleEn: 'It is why you bristle when your manager orders you to do even a critical task.',
    exampleVi: 'Đó là lý do bạn thấy khó chịu ngay khi sếp ra lệnh làm dù biết nhiệm vụ rất quan trọng.',
    questionRef: 'Câu 62',
  },
  {
    id: 'v16',
    term: 'put a dent on / in',
    ipa: '/pʊt ə dent ɒn/',
    partOfSpeech: 'idiom',
    meaningVi: 'làm sứt mẻ, cản trở, gây ảnh hưởng tiêu cực đến',
    collocations: ['put a dent in productivity', 'put a dent in savings', 'put a dent in confidence'],
    exampleEn: 'In the long run, psychological reactance can put a dent on your productivity.',
    exampleVi: 'Về lâu dài, phản kháng tâm lý có thể làm suy giảm nghiêm trọng năng suất của bạn.',
    questionRef: 'Câu 65',
  },
  {
    id: 'v17',
    term: 'compliant',
    ipa: '/kəmˈplaɪ.ənt/',
    partOfSpeech: 'adj',
    meaningVi: 'dễ bảo, ngoan ngoãn phục tùng (trái nghĩa: defiant)',
    collocations: ['too compliant', 'compliant with regulations', 'compliant attitude'],
    exampleEn: 'If people are too compliant all the time, they risk being exploited by others.',
    exampleVi: 'Nếu lúc nào cũng quá phục tùng, con người dễ bị người khác lợi dụng.',
    questionRef: 'Câu 69',
  },
  {
    id: 'v18',
    term: 'pitch in',
    ipa: '/pɪtʃ ɪn/',
    partOfSpeech: 'phrasal verb',
    meaningVi: 'chung tay góp sức, phụ giúp một tay',
    collocations: ['pitch in to help', 'everyone pitches in', 'pitch in by providing'],
    exampleEn: 'Both families pitch in by providing paper for the Belgian wedding invitations.',
    exampleVi: 'Cả hai bên gia đình cùng chung tay góp giấy in thiệp cưới theo truyền thống Bỉ.',
    questionRef: 'Câu 72',
  },
];

export const EXAM_01_VOCAB_EXERCISES: VocabExercises = {
  matching: [
    { id: 'm1', term: 'spearhead', meaningVi: 'tiên phong, dẫn đầu thúc đẩy một nỗ lực' },
    { id: 'm2', term: 'engender', meaningVi: 'sản sinh ra, gây nên một thái độ hay tình trạng' },
    { id: 'm3', term: 'bristle', meaningVi: 'nổi cáu, bực bội khó chịu ngay lập tức' },
    { id: 'm4', term: 'put on a pedestal', meaningVi: 'tôn sùng, ngưỡng mộ thái quá' },
    { id: 'm5', term: 'pitch in', meaningVi: 'chung tay góp sức, phụ giúp' },
    { id: 'm6', term: 'back down', meaningVi: 'nhượng bộ, rút lui khỏi lập trường ban đầu' },
  ],
  fillInBlank: [
    {
      id: 'f1',
      sentenceWithBlank: 'City officials plan to __________ out several green transport initiatives next year.',
      hintVi: 'triển khai, tung ra (động từ 1 từ)',
      answer: 'roll',
      acceptedAnswers: ['roll'],
    },
    {
      id: 'f2',
      sentenceWithBlank: 'The __________ between human creativity and AI tools can transform modern workplaces.',
      hintVi: 'sức mạnh cộng hưởng (danh từ)',
      answer: 'synergy',
      acceptedAnswers: ['synergy'],
    },
    {
      id: 'f3',
      sentenceWithBlank: 'She worked on the __________ that every student can excel with the right guidance.',
      hintVi: 'tiền đề, giả định (danh từ)',
      answer: 'premise',
      acceptedAnswers: ['premise'],
    },
    {
      id: 'f4',
      sentenceWithBlank: 'Refusing to adopt any new teaching method reflects a __________-in-the-mud mentality.',
      hintVi: 'từ hoàn chỉnh thành ngữ mang nghĩa bảo thủ (1 từ)',
      answer: 'stick',
      acceptedAnswers: ['stick'],
    },
    {
      id: 'f5',
      sentenceWithBlank: 'Constant interruptions will eventually put a __________ on your study productivity.',
      hintVi: 'làm sứt mẻ / cản trở (danh từ 1 từ)',
      answer: 'dent',
      acceptedAnswers: ['dent'],
    },
    {
      id: 'f6',
      sentenceWithBlank: 'If employees are too __________ all the time, they may hesitate to point out serious errors.',
      hintVi: 'quá dễ bảo, phục tùng (tính từ)',
      answer: 'compliant',
      acceptedAnswers: ['compliant'],
    },
  ],
  multipleChoice: [
    {
      id: 'mc1',
      prompt: 'Which word is OPPOSITE in meaning to "compliant"?',
      options: { A: 'pliable', B: 'defiant', C: 'placid', D: 'tolerant' },
      correctAnswer: 'B',
      explanationVi: '"compliant" (ngoan ngoãn phục tùng) trái nghĩa trực tiếp với "defiant" (chống đối, ngang ngạnh).',
    },
    {
      id: 'mc2',
      prompt: 'Addressing __________ in rural healthcare access remains a top priority for the province.',
      options: { A: 'inequities', B: 'consonances', C: 'synergies', D: 'equilibria' },
      correctAnswer: 'A',
      explanationVi: '"inequities" (sự bất bình đẳng) đi chuẩn với "address ... in access".',
    },
    {
      id: 'mc3',
      prompt: 'At first the team doubted the new app, but they quickly __________ to it once they saw how fast it worked.',
      options: { A: 'turned out', B: 'saw through', C: 'warmed', D: 'leaned' },
      correctAnswer: 'C',
      explanationVi: '"warm to something" = dần cảm thấy thích thú, cởi mở đón nhận điều gì đó.',
    },
    {
      id: 'mc4',
      prompt: 'The issue is far from __________; both sides still have compelling evidence to examine.',
      options: { A: 'high and dry', B: 'cut and dried', C: 'time-worn', D: 'short-cut' },
      correctAnswer: 'B',
      explanationVi: '"cut and dried" = rõ ràng, định đoạt sẵn không còn gì để tranh cãi.',
    },
    {
      id: 'mc5',
      prompt: 'Analysts spent weeks trying to __________ the complex web of financial regulations.',
      options: { A: 'untangle', B: 'arbitrate', C: 'scatter', D: 'abscond' },
      correctAnswer: 'A',
      explanationVi: '"untangle" = tháo gỡ các vấn đề/mạng lưới phức tạp rối rắm.',
    },
    {
      id: 'mc6',
      prompt: '__________ the rapid rise of AI, universities have updated how they assess student essays.',
      options: { A: 'At the close of', B: 'In the wake of', C: 'On the verge of', D: 'Under the weight of' },
      correctAnswer: 'B',
      explanationVi: '"In the wake of + N" = nối tiếp sau / do tác động kéo theo của một làn sóng thay đổi lớn.',
    },
  ],
};

export const EXAM_01_GRAMMAR: GrammarPoint[] = [
  {
    id: 'g1',
    title: 'Trật tự tính từ trước danh từ (Opinion/State → Classifying + Noun)',
    formula: 'Tính từ miêu tả tính chất chung (ever-evolving) + Tính từ phân loại (high-tech) + Danh từ (surroundings)',
    usageVi:
      'Tính từ phân loại (chỉ chủng loại, công nghệ, mục đích như high-tech, urban, medical) luôn đứng sát danh từ nhất; tính từ miêu tả trạng thái/đánh giá chung đứng phía trước.',
    examSentence: 'Urban residents will need much resilience and versatility to adapt to ever-evolving, high-tech surroundings.',
    questionRef: 'Câu 17',
    commonMistakesVi:
      'Nhầm vị trí đặt "high-tech" trước "ever-evolving", hoặc quên dạng luôn có "-s" của danh từ "surroundings" (môi trường xung quanh).',
  },
  {
    id: 'g2',
    title: 'Phân biệt Another / Other / The other / Others / The others',
    formula: 'another + N đếm được số ít  |  other + N số nhiều/không đếm được  |  the other + N (cái còn lại trong 2 cái)',
    usageVi:
      'Dùng "another" khi nói tới một cái khác bất kỳ (chưa xác định) đi với danh từ đếm được số ít như "approach". Dùng "others / the others" làm đại từ đứng độc lập, không có danh từ theo sau.',
    examSentence: 'We need another approach to talent development, as traditional training methods become obsolete.',
    questionRef: 'Câu 23',
    commonMistakesVi:
      'Chọn "the other" dù ngữ cảnh không giới hạn chỉ có 2 cách tiếp cận, hoặc chọn "others" đứng trước danh từ "approach".',
  },
  {
    id: 'g3',
    title: 'Phân biệt nội động từ LIE và ngoại động từ LAY',
    formula: 'lie – lay – lain (nằm, tồn tại ở đâu — không tân ngữ)  ≠  lay – laid – laid (đặt, để — bắt buộc có tân ngữ)',
    usageVi:
      'Cấu trúc "the origin/problem/solution lies in + N" luôn dùng nội động từ "lie" ở thì hiện tại đơn cho nhận định chung; chia số ít/số nhiều theo danh từ chính trước giới từ "of".',
    examSentence: 'In English, the origin of many popular misconceptions lies in the work of the linguists of the eighteenth century...',
    questionRef: 'Câu 30',
    commonMistakesVi:
      'Nhầm "lay" (quá khứ của lie) với hiện tại đơn, hoặc dùng "laid" (quá khứ của ngoại động từ lay) khi câu không có tân ngữ.',
  },
  {
    id: 'g4',
    title: 'Rút gọn mệnh đề quan hệ chủ động (V-ing) với nội động từ',
    formula: 'N + V-ing (thay cho N + which/that + V chủ động)',
    usageVi:
      'Khi danh từ tự thực hiện hành động (đặc biệt với các nội động từ như operate, occur, range, arise), rút gọn mệnh đề quan hệ luôn dùng V-ing, tuyệt đối KHÔNG dùng V-ed/P2.',
    examSentence: '...shaped by many processes operating in the atmosphere / ...accommodate the transitions occurring between the forms.',
    questionRef: 'Câu 37 & Câu 39',
    commonMistakesVi:
      'Nhầm dùng V-ed ("occurred", "ranged") cho nội động từ vì thấy bối cảnh lịch sử ở quá khứ, hoặc giữ nguyên động từ chia thì ("operate", "occur") gây lỗi thừa động từ chính.',
  },
  {
    id: 'g5',
    title: 'Cấu trúc tuyệt đối With + Tân ngữ + V-ing / P2',
    formula: 'Mệnh đề chính, with + O + V-ing (chủ động) / V-ed (bị động) / cụm giới từ',
    usageVi:
      'Dùng để bổ sung chi tiết miêu tả kèm theo cho mệnh đề chính một cách súc tích, rất phổ biến trong văn bản học thuật và khoa học.',
    examSentence: 'Cumulus clouds form at low or middle altitudes, with bases ranging from 1,000 to 10,000 feet above the earth.',
    questionRef: 'Câu 40',
    commonMistakesVi:
      'Dùng bị động "with bases ranged" thay vì chủ động "ranging", hoặc sai giới từ vị trí "on the earth" thay vì "above the earth".',
  },
  {
    id: 'g6',
    title: 'Mệnh đề quan hệ không xác định với "in which case"',
    formula: 'Mệnh đề 1 (nêu tình huống/điều kiện), in which case + S + V (hệ quả trong trường hợp đó)',
    usageVi:
      'Thay cho "and in that case...", nối mượt hai mệnh đề chỉ tình huống giả định ở văn phong học thuật C1–C2. Chú ý sự hòa hợp số ít/số nhiều của đại từ chủ ngữ phía sau.',
    examSentence: '...but stratus clouds may also carry drizzle or snow, in which case they are called nimbostratus.',
    questionRef: 'Câu 43',
    commonMistakesVi:
      'Dùng sai giới từ "at which case", hoặc dùng đại từ số ít "it" thay cho danh từ số nhiều "stratus clouds".',
  },
  {
    id: 'g7',
    title: 'Cụm giới từ học thuật chuyển mạch (In response to / In the wake of)',
    formula: 'In response to + N (để ứng phó với)  |  In the wake of + N (tiếp nối / hệ quả kéo theo sau)',
    usageVi:
      'Các cụm giới từ mở đầu câu giúp xác lập quan hệ nhân quả và tiến trình thời gian trang trọng mà không cần mệnh đề phụ dài dòng.',
    examSentence: 'In response to relentless urban expansion... / In the wake of rapid technological advancement...',
    questionRef: 'Câu 20 & Câu 26',
    commonMistakesVi:
      'Nhầm "On the verge of" (sắp sửa xảy ra) với "In the wake of" (đã và đang xảy ra kéo theo hệ quả).',
  },
  {
    id: 'g8',
    title: 'Liên kết mạch văn trong bài Sắp xếp & Chèn câu (Cohesion & Reference)',
    formula: 'Đại từ chỉ định (this/these/it/they) + Từ nối logic (However, Consequently, Moreover, In contrast)',
    usageVi:
      'Trong các câu chèn [I]–[IV] và sắp xếp đoạn văn HSG, luôn kiểm tra 3 đầu mối: (1) danh từ xuất hiện lần đầu hay đã xác định ("the tournament"), (2) đại từ thay thế ở câu ngay trước, (3) chiều logic thuận/nghịch để tránh lặp 2 lần tương phản.',
    examSentence: 'However, behind the spotlight... [IV] The reality is that... (Câu 52) | It kicks in whenever... [II] It often stems from... (Câu 70)',
    questionRef: 'Câu 44–52, 70, 71',
    commonMistakesVi:
      'Chỉ dịch nghĩa bề mặt mà quên kiểm tra từ nối ngay sau vị trí chèn (ví dụ chèn câu tương phản ngay trước "However" ở Câu 52).',
  },
];

export const EXAM_01_READING_FLOWS: ReadingFlowMap[] = [
  {
    id: 'flow-clouds',
    title: 'Đục lỗ câu: Cloud Formation & Classification',
    questionRange: 'Câu 37–43',
    paragraphs: [
      {
        id: 'fc-1',
        label: 'Đoạn 1 — Cơ chế hình thành mây',
        englishFlow:
          'Moist air + lifting process → water vapor reaches dew point → condenses into tiny particles (cloud) → droplets grow → rain or snow.',
        vietnameseExplain:
          'Giới thiệu 2 điều kiện tạo mây (không khí ẩm + quá trình nâng khí). Khi đạt điểm sương, hơi nước ngưng tụ thành hạt nhỏ tạo mây và rơi xuống thành mưa/tuyết khi đủ lớn.',
        clozeEnglish:
          'Clouds require [[moist]] air and a lifting process; when vapor reaches its [[dew]] point, it condenses into droplets.',
      },
      {
        id: 'fc-2',
        label: 'Đoạn 2 — Phân loại theo hình dạng & độ cao',
        englishFlow:
          'Shape: heaped vs. layered. Altitude: 4 families (low, middle, high = gentle uplift over broad areas) IN CONTRAST TO vertical development (smaller areas, vigorous uplift).',
        vietnameseExplain:
          'Phân loại mây thành dạng đống/tầng và 4 họ độ cao. Tạo thế đối lập giữa 3 họ mây khí nâng nhẹ diện rộng với mây phát triển thẳng đứng khí nâng mạnh diện hẹp (chìa khóa Câu 38).',
        clozeEnglish:
          'Low, middle, and high clouds form via [[gentle]] uplift, in contrast to vertical clouds linked to [[vigorous]] uplift.',
      },
      {
        id: 'fc-3',
        label: 'Đoạn 3 — Hệ thống phân loại của Luke Howard (1803)',
        englishFlow:
          'Howard named 3 main groups (cumulus, stratus, cirrus) + intermediate modifications for transitions → still used today (heaped = unstable air; layered = stable air).',
        vietnameseExplain:
          'Nêu đóng góp đặt nền móng năm 1803 của Luke Howard (3 loại chính + biến thể chuyển tiếp), đến nay ngành khí tượng vẫn kế thừa cốt lõi này.',
        clozeEnglish:
          'Howard named three main categories — cumulus, [[stratus]], and cirrus — plus modifications for [[transitions]] between forms.',
      },
      {
        id: 'fc-4',
        label: 'Đoạn 4 & 5 — Đặc điểm Cumulus vs. Stratus',
        englishFlow:
          'Cumulus: heaped, fair-weather, bases 1,000–10,000 ft → HOWEVER cumulonimbus causes storms. Stratus: layered sheets, stable air → if drizzle/snow, called nimbostratus.',
        vietnameseExplain:
          'Mô tả chi tiết 2 nhóm đối lập: mây tích (thời tiết đẹp, ngoại lệ mây vũ tích gây giông — Câu 41) và mây tầng (dạng tấm phẳng, khi có mưa phùn/tuyết gọi là nimbostratus — Câu 43).',
        clozeEnglish:
          'Cumulus are usually fair-weather clouds, whereas [[cumulonimbus]] cause storms; rain-bearing stratus are called [[nimbostratus]].',
      },
    ],
  },
  {
    id: 'flow-p1',
    title: 'Bài đọc 1: Celebrity Couples & Marriage',
    questionRange: 'Câu 52–60',
    paragraphs: [
      {
        id: 'fp1-1',
        label: 'Đoạn 1 — Vẻ ngoài hào nhoáng vs. Thực tế phía sau',
        englishFlow:
          'Public admires celebrity couples & puts them on a pedestal → HOWEVER, spotlight shows only a glimpse → [IV] reality: even ideal-looking pairs face bond-testing struggles.',
        vietnameseExplain:
          'Mở đầu bằng sự tôn sùng của công chúng, rồi lật ngược bằng "However": đằng sau ánh đèn sân khấu, họ vẫn đối mặt khó khăn như mọi cặp đôi khác (mấu chốt chèn câu [IV] — Câu 52).',
        clozeEnglish:
          'Celebrity couples are often put on a [[pedestal]], yet behind the [[spotlight]] they face ordinary struggles.',
      },
      {
        id: 'fp1-2',
        label: 'Đoạn 2 — Các nguyên nhân gây rạn nứt hôn nhân',
        englishFlow:
          'Sources of strain: fame pressure, personal differences, unrealistic expectations, communication, financial strain, career-family balance → unaddressed → frustration & unraveling.',
        vietnameseExplain:
          'Liệt kê cụ thể các áp lực dẫn đến rạn nứt (không có vấn đề sức khỏe cá nhân — Câu 54). Nếu không giải quyết sớm, sợi dây gắn kết sẽ dần tan rã.',
        clozeEnglish:
          'Communication issues, [[financial]] strain, and career-family balance can cause emotional [[distance]] if ignored.',
      },
      {
        id: 'fp1-3',
        label: 'Đoạn 3 — Hậu quả nghiêm trọng & Ví dụ thực tế',
        englishFlow:
          'Unresolved issues → severe consequences → divorce more common (examples: Song-Song, Xoài Non–Xemesis) → lasting emotional scars on children, family dynamics, careers.',
        vietnameseExplain:
          'Nhấn mạnh hậu quả nặng nề của mâu thuẫn kéo dài (ly hôn để lại vết sẹo cảm xúc, ảnh hưởng con cái và sự nghiệp); các cặp đôi nổi tiếng chỉ làm dẫn chứng minh họa (Câu 55).',
        clozeEnglish:
          'Unresolved marital issues can lead to [[divorce]], leaving lasting emotional [[scars]] on family dynamics and careers.',
      },
      {
        id: 'fp1-4',
        label: 'Đoạn 4 — Chìa khóa giữ gìn hôn nhân bền vững',
        englishFlow:
          'Solutions: open communication, mutual respect, constant effort, prioritizing mental well-being, counseling, quality time, realistic expectations → growth as a team, not perfection.',
        vietnameseExplain:
          'Đưa ra giải pháp thực tiễn và thông điệp kết: hôn nhân bền vững không nằm ở sự hoàn hảo mà ở nỗ lực liên tục, ưu tiên cảm xúc của nhau và đồng hành như một đội.',
        clozeEnglish:
          'Successful marriage requires constant [[effort]] and prioritizing emotional well-being to grow together as a [[team]].',
      },
    ],
  },
  {
    id: 'flow-p2',
    title: 'Bài đọc 2: Psychological Reactance',
    questionRange: 'Câu 61–70',
    paragraphs: [
      {
        id: 'fp2-1',
        label: 'Đoạn 1 — Tình huống quen thuộc mở bài',
        englishFlow:
          'Example: planning to wash dishes → mother demands it → suddenly lose all desire → classic psychological reactance.',
        vietnameseExplain:
          'Dẫn nhập bằng trải nghiệm đời thường ai cũng từng gặp (đang định rửa bát nhưng bị mẹ giục nên mất hứng) để giới thiệu khái niệm phản kháng tâm lý.',
        clozeEnglish:
          'Losing the desire to wash dishes once someone [[demands]] it illustrates psychological [[reactance]].',
      },
      {
        id: 'fp2-2',
        label: 'Đoạn 2 — Bản chất, cơ chế hai mặt (lợi & hại)',
        englishFlow:
          'Definition: negative mental reflex when autonomy is threatened → [II] fear of losing control → bristle at manager → NOT always bad (prevents being too compliant/exploited) → BUT blocks own progress.',
        vietnameseExplain:
          'Định nghĩa phản xạ tâm lý khi quyền tự chủ bị đe dọa. Chỉ ra mặt tốt (giúp không bị lợi dụng khi quá ngoan ngoãn — Câu 63) song cảnh báo mặt hại là tự cản đường tiến bộ của chính mình.',
        clozeEnglish:
          'Reactance kicks in when [[autonomy]] feels threatened; while stopping us from being too [[compliant]], it can block progress.',
      },
      {
        id: 'fp2-3',
        label: 'Đoạn 3 — Khi chính mình ra lệnh cho mình',
        englishFlow:
          'Self-imposed schedules (workout, homework) → present self feels ordered by past self → reactance ("this") → puts a dent on productivity & drive.',
        vietnameseExplain:
          'Giải thích cơ chế bất ngờ: ngay cả lịch trình do chính mình lập cũng tạo cảm giác "bản thân quá khứ đang ra lệnh cho hiện tại", từ đó làm sứt mẻ năng suất (Câu 64, 65).',
        clozeEnglish:
          'Following a [[schedule]] can feel like your past self giving orders, which puts a [[dent]] on productivity.',
      },
      {
        id: 'fp2-4',
        label: 'Đoạn 4 — Cách hóa giải bằng đổi cách tự thoại',
        englishFlow:
          'Awareness reduces power → reframe dialogue from "have to" to "get to / deserve to" → reclaim choice & empowerment → combating it takes practice, but keeps us on track.',
        vietnameseExplain:
          'Đưa giải pháp nhận thức: thay đổi ngôn ngữ nội tâm từ "phải làm" sang "được làm / xứng đáng làm" để lấy lại cảm giác tự chọn; cần rèn luyện nhưng rất đáng giá (Câu 68).',
        clozeEnglish:
          'Reframing "have to" into "[[get]] to" empowers you to choose, though combating reactance takes [[practice]].',
      },
    ],
  },
  {
    id: 'flow-p3',
    title: 'Bài đọc 3: Belgian Wedding Traditions',
    questionRange: 'Câu 71–80',
    paragraphs: [
      {
        id: 'fp3-1',
        label: 'Đoạn 1 — Sự giao thoa cổ xưa & hiện đại + Thiệp cưới',
        englishFlow:
          'Belgium blends ancient traditions & modern legislation → [II] civil or religious ceremonies → both families pitch in paper for invitations → symbolizes merging of two families.',
        vietnameseExplain:
          'Giới thiệu đặc trưng đám cưới Bỉ kết hợp luật pháp hiện đại (lễ dân sự/tôn giáo — Câu 71) với truyền thống hai họ cùng góp giấy in thiệp cưới tượng trưng cho sự hòa hợp hai gia đình.',
        clozeEnglish:
          'Belgian weddings mix ancient traditions and modern [[legislation]]; both families [[pitch]] in paper for invitations.',
      },
      {
        id: 'fp3-2',
        label: 'Đoạn 2 — Nghi thức tặng hoa cho hai người mẹ',
        englishFlow:
          'Bride gives a solitary flower to her mother halfway down the aisle → later gives one to groom\'s mother → bride & new mother-in-law ("they") embrace as acceptance.',
        vietnameseExplain:
          'Mô tả nghi thức cô dâu tặng một bông hoa đơn cho mẹ ruột lúc bước vào lễ đường và cho mẹ chồng lúc kết lễ, rồi hai người ôm nhau thể hiện sự gắn bó (chìa khóa đại từ "they" — Câu 73).',
        clozeEnglish:
          'The bride offers a solitary [[flower]] to each mother and [[embraces]] her new mother-in-law in acceptance.',
      },
      {
        id: 'fp3-3',
        label: 'Đoạn 3 — Khăn tay thêu tên gia truyền',
        englishFlow:
          'Embroidered handkerchief bearing bride\'s name → framed after wedding → reused & stitched with each next female family member\'s name → generational heirloom.',
        vietnameseExplain:
          'Kể về kỷ vật gia truyền quý giá nhất: chiếc khăn tay thêu tên cô dâu được đóng khung rồi truyền qua nhiều thế hệ phụ nữ trong gia đình nhà gái (Câu 74, 75, 79).',
        clozeEnglish:
          'An [[embroidered]] handkerchief is framed and passed down as a treasured [[heirloom]] across female generations.',
      },
      {
        id: 'fp3-4',
        label: 'Đoạn 4 — Ghế ngai vàng, nhẫn cưới & nụ hôn đầu',
        englishFlow:
          'Two big chairs = king & queen thrones → ring on 3rd finger of left hand (circle = limitless love; vein to heart) → first kiss = spiritual union.',
        vietnameseExplain:
          'Giải thích 3 biểu tượng trong lễ cưới: ghế lớn như vua và hoàng hậu, chiếc nhẫn tròn tượng trưng cho tình yêu vô hạn (Câu 77), và nụ hôn đầu biểu trưng cho sự hòa quyện tâm hồn.',
        clozeEnglish:
          'The circular wedding [[ring]] symbolizes limitless love, while the first kiss represents [[spiritual]] union.',
      },
      {
        id: 'fp3-5',
        label: 'Đoạn 5 & 6 — Rải xu từ thiện & Tuần trăng mật 28 ngày',
        englishFlow:
          'Bridesmaids scatter pennies to the poor outside (charity for financial luck) → 28-day honeymoon drinking mead (honey wine) → originally to deter bride\'s relatives from reclaiming her.',
        vietnameseExplain:
          'Khép lại bằng 2 tục lệ sau lễ: phù dâu rải tiền xu giúp người nghèo cầu sung túc và nguồn gốc cổ xưa của tuần trăng mật 28 ngày uống rượu mật ong nhằm ngăn họ hàng nhà gái đòi lại cô dâu (Câu 76, 78).',
        clozeEnglish:
          'Bridesmaids [[scatter]] pennies to charity, and ancient 28-day honeymoons aimed to deter relatives from [[reclaiming]] the bride.',
      },
    ],
  },
];
