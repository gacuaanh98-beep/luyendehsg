import type { QuestionExplanation } from '../../../types/exam.ts';

/**
 * Đáp án tham chiếu chuẩn C2 Cambridge & giải thích chi tiết từng câu (1–80) cho Đề 1.
 * Lưu ý: File PDF giáo viên gửi kèm chỉ có đề thi, chưa kèm bảng đáp án chính thức và transcript Listening.
 * Các dẫn chứng Listening dưới đây được trích nghe trực tiếp từ file MP3 gốc để học sinh dễ đối chiếu.
 */
export const EXAM_01_EXPLANATIONS: Record<number, QuestionExplanation> = {
  // === LISTENING PART 1 (1–8) ===
  1: {
    correctAnswer: 'D',
    explanationVi:
      'Thầy cô khuyến khích Lauren theo đuổi nghề làm phim vì họ nhìn thấy tiềm năng/triển vọng ở cô ("see some promise" = believed that she had potential).',
    wrongOptionsVi: {
      A: 'Sai — Lauren nói rõ các sản phẩm đầu tay của cô không có gì đột phá ("wasn\'t doing anything groundbreaking").',
      B: 'Sai — cô thừa nhận lúc đó không có khao khát mạnh mẽ nào ("no great desire").',
      C: 'Sai — cô nhắc đến cách làm tiết kiệm thời gian ("economical way time-wise"), không phải làm trong ngân sách hạn hẹp.',
    },
    evidenceQuote: 'Audio Part 1: "...they seemed to see some promise and encouraged me to take it further."',
    isAudioEvidence: true,
  },
  2: {
    correctAnswer: 'B',
    explanationVi:
      'Trước những lời chỉ trích trường điện ảnh, Lauren bảo vệ uy tín ngôi trường cô từng học bằng dẫn chứng rằng bạn học cùng trường cô nay đang thành danh trong giới làm phim.',
    wrongOptionsVi: {
      A: 'Sai — cô không đồng tình rằng trường điện ảnh kém hữu ích với một số mảng công việc.',
      C: 'Sai — cô không đề xuất những người chỉ trích nên đi học thử.',
      D: 'Sai — không đề cập việc trường điện ảnh là lựa chọn duy nhất của sinh viên nghèo.',
    },
    evidenceQuote:
      'Audio Part 1: "The fact that people I was at school with are now making their way in the film world is also testimony to its value."',
    isAudioEvidence: true,
  },
  3: {
    correctAnswer: 'D',
    explanationVi:
      'Lauren chưa quay phim điện ảnh dài tập sớm hơn vì cô cảm thấy mình chưa đủ kinh nghiệm và chuyên môn để thực hiện trọn vẹn ("experience and expertise to carry off").',
    wrongOptionsVi: {
      A: 'Sai — cô nói rõ không hề thiếu lời mời hấp dẫn về mặt tài chính ("even financially attractive ones").',
      B: 'Sai — cô chưa từng thất bại với phim dài trước đó.',
      C: 'Sai — cô nhận được nhiều lời mời ("wasn\'t short of offers").',
    },
    evidenceQuote:
      'Audio Part 1: "I hadn\'t yet got the experience and expertise to carry off. I wasn\'t short of offers, even financially attractive ones, but it wasn\'t the right moment."',
    isAudioEvidence: true,
  },
  4: {
    correctAnswer: 'C',
    explanationVi:
      'Lauren xây dựng nhân vật có chiều sâu để khán giả nhìn thấy những khía cạnh bất ngờ trái ngược với khuôn mẫu (nam mạnh mẽ nhưng có nét yếu đuối, phản diện vẫn có lương tâm).',
    wrongOptionsVi: {
      A: 'Sai — cô không cho rằng nhân vật nam thú vị hơn nhân vật nữ.',
      B: 'Sai — mục tiêu không phải làm nhân vật phức tạp rắc rối nhất có thể mà là tạo chiều sâu bất ngờ.',
      D: 'Sai — trái ngược: cô tránh rập khuôn nhân vật vào các kiểu mẫu cố định.',
    },
    evidenceQuote:
      'Audio Part 1: "People with depth that might allow an audience to see a different side to their characters... even the villains need to have a conscience."',
    isAudioEvidence: true,
  },
  5: {
    correctAnswer: 'A',
    explanationVi:
      'Thử thách lớn nhất khi làm phim đầu tay Hidden Valley Dreams lấy bối cảnh thập niên 1940 là nguồn lực, khả năng kiểm soát bối cảnh và khâu hậu cần đều rất hạn chế.',
    wrongOptionsVi: {
      B: 'Sai — không nêu đây là khó khăn chính khi sản xuất.',
      C: 'Sai — không nhắc đến việc khó tuyển diễn viên hợp thập niên 1940.',
      D: 'Sai — không nhấn mạnh việc viết kịch bản mất nhiều tháng là thách thức chính.',
    },
    evidenceQuote:
      'Audio Part 1: "...make a 1940s period film as my debut, because the resources and the control I had over the environment, the logistics were very limited."',
    isAudioEvidence: true,
  },
  6: {
    correctAnswer: 'D',
    explanationVi:
      'Dù tự hào về bộ phim, Lauren thẳng thắn nói rằng có rất nhiều chi tiết cô muốn sửa nếu làm lại — tức cô nhìn nhận bộ phim vẫn còn xa mới hoàn hảo ("far from perfect").',
    wrongOptionsVi: {
      A: 'Sai — cô không chỉ tiếc riêng về phần cốt truyện.',
      B: 'Sai — cô không bày tỏ sự bất ngờ vì bộ phim nổi tiếng.',
      C: 'Sai — cô không hối hận về bối cảnh đã chọn.',
    },
    evidenceQuote:
      'Audio Part 1: "...though I can\'t deny that I\'m proud of it, there\'s a lot of things I\'d change if I were to make that film again."',
    isAudioEvidence: true,
  },
  7: {
    correctAnswer: 'C',
    explanationVi:
      'Lauren bày tỏ cảm xúc lẫn lộn ("mixed feelings") khi bị xem là hình mẫu để noi theo ("role model"), tương ứng với "slightly uncomfortable with the idea of being a role model".',
    wrongOptionsVi: {
      A: 'Sai — cô không lo học sinh thiếu tôn trọng mình.',
      B: 'Sai — cô rất sẵn sàng chia sẻ xuất thân bình thường của mình.',
      D: 'Sai — cô muốn truyền niềm tin rằng ước mơ hoàn toàn thực tế, không sợ gây ảo tưởng.',
    },
    evidenceQuote:
      'Audio Part 1: "Although I have mixed feelings about the whole notion of being someone to look up to, of being a role model..."',
    isAudioEvidence: true,
  },
  8: {
    correctAnswer: 'A',
    explanationVi:
      'Điều Lauren muốn học sinh cấp 3 rút ra là ước mơ hoàn toàn khả thi ("doable") nếu nỗ lực chăm chỉ, ngay cả khi xuất thân bình thường như cô.',
    wrongOptionsVi: {
      B: 'Sai — trái nghĩa hoàn toàn: cô nhấn mạnh xuất thân bình thường ("ordinary background").',
      C: 'Sai — cô không khẳng định hình mẫu trong ngành là điều kiện bắt buộc.',
      D: 'Sai — cô nhấn mạnh sự lao động chăm chỉ ("worked hard"), không phải nghề dễ dàng.',
    },
    evidenceQuote:
      'Audio Part 1: "...see that the things that they\'re aspiring to are doable... anyone else who\'s worked hard to get where they are... ordinary background like them."',
    isAudioEvidence: true,
  },

  // === LISTENING PART 2 (9–16) ===
  9: {
    correctAnswer: 'D',
    explanationVi:
      'Trọng tâm xuyên suốt bài thảo luận là vai trò sống còn của việc gắn kết trong một cộng đồng/bộ tộc hợp tác đối với sức khỏe tinh thần và giấc ngủ con người ("humans need a tribe").',
    wrongOptionsVi: {
      A: 'Sai — giấc ngủ chỉ là bằng chứng minh họa cho tác động của sự cô đơn.',
      B: 'Sai — bài nghe không đưa ra mẹo cải thiện giấc ngủ.',
      C: 'Sai — chỉ so sánh ngắn gọn ong cần tổ như người cần bộ tộc, không phải ý chính.',
    },
    evidenceQuote: 'Audio Part 2: "Just like bees need a hive, humans need a tribe."',
    isAudioEvidence: true,
  },
  10: {
    correctAnswer: 'B',
    explanationVi:
      'Diễn giả nêu có tổng cộng 9 nguyên nhân gây trầm cảm và lo âu: 2 nguyên nhân sinh học (biological) và 7 nguyên nhân thuộc lối sống/môi trường (seven are factors in the way we live).',
    wrongOptionsVi: {
      A: 'Sai — 2 là số nguyên nhân sinh học (biological), không phải môi trường.',
      C: 'Sai — không phải bằng 0.',
      D: 'Sai — 9 là tổng số cả sinh học lẫn môi trường.',
    },
    evidenceQuote:
      'Audio Part 2: "...nine causes of depression and anxiety... Two of those causes are biological... And seven are factors in the way we live."',
    isAudioEvidence: true,
  },
  11: {
    correctAnswer: 'A',
    explanationVi:
      'Câu A nói "có nhiều yếu tố sinh học hơn yếu tố môi trường" — trái ngược hoàn toàn với bài nghe (chỉ có 2 sinh học so với 7 môi trường), nên A là phát biểu KHÔNG được đề cập/sai.',
    wrongOptionsVi: {
      B: 'Được nhắc rõ: tổ tiên loài người cực giỏi hợp tác cùng nhau.',
      C: 'Được nhắc rõ: con người hiện đại đang tự tách khỏi các cộng đồng/bộ tộc.',
      D: 'Được nhắc rõ: cô đơn là một trong những nguyên nhân quan trọng nhất của trầm cảm.',
    },
    evidenceQuote:
      'Audio Part 2: "Two of those causes are biological... And seven are factors in the way we live."',
    isAudioEvidence: true,
  },
  12: {
    correctAnswer: 'C',
    explanationVi:
      'Điểm giúp tổ tiên loài người vượt trội hơn các loài khác trên thảo nguyên không phải sức mạnh cá nhân mà là khả năng tập hợp và hợp tác trong các bộ tộc.',
    wrongOptionsVi: {
      A: 'Sai — không nhấn mạnh chế tạo công cụ tinh vi là điểm phân biệt chính.',
      B: 'Sai — không đề cập khả năng miễn nhiễm tự nhiên với bệnh tâm lý.',
      D: 'Sai — săn bắn chỉ khả thi nhờ hợp tác nhóm, không phải kỹ thuật cá nhân đơn lẻ.',
    },
    evidenceQuote:
      'Audio Part 2: "...incredibly good at banding together in cooperative tribes... much better at working together."',
    isAudioEvidence: true,
  },
  13: {
    correctAnswer: 'B',
    explanationVi:
      'Con người hiện đại đang thử một điều chưa từng có trong lịch sử nhân loại: giải tán/từ bỏ các cộng đồng gắn kết và sống trong xã hội cô đơn chưa từng thấy.',
    wrongOptionsVi: {
      A: 'Sai — không gọi chủ nghĩa cá nhân là "chiến lược sinh tồn".',
      C: 'Sai — không phải việc thích nghi xa thảo nguyên.',
      D: 'Sai — gián đoạn giấc ngủ là hệ quả, không phải mục tiêu thử nghiệm.',
    },
    evidenceQuote:
      'Audio Part 2: "...we are the first humans to really try to disband our tribes... an unprecedentedly lonely society."',
    isAudioEvidence: true,
  },
  14: {
    correctAnswer: 'B',
    explanationVi:
      'Các nhà khoa học đo mức độ cô đơn một cách khách quan bằng cách theo dõi tần suất "micro-awakenings" (những lần tỉnh giấc ngắn trong đêm).',
    wrongOptionsVi: {
      A: 'Sai — bài nghe không dùng số mối quan hệ thân thiết để đo.',
      C: 'Sai — không đo qua mức độ hạnh phúc.',
      D: 'Sai — không đo bằng tổng thời gian ở một mình.',
    },
    evidenceQuote:
      'Audio Part 2: "...measure the lonesomeness... by testing how often they wake up in their sleep... micro-awakenings... a very good proxy for loneliness."',
    isAudioEvidence: true,
  },
  15: {
    correctAnswer: 'A',
    explanationVi:
      'Khi con người cảm thấy cô đơn (kéo dài), não bộ ở trạng thái cảnh giác cao hơn nên xuất hiện nhiều lần tỉnh giấc ngắn (micro-awakenings) hơn hẳn.',
    wrongOptionsVi: {
      B: 'Sai — sống đông người/gắn kết lại giảm micro-awakenings.',
      C: 'Sai — không đề cập thói quen ăn uống.',
      D: 'Sai — không đề cập chấn thương thể chất.',
    },
    evidenceQuote:
      'Audio Part 2: "When people feel lonely, they experience much higher levels of micro-awakenings."',
    isAudioEvidence: true,
  },
  16: {
    correctAnswer: 'C',
    explanationVi:
      'Diễn giả dẫn cộng đồng người Hutterites — những người sống gắn bó như một bộ tộc truyền thống — để chứng minh việc thuộc về cộng đồng giúp họ hầu như không bị tỉnh giấc giữa đêm.',
    wrongOptionsVi: {
      A: 'Sai — không nhằm giải thích vì sao người cổ đại cô đơn.',
      B: 'Sai — trọng tâm là sự gắn kết cộng đồng, không phải tác hại của công nghệ.',
      D: 'Sai — diễn giả chỉ nêu bằng chứng khoa học, không kêu gọi sao chép mô hình xã hội của họ.',
    },
    evidenceQuote:
      'Audio Part 2: "...the Hutterites experience virtually no micro-awakenings in their sleep... loneliness is a function of certain ways of living."',
    isAudioEvidence: true,
  },

  // === ANNOUNCEMENT CLOZE (17–22) ===
  17: {
    correctAnswer: 'D',
    explanationVi:
      'Trật tự cụm danh từ đúng: tính từ miêu tả tính chất chung/trạng thái biến đổi đứng trước tính từ phân loại (ever-evolving, high-tech) rồi mới đến danh từ số nhiều "surroundings" (môi trường xung quanh).',
    wrongOptionsVi: {
      A: 'Sai trật tự từ — "surrounding" bị đặt trước tính từ và thiếu "s".',
      B: 'Sai trật tự tính từ — "high-tech" là tính từ phân loại (classifying) nên phải đứng sát danh từ "surroundings" hơn "ever-evolving".',
      C: 'Sai trật tự từ — danh từ "surroundings" không thể đứng giữa hai tính từ.',
    },
    evidenceQuote: 'TECH INTEGRATION: Urban residents will need much resilience and versatility to adapt to ever-evolving, high-tech surroundings.',
  },
  18: {
    correctAnswer: 'B',
    explanationVi:
      'Cụm động từ "roll out (initiatives / policies / products)" mang nghĩa triển khai, tung ra chính thức các sáng kiến/chương trình mới.',
    wrongOptionsVi: {
      A: 'see off = tiễn ai đó hoặc đánh đuổi.',
      C: 'run over = cán qua, hoặc xem lướt nhanh.',
      D: 'get across = truyền đạt ý tưởng cho người nghe hiểu.',
    },
    evidenceQuote: 'CITY DESIGN: Urban planners should roll out initiatives aimed at creating environmentally friendly, interconnected spaces.',
  },
  19: {
    correctAnswer: 'C',
    explanationVi:
      '"spearhead efforts" là collocation chuẩn C1–C2 mang nghĩa dẫn đầu, tiên phong thúc đẩy các nỗ lực.',
    wrongOptionsVi: {
      A: 'arbitrate = làm trọng tài phân xử tranh chấp, không đi với "efforts to unite".',
      B: 'incentivize = khuyến khích bằng lợi ích (thường đi với người/hành vi, không chuẩn bằng "spearhead efforts").',
      D: 'anchor = neo giữ, không kết hợp tự nhiên với "efforts to unite".',
    },
    evidenceQuote: 'BUILDING COMMUNITY: Leaders must spearhead efforts to unite communities across demographic lines...',
  },
  20: {
    correctAnswer: 'D',
    explanationVi:
      '"In response to + N" = để ứng phó với / nhằm đáp lại (sự mở rộng đô thị không ngừng), công nghệ tiên tiến đóng vai trò thiết yếu để đạt cân bằng môi trường.',
    wrongOptionsVi: {
      A: 'On the foundation of = trên nền tảng của (sai logic: không dùng sự bành trướng đô thị làm nền tảng bảo vệ môi trường).',
      B: 'Under the weight of = dưới sức nặng đè nén của (thường đi với hệ quả sụp đổ/suy kiệt).',
      C: 'In view of = xét thấy (kém sắc thái hành động ứng phó trực tiếp hơn "In response to").',
    },
    evidenceQuote: 'SUSTAINABLE GROWTH: In response to relentless urban expansion, advanced technology is critical to achieving environmental balance.',
  },
  21: {
    correctAnswer: 'B',
    explanationVi:
      '"equilibrium" = trạng thái cân bằng bền vững giữa hai yếu tố (tiến bộ công nghệ và công bằng xã hội).',
    wrongOptionsVi: {
      A: 'consonance = sự hòa âm/nhất quán về quan điểm, ít dùng cho cân bằng kinh tế-xã hội.',
      C: 'reconciliation = sự hòa giải sau xung đột.',
      D: 'equalization = quá trình làm cho bằng nhau (về mức độ/tỷ lệ), không diễn tả sự hài hòa hai mặt.',
    },
    evidenceQuote: 'HOLISTIC DESIGN: The success of urban environments relies heavily on equilibrium that addresses both technological advancements and social equity.',
  },
  22: {
    correctAnswer: 'D',
    explanationVi:
      '"inequities" = sự bất công, bất bình đẳng — khớp trực tiếp với vế sau "ensuring all residents have equal opportunities" (đảm bảo mọi cư dân có cơ hội bình đẳng).',
    wrongOptionsVi: {
      A: 'inconsistencies = sự thiếu nhất quán.',
      B: 'shortcomings = thiếu sót, khuyết điểm nói chung.',
      C: 'inadequacies = sự thiếu hụt, không đủ đáp ứng (không nhấn mạnh tính công bằng như inequities).',
    },
    evidenceQuote: 'RESOURCEFUL SOLUTIONS: Addressing inequities in urban access is crucial for fostering inclusive growth and ensuring all residents have equal opportunities.',
  },

  // === ADVERTISEMENT CLOZE (23–28) ===
  23: {
    correctAnswer: 'B',
    explanationVi:
      'Sau chỗ trống là danh từ đếm được số ít "approach" mang nghĩa không xác định ("một cách tiếp cận khác"), nên phải dùng "another".',
    wrongOptionsVi: {
      A: 'others = đại từ số nhiều, không đứng trước danh từ.',
      C: 'the other = cái còn lại trong hai cái xác định (ở đây không chỉ có đúng 2 cách tiếp cận).',
      D: 'the others = những cái còn lại (đại từ số nhiều).',
    },
    evidenceQuote: 'We need another approach to talent development, as traditional training methods become obsolete.',
  },
  24: {
    correctAnswer: 'B',
    explanationVi:
      '"warm to something" = dần yêu thích, cởi mở đón nhận điều gì — đối lập trực tiếp với "rather than resisting inevitable change" (thay vì chống lại).',
    wrongOptionsVi: {
      A: 'turn out = hóa ra, sản xuất ra.',
      C: 'lean on = dựa dẫm vào ai/cái gì.',
      D: 'see through = nhìn thấu bản chất hoặc làm đến cùng.',
    },
    evidenceQuote: 'In this data-driven era, professionals must warm to new technologies rather than resisting inevitable change.',
  },
  25: {
    correctAnswer: 'C',
    explanationVi:
      '"circulate" = lan truyền, luân chuyển rộng khắp — khớp với cụm giải thích phía sau "ensuring ideas flow freely between teams" (đảm bảo ý tưởng lưu thông tự do).',
    wrongOptionsVi: {
      A: 'divert = chuyển hướng đi nơi khác.',
      B: 'project = dự phóng, chiếu hình.',
      D: 'allocate = phân bổ (ngân sách, nguồn lực).',
    },
    evidenceQuote: 'Industry leaders should circulate innovation across departments, ensuring ideas flow freely between teams.',
  },
  26: {
    correctAnswer: 'B',
    explanationVi:
      '"In the wake of + N" = ngay sau / hệ quả kéo theo của một sự kiện hay làn sóng thay đổi lớn (bước tiến công nghệ nhanh chóng).',
    wrongOptionsVi: {
      A: 'In the area of = trong lĩnh vực (không nối mạch nguyên nhân-hệ quả thời gian).',
      C: 'On the verge of = trên bờ vực sắp xảy ra (nhưng công nghệ đã và đang tiến nhanh rồi).',
      D: 'At the close of = vào lúc kết thúc.',
    },
    evidenceQuote: 'In the wake of rapid technological advancement, organizations have recognized that human skills are essential...',
  },
  27: {
    correctAnswer: 'A',
    explanationVi:
      '"synergy" = sức mạnh cộng hưởng (khi hai yếu tố — chuyên môn con người và AI — kết hợp tạo hiệu quả lớn hơn tổng riêng lẻ).',
    wrongOptionsVi: {
      B: 'mixture = hỗn hợp đơn thuần.',
      C: 'coalition = liên minh chính trị/nhóm lợi ích.',
      D: 'alliance = đồng minh giữa các quốc gia/tổ chức.',
    },
    evidenceQuote: 'The synergy between human expertise and artificial intelligence defines modern productivity.',
  },
  28: {
    correctAnswer: 'A',
    explanationVi:
      '"untangle complex problems" = tháo gỡ các vấn đề phức tạp rối rắm (collocation tự nhiên trong văn phong kinh doanh/học thuật).',
    wrongOptionsVi: {
      B: 'decipher = giải mã chữ viết khó đọc/mật mã.',
      C: 'disentangle = tách rời hai thứ bị rối vào nhau (thường dùng dạng disentangle A from B).',
      D: 'decode = giải mã tín hiệu/mã hóa.',
    },
    evidenceQuote: 'Companies must untangle complex problems through systematic analysis and creative thinking.',
  },

  // === GUIDED CLOZE (29–36) ===
  29: {
    correctAnswer: 'D',
    explanationVi:
      'Thành ngữ cố định "cut and dried" (opinions/issues) = dứt khoát, rõ ràng rành mạch, đóng khung sẵn không cần bàn cãi thêm.',
    wrongOptionsVi: {
      A: 'hung — không tạo thành thành ngữ với "and dried".',
      B: 'blow — "blow-dry" là sấy tóc, không hợp ngữ cảnh.',
      C: 'high — "high and dry" mang nghĩa bị bỏ rơi/mắc cạn, sai nghĩa.',
    },
    evidenceQuote: '...they are therefore entitled to hold cut and dried opinions about it.',
  },
  30: {
    correctAnswer: 'C',
    explanationVi:
      'Chủ ngữ là danh từ số ít "the origin" và câu nêu chân lý ở thì hiện tại đơn, đi với nội động từ "lie in" (nằm ở, bắt nguồn từ) -> chia là "lies".',
    wrongOptionsVi: {
      A: 'laid — quá khứ của ngoại động từ "lay" (đặt, để), cần tân ngữ.',
      B: 'lain — phân từ II của "lie", không đứng một mình làm động từ chính.',
      D: 'lay — quá khứ đơn của "lie" (sai thì hiện tại đơn của câu nhận định chung).',
    },
    evidenceQuote: 'In English, the origin of many popular misconceptions lies in the work of the linguists of the eighteenth century...',
  },
  31: {
    correctAnswer: 'C',
    explanationVi:
      'Cụm cố định "work on the premise that..." = làm việc dựa trên tiền đề/giả định rằng...',
    wrongOptionsVi: {
      A: 'basis thường dùng "on the basis of + N" hoặc "on the basis that" nhưng "work on the premise that" là collocation chuẩn của đề Cambridge gốc.',
      B: 'stipulation = điều khoản quy định bắt buộc trong hợp đồng.',
      D: 'law = định luật/luật pháp, không đi với "work on the ... that".',
    },
    evidenceQuote: 'Unfortunately, they worked on the premise that English grammar is derived from Latin grammar...',
  },
  32: {
    correctAnswer: 'B',
    explanationVi:
      '"time-honored" = lâu đời và được tôn trọng/gìn giữ qua nhiều thế hệ — tạo tương phản sắc nét với "absurd but..." (vô lý nhưng lại được coi trọng lâu đời).',
    wrongOptionsVi: {
      A: 'time-defying = thách thức thời gian (ít dùng cho quy tắc ngữ pháp).',
      C: 'time-consuming = tốn thời gian (sai nghĩa).',
      D: 'time-worn = cũ kỹ nhàm chán (không tạo đối lập mạnh với "absurd" bằng "but").',
    },
    evidenceQuote: "...resulted in the absurd but time-honored 'never-end-a-sentence-with-a-preposition' type of rules that many people still cling to.",
  },
  33: {
    correctAnswer: 'A',
    explanationVi:
      '"engender" (trang trọng, C2) = gây ra, sản sinh ra một thái độ/tình trạng ("engenders a lazy approach to writing").',
    wrongOptionsVi: {
      B: 'instigate = xúi giục, khởi xướng (thường có chủ ý từ con người, như xúi giục bạo loạn/cuộc điều tra).',
      C: 'abscond = bỏ trốn cùng tiền/vật bất hợp pháp.',
      D: 'barter = trao đổi hàng hóa không dùng tiền.',
    },
    evidenceQuote: '...and that the ease and speed of email communication engenders a lazy approach to writing.',
  },
  34: {
    correctAnswer: 'C',
    explanationVi:
      '"short-sighted view" = cái nhìn thiển cận, hạn hẹp — đối lập trực tiếp với vế sau "perhaps we should be more broad-minded" (cởi mở hơn).',
    wrongOptionsVi: {
      A: 'short-cut = đường tắt (danh từ).',
      B: 'short-tempered = nóng tính (dùng cho người).',
      D: 'short-wave = sóng ngắn (vô tuyến).',
    },
    evidenceQuote: 'This is possibly a short-sighted view: perhaps we should be more broad-minded...',
  },
  35: {
    correctAnswer: 'D',
    explanationVi:
      'Thành ngữ "stick-in-the-mud" (mentality) = tư duy bảo thủ, cổ hủ, ngại thay đổi.',
    wrongOptionsVi: {
      A: 'glue — không có thành ngữ "glue-in-the-mud".',
      B: 'put — sai thành ngữ.',
      C: 'push — sai thành ngữ.',
    },
    evidenceQuote: 'Perhaps those who argue it is only the latter are guilty of stick-in-the-mud mentality...',
  },
  36: {
    correctAnswer: 'A',
    explanationVi:
      '"back down" = nhượng bộ, rút lui khỏi lập trường ban đầu. Câu sau "He simply turned away and refused to listen" xác nhận ông bác sĩ không hề có ý định nhượng bộ.',
    wrongOptionsVi: {
      B: 'provide against = dự phòng cho tình huống xấu.',
      C: 'root for = cổ vũ cho ai.',
      D: 'stick around = nán lại gần đó.',
    },
    evidenceQuote: 'When Bloomfield attempted to dispute the point, the doctor had no thoughts of backing down. He simply turned away and refused to listen.',
  },

  // === SENTENCE & CLAUSE COMPLETION — CLOUDS (37–43) ===
  37: {
    correctAnswer: 'A',
    explanationVi:
      'Rút gọn mệnh đề quan hệ dạng chủ động: "many processes (which operate) in the atmosphere" -> "operating in the atmosphere".',
    wrongOptionsVi: {
      B: 'Sai ngữ pháp — câu đã có động từ chính "are shaped", không thể thêm động từ chia thì "operate" mà không có đại từ quan hệ.',
      C: 'Sai thể — quá trình tự diễn ra/hoạt động (chủ động), không dùng bị động "operated".',
      D: 'Sai nghĩa — "to operate" chỉ mục đích, không hợp nghĩa miêu tả.',
    },
    evidenceQuote: 'Clouds occur in a wide variety of forms because they are shaped by many processes operating in the atmosphere.',
  },
  38: {
    correctAnswer: 'D',
    explanationVi:
      'Câu trước nói 3 họ mây (low, middle, high) sinh ra bởi "gentle uplift over broad areas". Câu sau tương phản với họ thứ 4 ("those with vertical development") bằng "In contrast", có đủ động từ chia thì song song "cover ... and are associated with ...".',
    wrongOptionsVi: {
      A: 'Thiếu liên từ tương phản (dùng "Generally" không thể hiện đối lập gentle/broad vs vigorous/smaller).',
      B: 'Lỗi câu thiếu động từ chính (fragment) vì dùng phân từ "covering" và "associated".',
      C: 'Dùng "Moreover" (bổ sung) là sai logic vì hai ý hoàn toàn đối lập nhau.',
    },
    evidenceQuote:
      'Low, middle, and high clouds are produced by gentle uplift of air over broad areas. In contrast, those with vertical development generally cover smaller areas and are associated with much more vigorous uplift.',
  },
  39: {
    correctAnswer: 'D',
    explanationVi:
      'Mục đích ("in order to accommodate...") + rút gọn mệnh đề quan hệ chủ động cho nội động từ "occur" ("transitions occurring between the forms" = các giai đoạn chuyển tiếp xảy ra giữa các dạng mây).',
    wrongOptionsVi: {
      A: 'Sai — "occur" là nội động từ, không bao giờ dùng bị động/phân từ II "occurred" để bổ nghĩa danh từ.',
      B: 'Sai nghĩa — Howard mô tả biến thể để bao quát/phù hợp với sự chuyển tiếp, không phải "để sự chuyển tiếp xảy ra".',
      C: 'Sai ngữ pháp — thiếu đại từ quan hệ trước động từ chia thì "occur".',
    },
    evidenceQuote: 'He also described several intermediate and compound modifications in order to accommodate the transitions occurring between the forms.',
  },
  40: {
    correctAnswer: 'B',
    explanationVi:
      'Cấu trúc tuyệt đối "with + N + V-ing" ("with bases ranging from ... above the earth"): "range" là nội động từ nên dùng V-ing "ranging", và độ cao so với mặt đất phải dùng giới từ "above the earth".',
    wrongOptionsVi: {
      A: 'Sai cả "ranged" (bị động) lẫn giới từ "on the earth" (chân mây ở trên không, không nằm trên mặt đất).',
      C: 'Sai thể bị động "are ranged".',
      D: 'Sai giới từ "on the earth".',
    },
    evidenceQuote: 'Cumulus clouds form at low or middle altitudes, with bases ranging from 1,000 to 10,000 feet (303 to 3,033 meters) above the earth.',
  },
  41: {
    correctAnswer: 'C',
    explanationVi:
      'Câu trước khẳng định mây cumulus thường không gây mưa ("usually do not produce precipitation"). Câu sau nêu ngoại lệ mây cumulonimbus gây mưa lớn, mưa đá, giông bão nên cần từ nối tương phản "However" và cấu trúc tự nhiên, chuẩn xác nhất.',
    wrongOptionsVi: {
      A: 'Thiếu liên từ đối lập "However" nối với câu trước.',
      B: 'Dùng "Despite being a variation" sai logic nhượng bộ (là một biến thể không mâu thuẫn với việc vươn cao).',
      D: 'Thiếu dấu hiệu chuyển ý tương phản với "fair-weather clouds".',
    },
    evidenceQuote:
      'Cumulus clouds are commonly known as fair-weather clouds because they usually do not produce precipitation. However, a variation known as cumulonimbus can reach great heights and have dense, glaciated tops that cause heavy rain, hail, or thunderstorms.',
  },
  42: {
    correctAnswer: 'D',
    explanationVi:
      'Câu đầy đủ mệnh đề chính + mục đích ("spread laterally to form layers") + mệnh đề quan hệ xác định ("that sometimes cover the entire sky...").',
    wrongOptionsVi: {
      A: 'Sai — "which spread..." không có dấu phẩy và "forming" khiến cấu trúc rườm rà, làm lệch nghĩa thành chỉ một bộ phận mây stratus.',
      B: 'Tương tự, rút gọn mệnh đề quan hệ xác định làm hẹp chủ ngữ sai bản chất định nghĩa chung của stratus clouds.',
      C: 'Sai ngữ pháp — "to forming" (sau "to" chỉ mục đích phải là V nguyên mẫu "to form").',
    },
    evidenceQuote: 'Stratus clouds spread laterally to form layers that sometimes cover the entire sky, to the horizon and beyond, like a formless blanket.',
  },
  43: {
    correctAnswer: 'A',
    explanationVi:
      'Cấu trúc mệnh đề quan hệ không xác định chuẩn là "in which case" (trong trường hợp đó); đại từ thay cho danh từ số nhiều "stratus clouds" phải là "they are called".',
    wrongOptionsVi: {
      B: 'Sai giới từ — luôn dùng "in which case", không dùng "at which case".',
      C: 'Sai cả giới từ "at" lẫn đại từ số ít "it".',
      D: 'Sai đại từ — "stratus clouds" là số nhiều nên không dùng "it is".',
    },
    evidenceQuote: '...but stratus clouds may also carry drizzle or snow, in which case they are called nimbostratus.',
  },

  // === ARRANGEMENT (44–51) ===
  44: {
    correctAnswer: 'D',
    explanationVi:
      'Mạch thư mời rủ bạn đi thi đấu bóng rổ: (c) thông báo giải đấu sắp tới -> (a) rủ Sam tham gia cùng -> (e) nêu lợi ích 1 -> (f) "Also" bổ sung lợi ích 2 -> (d) nhắc giờ bắt đầu 10AM -> (b) lời dặn vui trước khi kết thư.',
    wrongOptionsVi: {
      A: 'Sai — mở đầu bằng (a) dùng "the tournament" khi chưa giới thiệu giải đấu nào.',
      B: 'Sai — (d) dùng đại từ "It" chưa có danh từ thay thế trước đó.',
      C: 'Sai — (b) là lời nhắn kết thư, không thể đứng đầu.',
    },
    evidenceQuote: 'Trình tự chuẩn: c → a → e → f → d → b.',
  },
  45: {
    correctAnswer: 'B',
    explanationVi:
      'Hội thoại tuyển dụng tại Milo\'s: (d) người phỏng vấn nêu yêu cầu làm việc nhóm -> (a) ứng viên đồng tình ("no problem with that") và kể chỗ cũ đòi hỏi cao -> (c) người phỏng vấn khen ("That\'s good to hear") và thêm yêu cầu tỉ mỉ -> (b) ứng viên xác nhận quen môi trường đó -> (e) chốt yêu cầu cuối ("the only other thing").',
    wrongOptionsVi: {
      A: 'Sai — không thể mở đầu bằng câu trả lời "Yeah. I\'ve got no problem with that".',
      C: 'Sai — (e) có "Perfect. So the only other thing..." phải là câu chốt cuối.',
      D: 'Sai — (c) "That\'s good to hear" phải nối sau câu chia sẻ kinh nghiệm của ứng viên.',
    },
    evidenceQuote: 'Trình tự chuẩn: d → a → c → b → e.',
  },
  46: {
    correctAnswer: 'C',
    explanationVi:
      'Mạch thư khuyên đồng nghiệp: (b) nghe tin Jane gặp khó khăn giao tiếp -> (d) bày tỏ sự đồng cảm và mục đích viết thư -> (e) kể tình huống tương tự mình từng gặp -> (a) nêu giải pháp đã hiệu quả -> (c) khuyên Jane thử phương pháp đó -> (g) đề nghị hỗ trợ triển khai -> (h) nhấn mạnh hiệu quả của chiến lược đó -> (f) câu kết mời liên hệ.',
    wrongOptionsVi: {
      A: 'Sai — (c) nhắc "this method" trước khi giải pháp (a) được nêu.',
      B: 'Sai — (c) vẫn xuất hiện trước (a).',
      D: 'Sai — nhảy thẳng sang giải pháp (a) trước khi đồng cảm (d) và kể bối cảnh (e).',
    },
    evidenceQuote: 'Trình tự chuẩn: b → d → e → a → c → g → h → f.',
  },
  47: {
    correctAnswer: 'B',
    explanationVi:
      'Đoạn văn nghị luận về ăn chay: (b) câu chủ đề nêu có một số nhược điểm -> (g) "Perhaps the principal one..." nêu nhược điểm chính (thiếu calo) -> (c) "Consequently" nêu hệ quả (uể oải) -> (e) "In addition" thêm ý cách chế biến -> (f) "Thus" suy ra ẩm thực Việt Nam đáng học hỏi -> (a) "therefore" khuyên người quen nấu kiểu phương Tây -> (d) "In conclusion" kết đoạn.',
    wrongOptionsVi: {
      A: 'Sai — (g) dùng "the principal one" cần đứng sau câu chủ đề (b).',
      C: 'Sai — (a) dùng "therefore" không thể đứng ngay sau câu mở đầu.',
      D: 'Sai — tách (c) khỏi (g), phá vỡ mạch nguyên nhân (thiếu calo) -> hệ quả (uể oải).',
    },
    evidenceQuote: 'Trình tự chuẩn: b → g → c → e → f → a → d.',
  },
  48: {
    correctAnswer: 'B',
    explanationVi:
      'Đoạn văn về toàn cầu hóa: (g) câu chủ đề -> (d) lợi ích kinh tế -> (c) "Moreover" lợi ích văn hóa -> (f) "For instance" ví dụ phở Việt minh họa cho (c) -> (h) giáo dục cũng chuyển mình -> (b) "However" chuyển sang mặt trái -> (i) "This juxtaposition of benefits and challenges" tổng hợp 2 mặt -> (a) giải pháp chính phủ cho "these omnipresent issues" -> (e) "Ultimately" kết luận.',
    wrongOptionsVi: {
      A: 'Sai — lặp chữ d và đặt (a) lên quá sớm trước khi nêu vấn đề.',
      C: 'Sai — đặt ví dụ văn hóa (f) ngay sau kinh tế (d), trước câu văn hóa (c).',
      D: 'Sai — đặt ví dụ (f) ngay sau câu chủ đề (g).',
    },
    evidenceQuote: 'Trình tự chuẩn: g → d → c → f → h → b → i → a → e.',
  },
  49: {
    correctAnswer: 'D',
    explanationVi:
      'Hội thoại về cuối tuần gia đình: (b) hỏi cuối tuần gia đình thường làm gì -> (f) trả lời hay đi dạo công viên/picnic -> (a) khen và hỏi thêm truyền thống ở nhà -> (c) "Yes, every Sunday..." trả lời -> (d) khen hay và nói sẽ gợi ý gia đình mình -> (e) "You definitely should!" hưởng ứng.',
    wrongOptionsVi: {
      A: 'Sai — không thể mở đầu bằng "Yes, every Sunday...".',
      B: 'Sai — mở đầu bằng câu trả lời (f) trước câu hỏi (b).',
      C: 'Sai — mở đầu bằng "That sounds lovely!".',
    },
    evidenceQuote: 'Trình tự chuẩn: b → f → a → c → d → e.',
  },
  50: {
    correctAnswer: 'C',
    explanationVi:
      'Hội thoại về quản lý tài chính: (b) hỏi cách quản lý ngân sách -> (a) trả lời dùng app theo dõi chi tiêu -> (c) hỏi điều khó nhất khi tiết kiệm -> (e) trả lời là kiềm chế mua sắm linh tinh -> (f) đồng cảm ("That must be challenging") và xin mẹo giữ kỷ luật -> (d) chia sẻ mẹo đặt mục tiêu rõ ràng.',
    wrongOptionsVi: {
      A: 'Sai — đảo (f) trước (e) khiến "That must be challenging" không có ý trước đó.',
      B: 'Sai — mở đầu bằng (f).',
      D: 'Sai — hỏi (c) nhưng lại trả lời (a) không khớp câu hỏi.',
    },
    evidenceQuote: 'Trình tự chuẩn: b → a → c → e → f → d.',
  },
  51: {
    correctAnswer: 'A',
    explanationVi:
      'Đoạn văn về mạng xã hội: (a) câu chủ đề -> (c) "One significant advantage" -> (f) "Another critical aspect" -> (d) "Moreover" (lợi ích thứ 3 cho doanh nghiệp) -> (b) "However" (chuyển sang mặt trái 1) -> (e) "Despite its benefits" (mặt trái 2 về sức khỏe tâm thần) -> (g) giải pháp khắc phục -> (h) "Ultimately" kết luận.',
    wrongOptionsVi: {
      B: 'Sai — đặt "Another critical aspect" (f) trước "One significant advantage" (c).',
      C: 'Sai — đặt "Despite its benefits" (e) trước "However" (b) và tách (c)-(f).',
      D: 'Sai — thiếu câu (b) và đặt "Moreover" (d) trước "One significant advantage" (c).',
    },
    evidenceQuote: 'Trình tự chuẩn: a → c → f → d → b → e → g → h.',
  },

  // === READING PASSAGE 1: CELEBRITY COUPLES (52–60) ===
  52: {
    correctAnswer: 'D',
    explanationVi:
      'Trước [III], đoạn văn đang nói về sự ngưỡng mộ ("put on a pedestal"), câu sau [III] mở đầu bằng "However, behind the spotlight..." để tạo bước ngoặt sang mặt thật đằng sau hào quang. Đặt câu "The reality is that..." vào [IV] sẽ củng cố trọn vẹn ý đối lập này và dẫn mượt sang đoạn 2 ("Marriage... comes with its own set of challenges").',
    wrongOptionsVi: {
      A: 'Sai — sau [I] câu tiếp theo vẫn đang mô tả sự ngưỡng mộ ("These couples often become the subject of admiration").',
      B: 'Sai — sau [II] vẫn tiếp tục nói về việc người nổi tiếng được tôn sùng.',
      C: 'Sai — nếu chèn câu "The reality is..." vào [III], từ nối "However" ngay sau đó sẽ tạo hai lần tương phản liên tiếp gây gãy mạch.',
    },
    evidenceQuote:
      'Paragraph 1: "...However, behind the spotlight, what we see is only a glimpse of their lives, and many of these relationships face the same struggles that any couple might experience. [IV]"',
  },
  53: {
    correctAnswer: 'A',
    explanationVi:
      'Thành ngữ "put someone/something on a pedestal" = đặt lên bệ thờ, tôn sùng, ngưỡng mộ thái quá — đồng nghĩa gần nhất với "admired".',
    wrongOptionsVi: {
      B: 'neglected = bị bỏ bê (trái nghĩa).',
      C: 'offended = bị xúc phạm.',
      D: 'disturbed = bị làm phiền/bất ổn.',
    },
    evidenceQuote: 'Paragraph 1: "These couples often become the subject of admiration and envy... these relationships are often put on a pedestal."',
  },
  54: {
    correctAnswer: 'C',
    explanationVi:
      'Đoạn 2 liệt kê: pressures of fame, personal differences, unrealistic expectations, communication issues (B), financial strain (D), và balancing act between career and family (A). Không hề nhắc đến "personal health issues" (C).',
    wrongOptionsVi: {
      A: 'Có nhắc: "the balancing act between career and family".',
      B: 'Có nhắc: "Communication issues".',
      D: 'Có nhắc: "financial strain".',
    },
    evidenceQuote: 'Paragraph 2: "Communication issues, financial strain, and the balancing act between career and family can also contribute to marital problems."',
  },
  55: {
    correctAnswer: 'D',
    explanationVi:
      'Câu chủ đề đoạn 3 nêu "The consequences of unresolved issues in marriage can be severe" và câu kết chốt "Divorce can leave lasting emotional scars and impact children, family dynamics, and even careers". Các cặp đôi nổi tiếng chỉ là ví dụ minh họa cho hậu quả nghiêm trọng này.',
    wrongOptionsVi: {
      A: 'Chỉ nhắc lại một chi tiết nhỏ ở câu thứ 2, thiếu các hệ lụy cảm xúc và gia đình.',
      B: 'Chỉ tóm tắt phần ví dụ minh họa, bỏ sót khung ý chính về hậu quả của mâu thuẫn chưa giải quyết.',
      C: 'Quá hẹp, chỉ chạm tới một vế nhỏ về mạng xã hội.',
    },
    evidenceQuote:
      'Paragraph 3: "The consequences of unresolved issues in marriage can be severe... Divorce can leave lasting emotional scars and impact children, family dynamics, and even careers."',
  },
  56: {
    correctAnswer: 'B',
    explanationVi:
      '"separation" = sự chia ly, tan vỡ -> trái nghĩa là "union" (sự gắn kết, sum họp, kết hợp).',
    wrongOptionsVi: {
      A: 'division = sự chia cắt (đồng nghĩa).',
      C: 'segregation = sự tách biệt (đồng nghĩa).',
      D: 'disconnection = sự mất kết nối (đồng nghĩa).',
    },
    evidenceQuote: 'Paragraph 3: "...demonstrating how even the most admired relationships can face the reality of separation."',
  },
  57: {
    correctAnswer: 'D',
    explanationVi:
      'Đoạn 1 khẳng định rõ nhiều cặp đôi nổi tiếng cũng đối mặt chính những khó khăn mà bất kỳ cặp đôi bình thường nào gặp phải.',
    wrongOptionsVi: {
      A: 'Sai — đoạn văn bác bỏ quan niệm mối quan hệ của họ luôn hoàn hảo.',
      B: 'Sai — sự nổi tiếng thậm chí còn tạo thêm áp lực ("pressures of fame").',
      C: 'Sai — đoạn 2 nói áp lực danh tiếng và kỳ vọng phi thực tế đều gây tổn hại ("take a toll").',
    },
    evidenceQuote: 'Paragraph 1: "...many of these relationships face the same struggles that any couple might experience."',
  },
  58: {
    correctAnswer: 'A',
    explanationVi:
      'Paraphrase sát từng thành phần: "requires constant effort" = "demands ongoing effort"; "it\'s essential to prioritize" = "it is crucial to give priority to".',
    wrongOptionsVi: {
      B: 'Sai nghĩa hoàn toàn — "take ... for granted" (xem nhẹ/coi là hiển nhiên) trái nghĩa với "prioritize".',
      C: 'Sai sắc thái — "implies" và "straightforward" (dễ dàng) không tương đương "requires" và "essential".',
      D: 'Sai nghĩa — "commands" và "express a strong preference for" không đúng nghĩa "ưu tiên chăm lo".',
    },
    evidenceQuote: "Paragraph 4: \"Marriage requires constant effort, and it's essential to prioritize each other's emotional and mental well-being.\"",
  },
  59: {
    correctAnswer: 'D',
    explanationVi:
      'Câu cuối bài khẳng định một cuộc hôn nhân thành công không phải sự hoàn hảo mà là cùng nhau trưởng thành và vượt qua thử thách như một đội.',
    wrongOptionsVi: {
      A: 'Sai — bài không so sánh thấu hiểu quan trọng hơn giao tiếp.',
      B: 'Sai — bài khuyên giữ "realistic expectations" (kỳ vọng thực tế), không phải "high expectations".',
      C: 'Sai — bài khuyến khích tìm tư vấn chuyên môn khi cần, không nói danh tiếng đủ hỗ trợ.',
    },
    evidenceQuote: 'Paragraph 4: "Remember, a successful marriage is not about perfection but about growing together and overcoming challenges as a team."',
  },
  60: {
    correctAnswer: 'B',
    explanationVi:
      'Đáp án B bao quát đầy đủ cả 4 đoạn: vẻ ngoài hoàn hảo của các cặp đôi nổi tiếng (Đ1), các thử thách & hệ quả (Đ2–3), và giải pháp xây dựng hôn nhân bền vững bằng nỗ lực, giao tiếp, tôn trọng lẫn nhau (Đ4).',
    wrongOptionsVi: {
      A: 'Thiếu toàn bộ phần giải pháp và thông điệp ở đoạn 4.',
      C: 'Chỉ bao quát đoạn 3.',
      D: 'Chỉ nói về ly hôn, bỏ sót phần giải pháp duy trì hôn nhân.',
    },
    evidenceQuote: 'Tổng hợp toàn bài (Đoạn 1–4): vẻ ngoài hào nhoáng → thử thách → hệ quả → nỗ lực, giao tiếp và đồng hành.',
  },

  // === READING PASSAGE 2: PSYCHOLOGICAL REACTANCE (61–70) ===
  61: {
    correctAnswer: 'B',
    explanationVi:
      'Tiêu đề B ("Phản xạ tâm lý ngăn bạn hoàn thành công việc") tóm gọn chính xác bản chất "negative mental reflex" (Đ2) và trọng tâm tác động cản trở việc thực hiện kế hoạch/năng suất (Đ1–3) xuyên suốt bài đọc.',
    wrongOptionsVi: {
      A: 'Hẹp hơn — chủ yếu tập trung vào giải pháp ở đoạn cuối.',
      C: 'Sai khái niệm — bài nói về "autonomy" (quyền tự chủ), không phải "self-control" (khả năng tự kiềm chế).',
      D: 'Sai hướng — bài khuyên giảm bớt và chống lại phản kháng tâm lý ("lessen its power / combating"), không phải tận dụng nó để thành công.',
    },
    evidenceQuote:
      'Paragraph 2 & 3: "Almost everyone has this negative mental reflex... prevent us from doing things that we should do... put a dent on your productivity."',
  },
  62: {
    correctAnswer: 'A',
    explanationVi:
      '"bristle" (nghĩa bóng) = dựng lông, nổi cáu, bực bội khó chịu khi bị sai bảo -> đồng nghĩa gần nhất với "get angry".',
    wrongOptionsVi: {
      B: 'feel worried = cảm thấy lo lắng.',
      C: 'become depressed = trở nên trầm cảm.',
      D: 'be fearful = sợ hãi.',
    },
    evidenceQuote: "Paragraph 2: \"It's why you bristle when your manager asks you to do a task, even though when you think logically, you know that the task is critical.\"",
  },
  63: {
    correctAnswer: 'D',
    explanationVi:
      'Đoạn 2 chỉ rõ phản ứng tâm lý này không hẳn là xấu ("isn\'t necessarily bad"), bởi nếu lúc nào cũng quá ngoan ngoãn nghe lời thì con người dễ bị kiểm soát và lợi dụng -> tức nó có ích trong nhiều trường hợp.',
    wrongOptionsVi: {
      A: 'Sai lượng từ — bài nói "Almost everyone" (hầu hết mọi người), không phải chỉ "some people".',
      B: 'Sai điều kiện — nó kích hoạt khi quyền tự chủ BỊ ĐE DỌA, không phải lúc ta đang tự quyết định.',
      C: 'Sai nghĩa — nó NGĂN CHẶN ("prevent us from doing") những việc ta nên/muốn làm, không đẩy ta đi làm việc không muốn.',
    },
    evidenceQuote:
      "Paragraph 2: \"This mental reaction isn't necessarily bad. After all, if people are too compliant all the time, they're vulnerable to being controlled and exploited by others.\"",
  },
  64: {
    correctAnswer: 'A',
    explanationVi:
      'Câu ngay trước đó viết: "...you might feel a bit of reactance. The main reason for this is that..." -> "this" thay thế trực tiếp cho việc "feeling reactance".',
    wrongOptionsVi: {
      B: 'Sai — "making commitments" nằm ở câu trước nữa.',
      C: 'Sai — không giải thích lý do lập lịch.',
      D: 'Sai — không giải thích lý do làm nhiệm vụ mà giải thích vì sao ta thấy phản kháng khi tới giờ làm.',
    },
    evidenceQuote: 'Paragraph 3: "But when it comes time to perform those tasks as planned, you might feel a bit of reactance. The main reason for this is that..."',
  },
  65: {
    correctAnswer: 'D',
    explanationVi:
      '"put a dent on/in something" = làm sứt mẻ, cản trở, làm suy giảm đáng kể (năng suất và động lực) -> gần nghĩa nhất với "thwart" (cản trở, phá hỏng tiến độ/kế hoạch).',
    wrongOptionsVi: {
      A: 'disdain = khinh thường.',
      B: 'invigorate = tiếp thêm sinh lực (trái nghĩa).',
      C: 'defy = thách thức, bất tuân.',
    },
    evidenceQuote: 'Paragraph 3: "And in the long run, this can put a dent on your productivity and drive for success."',
  },
  66: {
    correctAnswer: 'C',
    explanationVi:
      'Bài đọc chỉ lấy ví dụ mẹ bảo rửa bát và sếp giao việc, hoàn toàn KHÔNG nói rằng phản kháng tâm lý chủ yếu xảy ra khi người lớn tuổi ra lệnh (thậm chí chính bản thân ta tự đặt lịch cũng gây ra nó).',
    wrongOptionsVi: {
      A: 'Có nhắc ở Đ4: "Combating psychological reactance takes practice".',
      B: 'Có nhắc ở Đ4: "now that you understand the theory... you can lessen its power".',
      D: 'Có nhắc ở Đ3: "it\'s you in the past giving orders to your present self".',
    },
    evidenceQuote: 'Paragraph 3: "That impulsive reaction of \'Don\'t tell me what to do!\' can occur even when it\'s you telling yourself what to do."',
  },
  67: {
    correctAnswer: 'A',
    explanationVi:
      'Khi cảm giác tự chủ bị đe dọa, ta mất hứng làm cả việc mình vốn định làm; khi tự đổi góc nhìn thành "mình chủ động chọn", ta lại có động lực -> suy ra cảm giác tự chủ tác động mạnh đến động lực hành động.',
    wrongOptionsVi: {
      B: 'Sai — Đ2 nói ngay cả khi suy nghĩ logic biết việc đó quan trọng ta vẫn bị phản xạ này.',
      C: 'Sai — bài không khuyên bỏ việc lập lịch mà khuyên đổi cách tự thoại.',
      D: 'Sai — bài khuyên đổi từ "have to" sang "get to / deserve to", không phải hỏi "vì sao phải làm".',
    },
    evidenceQuote: 'Paragraph 2 & 4: "...whenever we sense that our autonomy... is being threatened... By changing the dialogue, you empower yourself..."',
  },
  68: {
    correctAnswer: 'B',
    explanationVi:
      'Câu gốc: "Combating psychological reactance takes practice, but it\'s worth learning how to deal with this uncomfortable feeling that all too often leads us off track." -> Đáp án B diễn đạt lại chính xác cả hai vế: cần nỗ lực để vượt qua xu hướng chống đối sự kiểm soát, nhưng làm chủ được nó sẽ tránh bị chệch hướng/phân tâm.',
    wrongOptionsVi: {
      A: 'Sai vế sau — nói việc hiểu nó là "unnecessary" (không cần thiết).',
      C: 'Sai vế đầu — nói chống lại nó là "easy" (dễ dàng).',
      D: 'Sai vế sau — "ignoring them" (phớt lờ) trái ngược với "learning how to deal with".',
    },
    evidenceQuote: 'Paragraph 4: "Combating psychological reactance takes practice, but it\'s worth learning how to deal with this uncomfortable feeling that all too often leads us off track."',
  },
  69: {
    correctAnswer: 'C',
    explanationVi:
      '"compliant" = dễ bảo, phục tùng, ngoan ngoãn nghe lời -> trái nghĩa là "defiant" (ngang ngạnh, chống đối, bất tuân).',
    wrongOptionsVi: {
      A: 'placid = điềm tĩnh, hiền hòa.',
      B: 'enigmatic = bí ẩn, khó hiểu.',
      D: 'pliable = dễ uốn nắn, dễ bị tác động (gần đồng nghĩa với compliant).',
    },
    evidenceQuote: 'Paragraph 2: "After all, if people are too compliant all the time, they\'re vulnerable to being controlled and exploited by others."',
  },
  70: {
    correctAnswer: 'B',
    explanationVi:
      'Ngay trước [II], bài giải thích phản xạ này xuất hiện mỗi khi quyền tự chủ bị đe dọa ("autonomy... is being threatened"). Chèn câu "It often stems from a fear of losing control, making individuals feel the need to assert their independence" vào [II] sẽ giải thích sâu hơn cơ chế tâm lý đó trước khi đưa ví dụ thực tế với sếp ("It\'s why you bristle...").',
    wrongOptionsVi: {
      A: 'Sai — ở [I] chưa giới thiệu "psychological reactance" để đại từ "It" thay thế.',
      C: 'Sai — [IV] nằm giữa mặt tích cực và mặt tiêu cực ("But...").',
      D: 'Sai — sau [III] đã chuyển sang đánh giá mặt tích cực ("This mental reaction isn\'t necessarily bad").',
    },
    evidenceQuote:
      'Paragraph 2: "It kicks in whenever we sense that our autonomy – the ability to make our own decisions – is being threatened. [II] It\'s why you bristle..."',
  },

  // === READING PASSAGE 3: BELGIAN WEDDINGS (71–80) ===
  71: {
    correctAnswer: 'B',
    explanationVi:
      'Câu đầu đoạn 1 giới thiệu đám cưới Bỉ là sự pha trộn giữa truyền thống cổ xưa và luật pháp hiện đại ("ancient traditions and contemporary legislation"). Chèn câu "Marriages in Belgium can take place as either civil or religious ceremonies" vào [II] giải thích trực tiếp cho vế dân sự/tôn giáo đó trước khi đi vào tập tục thiệp cưới.',
    wrongOptionsVi: {
      A: 'Sai — chèn vào [III] sẽ cắt ngang mạch giữa 2 câu cùng nói về "wedding invitations".',
      C: 'Sai — đặt ở [I] trước câu giới thiệu mở đầu sẽ thiếu mạch dẫn tổng quan.',
      D: 'Sai — [IV] nằm sau khi đoạn đã chuyển sâu sang ý nghĩa thiệp cưới.',
    },
    evidenceQuote:
      "Paragraph 1: \"[I] Belgium features a fascinating mix of ancient traditions and contemporary legislation, showcasing the country's rich history. [II] In Belgium, the families...\"",
  },
  72: {
    correctAnswer: 'A',
    explanationVi:
      '"pitch in" = cùng chung tay góp sức/đóng góp -> đồng nghĩa với "help out".',
    wrongOptionsVi: {
      B: 'zone out = mất tập trung, thẫn thờ.',
      C: 'cave in = khuất phục, nhượng bộ.',
      D: 'act up = giở chứng, cư xử quậy phá.',
    },
    evidenceQuote: 'Paragraph 1: "...the families of the bride and groom each pitch in by providing a sheet of paper for the wedding invitations..."',
  },
  73: {
    correctAnswer: 'C',
    explanationVi:
      'Hai câu cuối đoạn 2 mô tả cô dâu tặng hoa cho mẹ chồng mới ("her new mother") và như một dấu hiệu đón nhận mẹ mới, hai người ("they" = cô dâu và mẹ chồng) ôm lấy nhau.',
    wrongOptionsVi: {
      A: 'Sai — cô dâu và mẹ ruột được nhắc ở đầu đoạn ("pause halfway down the aisle...").',
      B: 'Sai — chỉ có hai người ôm nhau ở hành động này.',
      D: 'Sai — câu ngay trước nhấn mạnh "the bride\'s acceptance of her new mother".',
    },
    evidenceQuote:
      "Paragraph 2: \"...where the bride presents her with a solitary flower as a token of her affection. As a sign of the bride's acceptance of her new mother, they embrace.\"",
  },
  74: {
    correctAnswer: 'C',
    explanationVi:
      '"embroidered" = được thêu bằng kim chỉ -> gần nghĩa nhất với "stitched" (được khâu/thêu bằng chỉ).',
    wrongOptionsVi: {
      A: 'adorned = trang hoàng nói chung (quá rộng, không cụ thể bằng kỹ thuật kim chỉ).',
      B: 'carved = chạm khắc (trên gỗ, đá).',
      D: 'engraved = khắc chìm (trên kim loại, đá).',
    },
    evidenceQuote: 'Paragraph 3: "Carrying a uniquely embroidered handkerchief bearing the bride\'s name..."',
  },
  75: {
    correctAnswer: 'A',
    explanationVi:
      'Đoạn 3 tập trung trọn vẹn vào chiếc khăn tay cô dâu được thêu tên, đóng khung lưu giữ và truyền qua nhiều thế hệ phụ nữ trong gia đình như một kỷ vật gia truyền quý giá ("heirloom").',
    wrongOptionsVi: {
      B: 'Sai — không dùng cho mục đích thực dụng của phù dâu.',
      C: 'Sai — trái ngược với "long-standing customs".',
      D: 'Sai — trái ngược với "one of the most significant... treasured memento".',
    },
    evidenceQuote: 'Paragraph 3: "A bridal handkerchief is a treasured memento that is passed down through the generations."',
  },
  76: {
    correctAnswer: 'B',
    explanationVi:
      '"scatter" = rải ra, tung ra khắp nơi -> trái nghĩa là "congregate" (tụ họp, gom tập trung lại).',
    wrongOptionsVi: {
      A: 'vegetate = sống thụ động, uể oải.',
      C: 'dissipate = tiêu tan, phân tán (gần đồng nghĩa).',
      D: 'diffuse = khuếch tán, lan tỏa (gần đồng nghĩa).',
    },
    evidenceQuote: 'Paragraph 5: "...the bridesmaids gather a handful of pennies and then scatter them among the less fortunate outside."',
  },
  77: {
    correctAnswer: 'C',
    explanationVi:
      'Đoạn 4 nêu rõ vì nhẫn là vòng tròn nên nó biểu trưng cho tình yêu vô tận ("love that knows no bounds" = limitless love).',
    wrongOptionsVi: {
      A: 'Sai — nhẫn được trao khi buổi lễ sắp kết thúc ("As the ceremony comes to a close"), không phải lúc mở đầu.',
      B: 'Sai — đeo ở tay trái ("left hand"), không phải tay phải.',
      D: 'Sai — hai chiếc ghế tượng trưng cho cô dâu chú rể như vua và hoàng hậu, không có nhà vua thực sự đến trao nhẫn.',
    },
    evidenceQuote: 'Paragraph 4: "Because it is a circle, the ring represents love that knows no bounds..."',
  },
  78: {
    correctAnswer: 'B',
    explanationVi:
      'Paraphrase chính xác câu gạch chân: "The purpose of this" = "The objective"; "prevent... from attempting to reclaim" = "deter... from seeking to retrieve"; "husband" = "spouse".',
    wrongOptionsVi: {
      A: 'Sai hoàn toàn nội dung câu gạch chân.',
      C: 'Sai nội dung — không nói về sự khác biệt hiện đại và truyền thống.',
      D: 'Sai nội dung và sai cấu trúc câu.',
    },
    evidenceQuote: "Paragraph 6: \"The purpose of this was to prevent the bride's relatives from attempting to reclaim their daughter from her husband.\"",
  },
  79: {
    correctAnswer: 'B',
    explanationVi:
      'Từ chi tiết mỗi người phụ nữ trong nhà cô dâu khi kết hôn lại lấy chiếc khăn ra thêu thêm tên mình và truyền tiếp cho thế hệ sau, có thể suy ra chiếc khăn biểu trưng cho sợi dây gắn kết giữa các thế hệ phụ nữ trong gia đình cô dâu.',
    wrongOptionsVi: {
      A: 'Sai — hành động rải xu từ thiện (Đ5) mới liên quan đến tài chính, không phải tuần trăng mật.',
      C: 'Sai — câu chèn đoạn 1 cho thấy có cả lễ dân sự lẫn tôn giáo.',
      D: 'Sai — toàn bài nhấn mạnh rất đậm nét các phong tục gia đình.',
    },
    evidenceQuote:
      "Paragraph 3: \"Before each subsequent female member of the bride's family is married, the handkerchief is taken out of its frame, embroidered with the name of the new bride, and then passed down through the generations.\"",
  },
  80: {
    correctAnswer: 'C',
    explanationVi:
      'Đáp án C tóm gọn đầy đủ toàn bài: mô tả đa dạng phong tục cưới ở Bỉ, nhấn mạnh gắn kết gia đình (thiệp cưới, tặng hoa, khăn tay gia truyền), biểu tượng tình yêu (nhẫn, nụ hôn, tuần trăng mật) và sự kết hợp lễ dân sự/tôn giáo.',
    wrongOptionsVi: {
      A: 'Sai — phủ nhận lễ dân sự và truyền thống gia đình.',
      B: 'Sai — nói ít chú trọng gia đình và truyền thống.',
      D: 'Sai — chỉ nhắc rất lướt đến luật pháp ở câu đầu, không phải nội dung chính.',
    },
    evidenceQuote: 'Tổng hợp toàn bài (Đoạn 1–6): truyền thống gia đình, nghi thức tình yêu, từ thiện và tuần trăng mật trong lễ cưới Bỉ.',
  },
};
