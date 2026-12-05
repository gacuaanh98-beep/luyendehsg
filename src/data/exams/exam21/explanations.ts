import type { ListeningTranscriptPart, QuestionExplanation } from '../../../types/exam.ts';

export const EXAM_21_TRANSCRIPTS: ListeningTranscriptPart[] = [
  {
    id: 'transcript-p1',
    title: 'Part 1: Tessa & Ewan – Wind Farm Project at Brackenlow Ridge',
    questionRange: 'Câu 1–10',
    lines: [
      {
        speaker: 'Tessa',
        text: "Well, that was kinder than I expected. Dr. Whitfield's read the whole draft at least. Did you hear what she opened with? Why we'd settled on wind power. Everyone assumes it was that television series, the one about the island that runs on renewables. We did watch it, but only after we'd already registered the topic, so that wasn't it.",
      },
      {
        speaker: 'Ewan',
        text: "It really goes back to my summer. I spent six weeks labouring at the turbine assembly plant on the coast, and watching those things being built completely hooked me. I came back and talked you into it.",
      },
      {
        speaker: 'Tessa',
        text: 'You did. And one of the lecturers tried to steer us towards tidal power instead, and we said no thanks.',
      },
      {
        speaker: 'Ewan',
        text: 'However we got here, she\'s happy with the site. I wrote this bit down: "Brackenlow Ridge is a shrewd choice. When the quarry up there closed, the county council spent two full years measuring wind speeds across the site, and every bit of it is published."',
      },
      {
        speaker: 'Tessa',
        text: 'That\'s a relief! The practical side worried me. It\'s an hour on the bus each way, which I was daft enough to say out loud. "An hour on a bus is hardly an expedition, Tessa. Take a flask!"',
      },
      {
        speaker: 'Ewan',
        text: 'You got off lightly. I said the village was against it, and she came straight back with: "I\'d be careful of assuming the village is against it. A loud meeting is not a headcount." So, both of those are on our list.',
      },
      { speaker: 'Tessa', text: 'They are. The wind speeds first.' },
      {
        speaker: 'Ewan',
        text: 'I still half think we should borrow the anemometer from the lab and take our own readings up there.',
      },
      {
        speaker: 'Tessa',
        text: "But Ewan, we'd get one term of numbers at best, and you need a full year before they mean anything.",
      },
      {
        speaker: 'Ewan',
        text: 'True. But what about Vantis, then? They must have their own measurements.',
      },
      {
        speaker: 'Tessa',
        text: "They do, but I rang them and the price was frankly ridiculous for a student project. So, we're back to the council figures. Free.",
      },
      { speaker: 'Ewan', text: 'All right. The council series it is, agreed.' },
      {
        speaker: 'Tessa',
        text: 'Next... the public meeting in the village hall. You wrote the summary. How was it, honestly?',
      },
      {
        speaker: 'Ewan',
        text: "Honestly, I'd expected a dozen people, and I got a dozen people, which was the least surprising part of the evening. What really got under my skin was the same claim going round all evening: that they'd be putting turbines a few hundred metres from the school, when the application has every one of them up on the ridge, two miles from the village! I checked it on the plans that night.",
      },
      {
        speaker: 'Tessa',
        text: 'One or two did speak up in favour, to be fair, but yes, you came home absolutely fuming.',
      },
      { speaker: 'Ewan', text: 'Which brings us to the questionnaire. What did the returns come to?' },
      { speaker: 'Tessa', text: '41 replies, out of 400 households.' },
      {
        speaker: 'Ewan',
        text: 'Which is nowhere near enough to claim anything statistical, is it?',
      },
      {
        speaker: 'Tessa',
        text: "Agreed. It's the sample, that's our real weakness. One man did answer question five as if it were about house prices, but that was one man. The questions themselves were fine, and the answers surprised me: retired residents keener on the turbines than younger ones—the opposite of what we'd predicted.",
      },
      {
        speaker: 'Ewan',
        text: 'And her verdict on the draft? Word for word: "Your site map is better than most I see at final submission. Leave it exactly as it is. And don\'t go chasing turbine engineers for interviews. There\'s no time. Flag it as further work. What the report actually lacks is money. So give me figures on costs: what a turbine costs to put up, what the electricity would earn."',
      },
      { speaker: 'Tessa', text: 'Costs... Fair enough, there goes your weekend.' },
      { speaker: 'Ewan', text: "Don't! Right, the evidence list. Start with the council's wind survey." },
      {
        speaker: 'Tessa',
        text: "I braced myself for something impenetrable, pages of equations. It isn't, and honestly, I couldn't believe how much is in there: gust speeds for every month, icing days, even bird counts along the ridge.",
      },
      { speaker: 'Ewan', text: "And the whole thing's a free download from the council website." },
      { speaker: 'Tessa', text: "That's one. The local newspaper next. We cited it twice." },
      {
        speaker: 'Ewan',
        text: "Cite with care, though. Their big article on the proposal said 14 turbines when the application says nine, and they put the ridge in the wrong parish! Useful for local feeling, but we'll double check every fact against the planning documents.",
      },
      { speaker: 'Tessa', text: 'Hmm, the letters page still tells you what people worry about.' },
      { speaker: 'Ewan', text: 'It does. And the Vantis website itself?' },
      {
        speaker: 'Tessa',
        text: "Glossy, and free to anyone, so getting hold of it was no trouble at all, whatever their data costs. Every page makes the scheme sound like a gift to the valley: jobs, cheap power, happy sheep... Nothing on construction traffic or what the compensation fund pays out. So we'll treat it as one side of the argument, not as evidence.",
      },
      { speaker: 'Ewan', text: "Last one: the residents' online forum." },
      {
        speaker: 'Tessa',
        text: "It's a museum piece! Nearly every thread is from when the quarry shut, six or seven years back. There's been almost nothing new posted since the wind farm was announced.",
      },
      {
        speaker: 'Tessa',
        text: "Then we say so, and rely on our own questionnaire for current opinion. That's the list, plus your cost figures.",
      },
      { speaker: 'Ewan', text: "Costs it is. I'll start tonight." },
    ],
  },
  {
    id: 'transcript-p2',
    title: 'Part 2: Interview with Tamsin & Farid – Going to University',
    questionRange: 'Câu 11–16',
    lines: [
      {
        speaker: 'Presenter',
        text: "Today in our series on the choices young people have to make, I'm talking to high school students, Tamsin and Farid, about whether they think it's a good idea to go to university straight after high school. Farid, there are a lot of options open to school leavers. Have you been getting all sorts of ideas from friends and family?",
      },
      {
        speaker: 'Farid',
        text: "Absolutely. My parents are very keen for me to go straight to university, but actually a big international company I'd contacted has just been in contact with me. They offer work for school leavers and they train you in company. It's an option. My sister did a gap year before going to university and visited about 10 countries, but afterwards said she felt she wished she'd done something more useful with her time, like just going to one country and working as a volunteer for a charity. She thinks I should work for myself. I'm good at game design and she thinks I should do that for a living.",
      },
      {
        speaker: 'Presenter',
        text: "A lot to think about. Tamsin, what's your view on school leavers going straight to university?",
      },
      {
        speaker: 'Tamsin',
        text: "Well, I think people have to consider every aspect of it carefully, because I'm concerned that some people go to university for the wrong reasons. I don't mean that they go just because their parents and teachers say they should, more that some courses have become really cool, like social sciences, and they just want to jump on the bandwagon. However, it is true that students can sometimes make good contacts by socialising at university, which may lead to finding a job more easily later.",
      },
      {
        speaker: 'Presenter',
        text: 'Interesting point. Do you think some people are put off going to university by the expense?',
      },
      {
        speaker: 'Tamsin',
        text: "Well, quite a few students work while they're studying, and in that way they help support themselves financially. And if they're well organized, it shouldn't mean they neglect their studies. And actually, I've heard that lots of employers like the fact that students have some familiarity with what it's really like to have a job.",
      },
      {
        speaker: 'Farid',
        text: "And from the student's perspective, it can give you a good idea about what you do and don't like about a job. But I wonder if there's a danger when you work and study at the same time that you just get exhausted and end up ill and not able to do either well.",
      },
      {
        speaker: 'Tamsin',
        text: "I think that's rare. Anyway, I'm pretty sure I'm going to go straight to university.",
      },
      {
        speaker: 'Farid',
        text: "Yes, I think that's the right choice for you. After all, you've always got top grades in maths and sciences.",
      },
      {
        speaker: 'Tamsin',
        text: "I think it'll teach me to think outside the box. Even reading details about the modules offered at some universities makes me think I'll learn to look at things from a much wider perspective. And I'm really focused on becoming an engineer, so what am I waiting for? My dad's an engineer and I've talked to some of his colleagues, and they can give me work experience during the holidays.",
      },
      {
        speaker: 'Farid',
        text: "I wish I was as sure as you are about what I want to do. You know, I went to a university open day a couple of weeks ago. It was great. I got to meet some students already studying Spanish, which is what I might be interested in doing, and they showed me around the languages faculty. What I hadn't expected was that a large number of the lecturers were available so that you could ask them about the courses. That was really useful. There were also tours of the science labs, which are supposed to be really cutting edge, but that wasn't what interested me.",
      },
      {
        speaker: 'Presenter',
        text: "Right. So, Tamsin, have you written your university letter of application yet? It's very important to get that just right, isn't it?",
      },
      {
        speaker: 'Tamsin',
        text: 'Yes, I have, and I asked Farid to take a look at it to see what he thinks.',
      },
      {
        speaker: 'Farid',
        text: "It's really impressive. It covers pretty much everything that it should. The way it's written shows she's a really good communicator, and her love of engineering really comes across well. If she built up the part where she talks about what a dedicated student she is and how open to feedback she is, then I think it's ready to send. Tamsin's so lucky in that she knows exactly where she wants to be in 10 years' time. I'm still not sure what to do.",
      },
    ],
  },
];

export const EXAM_21_EXPLANATIONS: Record<number, QuestionExplanation> = {
  1: {
    correctAnswer: 'A',
    explanationVi:
      'Ewan kể rằng mùa hè vừa rồi cậu làm việc 6 tuần tại nhà máy lắp ráp tua-bin gió ven biển, quá cuốn hút nên về thuyết phục Tessa chọn đề tài năng lượng gió. Điều này khớp với A (một trong hai bạn đã có kinh nghiệm thực tế trong ngành).',
    wrongOptionsVi: {
      B: 'Họ chỉ xem chương trình TV về năng lượng tái tạo SAU KHI đã đăng ký đề tài nên không phải nguồn cảm hứng.',
      C: 'Không đề cập việc nghiên cứu tranh cãi ở quê nhà của họ.',
      D: 'Giảng viên thực ra muốn hướng họ sang năng lượng thủy triều (tidal power) và họ đã từ chối.',
    },
    evidenceQuote:
      'I spent six weeks labouring at the turbine assembly plant on the coast, and watching those things being built completely hooked me. I came back and talked you into it.',
    isAudioEvidence: true,
  },
  2: {
    correctAnswer: 'B',
    explanationVi:
      'Tiến sĩ Whitfield khen Brackenlow Ridge là lựa chọn khôn ngoan vì khi mỏ đá ở đó đóng cửa, hội đồng hạt đã dành trọn 2 năm đo tốc độ gió và công bố toàn bộ số liệu.',
    wrongOptionsVi: {
      A: 'Tiến sĩ còn nhắc Ewan phải cẩn thận, đừng vội mặc định cả làng phản đối chỉ dựa vào một cuộc họp ồn ào.',
      C: 'Tessa lo đường xa, nhưng Tiến sĩ gạt đi: "An hour on a bus is hardly an expedition."',
      D: 'Mỏ đá (quarry) đã đóng cửa rồi, không phải hội đồng dự định xây mới.',
    },
    evidenceQuote:
      'Brackenlow Ridge is a shrewd choice. When the quarry up there closed, the county council spent two full years measuring wind speeds across the site, and every bit of it is published.',
    isAudioEvidence: true,
  },
  3: {
    correctAnswer: 'C',
    explanationVi:
      'Sau khi loại phương án tự đo (chỉ có số liệu một kỳ, chưa đủ một năm) và loại phương án mua số liệu của hãng Vantis (quá đắt đối với sinh viên), cả hai chốt dùng bộ số liệu chính thức miễn phí của hội đồng.',
    wrongOptionsVi: {
      A: 'Không hề nhắc đến số liệu ước tính trong sách giáo khoa.',
      B: 'Tessa gọi hỏi Vantis nhưng giá quá vô lý cho một dự án sinh viên.',
      D: 'Ewan ban đầu nghĩ đến việc mượn máy đo gió tự đo nhưng Tessa chỉ ra một học kỳ là không đủ dữ liệu.',
    },
    evidenceQuote:
      "So, we're back to the council figures. Free. — All right. The council series it is, agreed.",
    isAudioEvidence: true,
  },
  4: {
    correctAnswer: 'D',
    explanationVi:
      'Ewan bực bội ("really got under my skin", "came home absolutely fuming") vì tin đồn sai sự thật cứ lặp đi lặp lại suốt buổi họp: nói rằng tua-bin đặt cách trường vài trăm mét trong khi hồ sơ đặt tận trên đỉnh đồi cách làng 2 dặm.',
    wrongOptionsVi: {
      A: 'Ewan dự đoán có khoảng chục người đến và thực tế đúng vậy — "the least surprising part".',
      B: 'Ewan không hề bối rối; cậu đã kiểm tra rất rõ vị trí trên bản vẽ ngay tối hôm đó.',
      C: 'Chỉ có một hai người phát biểu ủng hộ, không hề có sự ủng hộ áp đảo.',
    },
    evidenceQuote:
      "What really got under my skin was the same claim going round all evening: that they'd be putting turbines a few hundred metres from the school, when the application has every one of them up on the ridge, two miles from the village!",
    isAudioEvidence: true,
  },
  5: {
    correctAnswer: 'C',
    explanationVi:
      'Chỉ thu về 41 phiếu trên 400 hộ gia đình — Ewan nhận xét chưa đủ để đưa ra kết luận thống kê và Tessa đồng ý mẫu khảo sát quá nhỏ mới là điểm yếu thực sự.',
    wrongOptionsVi: {
      A: 'Trái lại, kết quả khiến Tessa bất ngờ (người về hưu ủng hộ hơn người trẻ — ngược dự đoán).',
      B: 'Họ phát cho 400 hộ gia đình nói chung, không phải chỉ nhắm vào người về hưu.',
      D: 'Chỉ có đúng một người hiểu nhầm câu 5; Tessa khẳng định bản thân các câu hỏi đều ổn.',
    },
    evidenceQuote:
      "41 replies, out of 400 households. — Which is nowhere near enough to claim anything statistical, is it? — Agreed. It's the sample, that's our real weakness.",
    isAudioEvidence: true,
  },
  6: {
    correctAnswer: 'A',
    explanationVi:
      'Tiến sĩ Whitfield nhận xét bản nháp đang thiếu phần tài chính/chi phí và yêu cầu bổ sung số liệu chi tiết: chi phí lắp đặt tua-bin và doanh thu điện dự kiến.',
    wrongOptionsVi: {
      B: 'Bản đồ khu vực được khen xuất sắc ("better than most I see at final submission. Leave it exactly as it is").',
      C: 'Không yêu cầu thêm số liệu thống kê về cư dân về hưu.',
      D: 'Bà dặn KHÔNG đi tìm kỹ sư phỏng vấn vì không kịp thời gian, chỉ ghi chú cho nghiên cứu sau.',
    },
    evidenceQuote:
      'What the report actually lacks is money. So give me figures on costs: what a turbine costs to put up, what the electricity would earn.',
    isAudioEvidence: true,
  },
  7: {
    correctAnswer: 'C',
    explanationVi:
      'Tessa bất ngờ vì bản khảo sát gió của hội đồng chứa rất nhiều thông tin chi tiết ngoài dự đoán: tốc độ gió giật từng tháng, số ngày đóng băng, thậm chí cả số lượng chim dọc sống núi.',
    wrongOptionsVi: {
      A: 'Ngược lại, có thể tải miễn phí ngay trên website hội đồng.',
      B: 'Tessa từng lo nó khó đọc đầy phương trình phức tạp, nhưng thực tế lại không phải vậy ("It isn\'t").',
      D: 'Lỗi sai sự thật thuộc về bài báo địa phương, không phải khảo sát của hội đồng.',
    },
    evidenceQuote:
      "I braced myself for something impenetrable, pages of equations. It isn't, and honestly, I couldn't believe how much is in there: gust speeds for every month, icing days, even bird counts along the ridge.",
    isAudioEvidence: true,
  },
  8: {
    correctAnswer: 'C',
    explanationVi:
      'Ewan phê bình bài báo địa phương có nhiều sai sót thực tế về dự án: viết 14 tua-bin trong khi hồ sơ xin phép là 9, và ghi sai tên giáo xứ (wrong parish) nơi đặt sống núi.',
    wrongOptionsVi: {
      A: 'Không nhắc đến giá tiền mua báo.',
      B: 'Nguồn thông tin một chiều là trang web của công ty năng lượng Vantis, không phải bài báo.',
      D: 'Nguồn lỗi thời là diễn đàn trực tuyến của cư dân, không phải bài báo.',
    },
    evidenceQuote:
      'Their big article on the proposal said 14 turbines when the application says nine, and they put the ridge in the wrong parish!',
    isAudioEvidence: true,
  },
  9: {
    correctAnswer: 'C',
    explanationVi:
      'Trang web của công ty năng lượng Vantis chỉ tô hồng lợi ích (việc làm, điện rẻ...) mà lờ đi xe tải thi công hay quỹ bồi thường. Do đó hai bạn chỉ xem đây là góc nhìn một chiều chứ không phải bằng chứng khách quan.',
    wrongOptionsVi: {
      A: 'Không nói trang web bị lỗi thời.',
      B: 'Trang web miễn phí cho mọi người truy cập ("free to anyone").',
      D: 'Nó có nhắc đến cộng đồng địa phương (công ăn việc làm, điện rẻ cho thung lũng), vấn đề là phiến diện.',
    },
    evidenceQuote:
      "Every page makes the scheme sound like a gift to the valley: jobs, cheap power, happy sheep... Nothing on construction traffic or what the compensation fund pays out. So we'll treat it as one side of the argument, not as evidence.",
    isAudioEvidence: true,
  },
  10: {
    correctAnswer: 'D',
    explanationVi:
      'Tessa ví diễn đàn cư dân như "đồ cổ bảo tàng" vì hầu hết bài viết đều từ 6–7 năm trước lúc đóng cửa mỏ đá, gần như không có bình luận mới từ khi dự án điện gió được công bố.',
    wrongOptionsVi: {
      A: 'Diễn đàn không hề mang tính kỹ thuật khó hiểu.',
      B: 'Không đề cập việc bị hội đồng chặn.',
      C: 'Đây là diễn đàn của cư dân, vấn đề nằm ở việc không có bài mới chứ không phải người ngoài bình luận.',
    },
    evidenceQuote:
      "It's a museum piece! Nearly every thread is from when the quarry shut, six or seven years back. There's been almost nothing new posted since the wind farm was announced.",
    isAudioEvidence: true,
  },
  11: {
    correctAnswer: 'D',
    explanationVi:
      'Chị gái của Farid khuyên cậu nên tự làm chủ ("work for myself"), lấy thế mạnh thiết kế game để tự lập nghiệp/kinh doanh riêng.',
    wrongOptionsVi: {
      A: 'Làm cho tập đoàn quốc tế là lựa chọn từ công ty mà tự Farid đã liên hệ, không phải gợi ý của chị gái.',
      B: 'Làm tình nguyện từ thiện là điều chị gái ước giá như trước đây chị đã làm trong gap year.',
      C: 'Đi du lịch một năm là trải nghiệm trước đây của chính chị gái và chị thấy tiếc thời gian.',
    },
    evidenceQuote:
      "She thinks I should work for myself. I'm good at game design and she thinks I should do that for a living.",
    isAudioEvidence: true,
  },
  12: {
    correctAnswer: 'B',
    explanationVi:
      'Tamsin lo ngại nhiều bạn vào đại học sai động cơ: không hẳn do thầy cô hay bố mẹ ép, mà vì thấy một số ngành như khoa học xã hội đang "thời thượng/hot" (really cool) nên chạy theo phong trào (jump on the bandwagon).',
    wrongOptionsVi: {
      A: 'Tamsin thừa nhận quan hệ xã hội ở đại học có thể giúp tìm việc dễ hơn, không phải điều cô lo ngại.',
      C: 'Cô nói rõ: "I don\'t mean that they go just because their parents and teachers say they should."',
      D: 'Cô nhắc giao lưu xã hội như một lợi ích giúp mở rộng mối quan hệ chứ không phải nỗi lo.',
    },
    evidenceQuote:
      "I don't mean that they go just because their parents and teachers say they should, more that some courses have become really cool, like social sciences, and they just want to jump on the bandwagon.",
    isAudioEvidence: true,
  },
  13: {
    correctAnswer: 'C',
    explanationVi:
      'Cả hai cùng đồng tình rằng vừa học vừa làm mang lại trải nghiệm thực tế hữu ích: Tamsin nói nhà tuyển dụng thích sinh viên đã quen với môi trường đi làm thực sự; Farid tiếp lời rằng việc đó giúp sinh viên biết rõ mình thích và không thích gì ở một công việc.',
    wrongOptionsVi: {
      A: 'Tamsin cho rằng nếu sắp xếp khéo sẽ không làm xao nhãng việc học.',
      B: 'Chỉ mình Tamsin nhắc tới khía cạnh tự trang trải tài chính.',
      D: 'Farid lo kiệt sức/đổ bệnh, nhưng Tamsin phản bác rằng trường hợp đó rất hiếm ("I think that\'s rare").',
    },
    evidenceQuote:
      "Tamsin: ...students have some familiarity with what it's really like to have a job. — Farid: And from the student's perspective, it can give you a good idea about what you do and don't like about a job.",
    isAudioEvidence: true,
  },
  14: {
    correctAnswer: 'A',
    explanationVi:
      'Tamsin tin rằng đại học sẽ dạy mình tư duy đột phá ("think outside the box") và nhìn nhận vấn đề từ góc nhìn rộng mở hơn nhiều ("a much wider perspective") — tương đương "broaden her mind".',
    wrongOptionsVi: {
      B: 'Việc cô luôn đạt điểm cao Toán và Khoa học là nhận xét của Farid, không phải lý do tự cô đưa ra.',
      C: 'Trái lại, cô đã xác định rất rõ mục tiêu trở thành kỹ sư.',
      D: 'Cô đã có thể đi thực tập nhờ đồng nghiệp của bố; cô không chọn đại học vì mối quan hệ vô giá.',
    },
    evidenceQuote:
      "I think it'll teach me to think outside the box. Even reading details about the modules offered at some universities makes me think I'll learn to look at things from a much wider perspective.",
    isAudioEvidence: true,
  },
  15: {
    correctAnswer: 'A',
    explanationVi:
      'Farid bất ngờ ("What I hadn\'t expected") khi thấy có rất nhiều giảng viên có mặt sẵn sàng trò chuyện để học sinh hỏi trực tiếp về các khóa học.',
    wrongOptionsVi: {
      B: 'Cậu chỉ nói mình gặp vài sinh viên ngành tiếng Tây Ban Nha dẫn đi tham quan, không nói cảm thấy tự tin sẽ hòa nhập.',
      C: 'Phòng thí nghiệm khoa học đúng là hiện đại ("cutting edge") nhưng cậu không hứng thú ("that wasn\'t what interested me").',
      D: 'Điểm nhấn cảm xúc là sự NGẠC NHIÊN về số lượng giảng viên có mặt, không phải cảm giác "được trấn an".',
    },
    evidenceQuote:
      "What I hadn't expected was that a large number of the lecturers were available so that you could ask them about the courses. That was really useful.",
    isAudioEvidence: true,
  },
  16: {
    correctAnswer: 'B',
    explanationVi:
      'Farid khuyên Tamsin viết sâu hơn về việc mình là học sinh tận tụy (dedicated student) và cởi mở tiếp thu góp ý (open to feedback) — chính là thái độ học tập tích cực (positive attitude to learning).',
    wrongOptionsVi: {
      A: 'Cậu khen văn phong của Tamsin đã cho thấy khả năng giao tiếp tốt ("good communicator").',
      C: 'Tamsin đã biết rõ mục tiêu 10 năm tới; Farid không bảo bổ sung phần này.',
      D: 'Tình yêu dành cho ngành kỹ thuật đã thể hiện rất tốt ("comes across well") trong thư rồi.',
    },
    evidenceQuote:
      "If she built up the part where she talks about what a dedicated student she is and how open to feedback she is, then I think it's ready to send.",
    isAudioEvidence: true,
  },
  17: {
    correctAnswer: 'C',
    explanationVi:
      'Theo sau chỗ trống là cụm danh từ "the complexity of these challenges" và vế sau mang nghĩa tương phản ("ngay cả các sáng kiến quy mô nhỏ cũng tạo ra khác biệt"). Do đó cần giới từ chỉ sự nhượng bộ: Despite + N/V-ing.',
    wrongOptionsVi: {
      A: 'Nevertheless là trạng từ nối mệnh đề độc lập, không đứng trực tiếp trước cụm danh từ.',
      B: 'Regardless phải đi với giới từ "of" (Regardless of + N).',
      D: 'Whereas là liên từ nối hai mệnh đề hoàn chỉnh, không đi với cụm danh từ.',
    },
    evidenceQuote:
      'Despite the complexity of these challenges, even relatively small-scale initiatives can make a measurable difference...',
  },
  18: {
    correctAnswer: 'B',
    explanationVi:
      'Trước danh từ "feasibility" (tính khả thi) cần một tính từ. "Economic" nghĩa là thuộc về kinh tế → "economic feasibility" (tính khả thi về mặt kinh tế).',
    wrongOptionsVi: {
      A: 'economically là trạng từ, không bổ nghĩa trực tiếp cho danh từ.',
      C: 'economical là tính từ nhưng mang nghĩa "tiết kiệm, không lãng phí", không hợp nghĩa với feasibility.',
      D: 'economy là danh từ (nền kinh tế), không dùng làm tính từ đứng trước feasibility trong cụm cố định này.',
    },
    evidenceQuote:
      'Projects should demonstrate not only originality but also economic feasibility and long-term impact.',
  },
  19: {
    correctAnswer: 'C',
    explanationVi:
      'Cụm động từ "put forward a solution / proposal / idea" nghĩa là đề xuất, đưa ra một giải pháp — hoàn toàn khớp cấu trúc song song với "identifies a problem".',
    wrongOptionsVi: {
      A: 'come across nghĩa là tình cờ bắt gặp hoặc tạo ấn tượng nào đó.',
      B: 'bring about nghĩa là gây ra, dẫn đến (một kết quả/thay đổi), không dùng cho "đề xuất giải pháp".',
      D: 'take after nghĩa là giống (ai đó trong gia đình).',
    },
    evidenceQuote:
      '...with particular attention paid to how clearly each proposal identifies a problem and puts forward a realistic solution.',
  },
  20: {
    correctAnswer: 'B',
    explanationVi:
      'Mệnh đề phía sau đã đầy đủ chủ ngữ + động từ + tân ngữ ("they will receive expert mentoring and refine their projects"). Cần trạng từ quan hệ "where" (= at which) thay cho địa điểm/sự kiện "a three-day innovation camp".',
    wrongOptionsVi: {
      A: 'which đóng vai trò chủ ngữ hoặc tân ngữ; dùng which ở đây sẽ thừa thành phần ngữ pháp (phải có giới từ "at which").',
      C: 'whose biểu thị sở hữu và bắt buộc có danh từ theo sau.',
      D: 'when chỉ thời điểm, còn "innovation camp" được xem là nơi diễn ra hoạt động cố vấn nên dùng where.',
    },
    evidenceQuote:
      'Shortlisted teams will have the opportunity to attend a three-day innovation camp, where they will receive expert mentoring and refine their projects.',
  },
  21: {
    correctAnswer: 'A',
    explanationVi:
      'Cấu trúc "transform A into B" nghĩa là chuyển hóa, biến đổi A thành B ("biến ý tưởng thành các sáng kiến cộng đồng khả thi").',
    wrongOptionsVi: {
      B: 'convey là truyền đạt (thông điệp) hoặc vận chuyển, không đi với "into".',
      C: 'transfer là di chuyển/chuyển giao từ nơi này sang nơi khác, không mang nghĩa biến đổi bản chất.',
      D: 'transmit dùng cho truyền tín hiệu, năng lượng hoặc bệnh tật.',
    },
    evidenceQuote:
      'The winning teams will be awarded funding to help transform their ideas into viable community-based initiatives.',
  },
  22: {
    correctAnswer: 'D',
    explanationVi:
      'Collocation chuẩn C1–C2 về môi trường và xã hội: "resilient communities" (những cộng đồng có sức chống chịu tốt và khả năng phục hồi cao trước biến đổi/khủng hoảng).',
    wrongOptionsVi: {
      A: 'resistant mang nghĩa kháng cự/chống lại (thường đi với "to": water-resistant, resistant to change).',
      B: 'insistent nghĩa là khăng khăng đòi hỏi.',
      C: 'persistent nghĩa là kiên trì hoặc dai dẳng (dùng cho người hoặc vấn đề kéo dài).',
    },
    evidenceQuote:
      "Don't miss this opportunity to have your voice heard and contribute to building more resilient communities!",
  },
  23: {
    correctAnswer: 'D',
    explanationVi:
      'Cấu trúc bị động "be shown to + V-inf" (được chứng minh là làm gì) → cần động từ nguyên thể "reinforce" (củng cố trí nhớ dài hạn).',
    wrongOptionsVi: {
      A: 'reinforced là phân từ/quá khứ, sai cấu trúc sau "to" ở dạng chủ động.',
      B: 'reinforcement là danh từ.',
      C: 'reinforceable là tính từ.',
    },
    evidenceQuote:
      '...attempt to retrieve information from memory, a practice that has been shown to reinforce long-term retention.',
  },
  24: {
    correctAnswer: 'B',
    explanationVi:
      'Cần đại từ quan hệ danh từ "what" (= the thing that) làm chủ ngữ cho động từ "makes" và đóng vai trò bổ ngữ sau "is precisely".',
    wrongOptionsVi: {
      A: 'which cần một danh từ đứng trước làm tiền tố.',
      C: 'where là trạng từ quan hệ chỉ nơi chốn, không thể làm chủ ngữ cho "makes".',
      D: 'that không dùng như đại từ gộp nghĩa "the thing that" sau "precisely".',
    },
    evidenceQuote:
      'The effort involved in recalling information is precisely what makes this technique so effective.',
  },
  25: {
    correctAnswer: 'C',
    explanationVi:
      'Liên tục chuyển đổi giữa các nhiệm vụ làm phân mảnh sự chú ý và tốn nhiều thời gian hơn → gây phản tác dụng ("counterproductive").',
    wrongOptionsVi: {
      A: 'inconspicuous nghĩa là không nổi bật, khó nhận ra.',
      B: 'interchangeable nghĩa là có thể hoán đổi cho nhau.',
      D: 'unprecedented nghĩa là chưa từng có tiền lệ.',
    },
    evidenceQuote:
      'Constantly switching between tasks, therefore, can be surprisingly counterproductive, even when each individual interruption seems insignificant.',
  },
  26: {
    correctAnswer: 'B',
    explanationVi:
      'Thành ngữ cố định (collocation): "keep something to a minimum" = giữ cái gì ở mức tối thiểu (hạn chế tối đa sự xao nhãng).',
    wrongOptionsVi: {
      A: 'scarcity là sự khan hiếm, không dùng với "keep to a...".',
      C: 'shortage là sự thiếu hụt, sai collocation.',
      D: 'limit không đi với cụm cố định "keep distractions to a limit".',
    },
    evidenceQuote:
      'For this reason, demanding activities are best undertaken in periods during which distractions are kept to a minimum.',
  },
  27: {
    correctAnswer: 'D',
    explanationVi:
      'Cấu trúc phân từ chỉ kết quả rất hay gặp ở đề HSG: "..., thereby + V-ing" (nhờ đó mà làm tăng khả năng thông tin vẫn dễ truy xuất sau này).',
    wrongOptionsVi: {
      A: 'nevertheless (tuy nhiên) chỉ sự tương phản và không đi với phân từ V-ing theo nghĩa kết quả.',
      B: 'whereas (trong khi) là liên từ tương phản nối hai mệnh đề.',
      C: 'notwithstanding là giới từ/trạng từ mang nghĩa "bất chấp".',
    },
    evidenceQuote:
      'Sleep is particularly important because it allows memories to become more stable, thereby improving the likelihood that information will remain accessible later.',
  },
  28: {
    correctAnswer: 'A',
    explanationVi:
      '"might have assumed" diễn tả suy đoán nhẹ nhàng về điều học sinh có thể đã mặc định/cho rằng (hy sinh giấc ngủ để học thêm có thể kém hiệu quả hơn nhiều so với điều học sinh vẫn tưởng).',
    wrongOptionsVi: {
      B: 'should assume (nên cho rằng) sai nghĩa.',
      C: 'had assumed (quá khứ hoàn thành) cần một mốc quá khứ đơn rõ ràng làm đối chiếu, không khớp với câu nhận định chung ở hiện tại ("may be").',
      D: 'should have assumed (đáng lẽ ra phải cho rằng) trái ngược hoàn toàn với ý tác giả.',
    },
    evidenceQuote:
      'Consequently, sacrificing sleep in order to study for longer may be far less productive than students might have assumed.',
  },
  29: {
    correctAnswer: 'B',
    explanationVi:
      'Mạch hội thoại tự nhiên: (b) giới thiệu kế hoạch ủ phân cộng đồng → (a) phản hồi "That sounds promising" và hỏi cách đo lường → (c) trả lời "Yes" về cách so sánh lượng rác trước và sau → (d) nêu khó khăn lớn nhất là duy trì sự tham gia → (e) gợi ý giải pháp bắt đầu từ nhóm hộ nhỏ.',
    wrongOptionsVi: {
      A: 'Đặt (c) "Yes..." trước câu hỏi (a) là sai logic.',
      C: 'Mở đầu bằng (a) "That sounds promising" chưa có đối tượng tham chiếu.',
      D: 'Trả lời (c) bị đẩy xuống cuối, tách rời khỏi câu hỏi trực tiếp ở (a).',
    },
    evidenceQuote: 'b (giới thiệu dự án) → a (khen + hỏi đo lường) → c (trả lời Yes) → d (nêu thách thức) → e (gợi ý giải pháp).',
  },
  30: {
    correctAnswer: 'B',
    explanationVi:
      'Mạch hội thoại 6 lượt: (b) giới thiệu chiến dịch giảm nhựa dùng một lần → (a) hỏi làm sao duy trì sau khi hết hào hứng ban đầu → (d) đáp "I\'ve thought about that" và nêu việc CLB môi trường luân phiên các lớp → (c) bổ sung thêm giải pháp đặt mục tiêu hàng tháng → (e) nhận xét cách này bền vững hơn → (f) đồng tình "Exactly" và chốt ý.',
    wrongOptionsVi: {
      A: 'Mở đầu bằng (a) "That makes sense" là vô nghĩa khi chưa có lời mở đầu (b).',
      C: 'Câu (d) "I\'ve thought about that" phải nối ngay sau câu hỏi ở (a), và (f) "Exactly" phải đáp lại (e).',
      D: 'Đặt (d) ngay sau (b) thì "that" trong "I\'ve thought about that" chưa có câu hỏi nào ở trước để quy chiếu.',
    },
    evidenceQuote: 'b → a (hỏi duy trì) → d (I\'ve thought about that...) → c (mở rộng giải pháp) → e (nhận xét bền vững) → f (Exactly...).',
  },
  31: {
    correctAnswer: 'C',
    explanationVi:
      'Hội thoại hỏi–đáp chuẩn: (b) hỏi nhóm định nghiên cứu hiệu quả phương pháp dạy mới thế nào → (c) đáp "Yes" sẽ kiểm tra kết quả trước và sau → (d) khen "Good choice" và hỏi cách bảo đảm độ tin cậy → (e) giải thích dùng cùng loại và số lượng bài kiểm tra → (a) nêu bước mở rộng tiếp theo nếu kết quả khả quan.',
    wrongOptionsVi: {
      A: 'Mở đầu bằng câu trả lời "Yes" (c) là sai.',
      B: 'Đặt (d) trước câu trả lời (c) phá vỡ trật tự hỏi–đáp.',
      D: 'Trả lời (e) đứng trước câu hỏi (d) về độ tin cậy là ngược logic.',
    },
    evidenceQuote: 'b (hỏi cách làm) → c (Yes...) → d (Good choice + hỏi độ tin cậy) → e (trả lời) → a (hướng mở rộng).',
  },
  32: {
    correctAnswer: 'A',
    explanationVi:
      'Cấu trúc thư trang trọng hỏi thông tin khóa học: (b) lời chào + mục đích viết thư → (c) câu hỏi đầu tiên về kỹ năng viết học thuật → (a) "I would also appreciate" hỏi thêm lịch học và đánh giá → (d) "In addition to these details" hỏi thêm chỗ trống kỳ tháng 9 → (e) câu kết "I look forward to...".',
    wrongOptionsVi: {
      B: '(d) có cụm "In addition to these details" nên không thể đứng ngay sau câu mở đầu khi chưa hỏi chi tiết nào.',
      C: 'Không thể đặt câu mở đầu "Dear Sir or Madam" (b) ở vị trí thứ hai.',
      D: 'Đặt câu kết thư (e) trước câu hỏi (a) là sai bố cục thư.',
    },
    evidenceQuote: 'b (Dear Sir or Madam...) → c (câu hỏi 1) → a (also...) → d (In addition to these details...) → e (I look forward to...).',
  },
  33: {
    correctAnswer: 'D',
    explanationVi:
      'Đoạn nghị luận chuẩn: (b) câu chủ đề giới thiệu không gian xanh đô thị → (e) "Such spaces" triển khai cụ thể các lợi ích → (a) chuyển ý thách thức: "these benefits" phân bố không đều → (c) dẫn chứng "for instance" về khu giàu có → (d) "This disparity" rút ra kết luận chính sách tiếp cận công bằng.',
    wrongOptionsVi: {
      A: 'Đặt dẫn chứng (c) trước câu luận điểm bất bình đẳng (a) làm "for instance" bị lạc mạch.',
      B: 'Mở đầu bằng "Such spaces" (e) thiếu tiền tố.',
      C: 'Đặt (a) trước (e) làm đứt mạch nối "Urban green spaces" → "Such spaces".',
    },
    evidenceQuote: 'b (chủ đề) → e (Such spaces) → a (these benefits unevenly) → c (for instance) → d (This disparity).',
  },
  34: {
    correctAnswer: 'B',
    explanationVi:
      'Cấu trúc thư xin việc (cover letter): (b) mục đích viết thư ứng tuyển trợ lý nghiên cứu bán thời gian → (c) năng lực tổ chức và kinh nghiệm dự án học thuật → (a) "Moreover" bổ sung điểm phù hợp về lịch linh hoạt → (e) đính kèm CV → (d) câu kết mong cơ hội phỏng vấn.',
    wrongOptionsVi: {
      A: 'Mở đầu bằng (c) trước mục đích viết thư (b) sai chuẩn thư ứng tuyển.',
      C: 'Đặt (a) "Moreover..." sau câu đính kèm CV (e) làm đứt mạch trình bày ưu điểm bản thân.',
      D: 'Đặt "Moreover" (a) ngay sau câu mục đích (b) khi chưa có luận điểm năng lực nào ở trước.',
    },
    evidenceQuote: 'b (in response to...) → c (kỹ năng) → a (Moreover...) → e (attached my CV) → d (discuss in an interview).',
  },
  35: {
    correctAnswer: 'A',
    explanationVi:
      'Mạch lập luận nhân–quả: (c) giả định phổ biến rằng thêm thông tin sẽ giúp sống xanh hơn → (d) "Yet" phản bác bằng nghiên cứu thực tế → (a) "This apparent contradiction" giải thích nghịch lý giữa (c) và (d) → (e) "therefore" suy ra cần xử lý rào cản thực tế/xã hội → (b) "For this reason" chốt khuyến nghị cho chiến dịch.',
    wrongOptionsVi: {
      B: 'Đặt "This apparent contradiction" (a) trước khi nêu vế mâu thuẫn (d) là sai quy chiếu.',
      C: 'Mở đầu bằng "Yet" (d) khi chưa có giả định đối lập.',
      D: 'Đảo (b) trước (e) làm cụm "For this reason" thiếu câu tiền đề về rào cản thực tế ở (e).',
    },
    evidenceQuote: 'c (One might assume) → d (Yet...) → a (This apparent contradiction) → e (therefore) → b (For this reason).',
  },
  36: {
    correctAnswer: 'C',
    explanationVi:
      'Mạch đoạn văn về công nghệ giáo dục: (b) câu chủ đề về tác động của công nghệ số → (e) "however" nêu thực trạng lớp học chỉ thay thế học liệu cũ → (a) chỉ rõ bản chất vấn đề nằm ở cách tích hợp → (c) "Consequently" suy ra cấp thêm thiết bị chưa chắc nâng chất lượng → (d) chốt giải pháp giáo viên cần chọn công nghệ theo mục tiêu học tập.',
    wrongOptionsVi: {
      A: 'Mở đầu bằng "however" (e) là không hợp lý.',
      B: 'Đặt (a) trước (e) làm câu giải thích nguyên nhân đứng trước câu mô tả hiện tượng.',
      D: 'Đặt hệ quả "Consequently" (c) trước câu chỉ ra bản chất vấn đề (a) làm yếu liên kết nhân–quả.',
    },
    evidenceQuote: 'b (chủ đề) → e (thực trạng) → a (bản chất vấn đề) → c (Consequently) → d (giải pháp kết).',
  },
  37: {
    correctAnswer: 'B',
    explanationVi:
      'Ngữ cảnh nói về hệ quả không mong muốn ("unintended consequences"): ít nỗ lực mã hóa thông tin sẽ làm suy yếu/tổn hại ("impair") quá trình hình thành ký ức bền vững.',
    wrongOptionsVi: {
      A: 'uphold nghĩa là duy trì, ủng hộ (nguyên tắc/phán quyết), sai nghĩa.',
      C: 'foster nghĩa là thúc đẩy, nuôi dưỡng — ngược nghĩa với ngữ cảnh tiêu cực.',
      D: 'compel nghĩa là ép buộc, không hợp với "the formation of durable memories".',
    },
    evidenceQuote:
      'When people expect information to remain accessible elsewhere, they tend to invest less mental effort in encoding it, which can impair the formation of durable memories.',
  },
  38: {
    correctAnswer: 'B',
    explanationVi:
      'Câu sau lập tức đối chiếu hai CÁCH sử dụng khác nhau (ghi âm mọi chi tiết vs ghi chép chọn lọc và xử lý chủ động) → "depends largely on how they are used" (phụ thuộc vào cách chúng được sử dụng).',
    wrongOptionsVi: {
      A: 'which cần danh từ hoặc sự lựa chọn xác định.',
      C: 'what không thể đứng trước mệnh đề bị động đủ thành phần "they are used".',
      D: 'where chỉ nơi chốn, không phù hợp với ví dụ về phương thức ghi chép ngay sau đó.',
    },
    evidenceQuote:
      'Their value depends largely on how they are used. A student who records every detail of a lecture may remember less than one who takes selective notes...',
  },
  39: {
    correctAnswer: 'A',
    explanationVi:
      '"contribute to + N" nghĩa là góp phần tạo nên/thúc đẩy điều gì ("chính hành động cân nhắc xem điều gì đáng ghi lại có thể góp phần vào sự hiểu sâu hơn").',
    wrongOptionsVi: {
      B: 'account for nghĩa là giải thích nguyên nhân hoặc chiếm tỷ lệ.',
      C: 'stem from nghĩa là bắt nguồn từ (ngược chiều nhân–quả).',
      D: 'make up for nghĩa là bù đắp cho (một thiếu sót).',
    },
    evidenceQuote:
      'Indeed, the act of deciding what is worth recording can itself contribute to deeper understanding.',
  },
  40: {
    correctAnswer: 'D',
    explanationVi:
      'Collocation chuẩn C1–C2: "divert attention" = làm phân tán, kéo lệch sự chú ý (ngay cả khi không dùng điện thoại, chỉ riêng sự hiện diện của nó cũng kéo mất một phần tập trung).',
    wrongOptionsVi: {
      A: 'allocate attention nghĩa là chủ động phân bổ sự chú ý (thường đi với "to").',
      B: 'restore attention nghĩa là khôi phục sự chú ý (ngược nghĩa).',
      C: 'retain attention nghĩa là giữ lại sự chú ý (ngược nghĩa).',
    },
    evidenceQuote:
      'Researchers have also found that the mere presence of a smartphone can divert attention, even when it remains unused.',
  },
  41: {
    correctAnswer: 'B',
    explanationVi:
      'Câu trước nói một phần năng lực nhận thức bị tiêu tốn để chống lại cám dỗ kiểm tra điện thoại → câu sau đưa ra biện pháp hợp lý tương ứng: đặt thiết bị khuất tầm mắt. Cần trạng từ chỉ kết quả/tương ứng: "Accordingly" (= Do đó / Theo đó).',
    wrongOptionsVi: {
      A: 'Nevertheless (tuy nhiên) biểu thị tương phản, sai logic.',
      C: 'Otherwise (nếu không thì) chỉ điều kiện trái ngược.',
      D: 'Conversely (ngược lại) dùng để đối lập hai vế.',
    },
    evidenceQuote:
      'Accordingly, placing devices out of sight during demanding tasks may help preserve attentional resources.',
  },
  42: {
    correctAnswer: 'B',
    explanationVi:
      'Tác giả đối lập "không phải từ bỏ công nghệ" với "sử dụng nó một cách có chủ đích, cân nhắc kỹ lưỡng" → "deliberately" (khớp tinh thần chủ động ở toàn bài).',
    wrongOptionsVi: {
      A: 'redundantly nghĩa là một cách thừa thãi.',
      C: 'impartially nghĩa là một cách vô tư, không thiên vị (dùng cho xét xử/đánh giá).',
      D: 'incidentally nghĩa là tình cờ, ngẫu nhiên — trái nghĩa với sử dụng có ý thức.',
    },
    evidenceQuote: 'The challenge, therefore, is not to abandon technology but to use it deliberately.',
  },
  43: {
    correctAnswer: 'B',
    explanationVi:
      'Cấu trúc tương phản "complement rather than ___" (bổ trợ hơn là làm suy yếu/xói mòn) → cần từ trái nghĩa với "complement": "undermine" (làm suy yếu).',
    wrongOptionsVi: {
      A: 'consolidate (củng cố) đồng chiều với complement, sai với "rather than".',
      C: 'reinforce (tăng cường) đồng chiều với complement.',
      D: 'enhance (nâng cao) đồng chiều với complement.',
    },
    evidenceQuote:
      'Digital tools are most beneficial when they complement rather than undermine our own cognitive abilities.',
  },
  44: {
    correctAnswer: 'A',
    explanationVi:
      'Cấu trúc cố định: "dependent on/upon something" = phụ thuộc vào cái gì (ngược với "independent of").',
    wrongOptionsVi: {
      B: 'of đi với "independent of", không đi với "dependent".',
      C: 'with không dùng sau "dependent".',
      D: 'from không dùng sau "dependent".',
    },
    evidenceQuote:
      '...the goal of education should not be to make students dependent on technology, but to teach them how to remain intellectually independent while using it.',
  },
  45: {
    correctAnswer: 'A',
    explanationVi:
      'Mệnh đề mở đầu dùng "While" (Mặc dù AI cá nhân hóa việc học và phản hồi tức thì) nên vế sau cần nêu mặt thách thức đối lập một cách cân bằng, dẫn trực tiếp sang câu tiếp theo nói về việc học sinh quá lệ thuộc vào hệ thống tự động → A chuẩn xác nhất về cả logic và mức độ chừng mực học thuật.',
    wrongOptionsVi: {
      B: 'Quá cực đoan ("largely eliminated the need to think") và trái lập trường bài viết.',
      C: 'Lệch hướng: không phải công nghệ làm giảm cơ hội phát triển phán đoán mà là lạm dụng nó mới gây thách thức.',
      D: 'Trái ngược hoàn toàn với câu sau đang cảnh báo việc chấp nhận thông tin mà không kiểm chứng.',
    },
    evidenceQuote:
      'While AI-powered tools can personalise learning and provide immediate feedback, its benefits may be accompanied by new challenges concerning intellectual independence.',
  },
  46: {
    correctAnswer: 'A',
    explanationVi:
      'Câu trước mô tả mâu thuẫn/thách thức của giáo viên (vừa ứng dụng AI vừa không để AI thay thế nỗ lực trí tuệ) → "This tension" nối trực tiếp sang câu sau ("Instead of treating AI as either a threat or a solution...").',
    wrongOptionsVi: {
      B: 'Suy diễn quá mức rằng AI trở thành phương tiện tiếp thu kiến thức chủ yếu.',
      C: 'Sai ý; bài không nói phương pháp dạy truyền thống trở nên thừa thãi.',
      D: 'Trái câu ngay sau: nhà giáo dục đang tìm cách quản lý AI chứ không loại bỏ AI khỏi lớp học.',
    },
    evidenceQuote:
      'This tension has prompted educators to reconsider the role that technology should play in learning. Instead of treating AI as either a threat or a solution...',
  },
  47: {
    correctAnswer: 'A',
    explanationVi:
      'Câu trước nói việc có sẵn câu trả lời trau chuốt trong vài giây làm giảm động lực phân tích, cân nhắc và tự hình thành ý tưởng → câu (47) kết luận hợp lý rằng sự tiện lợi đó có thể làm suy yếu thói quen tư duy phản biện ("weaken the habits of mind that critical thinking requires"), mở đường cho "For this reason" ở câu sau.',
    wrongOptionsVi: {
      B: 'Khẳng định quá cực đoan ("removes the need") và sai quan điểm tác giả.',
      C: 'Ngược nghĩa hoàn toàn (nói sự tiện lợi giúp phát triển lập luận độc lập hơn).',
      D: 'Ngược nghĩa hoàn toàn (nói học sinh sẵn sàng thách thức giả định hơn).',
    },
    evidenceQuote:
      'The convenience of automated answers can therefore weaken the habits of mind that critical thinking requires. For this reason, some educators argue...',
  },
  48: {
    correctAnswer: 'B',
    explanationVi:
      'Câu đầu đoạn nêu vấn đề liêm chính học thuật ("academic integrity") → (48) phải giải thích cụ thể vấn đề là học sinh nộp bài do AI viết như bài của mình, khó xác định mức độ đóng góp thực sự → dẫn tới "Consequently, schools are reconsidering assessment methods...".',
    wrongOptionsVi: {
      A: 'Vô lý ("gian lận học thuật đã biến mất").',
      C: 'Tuyệt đối hóa sai sự thật ("always unable to distinguish").',
      D: 'Quá cực đoan ("completely unsuitable"); câu sau chỉ nói nhà trường đang "xem xét lại" (reconsidering).',
    },
    evidenceQuote:
      'The issue becomes more complicated when concerns about academic integrity arise. Students may submit AI-generated work as their own, making it increasingly difficult to determine the extent of their contribution.',
  },
  49: {
    correctAnswer: 'C',
    explanationVi:
      'Câu đầu đoạn nêu sự phân biệt: giá trị giáo dục của AI phụ thuộc ít vào bản thân công nghệ mà nhiều vào ĐIỀU KIỆN sử dụng → "This distinction is crucial..." nối hoàn hảo với ý trước và dẫn vào ví dụ điều kiện "If students are taught to question..." ngay sau đó.',
    wrongOptionsVi: {
      A: 'Trái ngược trực tiếp câu đầu đoạn (nói tiến bộ công nghệ là yếu tố chính).',
      B: 'Trái ngược câu đầu đoạn (nói chỉ cần tăng đầu tư công nghệ là cải thiện việc học).',
      D: 'Trái ngược câu đầu đoạn (nói hiệu quả được đảm bảo khi có hệ thống tiên tiến).',
    },
    evidenceQuote:
      'Ultimately, the educational value of AI depends less on the technology itself than on the conditions under which it is used. This distinction is crucial because the same technology can produce very different outcomes under different educational conditions.',
  },
  50: {
    correctAnswer: 'A',
    explanationVi:
      'Câu trước: nếu học sinh được dạy kiểm chứng và đánh giá phê phán, AI sẽ bổ trợ chứ không làm hại phán đoán con người → Theo đó ("Accordingly"), nhà trường cần đầu tư không chỉ hạ tầng số mà cả đào tạo giáo viên và hướng dẫn đạo đức.',
    wrongOptionsVi: {
      B: 'Nevertheless (tuy nhiên) tạo quan hệ tương phản không phù hợp.',
      C: 'Conversely (ngược lại) sai logic nhân–quả.',
      D: 'Otherwise (nếu không thì) không khớp cấu trúc câu.',
    },
    evidenceQuote:
      'Accordingly, schools will need to invest not only in digital infrastructure but also in teacher training and ethical guidance.',
  },
  51: {
    correctAnswer: 'A',
    explanationVi:
      'Câu trước vừa nêu hướng đầu tư toàn diện (hạ tầng số + đào tạo giáo viên + hướng dẫn đạo đức) → "Such a balanced approach" tóm gọn trọn vẹn cách tiếp cận cân bằng đó và liên kết mạch lạc với câu kết "Only then...".',
    wrongOptionsVi: {
      B: 'Phủ nhận ngay việc đầu tư vừa khuyến nghị ở câu trước.',
      C: 'Trái ngược hoàn toàn mục tiêu giữ vững tư duy độc lập của cả đoạn.',
      D: 'Trái ngược lập trường con người làm chủ đánh giá giáo dục.',
    },
    evidenceQuote:
      'Such a balanced approach can help ensure that technological innovation supports rather than substitutes for human judgement. Only then can technological innovation contribute to education without diminishing intellectual independence.',
  },
  52: {
    correctAnswer: 'B',
    explanationVi:
      'Cuối đoạn 1 và đoạn 3 tác giả hàm ý sự tinh vi về mặt thị giác ngày càng tăng khiến bản diễn giải quá khứ trông có vẻ chắc chắn như một sự thật đã được kiểm chứng, vượt quá mức bằng chứng cho phép.',
    wrongOptionsVi: {
      A: 'Bài khẳng định mô hình số là giả thuyết trực quan chứ không biến điều tưởng tượng thành sự thật xác lập.',
      C: 'Không nói làm giảm tầm quan trọng của bằng chứng khảo cổ; mô hình vẫn dựa trên mảnh vỡ khảo cổ.',
      D: 'Không hề so sánh mức độ hữu ích cho bảo tàng hơn nhà nghiên cứu.',
    },
    evidenceQuote:
      'Yet their growing visual sophistication has also raised an important question: when does an interpretation of the past begin to look like an established fact?',
  },
  53: {
    correctAnswer: 'D',
    explanationVi:
      '"hypothesis" = giả thuyết/cách diễn giải khả dĩ về quá khứ; "rendered visible" = được thể hiện dưới hình thức trực quan cụ thể → D diễn giải chính xác nhất.',
    wrongOptionsVi: {
      A: 'Trái câu đứng ngay trước đó: mô hình KHÔNG phải hiện vật lịch sử được phục nguyên theo nghĩa đen.',
      B: 'Sai vì nói mô hình thay giả thuyết bằng "sự thật" (facts).',
      C: 'Sai vì mô hình không biến bằng chứng chưa chắc chắn thành thông tin đã xác minh lịch sử.',
    },
    evidenceQuote:
      'A digital reconstruction is not a recovered historical object in the literal sense. It is a hypothesis rendered visible.',
  },
  54: {
    correctAnswer: 'D',
    explanationVi:
      'Ngay sau từ "epistemological" có mệnh đề giải thích trực tiếp: "because it concerns what can legitimately be claimed as knowledge about the past" → thuộc về bản chất và giới hạn của tri thức (nhận thức luận).',
    wrongOptionsVi: {
      A: 'Liên quan đến ứng dụng thực tế của công nghệ là "technical" — từ mà tác giả vừa tương phản ("not merely technical but epistemological").',
      B: 'Liên quan đến thẩm mỹ là "aesthetic", sai nghĩa.',
      C: 'Liên quan đến bảo tồn hiện vật không khớp định nghĩa trong câu.',
    },
    evidenceQuote:
      'The distinction is therefore not merely technical but epistemological, because it concerns what can legitimately be claimed as knowledge about the past.',
  },
  55: {
    correctAnswer: 'D',
    explanationVi:
      'Cụm "This distinction" đầu đoạn 3 quy chiếu thẳng về danh từ "the distinction" ở hai câu cuối đoạn 2: sự phân biệt giữa bằng chứng có tài liệu ghi nhận ("documented evidence") và suy đoán có cơ sở ("informed speculation").',
    wrongOptionsVi: {
      A: 'Đây là hai khái niệm mới xuất hiện ở vế sau câu đầu đoạn 3, không phải tiền tố của "This distinction".',
      B: 'Không được nêu như cặp phân biệt ở cuối đoạn 2.',
      C: 'Cả hai đều là nguồn tư liệu ban đầu ở đoạn 1, không phải "distinction" được thảo luận ở cuối đoạn 2.',
    },
    evidenceQuote:
      'The difficulty arises when the finished image makes the distinction between documented evidence and informed speculation difficult to perceive... This distinction matters because...',
  },
  56: {
    correctAnswer: 'D',
    explanationVi:
      'Elise Hartmann nói việc nhà nghiên cứu suy đoán có cơ sở không phải là vấn đề vì diễn giải lịch sử thường đòi hỏi điều đó; sai lầm nằm ở việc che giấu mức độ bất định → suy đoán có cơ sở là hợp lý miễn là tính chưa chắc chắn của nó được thể hiện rõ ràng.',
    wrongOptionsVi: {
      A: 'Quá khái quát và bỏ sót điều kiện cốt lõi là phải minh bạch sự bất định.',
      B: 'Trái ngược hoàn toàn lời bà ("historical interpretation often requires them").',
      C: 'Không hề nói suy luận so sánh đáng tin hơn bằng chứng trực tiếp.',
    },
    evidenceQuote:
      'According to historian Elise Hartmann, the problem is not that researchers make informed guesses; historical interpretation often requires them. The mistake is presenting such guesses in a form that conceals how much uncertainty remains.',
  },
  57: {
    correctAnswer: 'C',
    explanationVi:
      'Các học giả phê bình mô hình quá thuyết phục lo ngại rằng sức thuyết phục trực quan từ độ chi tiết cao sẽ che mờ nền tảng bất định đằng sau bản phục dựng.',
    wrongOptionsVi: {
      A: 'Quá cực đoan ("chỉ phục dựng khi mọi chi tiết được xác minh"); ngay cả Hartmann cũng thừa nhận suy đoán là cần thiết.',
      B: 'Không nói văn bản vốn đáng tin hơn hình ảnh; chỉ nói văn bản dễ diễn đạt sắc thái nghi ngờ ("probably") hơn.',
      D: 'Trái bài viết; công nghệ số vẫn có giá trị khám phá khả năng quá khứ.',
    },
    evidenceQuote:
      'This distinction matters because visual representations possess a persuasive power that written qualifications may not... A highly detailed digital image, by contrast, may communicate confidence through its very precision.',
  },
  58: {
    correctAnswer: 'B',
    explanationVi:
      'Đoạn 5 nêu rõ động cơ thương mại (bảo tàng thu hút khách) hay chính trị (du lịch/diễn ngôn công chúng) tuy không hẳn làm vô hiệu bản phục dựng, nhưng có thể tạo áp lực khiến hình ảnh tỏ ra chắc chắn hoặc có thẩm quyền hơn mức bằng chứng cho phép.',
    wrongOptionsVi: {
      A: 'Sai vì dùng "inevitably" — bài viết nói rõ "Neither motive necessarily invalidates the reconstruction".',
      C: 'Sai vì "usually prevent" bị phóng đại so với "may encourage".',
      D: 'Không nhắc đây là nguyên nhân chính khiến công nghệ ngày càng tinh vi.',
    },
    evidenceQuote:
      'However, such pressures may encourage representations that appear more certain or authoritative than the available evidence warrants.',
  },
  59: {
    correctAnswer: 'D',
    explanationVi:
      'Đoạn kết thể hiện quan điểm cân bằng: phục dựng số không phải cửa sổ tuyệt đối đáng tin cũng chẳng phải sản phẩm hư cấu thuần túy; nó là công cụ diễn giải hữu ích nhưng giá trị phụ thuộc vào mối quan hệ giữa bằng chứng, diễn giải và sự minh bạch về mức độ bất định.',
    wrongOptionsVi: {
      A: 'Trái quan điểm bài viết: độ chính xác công nghệ KHÔNG thể bù đắp cho bằng chứng thiếu hụt.',
      B: 'Quá tiêu cực ("fundamentally unreliable", "inevitably distort").',
      C: 'Hẹp hơn ý bài: công nghệ hữu ích cho cả nhà nghiên cứu lẫn công chúng.',
    },
    evidenceQuote:
      'Ultimately, digital reconstruction is neither simply a reliable window onto the past nor merely an imaginative invention. Its value depends on the relationship between evidence, interpretation, and transparency.',
  },
  60: {
    correctAnswer: 'A',
    explanationVi:
      'Câu A SAI (NOT TRUE) vì đi ngược luận điểm xuyên suốt của bài: độ tinh vi thị giác cao hơn KHÔNG đồng nghĩa với độ tin cậy lịch sử cao hơn — trái lại, nó có thể gây ngộ nhận sự chắc chắn không có cơ sở.',
    wrongOptionsVi: {
      B: 'Đúng theo đoạn 2: "colours or decorative details may be supplied on the basis of comparison with surviving examples."',
      C: 'Đúng theo đoạn 4: bản phục dựng có trách nhiệm cần phân biệt rõ 3 mức độ cơ sở bằng chứng.',
      D: 'Đúng theo đoạn 3: người xem dễ nhận ra sự bất định trong văn bản có "probably/possibly" hơn hình ảnh chi tiết.',
    },
    evidenceQuote:
      'A highly detailed digital image, by contrast, may communicate confidence through its very precision... But its visual power should not be mistaken for historical certainty.',
  },
  61: {
    correctAnswer: 'C',
    explanationVi:
      'Câu cần chèn bắt đầu bằng cụm nối quy chiếu "This apparent confidence, however, can be misleading..." — nó bắt buộc phải đứng ngay sau câu có nhắc đến "confidence": "A highly detailed digital image, by contrast, may communicate confidence through its very precision." Vị trí đó chính là [II] (phương án C — chú ý thứ tự đáp án A:[I], B:[III], C:[II], D:[IV]).',
    wrongOptionsVi: {
      A: '[I] đứng trước câu nhắc tới "confidence", nên "This apparent confidence" chưa có từ quy chiếu.',
      B: '[III] đứng sau hệ quả đối với các nhà nghiên cứu sau này, làm đứt mạch nối với câu nói về "confidence".',
      D: '[IV] ở đoạn 4 đang nói về phát biểu của Elise Hartmann, không có tiền tố "apparent confidence".',
    },
    evidenceQuote:
      'A highly detailed digital image, by contrast, may communicate confidence through its very precision. [II] This apparent confidence, however, can be misleading...',
  },
  62: {
    correctAnswer: 'C',
    explanationVi:
      'Cuối đoạn 1, tác giả nêu việc biến mất các mảng cây xanh nhỏ lẻ trông có vẻ không đáng kể nếu xét riêng từng mảng, nhưng sự mất mát tích tụ (cumulative loss) có thể làm biến đổi mạnh điều kiện môi trường của cả khu dân cư.',
    wrongOptionsVi: {
      A: 'Không hề so sánh vườn nhỏ hiệu quả hơn công viên lớn trong việc hạ nhiệt.',
      B: 'Không nói dự án thương mại thường diễn ra ở nơi ít cây xanh.',
      D: 'Không nói cư dân đánh giá thấp giá trị kinh tế của mảng xanh.',
    },
    evidenceQuote:
      'The disappearance of small areas of vegetation may seem insignificant individually, but their cumulative loss can substantially alter the environmental conditions of an entire neighbourhood.',
  },
  63: {
    correctAnswer: 'D',
    explanationVi:
      'Đoạn 2 mở đầu bằng "extend beyond environmental protection" (vượt ra ngoài bảo vệ môi trường) và triển khai lợi ích sức khỏe tâm lý cũng như vấn đề công bằng xã hội ("social equity") → đóng góp bao gồm cả khía cạnh môi trường lẫn xã hội.',
    wrongOptionsVi: {
      A: 'Không so sánh khía cạnh nào được khẳng định rõ ràng hơn.',
      B: 'Sự phân bố không chỉ phụ thuộc mật độ dân số mà còn phụ thuộc sự giàu có và nguồn lực công của từng khu vực.',
      C: 'Lợi ích tâm lý áp dụng chung cho con người khi tiếp cận thiên nhiên, chỉ là người khu giàu có điều kiện tiếp cận nhiều hơn.',
    },
    evidenceQuote:
      'The benefits of urban greenery extend beyond environmental protection... This disparity has led urban planners to regard greenery as an issue of social equity rather than simply one of environmental design.',
  },
  64: {
    correctAnswer: 'C',
    explanationVi:
      'Đoạn 2 đối chiếu: các khu giàu có thể có công viên lớn và được bảo trì tốt hơn, trong khi khu dân cư đông đúc ít nguồn lực công có thể hoàn toàn thiếu không gian xanh dễ tiếp cận.',
    wrongOptionsVi: {
      A: 'Không nói họ là nơi đầu tiên được chọn cho dự án môi trường mới.',
      B: 'Không nói họ thay công viên bằng vườn cộng đồng.',
      D: 'Không so sánh nhóm nào hưởng lợi nhiều hơn từ hành lang xanh.',
    },
    evidenceQuote:
      'Wealthier neighbourhoods may have larger and better-maintained parks, while densely populated areas with fewer public resources can lack accessible green spaces altogether.',
  },
  65: {
    correctAnswer: 'C',
    explanationVi:
      'Đoạn 3 nêu hai mục đích song song của "green corridors": giúp cư dân tiếp cận các khu xanh lớn hơn mà không phụ thuộc hoàn toàn vào xe cá nhân, đồng thời tạo môi trường sống và liên kết sinh thái cho côn trùng, chim chóc.',
    wrongOptionsVi: {
      A: 'Ngược hoàn toàn: hành lang xanh TẠO môi trường sống cho côn trùng và chim chứ không ngăn chúng.',
      B: 'Ngược hoàn toàn: hành lang xanh KẾT NỐI các công viên tách rời chứ không gom vào vài chỗ.',
      D: 'Bài không nhắc tới xe đạp hay giao thông công cộng, chỉ nói "without relying entirely on private vehicles".',
    },
    evidenceQuote:
      'Such networks allow people to reach larger green areas without relying entirely on private vehicles. They can also provide habitats for insects and birds, creating ecological links within otherwise highly developed landscapes.',
  },
  66: {
    correctAnswer: 'B',
    explanationVi:
      'Mạch quy chiếu trong đoạn 3: "green corridors" → "Such networks" → "**They** can also provide habitats for insects and birds". Do đó "They" chính là mạng lưới các hành lang xanh ("green corridors").',
    wrongOptionsVi: {
      A: 'Xe cá nhân không thể cung cấp môi trường sống cho chim và côn trùng.',
      C: '"larger green areas" là điểm đến mà mạng lưới kết nối tới, không phải chủ ngữ của hai câu liên tiếp.',
      D: '"ecological links" là kết quả tạo ra ngay trong chính câu đó ("creating ecological links").',
    },
    evidenceQuote:
      'Some cities have responded by introducing "green corridors"... Such networks allow people to reach larger green areas... They can also provide habitats for insects and birds...',
  },
  67: {
    correctAnswer: 'C',
    explanationVi:
      'Toàn bài KHÔNG hề đề cập đến việc giá trị bất động sản tăng lên ("potential increase in property values") nhờ không gian xanh hấp dẫn.',
    wrongOptionsVi: {
      A: 'Có nhắc ở đoạn 2 & 3 (accessible green spaces; whether residents can safely and conveniently use).',
      B: 'Có nhắc ở đoạn 1 (cumulative loss can substantially alter the environmental conditions).',
      D: 'Có nhắc ở đoạn 4 (economic growth and environmental protection).',
    },
    evidenceQuote: 'Đoạn 1–4 đề cập tới khả năng tiếp cận (A), hệ quả môi trường (B) và cân bằng tăng trưởng kinh tế – bảo vệ môi trường (D), nhưng không nhắc giá bất động sản (C).',
  },
  68: {
    correctAnswer: 'B',
    explanationVi:
      'Đoạn 3 (Paragraph 3) mô tả quá trình kết nối các công viên tách rời ("connect isolated parks") thông qua phố rợp bóng cây, lối đi bộ và vườn công cộng nhỏ — gọi là "green corridors".',
    wrongOptionsVi: {
      A: 'Đoạn 2 nói về lợi ích tâm lý và công bằng xã hội.',
      C: 'Đoạn 4 nói về bài toán cân bằng kinh tế và môi trường.',
      D: 'Đoạn 1 nói về vai trò thiết yếu và áp lực đô thị hóa.',
    },
    evidenceQuote:
      'Paragraph 3: Some cities have responded by introducing "green corridors" that connect isolated parks through tree-lined streets, pedestrian routes, and small public gardens.',
  },
  69: {
    correctAnswer: 'C',
    explanationVi:
      'Đoạn 3 (Paragraph 3) nêu rõ các mạng lưới hành lang xanh giúp người dân đi tới mảng xanh lớn hơn mà không phụ thuộc hoàn toàn vào phương tiện cá nhân.',
    wrongOptionsVi: {
      A: 'Đoạn 4 bàn về cân bằng quy hoạch, không nói việc tránh phụ thuộc xe cá nhân.',
      B: 'Đoạn 1 chỉ nhắc hạ tầng giao thông cạnh tranh đất với cây xanh.',
      D: 'Đoạn 2 nói về bất bình đẳng tiếp cận chứ chưa nêu giải pháp di chuyển.',
    },
    evidenceQuote:
      'Paragraph 3: Such networks allow people to reach larger green areas without relying entirely on private vehicles.',
  },
  70: {
    correctAnswer: 'B',
    explanationVi:
      'Đoạn 4 (Paragraph 4) trích dẫn nhà nghiên cứu đô thị Elena M. Rossi chủ trương không coi tăng trưởng kinh tế và bảo vệ môi trường là hai mục tiêu loại trừ nhau mà cần tích hợp phát triển cùng nhau.',
    wrongOptionsVi: {
      A: 'Đoạn 1 không trích dẫn chuyên gia nào.',
      C: 'Đoạn 3 không trích dẫn chuyên gia cụ thể.',
      D: 'Đoạn 2 chỉ nhắc chung "Researchers", không phải chuyên gia đề xuất cân bằng kinh tế–môi trường.',
    },
    evidenceQuote:
      'Paragraph 4: According to urban researcher Elena M. Rossi, successful planning should not treat economic growth and environmental protection as mutually exclusive goals...',
  },
  71: {
    correctAnswer: 'D',
    explanationVi:
      'Đoạn 1 khẳng định hai mặt: công nghệ số rõ ràng giảm gánh nặng ghi nhớ thực tế (giúp truy xuất thông tin dễ dàng), nhưng đồng thời đặt ra câu hỏi về số phận của các quá trình nhận thức vốn gắn với việc ghi nhớ.',
    wrongOptionsVi: {
      A: 'Không nói trí nhớ kém chính xác hơn nhiều so với quá khứ.',
      B: 'Phóng đại: trí nhớ chưa bị biến thành chức năng thuần công nghệ.',
      C: 'Không nói công nghệ đã xóa bỏ hoàn toàn nhu cầu phát triển chiến lược ghi nhớ.',
    },
    evidenceQuote:
      'Such technologies undoubtedly reduce the practical burden of remembering. Yet they also raise a less obvious question: when information can be retrieved effortlessly, what happens to the cognitive processes that remembering once required?',
  },
  72: {
    correctAnswer: 'C',
    explanationVi:
      'Ý chính đoạn 2: trí nhớ con người vốn chưa từng hoàn hảo như máy ghi âm, nên công cụ hỗ trợ bên ngoài có thể bổ trợ/bù đắp cho giới hạn đó mà không nhất thiết làm suy giảm năng lực nhận thức — thậm chí giải phóng nguồn lực cho tư duy bậc cao.',
    wrongOptionsVi: {
      A: 'Sai vì nói nên "thay thế" (replaced); bài nói "complement rather than merely replace".',
      B: 'Không so sánh độ chính xác hiểu lập luận giữa thiết bị số và phương pháp truyền thống.',
      D: 'Khẳng định quá tuyệt đối rằng ghi âm hiệu quả hơn ghi nhớ nói chung.',
    },
    evidenceQuote:
      'It would be misleading, however, to assume that technological assistance simply weakens human memory... External aids can therefore complement rather than merely replace these processes.',
  },
  73: {
    correctAnswer: 'B',
    explanationVi:
      'Tác giả phân biệt "nhớ bao nhiêu" và "ta coi điều gì đáng nhớ" để chỉ ra công nghệ số có thể làm thay đổi tiêu chuẩn chọn lọc của con người khi quyết định thông tin nào xứng đáng được mã hóa và lưu giữ trong đầu.',
    wrongOptionsVi: {
      A: 'Ngược ý: con người vốn đã có trí nhớ chọn lọc (đoạn 2); vấn đề ở đoạn 3 là người dùng trở nên KÉM chọn lọc hơn ("less selective").',
      C: 'Không chứng minh bằng so sánh số lượng chi tiết nhớ được giữa hai nhóm người.',
      D: 'Không nói thông tin lưu ngoài vốn kém ý nghĩa hơn thông tin nhớ trong đầu.',
    },
    evidenceQuote:
      'The difficulty arises when convenience changes not merely how much we remember but what we consider worth remembering. If a device can preserve every photograph... individuals may become less selective about what they encode internally.',
  },
  74: {
    correctAnswer: 'A',
    explanationVi:
      'Đoạn 5 đối chiếu rõ: hệ thống trí nhớ ngoài truyền thống (sách, bản đồ...) tương đối ổn định và đòi hỏi nỗ lực có chủ đích để tiếp cận ("require deliberate effort to access"), trong khi hệ thống số chủ động quyết định điều gì hiện ra, nhận được chú ý và được gợi lại ("proactively determine...").',
    wrongOptionsVi: {
      B: 'Không nói hệ thống truyền thống lưu chính xác hơn hay hệ thống số bóp méo thông tin.',
      C: 'Không nói hệ thống số loại bỏ hoàn toàn nhu cầu ghi nhớ.',
      D: 'Không nói hệ thống truyền thống chỉ dành cho chuyên gia.',
    },
    evidenceQuote:
      'Traditional external memory systems are often relatively stable and require deliberate effort to access. Digital systems, by contrast... can proactively determine what appears on a screen, what receives attention, and even what past event is presented as relevant.',
  },
  75: {
    correctAnswer: 'C',
    explanationVi:
      'Bài KHÔNG đề cập việc con người mất khả năng phân biệt giữa thông tin sự thật (factual information) và trải nghiệm cá nhân (personal experience).',
    wrongOptionsVi: {
      A: 'Có nhắc ở đoạn 4 ("Google effect": nhớ nơi tìm thông tin hơn bản thân thông tin).',
      B: 'Có nhắc ở đoạn 5 (thuật toán quyết định ký ức nào được gợi lại và ký ức nào vô hình).',
      D: 'Có nhắc ở đoạn 3 ("individuals may become less selective about what they encode internally").',
    },
    evidenceQuote: 'Đoạn 3, 4, 5 nhắc đầy đủ các hệ quả A, B, D; hoàn toàn không có thông tin nào về C.',
  },
  76: {
    correctAnswer: 'A',
    explanationVi:
      'Đoạn 4 đưa ra cách nhìn tinh tế: nhận thức con người từ xưa đã luôn phân tán tri thức sang sách, chuyên gia, bản đồ; vì vậy hiệu ứng Google chỉ là sự gia tăng cường độ nhờ công nghệ của một khuynh hướng đã tồn tại từ lâu ("an intensification of an existing tendency rather than a completely new departure").',
    wrongOptionsVi: {
      B: 'Không phải bằng chứng nguồn ngoài đáng tin hơn trí nhớ cá nhân.',
      C: 'Trái trực tiếp bài viết ("rather than a completely new departure").',
      D: 'Trái góc nhìn tinh tế của tác giả (tác giả bác bỏ việc vội kết luận đây chỉ là sự suy thoái đơn giản của trí nhớ).',
    },
    evidenceQuote:
      'Human cognition has always operated partly by distributing knowledge across individuals, objects, and social systems... Digital technology may therefore represent an intensification of an existing tendency rather than a completely new departure.',
  },
  77: {
    correctAnswer: 'A',
    explanationVi:
      'Từ đoạn 5 suy ra mối lo của tác giả: hệ thống thuật toán không chỉ thụ động hỗ trợ truy xuất ("retrieval") mà còn tham gia chọn lọc ("selection"), định hình ký ức nào được khơi lại và nhận sự chú ý ngay từ đầu — làm mờ ranh giới giữa tự nhớ và bị nhắc nhớ.',
    wrongOptionsVi: {
      B: 'Quá xa nội dung đoạn 5 (không nói thay thế phán đoán con người bằng quyết định định sẵn).',
      C: 'Không nói chức năng dự đoán làm ký ức kém chính xác hơn ký ức tự nhiên.',
      D: 'Quá tuyệt đối ("prevent users from accessing") — bài chỉ nói làm mờ ranh giới giữa nhớ và bị nhắc.',
    },
    evidenceQuote:
      'The consequence is that the technology may participate not only in retrieval but also in selection. Once algorithms begin influencing which memories are resurfaced and which remain practically invisible...',
  },
  78: {
    correctAnswer: 'B',
    explanationVi:
      '"intensification" (từ động từ intensify = tăng cường, làm mạnh thêm) trong ngữ cảnh "intensification of an existing tendency rather than a completely new departure" nghĩa là sự tăng cường hoặc gia tăng về mức độ.',
    wrongOptionsVi: {
      A: 'Ngược nghĩa (sự cố tình giảm tầm quan trọng).',
      C: 'Ngược ngay với vế đối lập "rather than a completely new departure" (không phải biến đổi hoàn toàn thành thứ khác).',
      D: 'Sai nghĩa (sự gián đoạn tạm thời).',
    },
    evidenceQuote:
      'Digital technology may therefore represent an intensification of an existing tendency rather than a completely new departure.',
  },
  79: {
    correctAnswer: 'D',
    explanationVi:
      'Đoạn 6 nêu rõ: tác động nhận thức của công nghệ phụ thuộc vào cách dùng — phân biệt rõ giữa dùng thiết bị để lưu giữ điều đã hiểu (mở rộng năng lực nhận thức) với dùng để thay thế cho việc hiểu ngay từ đầu (tạo kho lưu trữ lớn nhưng hiểu biết nông cạn).',
    wrongOptionsVi: {
      A: 'Quá khẳng định; đoạn 2 & 4 cho thấy bản chất phân tán tri thức và tái cấu trúc ký ức đã tồn tại từ lâu.',
      B: 'Trái đoạn 2 & 7: tác giả không cho rằng nhớ trong đầu lúc nào cũng giá trị hơn lưu ngoài.',
      C: 'Từ "necessarily" quá tuyệt đối; tác giả nhấn mạnh kết quả tùy thuộc cách sử dụng ("may leave...").',
    },
    evidenceQuote:
      'There is an important difference between using a device to preserve information that one has already understood and using it as a substitute for understanding in the first place.',
  },
  80: {
    correctAnswer: 'D',
    explanationVi:
      'Ba ý cốt lõi tóm tắt trọn vẹn lập luận toàn bài là (a), (d) và (f) → chọn D (a-d-f): (a) công nghệ giảm gánh nặng ghi nhớ và giải phóng nguồn lực nhận thức (đoạn 1–2); (d) thuật toán tham gia cả chọn lọc lẫn truy xuất, làm phức tạp ranh giới giữa nhớ và bị nhắc (đoạn 5); (f) hệ quả phụ thuộc vào việc công nghệ hỗ trợ hay thay thế cho sự hiểu biết (đoạn 6–7).',
    wrongOptionsVi: {
      A: 'Chứa (b) sai vì bài khẳng định trí nhớ nội tại KHÔNG trở nên thừa thãi.',
      B: 'Chứa (b) sai và thiếu ý kết luận cốt lõi (f).',
      C: 'Chứa (b) sai và thiếu ý quan trọng về thuật toán (d).',
    },
    evidenceQuote:
      'Đoạn 2 (a: free cognitive resources), Đoạn 5 (d: retrieval & selection / remembering vs being reminded), Đoạn 6–7 (f: preserve understanding vs substitute for understanding).',
  },
};
