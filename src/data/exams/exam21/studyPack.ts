import type {
  GrammarPoint,
  ReadingFlowMap,
  VocabExercises,
  VocabItem,
} from '../../../types/exam.ts';

export const EXAM_21_VOCABULARY: VocabItem[] = [
  {
    id: 'e21-v1',
    term: 'economic feasibility',
    ipa: '/ˌiːkəˈnɒmɪk ˌfiːzəˈbɪləti/',
    partOfSpeech: 'noun phrase',
    meaningVi: 'tính khả thi về mặt kinh tế',
    collocations: ['demonstrate economic feasibility', 'assess economic feasibility', 'long-term viability'],
    exampleEn: 'Every proposal must demonstrate both originality and economic feasibility.',
    exampleVi: 'Mỗi đề xuất phải chứng minh được cả tính sáng tạo lẫn tính khả thi về mặt kinh tế.',
    questionRef: 'Câu 18',
  },
  {
    id: 'e21-v2',
    term: 'put forward',
    ipa: '/pʊt ˈfɔːwəd/',
    partOfSpeech: 'phrasal verb',
    meaningVi: 'đề xuất, đưa ra (một giải pháp, ý tưởng, lập luận)',
    collocations: ['put forward a realistic solution', 'put forward a proposal', 'put forward an argument'],
    exampleEn: 'The judges looked at how clearly each team puts forward a realistic solution.',
    exampleVi: 'Ban giám khảo xem xét mức độ rõ ràng khi mỗi đội đưa ra một giải pháp khả thi.',
    questionRef: 'Câu 19',
  },
  {
    id: 'e21-v3',
    term: 'resilient',
    ipa: '/rɪˈzɪliənt/',
    partOfSpeech: 'adjective',
    meaningVi: 'có sức chống chịu tốt, nhanh chóng phục hồi sau khó khăn/biến động',
    collocations: ['resilient communities', 'climate-resilient infrastructure', 'build resilience'],
    exampleEn: 'Local green initiatives can contribute to building more resilient communities.',
    exampleVi: 'Các sáng kiến xanh tại địa phương có thể góp phần xây dựng những cộng đồng bền vững, giàu sức chống chịu hơn.',
    questionRef: 'Câu 22',
  },
  {
    id: 'e21-v4',
    term: 'reinforce',
    ipa: '/ˌriːɪnˈfɔːs/',
    partOfSpeech: 'verb',
    meaningVi: 'củng cố, làm tăng thêm độ bền chắc (trí nhớ, lập luận, niềm tin)',
    collocations: ['reinforce long-term retention', 'reinforce a habit', 'mutually reinforcing'],
    exampleEn: 'Actively retrieving ideas from memory has been shown to reinforce long-term retention.',
    exampleVi: 'Chủ động truy xuất ý tưởng từ trí nhớ đã được chứng minh giúp củng cố khả năng ghi nhớ dài hạn.',
    questionRef: 'Câu 23',
  },
  {
    id: 'e21-v5',
    term: 'counterproductive',
    ipa: '/ˌkaʊntəprəˈdʌktɪv/',
    partOfSpeech: 'adjective',
    meaningVi: 'phản tác dụng, gây kết quả ngược lại với mong muốn',
    collocations: ['surprisingly counterproductive', 'prove counterproductive', 'counterproductive habit'],
    exampleEn: 'Constantly switching between browser tabs can be surprisingly counterproductive.',
    exampleVi: 'Việc liên tục chuyển qua lại giữa các thẻ trình duyệt có thể gây phản tác dụng một cách đáng ngạc nhiên.',
    questionRef: 'Câu 25',
  },
  {
    id: 'e21-v6',
    term: 'keep (something) to a minimum',
    ipa: '/kiːp tuː ə ˈmɪnɪməm/',
    partOfSpeech: 'idiomatic phrase',
    meaningVi: 'hạn chế ở mức tối thiểu',
    collocations: ['keep distractions to a minimum', 'keep costs to a minimum', 'keep disruption to a minimum'],
    exampleEn: 'Demanding tasks are best completed when distractions are kept to a minimum.',
    exampleVi: 'Những nhiệm vụ đòi hỏi cao nên được thực hiện tốt nhất khi sự xao nhãng được giữ ở mức tối thiểu.',
    questionRef: 'Câu 26',
  },
  {
    id: 'e21-v7',
    term: 'cognitive offloading',
    ipa: '/ˈkɒɡnətɪv ˌɒfˈləʊdɪŋ/',
    partOfSpeech: 'noun phrase',
    meaningVi: 'chuyển tải gánh nặng nhận thức sang công cụ bên ngoài (như điện thoại, sổ ghi)',
    collocations: ['rely on cognitive offloading', 'external memory aids', 'free cognitive resources'],
    exampleEn: 'Cognitive offloading reduces mental strain, yet excessive reliance may weaken encoding.',
    exampleVi: 'Việc chuyển tải gánh nặng nhận thức giúp giảm áp lực trí óc, nhưng lệ thuộc quá mức có thể làm yếu quá trình mã hóa ký ức.',
    questionRef: 'Đoạn văn 37–44',
  },
  {
    id: 'e21-v8',
    term: 'impair',
    ipa: '/ɪmˈpeə(r)/',
    partOfSpeech: 'verb',
    meaningVi: 'làm suy yếu, làm tổn hại (chức năng, khả năng)',
    collocations: ['impair the formation of memories', 'impair judgement', 'severely impaired'],
    exampleEn: 'Investing less mental effort in encoding information can impair durable memory formation.',
    exampleVi: 'Đầu tư ít nỗ lực tinh thần để mã hóa thông tin có thể làm suy yếu sự hình thành ký ức bền vững.',
    questionRef: 'Câu 37',
  },
  {
    id: 'e21-v9',
    term: 'divert (attention)',
    ipa: '/daɪˈvɜːt/',
    partOfSpeech: 'verb',
    meaningVi: 'làm phân tán, kéo lệch hướng (sự chú ý, nguồn lực)',
    collocations: ['divert attention', 'divert cognitive capacity', 'divert resources from'],
    exampleEn: 'Even an unused smartphone lying on the desk can divert attention from deep study.',
    exampleVi: 'Ngay cả một chiếc điện thoại không sử dụng đặt trên bàn cũng có thể làm phân tán sự chú ý khỏi việc học sâu.',
    questionRef: 'Câu 40',
  },
  {
    id: 'e21-v10',
    term: 'deliberately',
    ipa: '/dɪˈlɪbərətli/',
    partOfSpeech: 'adverb',
    meaningVi: 'một cách có chủ đích, cân nhắc kỹ lưỡng và có ý thức',
    collocations: ['use technology deliberately', 'deliberate effort', 'deliberate practice'],
    exampleEn: 'The real challenge is not abandoning digital tools, but learning to use them deliberately.',
    exampleVi: 'Thách thức thực sự không phải từ bỏ công cụ số mà là học cách sử dụng chúng một cách có chủ đích.',
    questionRef: 'Câu 42 & Tờ rơi',
  },
  {
    id: 'e21-v11',
    term: 'undermine',
    ipa: '/ˌʌndəˈmaɪn/',
    partOfSpeech: 'verb',
    meaningVi: 'làm xói mòn, làm suy yếu dần dần (nền tảng, năng lực, uy tín)',
    collocations: ['complement rather than undermine', 'undermine human judgement', 'undermine academic integrity'],
    exampleEn: 'AI should complement rather than undermine students’ independent judgement.',
    exampleVi: 'Trí tuệ nhân tạo nên bổ trợ chứ không làm xói mòn khả năng phán đoán độc lập của học sinh.',
    questionRef: 'Câu 43 & Câu 49–50',
  },
  {
    id: 'e21-v12',
    term: 'academic integrity',
    ipa: '/ˌækəˈdemɪk ɪnˈteɡrəti/',
    partOfSpeech: 'noun phrase',
    meaningVi: 'tính liêm chính trong học thuật (trung thực trong nghiên cứu, kiểm tra, làm bài)',
    collocations: ['uphold academic integrity', 'concerns about academic integrity', 'breach of academic integrity'],
    exampleEn: 'Schools are updating assessment policies in response to concerns about academic integrity.',
    exampleVi: 'Các trường học đang cập nhật quy chế đánh giá trước những lo ngại về tính liêm chính học thuật.',
    questionRef: 'Câu 48',
  },
  {
    id: 'e21-v13',
    term: 'epistemological',
    ipa: '/ɪˌpɪstəməˈlɒdʒɪkl/',
    partOfSpeech: 'adjective',
    meaningVi: 'thuộc nhận thức luận (liên quan đến bản chất, nguồn gốc và giới hạn của tri thức)',
    collocations: ['an epistemological distinction', 'epistemological limits', 'epistemological question'],
    exampleEn: 'Separating documented evidence from speculation is an epistemological issue, not just a technical one.',
    exampleVi: 'Phân tách bằng chứng có tài liệu với suy đoán là vấn đề nhận thức luận, không đơn thuần là vấn đề kỹ thuật.',
    questionRef: 'Câu 54',
  },
  {
    id: 'e21-v14',
    term: 'informed speculation',
    ipa: '/ɪnˈfɔːmd ˌspekjuˈleɪʃn/',
    partOfSpeech: 'noun phrase',
    meaningVi: 'suy đoán có cơ sở (dựa trên kiến thức và đối chiếu chuyên môn, nhưng chưa chắc chắn tuyệt đối)',
    collocations: ['documented evidence vs. informed speculation', 'make informed guesses', 'acknowledge uncertainty'],
    exampleEn: 'Responsible reconstructions distinguish clearly between direct evidence and informed speculation.',
    exampleVi: 'Các bản phục dựng có trách nhiệm phân biệt rạch ròi giữa bằng chứng trực tiếp và suy đoán có cơ sở.',
    questionRef: 'Câu 55–56',
  },
  {
    id: 'e21-v15',
    term: 'warrant',
    ipa: '/ˈwɒrənt/',
    partOfSpeech: 'verb',
    meaningVi: 'bảo chứng, biện minh hợp lý cho điều gì (xứng đáng/đủ cơ sở cho)',
    collocations: ['more certain than the evidence warrants', 'warrant further investigation', 'unwarranted authority'],
    exampleEn: 'Commercial pressure can make a model appear more authoritative than the evidence warrants.',
    exampleVi: 'Áp lực thương mại có thể khiến mô hình trông có thẩm quyền hơn mức mà bằng chứng thực sự cho phép.',
    questionRef: 'Câu 58 & Câu 61',
  },
  {
    id: 'e21-v16',
    term: 'cumulative',
    ipa: '/ˈkjuːmjələtɪv/',
    partOfSpeech: 'adjective',
    meaningVi: 'tích lũy dần, cộng dồn theo thời gian',
    collocations: ['cumulative loss', 'cumulative effect', 'cumulative impact'],
    exampleEn: 'Losing one small patch of trees seems minor, but the cumulative loss reshapes the whole neighbourhood.',
    exampleVi: 'Mất đi một mảng cây nhỏ có vẻ không đáng kể, nhưng sự mất mát cộng dồn sẽ làm thay đổi cả khu dân cư.',
    questionRef: 'Câu 62',
  },
  {
    id: 'e21-v17',
    term: 'mutually exclusive',
    ipa: '/ˈmjuːtʃuəli ɪkˈskluːsɪv/',
    partOfSpeech: 'adjective phrase',
    meaningVi: 'loại trừ lẫn nhau (có cái này thì không thể có cái kia)',
    collocations: ['mutually exclusive goals', 'not mutually exclusive', 'integrate competing priorities'],
    exampleEn: 'Urban planners should not treat economic growth and environmental protection as mutually exclusive goals.',
    exampleVi: 'Các nhà quy hoạch đô thị không nên xem tăng trưởng kinh tế và bảo vệ môi trường là hai mục tiêu loại trừ lẫn nhau.',
    questionRef: 'Câu 70',
  },
  {
    id: 'e21-v18',
    term: 'intensification',
    ipa: '/ɪnˌtensɪfɪˈkeɪʃn/',
    partOfSpeech: 'noun',
    meaningVi: 'sự tăng cường, sự gia tăng về cường độ/mức độ',
    collocations: ['an intensification of an existing tendency', 'gradual intensification', 'intensify reliance'],
    exampleEn: 'The Google effect may be an intensification of a longstanding cognitive habit rather than a brand-new phenomenon.',
    exampleVi: 'Hiệu ứng Google có thể là sự tăng cường mức độ của một thói quen nhận thức lâu đời chứ không phải hiện tượng hoàn toàn mới.',
    questionRef: 'Câu 76 & Câu 78',
  },
];

export const EXAM_21_VOCAB_EXERCISES: VocabExercises = {
  matching: [
    {
      id: 'e21-m1',
      term: 'counterproductive',
      meaningVi: 'phản tác dụng, mang lại kết quả trái ngược mục tiêu ban đầu',
    },
    {
      id: 'e21-m2',
      term: 'epistemological',
      meaningVi: 'thuộc nhận thức luận — liên quan bản chất và giới hạn của tri thức',
    },
    {
      id: 'e21-m3',
      term: 'warrant (v)',
      meaningVi: 'bảo chứng, đủ cơ sở hợp lý để biện minh cho điều gì',
    },
    {
      id: 'e21-m4',
      term: 'cumulative',
      meaningVi: 'tích tụ, cộng dồn dần thành tác động lớn',
    },
    {
      id: 'e21-m5',
      term: 'mutually exclusive',
      meaningVi: 'loại trừ lẫn nhau, không thể cùng tồn tại đồng thời',
    },
    {
      id: 'e21-m6',
      term: 'resilient',
      meaningVi: 'giàu sức chống chịu và phục hồi tốt trước biến động',
    },
  ],
  fillInBlank: [
    {
      id: 'e21-f1',
      sentenceWithBlank:
        'Each competition entry is judged on how clearly it identifies a problem and __________ a realistic solution.',
      hintVi: 'cụm động từ (chia ngôi thứ 3 số ít): đề xuất, đưa ra (Câu 19)',
      answer: 'puts forward',
      acceptedAnswers: ['puts forward', 'put forward'],
    },
    {
      id: 'e21-f2',
      sentenceWithBlank:
        'Demanding cognitive work should be done during quiet sessions where distractions are kept to a __________.',
      hintVi: 'danh từ trong cụm cố định: ở mức tối thiểu (Câu 26)',
      answer: 'minimum',
      acceptedAnswers: ['minimum'],
    },
    {
      id: 'e21-f3',
      sentenceWithBlank:
        'Relying too heavily on digital storage may __________ the formation of durable long-term memories.',
      hintVi: 'động từ nguyên thể: làm suy yếu, làm tổn hại (Câu 37)',
      answer: 'impair',
      acceptedAnswers: ['impair'],
    },
    {
      id: 'e21-f4',
      sentenceWithBlank:
        'Researchers found that even an unused smartphone lying nearby can __________ attention during difficult tasks.',
      hintVi: 'động từ nguyên thể: làm phân tán, kéo lệch sự chú ý (Câu 40)',
      answer: 'divert',
      acceptedAnswers: ['divert'],
    },
    {
      id: 'e21-f5',
      sentenceWithBlank:
        'When guided well, AI tools should complement rather than __________ independent human judgement.',
      hintVi: 'động từ nguyên thể: làm xói mòn, làm suy yếu (Câu 43 & 50)',
      answer: 'undermine',
      acceptedAnswers: ['undermine'],
    },
    {
      id: 'e21-f6',
      sentenceWithBlank:
        'Rather than representing an entirely new habit, online search may simply be an __________ of distributed cognition.',
      hintVi: 'danh từ: sự tăng cường, gia tăng về mức độ (Câu 78)',
      answer: 'intensification',
      acceptedAnswers: ['intensification'],
    },
  ],
  multipleChoice: [
    {
      id: 'e21-mc1',
      prompt:
        'Before funding a green start-up, investors carefully evaluate both its environmental impact and its __________ feasibility.',
      options: {
        A: 'economical',
        B: 'economic',
        C: 'economy',
        D: 'economically',
      },
      correctAnswer: 'B',
      explanationVi:
        '"economic feasibility" = tính khả thi về mặt kinh tế. "economical" nghĩa là tiết kiệm, không hợp collocation.',
    },
    {
      id: 'e21-mc2',
      prompt:
        'The funding is specifically designed to help young innovators __________ promising concepts into community-based initiatives.',
      options: {
        A: 'transmit',
        B: 'convey',
        C: 'transfer',
        D: 'transform',
      },
      correctAnswer: 'D',
      explanationVi:
        'Cấu trúc "transform A into B" nghĩa là chuyển hóa/biến đổi A thành B (Câu 21).',
    },
    {
      id: 'e21-mc3',
      prompt:
        'A visually polished 3D model can sometimes project a level of certainty that the archaeological evidence does not __________.',
      options: {
        A: 'warrant',
        B: 'compel',
        C: 'allocate',
        D: 'consolidate',
      },
      correctAnswer: 'A',
      explanationVi:
        '"warrant" (v) = đủ cơ sở bảo chứng/biện minh cho điều gì (xuất hiện trực tiếp ở Câu 58 và Câu 61).',
    },
    {
      id: 'e21-mc4',
      prompt:
        'Active recall—closing the textbook and summarising in your own words—helps __________ long-term retention far better than passive rereading.',
      options: {
        A: 'impair',
        B: 'divert',
        C: 'reinforce',
        D: 'discard',
      },
      correctAnswer: 'C',
      explanationVi:
        '"reinforce long-term retention" = củng cố khả năng ghi nhớ dài hạn (Câu 23).',
    },
    {
      id: 'e21-mc5',
      prompt:
        'Urban planners increasingly view uneven access to public parks as an issue of social __________ rather than purely aesthetic design.',
      options: {
        A: 'scarcity',
        B: 'equity',
        C: 'intensification',
        D: 'redundancy',
      },
      correctAnswer: 'B',
      explanationVi:
        '"social equity" = công bằng xã hội (Đoạn 2 bài đọc Urban Green Spaces, Câu 63).',
    },
    {
      id: 'e21-mc6',
      prompt:
        'Students should learn to use digital tools __________ instead of letting automatic notifications dictate their study habits.',
      options: {
        A: 'redundantly',
        B: 'incidentally',
        C: 'impartially',
        D: 'deliberately',
      },
      correctAnswer: 'D',
      explanationVi:
        '"use technology deliberately" = sử dụng công nghệ một cách có chủ đích, có cân nhắc (Câu 42).',
    },
  ],
};

export const EXAM_21_GRAMMAR: GrammarPoint[] = [
  {
    id: 'e21-g1',
    title: 'Nhượng bộ với Despite + N/V-ing vs. Liên từ/Trạng từ nối',
    formula: 'Despite / In spite of + Noun Phrase / V-ing, S + V  (≠ Regardless of + N; ≠ Nevertheless, S + V; ≠ Whereas S1 + V1, S2 + V2)',
    usageVi:
      'Dùng "Despite" trực tiếp trước cụm danh từ hoặc danh động từ để diễn tả sự tương phản/bất chấp. Cần phân biệt rõ từ loại (giới từ vs liên từ vs trạng từ nối) để tránh bẫy ở các câu điền từ học thuật.',
    examSentence:
      'Despite the complexity of these challenges, even relatively small-scale initiatives can make a measurable difference...',
    questionRef: 'Câu 17',
    commonMistakesVi:
      'Rất nhiều học sinh chọn "Regardless" nhưng quên rằng từ này bắt buộc phải có "of" đi kèm ("Regardless of + N"); hoặc nhầm "Nevertheless" đứng trước cụm danh từ.',
  },
  {
    id: 'e21-g2',
    title: 'Phân biệt tính từ dễ nhầm: economic vs. economical',
    formula: 'economic + N (thuộc kinh tế: feasibility, growth, policy)  ≠  economical + N (tiết kiệm: car, use of fuel)',
    usageVi:
      'Trong đề HSG, cặp tính từ cùng gốc từ nhưng khác nghĩa như economic/economical, resistant/resilient hay historic/historical là bẫy từ vựng–ngữ pháp kinh điển.',
    examSentence:
      'Projects should demonstrate not only originality but also economic feasibility and long-term impact.',
    questionRef: 'Câu 18 & Câu 22',
    commonMistakesVi:
      'Nhầm "economical" thành "thuộc về kinh tế" hoặc chọn danh từ "economy" đứng trước danh từ trừu tượng "feasibility".',
  },
  {
    id: 'e21-g3',
    title: 'Trạng từ quan hệ "where" trong mệnh đề quan hệ không xác định',
    formula: '..., Noun (place/event), where (= at/in which) + S + V + O (mệnh đề đầy đủ thành phần)',
    usageVi:
      'Dùng "where" sau danh từ chỉ địa điểm hoặc sự kiện/không gian diễn ra hoạt động (camp, conference, programme...) khi mệnh đề phía sau đã có đủ chủ ngữ và tân ngữ.',
    examSentence:
      'Shortlisted teams will have the opportunity to attend a three-day innovation camp, where they will receive expert mentoring and refine their projects.',
    questionRef: 'Câu 20',
    commonMistakesVi:
      'Chọn nhầm "which" vì thấy danh từ chỉ vật ("camp") mà không kiểm tra xem mệnh đề sau đã đủ tân ngữ ("expert mentoring") hay chưa. Nếu dùng "which" thì phải có giới từ "at which".',
  },
  {
    id: 'e21-g4',
    title: 'Mệnh đề danh từ (Nominal Clauses) với "what" và "how"',
    formula: 'be + (precisely) + what + V ... ("điều mà")  |  depend on + how + S + V ("cách thức mà")',
    usageVi:
      '"what" gộp cả tiền tố lẫn đại từ quan hệ (= the thing that), dùng làm chủ ngữ/tân ngữ/bổ ngữ trực tiếp mà không có danh từ đứng trước. "how" mở đầu mệnh đề danh từ chỉ cách thức sau giới từ (depend on how...).',
    examSentence:
      'The effort involved in recalling information is precisely what makes this technique so effective. / Their value depends largely on how they are used.',
    questionRef: 'Câu 24 & Câu 38',
    commonMistakesVi:
      'Chọn "which" hoặc "that" ở Câu 24 dù phía trước không có danh từ tiền tố; hoặc chọn "what" ở Câu 38 khi mệnh đề "they are used" đã đủ chủ ngữ và bị động hoàn chỉnh.',
  },
  {
    id: 'e21-g5',
    title: 'Cụm phân từ chỉ kết quả: "..., thereby + V-ing"',
    formula: 'Main Clause, thereby + V-ing ... (nhờ đó mà / qua đó làm cho...)',
    usageVi:
      'Cấu trúc viết học thuật C1–C2 cực kỳ cô đọng để nối hệ quả trực tiếp của hành động ở mệnh đề chính mà không cần lặp lại chủ ngữ.',
    examSentence:
      'Sleep is particularly important because it allows memories to become more stable, thereby improving the likelihood that information will remain accessible later.',
    questionRef: 'Câu 27 (và xuất hiện trong Câu 80d)',
    commonMistakesVi:
      'Chọn các liên từ/trạng từ tương phản ("whereas", "nevertheless", "notwithstanding") mà không nhận ra dấu hiệu phân từ V-ing chỉ kết quả phía sau dấu phẩy.',
  },
  {
    id: 'e21-g6',
    title: 'Động từ khuyết thiếu hoàn thành: might have + V3 vs. should have + V3',
    formula: 'might have + V3 (có thể đã — suy đoán quá khứ/giả định nhẹ nhàng)  ≠  should have + V3 (đáng lẽ nên làm nhưng đã không làm)',
    usageVi:
      'Trong văn phong học thuật chừng mực (hedging), "might have assumed" diễn tả điều mà người học có thể đã lầm tưởng/mặc định trước đó.',
    examSentence:
      'Consequently, sacrificing sleep in order to study for longer may be far less productive than students might have assumed.',
    questionRef: 'Câu 28',
    commonMistakesVi:
      'Chọn "should have assumed" làm đảo ngược hoàn toàn nghĩa câu thành "đáng lẽ học sinh phải mặc định như vậy".',
  },
  {
    id: 'e21-g7',
    title: 'Trạng từ nối logic (Accordingly) & Mệnh đề nhượng bộ (While)',
    formula: 'Premise. Accordingly, + Result/Action.  |  While + Concession Clause (benefits), + Contrast Clause (challenges).',
    usageVi:
      '"Accordingly" (= Do đó / Theo đó) nối trực tiếp hành động phù hợp suy ra từ lập luận vừa nêu. "While" đầu câu thiết lập góc nhìn học thuật cân bằng giữa hai mặt của một vấn đề.',
    examSentence:
      'Accordingly, placing devices out of sight during demanding tasks may help preserve attentional resources. / Accordingly, schools will need to invest...',
    questionRef: 'Câu 41, Câu 45 & Câu 50',
    commonMistakesVi:
      'Không đọc kỹ câu đứng liền trước nên nhầm giữa quan hệ hệ quả ("Accordingly") với tương phản ("Nevertheless / Conversely").',
  },
  {
    id: 'e21-g8',
    title: 'Song song tương phản "rather than" & Quy chiếu mạch văn (Cohesive Reference)',
    formula: 'V1 + rather than + V2 (cùng dạng, trái nghĩa)  |  dependent on + N  |  This + Abstract Noun (This distinction / This tension / This apparent confidence)',
    usageVi:
      'Cấu trúc "complement rather than undermine" yêu cầu hai động từ đồng dạng ngữ pháp nhưng đối lập nghĩa. Ngoài ra, cụm "This + danh từ khái quát" (This distinction, This tension, This apparent confidence) là chìa khóa số 1 để giải câu quy chiếu và chèn câu [I]–[IV].',
    examSentence:
      'Digital tools are most beneficial when they complement rather than undermine our own cognitive abilities. / This apparent confidence, however, can be misleading...',
    questionRef: 'Câu 43, 44, 46, 55 & 61',
    commonMistakesVi:
      'Chọn từ đồng nghĩa thay vì trái nghĩa sau "rather than"; hoặc chọn vị trí chèn câu [I]–[IV] theo cảm tính mà bỏ qua từ khóa quy chiếu "confidence" đứng ngay trước [II].',
  },
];

export const EXAM_21_READING_FLOWS: ReadingFlowMap[] = [
  {
    id: 'e21-flow-memory',
    title: 'The Paradox of Digital Memory',
    questionRange: 'Đục lỗ 1 · Câu 37–44',
    paragraphs: [
      {
        id: 'mem-p1',
        label: 'Đoạn 1 · Nghịch lý chuyển tải trí nhớ',
        englishFlow:
          'Instant digital retrieval encourages cognitive offloading, which is convenient yet lowers encoding effort and can impair durable memory formation.',
        vietnameseExplain:
          'Khả năng truy xuất thông tin tức thì thúc đẩy việc gửi gắm trí nhớ sang thiết bị số (cognitive offloading): rất tiện lợi nhưng làm giảm nỗ lực mã hóa, từ đó dễ làm suy yếu việc hình thành ký ức bền vững.',
        clozeEnglish:
          'Instant digital retrieval encourages [[cognitive offloading]], which is convenient yet lowers encoding effort and can [[impair]] durable memory formation.',
      },
      {
        id: 'mem-p2',
        label: 'Đoạn 2 · Giá trị phụ thuộc cách sử dụng',
        englishFlow:
          'Digital tools are not automatically harmful; their value depends on how they are used—selective note-taking promotes deeper understanding, whereas passive recording substitutes for thinking.',
        vietnameseExplain:
          'Công cụ số không mặc nhiên có hại; giá trị của chúng phụ thuộc vào cách dùng: ghi chép chọn lọc góp phần hiểu sâu, còn ghi lại thụ động mọi thứ lại thay thế cho tư duy.',
        clozeEnglish:
          'Digital tools are not automatically harmful; their value depends on [[how]] they are used—selective note-taking [[contributes to]] deeper understanding.',
      },
      {
        id: 'mem-p3',
        label: 'Đoạn 3 · Sự hiện diện của điện thoại làm phân tán chú ý',
        englishFlow:
          'Even an unused smartphone can divert attention because resisting the urge to check it uses cognitive capacity; accordingly, keeping devices out of sight preserves focus.',
        vietnameseExplain:
          'Ngay cả chiếc điện thoại không bật cũng có thể làm phân tán sự chú ý vì não phải tiêu tốn năng lực để kiềm chế việc kiểm tra nó; do đó đặt máy khuất tầm mắt giúp bảo toàn sự tập trung.',
        clozeEnglish:
          'Even an unused smartphone can [[divert]] attention; [[accordingly]], placing devices out of sight helps preserve attentional resources.',
      },
      {
        id: 'mem-p4',
        label: 'Đoạn 4 · Mục tiêu sử dụng có chủ đích',
        englishFlow:
          'Education should teach students to use technology deliberately so tools complement rather than undermine human cognition, avoiding dependence on technology.',
        vietnameseExplain:
          'Mục tiêu không phải bỏ công nghệ mà là dùng một cách có chủ đích để công cụ bổ trợ chứ không làm xói mòn năng lực nhận thức, giúp học sinh độc lập trí tuệ thay vì phụ thuộc vào công nghệ.',
        clozeEnglish:
          'The challenge is to use technology [[deliberately]] so tools complement rather than [[undermine]] cognitive abilities, rather than making students dependent [[on]] it.',
      },
    ],
  },
  {
    id: 'e21-flow-ai',
    title: 'Artificial Intelligence in Education',
    questionRange: 'Điền câu · Câu 45–51',
    paragraphs: [
      {
        id: 'ai-p1',
        label: 'Đoạn 1 · Hai mặt của AI và thế giằng co sư phạm',
        englishFlow:
          'AI personalises learning and gives instant feedback, yet over-reliance threatens intellectual independence; this tension pushes educators to manage AI rather than treat it as pure threat or cure-all.',
        vietnameseExplain:
          'AI giúp cá nhân hóa và phản hồi ngay, nhưng lệ thuộc quá mức đe dọa sự độc lập trí tuệ; thế giằng co này thúc đẩy giáo viên định vị lại vai trò của AI như một thành tố được quản lý trong lớp học.',
        clozeEnglish:
          'While AI personalises learning, its benefits bring challenges to [[intellectual independence]]; this [[tension]] prompts educators to make AI a managed component of learning.',
      },
      {
        id: 'ai-p2',
        label: 'Đoạn 2 · Nguy cơ với tư duy phản biện & đổi mới bài tập',
        englishFlow:
          'Instant polished answers reduce incentives to analyse evidence and weaken critical-thinking habits, so assignments should require students to justify reasoning and critique AI outputs.',
        vietnameseExplain:
          'Câu trả lời mượt mà trong vài giây làm giảm động lực phân tích và làm yếu thói quen tư duy phản biện; vì vậy bài tập nên yêu cầu học sinh giải thích lập luận và đánh giá hạn chế của câu trả lời từ AI.',
        clozeEnglish:
          'The convenience of automated answers can weaken [[critical thinking]] habits, so assignments should ask students to explain their [[reasoning]] and evaluate AI limitations.',
      },
      {
        id: 'ai-p3',
        label: 'Đoạn 3 · Liêm chính học thuật & kiểm tra đánh giá',
        englishFlow:
          'Students submitting AI-generated work complicates academic integrity and authorship verification, prompting schools to rethink written assessments and set transparent usage rules.',
        vietnameseExplain:
          'Học sinh nộp bài do AI tạo ra gây khó khăn cho việc xác định đóng góp thực sự (liêm chính học thuật), khiến nhà trường phải xem xét lại hình thức đánh giá viết truyền thống và đặt ra quy tắc minh bạch.',
        clozeEnglish:
          'Concerns about [[academic integrity]] arise when students submit AI-generated work as their own, leading schools to establish [[transparent rules]] rather than total bans.',
      },
      {
        id: 'ai-p4',
        label: 'Đoạn 4 · Điều kiện sử dụng quyết định giá trị của AI',
        englishFlow:
          'AI’s educational value depends on teaching conditions rather than technology alone; accordingly, investing in teacher training and ethical guidance ensures AI supports rather than replaces human judgement.',
        vietnameseExplain:
          'Giá trị giáo dục của AI tùy thuộc vào điều kiện sư phạm hơn là bản thân công nghệ; theo đó, đầu tư cả hạ tầng, đào tạo giáo viên lẫn hướng dẫn đạo đức sẽ giúp AI hỗ trợ chứ không thay thế phán đoán con người.',
        clozeEnglish:
          'AI’s value depends on the [[conditions]] under which it is used; [[accordingly]], schools must invest in teacher training and ethical guidance so innovation supports human [[judgement]].',
      },
    ],
  },
  {
    id: 'e21-flow-reconstructions',
    title: 'Digital Reconstructions: Between Evidence and Interpretation',
    questionRange: 'Bài đọc 1 · Câu 52–61',
    paragraphs: [
      {
        id: 'rec-p1',
        label: 'Đoạn 1 · Công nghệ phục dựng & câu hỏi cốt lõi',
        englishFlow:
          'Digital models rebuild vanished settlements and make history accessible, yet rising visual sophistication blurs the line between interpretation and established fact.',
        vietnameseExplain:
          'Công nghệ số giúp phục dựng các công trình và khu định cư đã mất để công chúng dễ tiếp cận hơn, nhưng độ tinh vi thị giác ngày càng cao lại đặt ra câu hỏi: khi nào một diễn giải trông giống như sự thật hiển nhiên?',
        clozeEnglish:
          'Growing [[visual sophistication]] makes distant history accessible, yet raises the question of when an [[interpretation]] begins to look like an established fact.',
      },
      {
        id: 'rec-p2',
        label: 'Đoạn 2 · Giả thuyết trực quan & vấn đề nhận thức luận',
        englishFlow:
          'A reconstruction is a visible hypothesis combining direct evidence with reasonable inferences; concealing the line between documented evidence and informed speculation creates an epistemological problem.',
        vietnameseExplain:
          'Bản phục dựng số là một giả thuyết được trực quan hóa (không phải hiện vật gốc). Khi hình ảnh hoàn chỉnh che mờ ranh giới giữa bằng chứng có tài liệu và suy đoán có cơ sở, đây trở thành vấn đề nhận thức luận (epistemological) về giới hạn tri thức.',
        clozeEnglish:
          'A digital reconstruction is a [[hypothesis]] rendered visible; distinguishing documented evidence from [[informed speculation]] is an [[epistemological]] issue.',
      },
      {
        id: 'rec-p3',
        label: 'Đoạn 3 · Sức thuyết phục thị giác & vị trí chèn [II]',
        englishFlow:
          'Unlike hedged prose ("probably"), precise images project apparent confidence that can mislead viewers and even bias later researchers’ interpretation of new evidence.',
        vietnameseExplain:
          'Khác với văn bản có thể diễn đạt sự bất định bằng từ "probably/possibly", hình ảnh chi tiết tạo cảm giác chắc chắn đầy thuyết phục (dẫn trực tiếp vào câu chèn tại [II]) — thậm chí ảnh hưởng vô thức lên các nhà nghiên cứu đời sau.',
        clozeEnglish:
          'A detailed digital image communicates [[confidence]] through precision, which can mislead viewers and cause a reconstruction to influence the [[historical picture]] it illustrates.',
      },
      {
        id: 'rec-p4',
        label: 'Đoạn 4 · Minh bạch hóa sự bất định (Elise Hartmann)',
        englishFlow:
          'Historian Elise Hartmann notes that informed guesses are legitimate and necessary; the real error is hiding uncertainty instead of distinguishing direct evidence, comparable inference, and visual filler.',
        vietnameseExplain:
          'Nhà sử học Elise Hartmann khẳng định suy đoán có cơ sở không sai — sai lầm là che giấu mức độ bất định. Một bản phục dựng có trách nhiệm phải phân tách rõ 3 lớp: bằng chứng trực tiếp, suy luận đối chiếu và chi tiết bổ sung cho trọn hình.',
        clozeEnglish:
          'According to Elise Hartmann, making [[informed guesses]] is not the problem; a responsible model must make [[uncertainty]] visible across different levels of evidence.',
      },
      {
        id: 'rec-p5',
        label: 'Đoạn 5 · Áp lực thương mại và chính trị',
        englishFlow:
          'Museums seeking visitors and tourism bodies promoting narratives do not automatically invalidate models, but such pressures push images to look more authoritative than the evidence warrants.',
        vietnameseExplain:
          'Động cơ thu hút khách của bảo tàng hay mục tiêu truyền thông của ngành du lịch không hẳn làm mô hình mất giá trị, nhưng dễ tạo áp lực khiến hình ảnh tỏ ra chắc chắn quá mức bằng chứng cho phép.',
        clozeEnglish:
          'Commercial or political pressures may encourage representations that appear more [[authoritative]] than the available evidence [[warrants]].',
      },
      {
        id: 'rec-p6',
        label: 'Đoạn 6 · Kết luận cân bằng về giá trị phục dựng số',
        englishFlow:
          'Digital reconstruction is neither an infallible window nor pure fiction; its true scholarly value rests on transparency showing where evidence ends and interpretation begins.',
        vietnameseExplain:
          'Phục dựng số không phải cửa sổ tuyệt đối đáng tin cũng chẳng phải hư cấu thuần túy; mô hình có trách nhiệm trí tuệ nhất là mô hình cho người xem thấy rõ ranh giới nơi bằng chứng dừng lại và diễn giải bắt đầu.',
        clozeEnglish:
          'Its value depends on evidence, interpretation, and [[transparency]], showing viewers where [[evidence]] ends and interpretation begins.',
      },
    ],
  },
  {
    id: 'e21-flow-green-spaces',
    title: 'The Hidden Value of Urban Green Spaces',
    questionRange: 'Bài đọc 2 · Câu 62–70',
    paragraphs: [
      {
        id: 'grn-p1',
        label: 'Đoạn 1 · Vai trò thiết yếu & tổn thất tích lũy',
        englishFlow:
          'Urban greenery cools cities, absorbs rain, and fosters social life, yet development pressures erode small patches of vegetation whose cumulative loss severely alters neighbourhood environments.',
        vietnameseExplain:
          'Mảng xanh đô thị là thành tố thiết yếu (giảm nhiệt, thấm nước mưa, gắn kết cư dân) nhưng chịu áp lực đất đai. Mất từng mảng cây nhỏ tưởng như không đáng kể, nhưng tổn thất cộng dồn (cumulative loss) làm biến đổi lớn môi trường cả khu vực.',
        clozeEnglish:
          'Green spaces are essential urban components, and the [[cumulative]] loss of even small areas of [[vegetation]] can substantially alter neighbourhood conditions.',
      },
      {
        id: 'grn-p2',
        label: 'Đoạn 2 · Lợi ích tâm lý & công bằng xã hội',
        englishFlow:
          'Nature boosts psychological well-being, but unequal access between wealthy districts and resource-poor dense neighbourhoods turns urban greenery into a social equity issue.',
        vietnameseExplain:
          'Cây xanh còn nuôi dưỡng sức khỏe tinh thần, song khu giàu có công viên rộng đẹp còn khu đông dân thiếu nguồn lực lại gần như không có → cây xanh đô thị trở thành bài toán công bằng xã hội (social equity).',
        clozeEnglish:
          'Because wealthy areas enjoy larger parks while poorer dense areas lack access, planners view urban greenery as an issue of [[social equity]], not just [[environmental design]].',
      },
      {
        id: 'grn-p3',
        label: 'Đoạn 3 · Hành lang xanh kết nối con người & sinh thái',
        englishFlow:
          'Cities build green corridors linking isolated parks via tree-lined streets and paths, helping residents reach greenery without private cars while creating ecological habitats—provided spaces are safe and usable.',
        vietnameseExplain:
          'Nhiều thành phố lập "hành lang xanh" (green corridors) nối các công viên rời rạc: vừa giúp dân tiếp cận mảng xanh mà ít lệ thuộc xe cá nhân, vừa tạo môi trường sống cho chim và côn trùng. Hiệu quả phụ thuộc vào việc cư dân có dùng an toàn và thuận tiện không.',
        clozeEnglish:
          '[[Green corridors]] connect isolated parks, allowing access without relying solely on [[private vehicles]] while also creating [[ecological links]] for wildlife.',
      },
      {
        id: 'grn-p4',
        label: 'Đoạn 4 · Cân bằng tăng trưởng kinh tế & bảo vệ môi trường',
        englishFlow:
          'Planners must balance green infrastructure with urban development; researcher Elena M. Rossi argues economic growth and environmental protection are not mutually exclusive and must be integrated long term.',
        vietnameseExplain:
          'Nhà quy hoạch đối mặt bài toán cân bằng. Chuyên gia Elena M. Rossi khẳng định tăng trưởng kinh tế và bảo vệ môi trường không loại trừ lẫn nhau (mutually exclusive) mà cần tích hợp phát triển song hành theo nhu cầu địa phương.',
        clozeEnglish:
          'Elena M. Rossi argues that economic growth and environmental protection are not [[mutually exclusive]] goals and should be [[integrated]] within long-term strategies.',
      },
    ],
  },
  {
    id: 'e21-flow-tech-memory',
    title: 'When Technology Remembers For Us',
    questionRange: 'Bài đọc 3 · Câu 71–80',
    paragraphs: [
      {
        id: 'tech-p1',
        label: 'Đoạn 1 · Thuê ngoài trí nhớ & câu hỏi nhận thức',
        englishFlow:
          'Cloud archives, digital calendars, and search engines ease the practical burden of remembering, while raising a deeper question about what happens to underlying cognitive processes.',
        vietnameseExplain:
          'Lưu trữ đám mây, lịch số và công cụ tìm kiếm giúp ta "thuê ngoài" (outsource) việc ghi nhớ và giảm gánh nặng thực tế, nhưng cũng đặt câu hỏi chuyện gì xảy ra với các quá trình nhận thức vốn đi kèm việc ghi nhớ.',
        clozeEnglish:
          'Digital archives let us [[outsource]] remembering and ease practical effort, yet raise questions about the [[cognitive processes]] remembering once required.',
      },
      {
        id: 'tech-p2',
        label: 'Đoạn 2 · Công cụ ngoài bổ trợ thay vì chỉ làm yếu trí nhớ',
        englishFlow:
          'Human memory is reconstructive rather than flawless; external aids can complement memory and free cognitive resources for interpretation, judgement, and problem-solving.',
        vietnameseExplain:
          'Trí nhớ người chưa từng là chiếc máy ghi âm hoàn hảo mà luôn tái cấu trúc có chọn lọc; công cụ bên ngoài do đó có thể bổ trợ và giải phóng nguồn lực nhận thức cho phân tích, phán đoán và giải quyết vấn đề.',
        clozeEnglish:
          'External aids can [[complement]] human memory and free [[cognitive resources]] for higher-level interpretation, judgement, and problem-solving.',
      },
      {
        id: 'tech-p3',
        label: 'Đoạn 3 · Thay đổi tiêu chuẩn "điều gì đáng nhớ"',
        englishFlow:
          'Unlimited digital capture shifts not only how much we remember but what we consider worth encoding internally, turning records into things to consult rather than understand.',
        vietnameseExplain:
          'Vấn đề nảy sinh khi sự tiện lợi thay đổi tiêu chuẩn xem điều gì xứng đáng được mã hóa trong đầu: người dùng kém chọn lọc hơn và dần coi dữ liệu lưu ngoài chỉ là thứ để tra cứu chứ không cần hiểu hay giữ trong tâm trí.',
        clozeEnglish:
          'Convenience alters not just how much we recall but what we consider [[worth remembering]], making people less [[selective]] about internal encoding.',
      },
      {
        id: 'tech-p4',
        label: 'Đoạn 4 · Góc nhìn tinh tế về "Hiệu ứng Google"',
        englishFlow:
          'The Google effect—remembering where to find facts rather than the facts themselves—is not wholly unprecedented, but an intensification of humanity’s longstanding distributed cognition.',
        vietnameseExplain:
          'Hiệu ứng Google (nhớ chỗ tìm hơn nhớ nội dung) thoạt nhìn tưởng là suy giảm trí nhớ, nhưng thực ra nhận thức con người từ xưa đã luôn phân tán tri thức qua sách, chuyên gia và bản đồ — công nghệ số chỉ làm gia tăng cường độ (intensification) xu hướng vốn có.',
        clozeEnglish:
          'The [[Google effect]] reflects an [[intensification]] of humanity’s longstanding habit of [[distributing]] knowledge across external sources.',
      },
      {
        id: 'tech-p5',
        label: 'Đoạn 5 · Khác biệt cốt lõi: thuật toán tham gia cả CHỌN LỌC',
        englishFlow:
          'Unlike stable traditional aids accessed deliberately, personalised predictive algorithms proactively choose what resurfaces—participating in selection as well as retrieval and blurring remembering with being reminded.',
        vietnameseExplain:
          'Khác với nguồn truyền thống đòi hỏi chủ động tìm kiếm, hệ thống số mang tính dự đoán và chủ động quyết định điều gì hiện lên màn hình: thuật toán can thiệp vào cả khâu chọn lọc (selection) lẫn truy xuất (retrieval), làm mờ ranh giới giữa tự nhớ và bị nhắc nhớ.',
        clozeEnglish:
          'Unlike traditional systems requiring [[deliberate]] effort, algorithms participate in both [[retrieval]] and [[selection]], blurring remembering and being reminded.',
      },
      {
        id: 'tech-p6',
        label: 'Đoạn 6 · Bảo tồn hiểu biết vs. thay thế sự hiểu biết',
        englishFlow:
          'Digital memory is not inherently harmful; using devices to preserve already understood ideas extends cognition, whereas substituting storage for understanding leaves a vast archive with weak comprehension.',
        vietnameseExplain:
          'Trí nhớ số không tự thân có hại: dùng để lưu giữ điều mình đã hiểu sẽ mở rộng năng lực trí tuệ; ngược lại, dùng để thay thế việc hiểu ngay từ đầu chỉ để lại kho lưu trữ đồ sộ nhưng hiểu biết nông cạn.',
        clozeEnglish:
          'Preserving information already [[understood]] extends cognitive capacity, whereas using devices as a [[substitute]] for understanding leaves a weak grasp of meaning.',
      },
      {
        id: 'tech-p7',
        label: 'Đoạn 7 · Kết luận: hồ sơ quá khứ không đồng nghĩa với hiểu biết',
        englishFlow:
          'The decisive question is what we still choose to remember ourselves: society must keep technological aids while recognising that a record of the past is not automatically an understanding of it.',
        vietnameseExplain:
          'Câu hỏi hệ trọng là chúng ta chọn tiếp tục tự ghi nhớ điều gì: không phải khước từ công nghệ, mà phải tỉnh táo nhận ra rằng có một bản ghi chép về quá khứ không đương nhiên đồng nghĩa với việc thấu hiểu quá khứ đó.',
        clozeEnglish:
          'The challenge is not to reject technology, but to recognise that a [[record]] of the past is not necessarily an [[understanding]] of it.',
      },
    ],
  },
];
