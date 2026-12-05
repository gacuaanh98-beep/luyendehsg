import type { ExamSection } from '../../../types/exam.ts';

export const EXAM_21_SECTIONS: ExamSection[] = [
  {
    id: 'listening',
    key: 'listening',
    title: 'Listening',
    shortLabel: 'Listening (1–16)',
    questionCount: 16,
    startQuestion: 1,
    endQuestion: 16,
    groups: [
      {
        id: 'l-part-1',
        title: 'Listening · Part 1 (Câu 1–10)',
        shortTitle: 'Listening P1 (1–10)',
        instruction:
          'You will hear two environmental science students called Tessa and Ewan discussing their project on a proposed wind farm after a tutorial with their tutor, Doctor Whitfield. Listen and mark the letter A, B, C or D on your answer sheet to indicate the best answer to each of the following questions. You will listen twice.',
        questions: [
          {
            number: 1,
            prompt: 'How did the students come to choose wind power as their topic?',
            options: {
              A: 'One of them had gained practical experience working in the industry.',
              B: 'They were inspired by a popular television series about renewable energy.',
              C: 'They wanted to research a local controversy in their hometown.',
              D: 'A university lecturer strongly recommended it during a tutorial.',
            },
          },
          {
            number: 2,
            prompt: 'What does Dr. Whitfield say about Brackenlow Ridge as a choice of site?',
            options: {
              A: 'Local residents have already expressed strong opposition to it.',
              B: "Useful measurements of the site's wind speeds already exist.",
              C: 'It is too isolated and difficult for students to visit regularly.',
              D: 'The county council plans to build a quarry there instead.',
            },
          },
          {
            number: 3,
            prompt: 'What do the students decide to do about wind-speed data?',
            options: {
              A: 'Rely on estimates provided in a textbook.',
              B: 'Purchase professional measurements from the energy company.',
              C: 'Use the official figures collected by the council.',
              D: 'Take readings at the site.',
            },
          },
          {
            number: 4,
            prompt: 'How did Ewan feel about the public meeting in the village?',
            options: {
              A: 'Surprised that so many people attended.',
              B: 'Confused about the actual location proposed for the turbines.',
              C: 'Delighted by the overwhelming support for the wind farm.',
              D: 'Annoyed that false claims kept being repeated.',
            },
          },
          {
            number: 5,
            prompt: 'What do both students think was the main weakness of their questionnaire?',
            options: {
              A: 'The results were predictable.',
              B: 'It only targeted retired residents instead of younger people.',
              C: 'The number of replies was too small.',
              D: 'Some of the questions were too confusing to answer.',
            },
          },
          {
            number: 6,
            prompt: 'What does Dr. Whitfield advise the students to add to their report?',
            options: {
              A: 'Comprehensive information about the costs of the scheme.',
              B: 'A more detailed map of the site.',
              C: 'Statistics on local retired residents.',
              D: 'In-depth interviews with specialists.',
            },
          },
          {
            number: 7,
            prompt: "What do the students say about the council's wind survey?",
            options: {
              A: 'It is difficult to download from their website.',
              B: 'It is too technical and full of complex equations.',
              C: 'It is unexpectedly detailed.',
              D: 'It contains several factual errors.',
            },
          },
          {
            number: 8,
            prompt: 'What criticism do they make of the local newspaper article?',
            options: {
              A: 'It is too expensive for students to buy.',
              B: 'It is entirely one-sided in its reporting.',
              C: 'It contains factual errors regarding the project.',
              D: 'It is completely out of date.',
            },
          },
          {
            number: 9,
            prompt: "Why do they decide not to treat the energy company's website as reliable evidence?",
            options: {
              A: 'Because the information provided is completely outdated.',
              B: 'Because the data requires a paid subscription to access.',
              C: 'Because it only presents a one-sided view of the project.',
              D: 'Because it fails to mention anything about the local community.',
            },
          },
          {
            number: 10,
            prompt: "What is the problem with the residents' online forum?",
            options: {
              A: 'It is too technical for students to understand.',
              B: 'It has been blocked by the local council.',
              C: 'It only features comments from non-residents.',
              D: 'It contains very little up-to-date discussion.',
            },
          },
        ],
      },
      {
        id: 'l-part-2',
        title: 'Listening · Part 2 (Câu 11–16)',
        shortTitle: 'Listening P2 (11–16)',
        instruction:
          'You will hear an interview in which two students, a girl called Tamsin and a boy called Farid, are talking about whether to go to university or not. Listen and mark the letter A, B, C or D on your answer sheet to indicate the best answer to each of the following questions. You will listen twice.',
        questions: [
          {
            number: 11,
            prompt: "What alternative to going to university has Farid's sister suggested to him?",
            options: {
              A: 'working for a large organisation',
              B: 'doing charity work',
              C: 'travelling for a year',
              D: 'setting up his own business',
            },
          },
          {
            number: 12,
            prompt: 'Tamsin worries that many students go to university because:',
            options: {
              A: "they believe they'll be able to find a better job afterwards.",
              B: 'certain courses are fashionable.',
              C: "it's expected of them by their school teachers.",
              D: 'they are attracted by the social life.',
            },
          },
          {
            number: 13,
            prompt: 'What do both Tamsin and Farid say about working while at university?',
            options: {
              A: 'It can reduce the time available for studying.',
              B: 'It enables more students to afford to go to university.',
              C: "It's a good way to get practical experience.",
              D: 'It may result in poor health.',
            },
          },
          {
            number: 14,
            prompt: 'Why does Tamsin think going to university is the right choice for her?',
            options: {
              A: 'She believes university will broaden her mind.',
              B: 'She excelled at academic subjects at school.',
              C: 'She needs more time before deciding on a career path.',
              D: "She thinks the contacts she'll make there will be invaluable.",
            },
          },
          {
            number: 15,
            prompt: 'How did Farid feel about a university Open Day he went to?',
            options: {
              A: 'surprised that he could talk to so many of the staff',
              B: 'confident he would fit in with other students at the university',
              C: "pleased that the university's facilities were so modern",
              D: 'reassured that his questions were answered',
            },
          },
          {
            number: 16,
            prompt: "Farid suggests Tamsin's letter of application to a university should include more about:",
            options: {
              A: 'her ability to express herself in writing.',
              B: 'her positive attitude to learning.',
              C: 'her clear long-term aims.',
              D: 'her commitment to the subject.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'reading',
    key: 'reading',
    title: 'Reading & Use of English',
    shortLabel: 'Reading & UoE (17–80)',
    questionCount: 64,
    startQuestion: 17,
    endQuestion: 80,
    groups: [
      {
        id: 'r-advertisement',
        title: 'Điền từ quảng cáo (Câu 17–22)',
        shortTitle: 'Quảng cáo (17–22)',
        instruction:
          'Read the following advertisement and mark the letter A, B, C, or D on your answer sheet to indicate the correct option that best fits each of the numbered blanks.',
        passageTitle: 'Green Innovators 2026 - Turning Ideas Into Impact',
        passage: `Are you passionate about protecting the environment and eager to turn your ideas into meaningful action? Join Green Innovators 2026, a national competition that challenges young people to develop practical solutions to pressing environmental problems.

Participants are invited to submit projects addressing issues such as plastic waste, energy efficiency and sustainable transport. (17) ___________ the complexity of these challenges, even relatively small-scale initiatives can make a measurable difference when thoughtfully designed and effectively implemented.

Projects should demonstrate not only originality but also (18) ___________ feasibility and long-term impact. Entries will be assessed by a panel of experts, with particular attention paid to how clearly each proposal identifies a problem and (19) ___________ a realistic solution.

Shortlisted teams will have the opportunity to attend a three-day innovation camp, (20) ___________ they will receive expert mentoring and refine their projects. The winning teams will be awarded funding to help (21) ___________ their ideas into viable community-based initiatives.

Don't miss this opportunity to have your voice heard and contribute to building more (22) ___________ communities!`,
        questions: [
          {
            number: 17,
            prompt: 'Chọn phương án đúng cho chỗ trống (17):',
            options: { A: 'Nevertheless', B: 'Regardless', C: 'Despite', D: 'Whereas' },
          },
          {
            number: 18,
            prompt: 'Chọn phương án đúng cho chỗ trống (18):',
            options: { A: 'economically', B: 'economic', C: 'economical', D: 'economy' },
          },
          {
            number: 19,
            prompt: 'Chọn phương án đúng cho chỗ trống (19):',
            options: { A: 'comes across', B: 'brings about', C: 'puts forward', D: 'takes after' },
          },
          {
            number: 20,
            prompt: 'Chọn phương án đúng cho chỗ trống (20):',
            options: { A: 'which', B: 'where', C: 'whose', D: 'when' },
          },
          {
            number: 21,
            prompt: 'Chọn phương án đúng cho chỗ trống (21):',
            options: { A: 'transform', B: 'convey', C: 'transfer', D: 'transmit' },
          },
          {
            number: 22,
            prompt: 'Chọn phương án đúng cho chỗ trống (22):',
            options: { A: 'resistant', B: 'insistent', C: 'persistent', D: 'resilient' },
          },
        ],
      },
      {
        id: 'r-leaflet',
        title: 'Điền từ tờ rơi (Câu 23–28)',
        shortTitle: 'Tờ rơi (23–28)',
        instruction:
          'Read the following leaflet and mark the letter A, B, C, or D on your answer sheet to indicate the correct option that best fits each of the numbered blanks.',
        passageTitle: 'Train Your Brain: The Science of Effective Learning',
        passage: `Learning effectively is not simply a matter of spending more hours with a textbook. Research into memory and attention suggests that what matters just as much as the amount of time we study is **how deliberately we use it.**

**Make learning active**
Simply rereading a chapter may create the illusion that the material has been mastered. Instead, students should regularly attempt to retrieve information from memory, a practice that has been shown to (23) ___________ long-term retention. Rather than passively reviewing notes, try closing the book and reconstructing the key ideas in your own words. The effort involved in recalling information is precisely (24) ___________ makes this technique so effective.

**Work with, rather than against, your attention**
Human attention is inherently limited. Constantly switching between tasks, therefore, can be surprisingly (25) ___________, even when each individual interruption seems insignificant. Notifications, social media and unrelated browser tabs may fragment attention to such an extent that considerably more time is required to complete the same task. For this reason, demanding activities are best undertaken in periods during which distractions are kept to a (26) ___________.

**Give your brain time to consolidate**
Learning does not end when the textbook is closed. During periods of rest, the brain continues to process and consolidate newly acquired information. Sleep is particularly important because it allows memories to become more stable, (27) ___________ improving the likelihood that information will remain accessible later. Consequently, sacrificing sleep in order to study for longer may be far less productive than students (28) ___________.`,
        questions: [
          {
            number: 23,
            prompt: 'Chọn phương án đúng cho chỗ trống (23):',
            options: { A: 'reinforced', B: 'reinforcement', C: 'reinforceable', D: 'reinforce' },
          },
          {
            number: 24,
            prompt: 'Chọn phương án đúng cho chỗ trống (24):',
            options: { A: 'which', B: 'what', C: 'where', D: 'that' },
          },
          {
            number: 25,
            prompt: 'Chọn phương án đúng cho chỗ trống (25):',
            options: {
              A: 'inconspicuous',
              B: 'interchangeable',
              C: 'counterproductive',
              D: 'unprecedented',
            },
          },
          {
            number: 26,
            prompt: 'Chọn phương án đúng cho chỗ trống (26):',
            options: { A: 'scarcity', B: 'minimum', C: 'shortage', D: 'limit' },
          },
          {
            number: 27,
            prompt: 'Chọn phương án đúng cho chỗ trống (27):',
            options: { A: 'nevertheless', B: 'whereas', C: 'notwithstanding', D: 'thereby' },
          },
          {
            number: 28,
            prompt: 'Chọn phương án đúng cho chỗ trống (28):',
            options: {
              A: 'might have assumed',
              B: 'should assume',
              C: 'had assumed',
              D: 'should have assumed',
            },
          },
        ],
      },
      {
        id: 'r-arrangement',
        title: 'Sắp xếp hội thoại & đoạn văn (Câu 29–36)',
        shortTitle: 'Sắp xếp (29–36)',
        instruction:
          'Mark the letter A, B, C or D on your answer sheet to indicate the best arrangement of utterances or sentences to make a cohesive and coherent exchange or text in each of the following questions.',
        questions: [
          {
            number: 29,
            prompt: `a. That sounds promising. Have you considered how you will measure whether the project actually reduces household waste?
b. I'm planning to launch a community composting scheme in our neighbourhood.
c. Yes. I'll compare the amount of household waste collected before and after the scheme is introduced.
d. However, I suspect that getting residents to participate consistently may be the biggest challenge.
e. Then perhaps you could start with a small group of households before expanding the scheme more widely.`,
            options: {
              A: 'b – c – a – d – e',
              B: 'b – a – c – d – e',
              C: 'a – b – c – d – e',
              D: 'b – a – d – e – c',
            },
          },
          {
            number: 30,
            prompt: `a. That makes sense. But how will you make sure the campaign continues after the initial enthusiasm dies down?
b. I'm considering launching a student-led campaign to reduce single-use plastic at our school.
c. We could set monthly targets and have each class report its progress, which would make the results visible and encourage students to stay involved.
d. I've thought about that. We could involve the environmental club in coordinating the activities and let different classes take turns leading them.
e. That sounds more sustainable than relying on a small group of volunteers to run everything.
f. Exactly. I also think giving students some responsibility for the campaign would make them feel more connected to its success.`,
            options: {
              A: 'a – b – d – c – e – f',
              B: 'b – a – d – c – e – f',
              C: 'b – a – c – d – f – e',
              D: 'b – d – a – c – f – e',
            },
          },
          {
            number: 31,
            prompt: `a. If the results are encouraging, we could then extend the project to other schools in the district.
b. Have you decided how your team will investigate the effects of the new teaching method?
c. Yes. We're going to examine students' performance before and after the method is introduced.
d. Good choice. How are you planning to make sure that the comparison is reliable?
e. We'll use the same type and number of tests for both groups of students.`,
            options: {
              A: 'c – b – d – e – a',
              B: 'b – d – c – e – a',
              C: 'b – c – d – e – a',
              D: 'b – c – e – d – a',
            },
          },
          {
            number: 32,
            prompt: `a. I would also appreciate it if you could provide information about the course schedule and the assessment requirements.
b. Dear Sir or Madam, I am writing to enquire about the advanced English course advertised on your website.
c. As I am particularly interested in developing my academic writing skills, I would like to know whether the course includes any research-based writing activities.
d. In addition to these details, I would be grateful if you could let me know whether places are still available for the September intake.
e. I look forward to receiving further information about the course.`,
            options: {
              A: 'b – c – a – d – e',
              B: 'b – d – c – a – e',
              C: 'c – b – a – d – e',
              D: 'b – c – d – e – a',
            },
          },
          {
            number: 33,
            prompt: `a. What makes the issue particularly challenging is that these benefits are often distributed unevenly across different social groups.
b. Urban green spaces are increasingly recognised as more than aesthetic features of a city; they can also contribute to public health and social well-being.
c. Wealthier neighbourhoods, for instance, tend to have easier access to well-maintained parks and recreational facilities.
d. This disparity suggests that expanding green infrastructure should be accompanied by policies designed to ensure equitable access to its benefits.
e. Such spaces can encourage physical activity, reduce exposure to excessive heat and provide opportunities for residents to interact.`,
            options: {
              A: 'b – e – c – a – d',
              B: 'e – b – a – d – c',
              C: 'b – a – e – c – d',
              D: 'b – e – a – c – d',
            },
          },
          {
            number: 34,
            prompt: `a. Moreover, a flexible schedule would allow me to balance the internship with my university studies.
b. I am writing in response to your advertisement for a part-time research assistant.
c. I have developed strong organisational skills through my previous experience working on academic projects.
d. I would welcome the opportunity to discuss my application further in an interview.
e. I have attached my CV, which contains further information about my qualifications and experience.`,
            options: {
              A: 'c – b – a – e – d',
              B: 'b – c – a – e – d',
              C: 'b – c – e – a – d',
              D: 'b – a – c – d – e',
            },
          },
          {
            number: 35,
            prompt: `a. This apparent contradiction can be explained by the fact that convenience does not necessarily lead to sustained behavioural change.
b. For this reason, campaigns should focus not only on providing information but also on making environmentally responsible choices easier to maintain.
c. One might assume that simply giving people more information about climate change would encourage them to adopt greener lifestyles.
d. Yet research suggests that increased awareness alone often produces only limited changes in everyday behaviour.
e. More effective interventions therefore need to address the practical and social barriers that prevent people from acting on what they know.`,
            options: {
              A: 'c – d – a – e – b',
              B: 'c – a – d – b – e',
              C: 'd – c – a – e – b',
              D: 'c – d – a – b – e',
            },
          },
          {
            number: 36,
            prompt: `a. The problem, however, is not simply a lack of access to technology but the way in which it is integrated into classroom practice.
b. Digital technology has transformed the way students access information and communicate with one another.
c. Consequently, providing schools with more devices will not automatically lead to better learning outcomes.
d. Effective digital education requires teachers to select technologies that support clearly defined learning objectives.
e. In many classrooms, however, digital tools are still used mainly to replace traditional materials rather than to promote more active forms of learning.`,
            options: {
              A: 'e – b – a – d – c',
              B: 'b – a – e – c – d',
              C: 'b – e – a – c – d',
              D: 'b – e – c – a – d',
            },
          },
        ],
      },
      {
        id: 'r-cloze-memory',
        title: 'Điền từ đoạn văn – Digital Memory (Câu 37–44)',
        shortTitle: 'Đục lỗ 1 (37–44)',
        instruction:
          'Read the following passage and mark the letter A, B, C or D on your answer sheet to indicate the option that best fits each of the numbered blanks.',
        passageTitle: 'The Paradox of Digital Memory',
        passage: `In an age when information can be retrieved almost instantaneously, the human brain is increasingly being relieved of the task of remembering. Rather than memorising telephone numbers, directions or appointments, people routinely rely on digital devices to store such information. This practice, known as cognitive offloading, can be remarkably useful, but it may also have unintended consequences. When people expect information to remain accessible elsewhere, they tend to invest less mental effort in encoding it, which can (37) ___________ the formation of durable memories.

Digital tools, however, should not necessarily be regarded as detrimental to memory. Their value depends largely on (38) ___________ they are used. A student who records every detail of a lecture may remember less than one who takes selective notes and actively processes the material. Indeed, the act of deciding what is worth recording can itself (39) ___________ deeper understanding. The problem arises when technology becomes a substitute for thinking rather than an aid to it.

Researchers have also found that the mere presence of a smartphone can (40) ___________ attention, even when it remains unused. This suggests that part of our cognitive capacity may be occupied by resisting the temptation to check it. (41) ___________, placing devices out of sight during demanding tasks may help preserve attentional resources.

The challenge, therefore, is not to abandon technology but to use it (42) ___________. Digital tools are most beneficial when they complement rather than (43) ___________ our own cognitive abilities. In this sense, the goal of education should not be to make students dependent (44) ___________ technology, but to teach them how to remain intellectually independent while using it.`,
        questions: [
          {
            number: 37,
            prompt: 'Chọn phương án đúng cho chỗ trống (37):',
            options: { A: 'uphold', B: 'impair', C: 'foster', D: 'compel' },
          },
          {
            number: 38,
            prompt: 'Chọn phương án đúng cho chỗ trống (38):',
            options: { A: 'which', B: 'how', C: 'what', D: 'where' },
          },
          {
            number: 39,
            prompt: 'Chọn phương án đúng cho chỗ trống (39):',
            options: { A: 'contribute to', B: 'account for', C: 'stem from', D: 'make up for' },
          },
          {
            number: 40,
            prompt: 'Chọn phương án đúng cho chỗ trống (40):',
            options: { A: 'allocate', B: 'restore', C: 'retain', D: 'divert' },
          },
          {
            number: 41,
            prompt: 'Chọn phương án đúng cho chỗ trống (41):',
            options: { A: 'Nevertheless', B: 'Accordingly', C: 'Otherwise', D: 'Conversely' },
          },
          {
            number: 42,
            prompt: 'Chọn phương án đúng cho chỗ trống (42):',
            options: { A: 'redundantly', B: 'deliberately', C: 'impartially', D: 'incidentally' },
          },
          {
            number: 43,
            prompt: 'Chọn phương án đúng cho chỗ trống (43):',
            options: { A: 'consolidate', B: 'undermine', C: 'reinforce', D: 'enhance' },
          },
          {
            number: 44,
            prompt: 'Chọn phương án đúng cho chỗ trống (44):',
            options: { A: 'on', B: 'of', C: 'with', D: 'from' },
          },
        ],
      },
      {
        id: 'r-cloze-ai',
        title: 'Hoàn thành câu & mệnh đề – AI in Education (Câu 45–51)',
        shortTitle: 'Điền câu (45–51)',
        instruction:
          'Read the following passage and mark the letter A, B, C or D on your answer sheet to indicate the option that best fits each of the numbered blanks.',
        passageTitle: 'Artificial Intelligence in Education',
        passage: `Artificial intelligence is being integrated into education, yet its influence extends beyond the classroom. While AI-powered tools can personalise learning and provide immediate feedback, (45) ___________. Excessive reliance on automated systems may encourage students to accept information without questioning whether it is reliable. Teachers therefore face the challenge of incorporating AI without allowing it to replace the intellectual effort that meaningful learning requires. (46) ___________. Instead of treating AI as either a threat or a solution, educators are exploring ways to make it a managed component of learning.

One concern is the development of critical-thinking skills. When students can obtain polished answers within seconds, they may have fewer incentives to analyse evidence, consider alternatives, or formulate ideas independently. (47) ___________. For this reason, some educators argue that assignments should require students to explain their reasoning and evaluate the limitations of AI-generated responses. Such approaches can turn AI from a shortcut into a tool for intellectual engagement.

The issue becomes more complicated when concerns about academic integrity arise. (48) ___________. Consequently, schools are reconsidering assessment methods that rely heavily on conventional written products. Rather than prohibiting AI entirely, institutions may need to establish transparent rules defining when and how its use is acceptable.

Ultimately, the educational value of AI depends less on the technology itself than on the conditions under which it is used. (49) ___________. If students are taught to question, verify, and critically evaluate machine-generated information, AI can complement rather than undermine human judgement. (50) ___________, schools will need to invest not only in digital infrastructure but also in teacher training and ethical guidance. (51) ___________. Only then can technological innovation contribute to education without diminishing intellectual independence.`,
        questions: [
          {
            number: 45,
            prompt: 'Chọn phương án đúng cho chỗ trống (45):',
            options: {
              A: 'its benefits may be accompanied by new challenges concerning intellectual independence',
              B: 'its educational applications have largely eliminated the need for students to think independently',
              C: 'there are fewer opportunities for learners to develop independent judgement through technology',
              D: 'students can therefore rely on automated systems without further evaluation',
            },
          },
          {
            number: 46,
            prompt: 'Chọn phương án đúng cho chỗ trống (46):',
            options: {
              A: 'This tension has prompted educators to reconsider the role that technology should play in learning',
              B: 'These technologies have therefore become the principal means through which students acquire knowledge',
              C: 'This development has made traditional teaching methods increasingly unnecessary in modern education',
              D: 'Such concerns have persuaded many educators to remove automated tools from their classrooms',
            },
          },
          {
            number: 47,
            prompt: 'Chọn phương án đúng cho chỗ trống (47):',
            options: {
              A: 'The convenience of automated answers can therefore weaken the habits of mind that critical thinking requires',
              B: 'The rapid availability of information therefore removes the need for students to evaluate competing interpretations',
              C: 'Such technological convenience has enabled learners to develop increasingly independent forms of reasoning',
              D: 'Students consequently become more willing to challenge the assumptions underlying complex information',
            },
          },
          {
            number: 48,
            prompt: 'Chọn phương án đúng cho chỗ trống (48):',
            options: {
              A: 'Academic dishonesty has consequently disappeared as digital tools have become more accessible to learners',
              B: 'Students may submit AI-generated work as their own, making it increasingly difficult to determine the extent of their contribution',
              C: 'Students who use AI-generated material are always unable to distinguish between original and borrowed ideas',
              D: 'The widespread use of AI has therefore made conventional assessments completely unsuitable for educational purposes',
            },
          },
          {
            number: 49,
            prompt: 'Chọn phương án đúng cho chỗ trống (49):',
            options: {
              A: 'Technological progress should consequently be regarded as the primary factor determining educational success',
              B: 'Educational institutions can therefore improve learning simply by increasing their investment in digital technologies',
              C: 'This distinction is crucial because the same technology can produce very different outcomes under different educational conditions',
              D: 'The effectiveness of AI in education is largely guaranteed once students have access to sufficiently advanced systems',
            },
          },
          {
            number: 50,
            prompt: 'Chọn phương án đúng cho chỗ trống (50):',
            options: {
              A: 'Accordingly',
              B: 'Nevertheless',
              C: 'Conversely',
              D: 'Otherwise',
            },
          },
          {
            number: 51,
            prompt: 'Chọn phương án đúng cho chỗ trống (51):',
            options: {
              A: 'Such a balanced approach can help ensure that technological innovation supports rather than substitutes for human judgement',
              B: 'Such investment may be unnecessary if students are given unrestricted access to increasingly sophisticated AI systems',
              C: 'These measures are likely to make independent thinking less important as students become more familiar with AI',
              D: 'This development means that educational institutions should allow technology to determine how learning is evaluated',
            },
          },
        ],
      },
      {
        id: 'r-passage-1',
        title: 'Đọc hiểu 1 – Digital Reconstructions (Câu 52–61)',
        shortTitle: 'Bài đọc 1 (52–61)',
        instruction:
          'Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the best answer to each of the following questions.',
        passageTitle: 'DIGITAL RECONSTRUCTIONS: BETWEEN EVIDENCE AND INTERPRETATION',
        passage: `In recent years, digital technology has transformed the way historians, archaeologists, and museums present the past. Using fragments of archaeological evidence, historical descriptions, architectural drawings, and computer-generated models, researchers can now reconstruct buildings, streets, and even entire settlements that no longer exist. Such reconstructions can make distant periods of history far more accessible to the public. Yet their growing visual sophistication has also raised an important question: when does an interpretation of the past begin to look like an established fact?

A digital reconstruction is not a recovered historical object in the literal sense. __It is a hypothesis rendered visible__. Even when researchers base a model on extensive evidence, some elements inevitably remain uncertain. A missing wall may be reconstructed according to architectural conventions known from similar buildings; the appearance of a street may be inferred from contemporary descriptions; colours or decorative details may be supplied on the basis of comparison with surviving examples. Such decisions may be entirely reasonable. The difficulty arises when the finished image makes the distinction between documented evidence and informed speculation difficult to perceive. The distinction is therefore not merely technical but **epistemological**, because it concerns what can legitimately be claimed as knowledge about the past.

**This distinction** matters because visual representations possess a persuasive power that written qualifications may not. [I] A viewer can easily understand that a paragraph containing words such as “probably” or “possibly” expresses uncertainty. A highly detailed digital image, by contrast, may communicate confidence through its very precision. [II] Once a reconstruction has been widely reproduced, later researchers may even unconsciously use it as a reference point when interpreting new evidence. [III] In this sense, a reconstruction can cease to function merely as an interpretation and begin to influence the historical picture it was originally intended to illustrate.

Some scholars therefore argue that uncertainty should be made visible rather than hidden. According to historian Elise Hartmann, __the problem is not that researchers make informed guesses__; historical interpretation often requires them. The mistake is presenting such guesses in a form that conceals how much uncertainty remains. [IV] A responsible reconstruction should therefore distinguish, as clearly as possible, between features supported by direct evidence, features inferred from comparable cases, and features introduced primarily to make the model visually complete.

The issue becomes even more complicated when commercial or political interests are involved. A museum may prefer a visually impressive reconstruction because it attracts visitors. A tourism authority may favour a particular version of a historical site because it supports a desirable public narrative. Neither motive necessarily invalidates the reconstruction. However, such pressures may encourage representations that appear more certain or authoritative than the available evidence warrants. The more persuasive the image becomes, the more important it may be to communicate the limits of what is actually known.

Ultimately, digital reconstruction is neither simply a reliable window onto the past nor merely an imaginative invention. Its value depends on the relationship between evidence, interpretation, and transparency. The technology can help researchers and the public explore possibilities that could otherwise remain inaccessible. But its visual power should not be mistaken for historical certainty. The most intellectually responsible reconstruction may therefore be the one that allows viewers to see not only what the past might have looked like, but also where the evidence ends and interpretation begins.`,
        questions: [
          {
            number: 52,
            prompt:
              'What does the writer imply about the increasing visual sophistication of digital reconstructions?',
            options: {
              A: 'It has enabled historians to establish facts that could previously only be imagined.',
              B: 'It can make interpretations appear more certain than the available evidence actually justifies.',
              C: 'It has reduced the importance of archaeological evidence in historical research.',
              D: 'It has made digital reconstructions more useful for museums than for researchers.',
            },
          },
          {
            number: 53,
            prompt:
              'Which of the following best paraphrases the sentence “It is a hypothesis rendered visible” in paragraph 2?',
            options: {
              A: 'A digital reconstruction reproduces surviving historical objects with technological precision.',
              B: 'A digital reconstruction replaces historical hypotheses with visually convincing facts.',
              C: 'A digital reconstruction converts uncertain evidence into historically verified information.',
              D: 'A digital reconstruction presents a possible interpretation of the past in a concrete visual form.',
            },
          },
          {
            number: 54,
            prompt: 'The word “epistemological” in paragraph 2 is closest in meaning to ___________.',
            options: {
              A: 'concerned with the practical application of technology',
              B: 'concerned with the aesthetic presentation of information',
              C: 'relating to the preservation of historical artefacts',
              D: 'relating to the nature and limits of knowledge',
            },
          },
          {
            number: 55,
            prompt: 'The phrase “This distinction” in paragraph 3 refers to the distinction between ___________.',
            options: {
              A: 'written qualifications and visual representations',
              B: "researchers' interpretations and the public's understanding",
              C: 'historical descriptions and archaeological evidence',
              D: 'documented evidence and informed speculation',
            },
          },
          {
            number: 56,
            prompt:
              'What does Elise Hartmann imply when she says that “the problem is not that researchers make informed guesses”?',
            options: {
              A: 'Historical researchers should rely on inference whenever direct evidence is unavailable.',
              B: 'Researchers should avoid making assumptions even when historical evidence is incomplete.',
              C: 'Historical interpretations based on comparison are more reliable than those based on direct evidence.',
              D: 'Informed speculation can be legitimate as long as its uncertain status is made clear.',
            },
          },
          {
            number: 57,
            prompt:
              'Which of the following can be inferred about critics of highly convincing digital reconstructions?',
            options: {
              A: 'They believe that historical sites should only be reconstructed when every detail can be verified.',
              B: 'They consider written accounts inherently more trustworthy than visual evidence.',
              C: 'They are concerned that visual persuasiveness can obscure the uncertain basis of a reconstruction.',
              D: 'They believe that digital technology has little value for historical research.',
            },
          },
          {
            number: 58,
            prompt:
              'What does the passage suggest about commercial or political interests in digital reconstruction?',
            options: {
              A: 'They inevitably result in historically inaccurate representations.',
              B: 'They may create pressure for representations to appear more certain or authoritative than the evidence warrants.',
              C: 'They usually prevent researchers from distinguishing evidence from speculation.',
              D: 'They are the main reason why digital reconstruction has become increasingly sophisticated.',
            },
          },
          {
            number: 59,
            prompt: "Which of the following best describes the writer's overall view of digital reconstruction?",
            options: {
              A: 'It is increasingly indispensable because technological precision can compensate for incomplete evidence.',
              B: 'It is fundamentally unreliable because visual representations inevitably distort historical evidence.',
              C: 'It is mainly useful for public education rather than for serious historical interpretation.',
              D: 'It is a valuable interpretive tool whose usefulness depends partly on transparency about uncertainty.',
            },
          },
          {
            number: 60,
            prompt: 'Which of the following is NOT TRUE according to the passage?',
            options: {
              A: 'The greater the visual sophistication of a reconstruction, the more historically reliable it is likely to be.',
              B: 'Some elements of a reconstruction may be inferred by comparing them with surviving examples.',
              C: 'A responsible reconstruction should distinguish between different degrees and sources of evidential support.',
              D: 'Written expressions of uncertainty may be easier for viewers to recognise than uncertainty conveyed through highly detailed images.',
            },
          },
          {
            number: 61,
            prompt:
              'Where does the following sentence best fit in the passage?\n“This apparent confidence, however, can be misleading: when the uncertainty behind a reconstruction is no longer visible, the image may acquire an authority that the evidence does not warrant.”',
            options: { A: '[I]', B: '[III]', C: '[II]', D: '[IV]' },
          },
        ],
      },
      {
        id: 'r-passage-2',
        title: 'Đọc hiểu 2 – Urban Green Spaces (Câu 62–70)',
        shortTitle: 'Bài đọc 2 (62–70)',
        instruction:
          'Read the following passage and mark the letter A, B, C or D on your answer sheet to indicate the correct answer to each of the questions.',
        passageTitle: 'THE HIDDEN VALUE OF URBAN GREEN SPACES',
        passage: `As cities expand, green spaces are increasingly being viewed not as decorative additions but as essential components of urban life. Parks, community gardens, and tree-lined streets can reduce temperatures, absorb rainwater, and provide residents with places to exercise and socialise. Yet rapid urban development often puts these spaces under pressure, particularly when land is considered more valuable for housing, transport infrastructure, or commercial projects. The disappearance of __small areas of vegetation__ may seem insignificant individually, but their cumulative loss can substantially alter the environmental conditions of an entire neighbourhood.

The benefits of urban greenery extend beyond environmental protection. Researchers have found that access to natural environments can contribute to psychological well-being by providing opportunities for relaxation and temporary escape from the intensity of city life. However, these benefits are not necessarily distributed equally. Wealthier neighbourhoods may have larger and better-maintained parks, while densely populated areas with fewer public resources can lack accessible green spaces altogether. This disparity has led urban planners to regard greenery as an issue of social equity rather than simply one of environmental design.

Some cities have responded by introducing “green corridors” that connect isolated parks through tree-lined streets, pedestrian routes, and small public gardens. Such networks allow people to reach larger green areas without relying entirely on private vehicles. **They** can also provide habitats for insects and birds, creating ecological links within otherwise highly developed landscapes. Importantly, the effectiveness of these projects depends not merely on the amount of vegetation planted but on whether residents can safely and conveniently use the spaces created.

Urban planners therefore face a difficult balancing act. Expanding green infrastructure may require changes to existing roads, buildings, or commercial plans, while preserving every remaining patch of vegetation may limit opportunities for much-needed development. According to urban researcher Elena M. Rossi, successful planning should not treat economic growth and environmental protection as mutually exclusive goals; instead, cities should integrate both within long-term strategies that reflect local needs. In this sense, the challenge is not to choose between a greener city and a more prosperous one, but to determine how the two can develop together.`,
        questions: [
          {
            number: 62,
            prompt: 'Why does the author mention “small areas of vegetation” in paragraph 1?',
            options: {
              A: 'To explain why small gardens are more effective than large public parks in reducing urban temperatures.',
              B: 'To emphasise that commercial development usually takes place in areas with limited vegetation.',
              C: 'To illustrate how seemingly minor losses can produce significant environmental consequences when accumulated.',
              D: 'To show that urban residents generally underestimate the economic value of green spaces.',
            },
          },
          {
            number: 63,
            prompt: 'According to paragraph 2, which of the following is TRUE about urban greenery?',
            options: {
              A: 'Its importance to social equality has been established more clearly than its environmental value.',
              B: 'Its availability depends primarily on how densely populated a neighbourhood is.',
              C: 'Its psychological benefits are mainly experienced by people living in wealthy neighbourhoods.',
              D: 'Its contribution to urban life includes both environmental and social dimensions.',
            },
          },
          {
            number: 64,
            prompt: 'What does the passage say about densely populated areas with fewer public resources?',
            options: {
              A: 'They are usually the first areas selected for new environmental projects.',
              B: 'They are more likely to replace parks with community gardens.',
              C: 'They tend to have less access to well-maintained green spaces.',
              D: 'They generally benefit more from green corridors than wealthy neighbourhoods.',
            },
          },
          {
            number: 65,
            prompt: 'Why do some cities develop “green corridors”?',
            options: {
              A: 'To prevent insects and birds from entering highly developed urban neighbourhoods.',
              B: 'To concentrate urban vegetation in a limited number of easily managed locations.',
              C: 'To make it possible for residents to reach green areas while also creating ecological connections.',
              D: 'To encourage residents to replace private vehicles with bicycles and public transport.',
            },
          },
          {
            number: 66,
            prompt: 'What does the word “They” in paragraph 3 refer to?',
            options: {
              A: 'private vehicles',
              B: 'green corridors',
              C: 'larger green areas',
              D: 'ecological links',
            },
          },
          {
            number: 67,
            prompt:
              'Which of the following is NOT mentioned as a consideration when developing or preserving urban green spaces?',
            options: {
              A: 'The accessibility of green spaces to residents',
              B: 'The environmental effects of losing vegetation',
              C: 'The potential increase in property values resulting from attractive green spaces',
              D: 'The relationship between economic development and environmental protection',
            },
          },
          {
            number: 68,
            prompt: 'Which paragraph mentions a process through which separate natural areas are connected?',
            options: { A: 'Paragraph 2', B: 'Paragraph 3', C: 'Paragraph 4', D: 'Paragraph 1' },
          },
          {
            number: 69,
            prompt:
              'Which paragraph mentions ways in which green spaces can be made accessible without depending entirely on private transport?',
            options: { A: 'Paragraph 4', B: 'Paragraph 1', C: 'Paragraph 3', D: 'Paragraph 2' },
          },
          {
            number: 70,
            prompt:
              'Which paragraph mentions an expert advocating a balance between economic development and environmental protection?',
            options: { A: 'Paragraph 1', B: 'Paragraph 4', C: 'Paragraph 3', D: 'Paragraph 2' },
          },
        ],
      },
      {
        id: 'r-passage-3',
        title: 'Đọc hiểu 3 – When Technology Remembers For Us (Câu 71–80)',
        shortTitle: 'Bài đọc 3 (71–80)',
        instruction:
          'Read the following passage and mark the letter A, B, C or D on your answer sheet to indicate the correct answer to each of the questions.',
        passageTitle: 'WHEN TECHNOLOGY REMEMBERS FOR US',
        passage: `In an age of searchable archives, cloud storage, and algorithmic recommendation systems, remembering is increasingly becoming something we can outsource. A photograph no longer needs to be developed and placed in an album; it can be automatically dated, tagged, and retrieved years later. A digital calendar can remind us not only of an appointment but also of where we were when it took place. Search engines can retrieve fragments of information that would once have required considerable effort to recall. Such technologies undoubtedly reduce the practical burden of remembering. Yet they also raise a less obvious question: __when information can be retrieved effortlessly, what happens to the cognitive processes that remembering once required?__

It would be misleading, however, to assume that technological assistance simply weakens human memory. Memory has never functioned as a flawless recording device. Human beings routinely reconstruct past experiences, discard irrelevant details, and retain information that appears meaningful in the context of their lives. External aids can therefore complement rather than merely replace these processes. A student who records a lecture, for instance, may be able to devote more attention to understanding an argument instead of attempting to reproduce every sentence. In this sense, offloading information can free cognitive resources for activities that demand interpretation, judgement, or problem-solving.

The difficulty arises when convenience changes not merely __how much__ we remember but __what we consider worth remembering__. If a device can preserve every photograph, conversation, location, and appointment indefinitely, individuals may become less selective about what they encode internally. The distinction is subtle: relying on an external record does not necessarily indicate an inability to remember, but repeated reliance may alter the habits through which memories are formed and retrieved. What is stored externally can become something we expect to be able to consult rather than something we feel compelled to understand or retain.

Researchers have also identified a related phenomenon sometimes described as the “__Google effect__”: when people expect information to remain readily accessible online, they may be less inclined to remember the information itself and more inclined to remember where it can be found. At first glance, this might appear to represent a straightforward decline in memory. A more nuanced interpretation is possible, however. Human cognition has always operated partly by distributing knowledge across individuals, objects, and social systems. Few people memorise every fact they encounter because they know that books, experts, maps, and institutions can provide information when required. Digital technology may therefore represent an **intensification** of an existing tendency rather than a completely new departure.

Nevertheless, the analogy has limits. Traditional external memory systems are often relatively stable and require deliberate effort to access. Digital systems, by contrast, can be highly personalised, instantaneous, and predictive. They do not merely wait for users to retrieve information; they can proactively determine what appears on a screen, what receives attention, and even what past event is presented as relevant. The consequence is that the technology may participate not only in **retrieval** but also in **selection**. Once algorithms begin influencing which memories are resurfaced and which remain practically invisible, the boundary between remembering and being reminded becomes less straightforward.

This does not mean that digitally assisted memory is inherently harmful. Its effects depend considerably on how the technology is used and on which cognitive functions are delegated to it. There is an important difference between using a device to preserve information that one has already understood and using it as a substitute for understanding in the first place. The former may extend human cognitive capacity; the latter may leave individuals with an extensive archive of information but a comparatively weak grasp of its meaning and significance.

Ultimately, the question is not whether technology will remember __for__ us, since in many respects it already does. The more consequential question is what we choose to continue remembering __ourselves__. A society surrounded by increasingly capable external memory systems may have to reconsider the value of forgetting, remembering, understanding, and knowing. The challenge is not to reject technological assistance, but to recognise that __a record of the past is not necessarily an understanding of it__.`,
        questions: [
          {
            number: 71,
            prompt:
              'According to paragraph 1, what does the writer imply about the increasing use of digital technologies for storing and retrieving information?',
            options: {
              A: 'It has made human memory considerably less accurate than it was in the past.',
              B: 'It has transformed memory from a cognitive process into a technological function.',
              C: 'It has removed the need for people to develop effective strategies for remembering.',
              D: 'It has made access to information easier while raising questions about the mental processes involved in remembering.',
            },
          },
          {
            number: 72,
            prompt: 'What is the main point of the second paragraph?',
            options: {
              A: 'Human memory is fundamentally unreliable and therefore should be replaced by external storage systems.',
              B: 'Digital devices enable students to understand complex arguments more accurately than traditional learning methods do.',
              C: 'Technological assistance can sometimes compensate for the limitations of human memory without necessarily diminishing cognitive ability.',
              D: 'Recording information is more effective than remembering it because it allows people to concentrate on other tasks.',
            },
          },
          {
            number: 73,
            prompt:
              'Why does the writer mention the distinction between “how much” people remember and “what we consider worth remembering” in paragraph 3?',
            options: {
              A: 'To argue that selective memory is an undesirable consequence of technological dependence.',
              B: 'To suggest that digital technology affects the criteria people use when deciding what information deserves internal retention.',
              C: 'To demonstrate that people who use digital devices generally remember fewer details than those who do not.',
              D: 'To explain why externally stored information is normally less meaningful than information retained mentally.',
            },
          },
          {
            number: 74,
            prompt:
              'Which of the following is identified in the passage as a distinction between traditional external memory systems and digital ones?',
            options: {
              A: 'Traditional systems depend more on deliberate retrieval, whereas digital systems can actively influence what users notice and recall.',
              B: 'Traditional systems preserve information more accurately, whereas digital systems tend to distort it.',
              C: 'Traditional systems encourage memorisation, whereas digital systems completely eliminate the need for it.',
              D: 'Traditional systems are accessible only to specialists, whereas digital systems have made information universally available.',
            },
          },
          {
            number: 75,
            prompt:
              'Which of the following is NOT mentioned as a possible consequence of increasingly relying on digital memory systems?',
            options: {
              A: 'People may become more likely to remember where information can be obtained than the information itself.',
              B: "Algorithms may influence which past experiences are brought back to users' attention.",
              C: 'People may gradually lose the ability to distinguish between factual information and personal experience.',
              D: 'People may become less selective about which information they retain internally.',
            },
          },
          {
            number: 76,
            prompt: 'The discussion of the “Google effect” suggests that the writer regards it as ___________.',
            options: {
              A: 'a technologically intensified version of a tendency that has long existed in human cognition',
              B: 'proof that external sources of information are more reliable than individual memory',
              C: "an entirely unprecedented consequence of people's dependence on online information",
              D: 'evidence that digital technology has fundamentally impaired human memory',
            },
          },
          {
            number: 77,
            prompt:
              "What can be inferred from paragraph 5 about the writer's concern regarding algorithmic systems?",
            options: {
              A: 'Their influence may extend beyond helping people retrieve memories to shaping which memories receive attention in the first place.',
              B: 'Their principal danger lies in their tendency to replace human judgement with predetermined decisions.',
              C: 'Their predictive functions make digitally stored memories less accurate than naturally formed memories.',
              D: 'Their personalised recommendations prevent users from accessing information that algorithms consider irrelevant.',
            },
          },
          {
            number: 78,
            prompt: 'The word “intensification” in paragraph 4 is closest in meaning to ___________.',
            options: {
              A: 'a deliberate reduction in importance',
              B: 'a strengthening or increase in degree',
              C: 'a complete transformation into something different',
              D: 'a temporary interruption of an existing process',
            },
          },
          {
            number: 79,
            prompt: 'Which of the following can be inferred from the passage?',
            options: {
              A: 'Digital technology has fundamentally changed the way human beings construct memories.',
              B: 'The writer believes that retaining information internally is always more valuable than storing it externally.',
              C: 'People who frequently use digital memory systems are likely to possess more information but necessarily less knowledge.',
              D: 'The cognitive consequences of technology depend partly on whether external storage supplements or substitutes for understanding.',
            },
          },
          {
            number: 80,
            prompt: `Complete the summary of the passage by selecting the THREE answer choices that express the most important ideas in the passage.
Digital technology is reshaping the relationship between human memory and external information systems.
a. External technologies can reduce the burden of remembering and may free people to devote cognitive resources to higher-level activities.
b. Digital technology has made internal memory increasingly unnecessary because information can now be retrieved whenever it is needed.
c. The Google effect demonstrates that online information has made human memory substantially less reliable than traditional memory systems.
d. Algorithmic systems may influence which memories are retrieved and given attention, thereby complicating the distinction between remembering and being reminded.
e. Traditional external memory systems are fundamentally more beneficial because they require deliberate effort to access information.
f. The consequences of technological memory depend on whether it supports understanding or becomes a substitute for it.`,
            options: {
              A: 'b-d-f',
              B: 'a-b-d',
              C: 'a-b-f',
              D: 'a-d-f',
            },
          },
        ],
      },
    ],
  },
];
