import type { ExamSection } from '../../../types/exam.ts';

/**
 * Toàn văn 80 câu hỏi Đề thi thử HSG lớp 12 năm học 2025 – 2026
 * Sở GD & ĐT Bắc Ninh — Trường THPT Hoàng Quốc Việt
 * Giữ nguyên nội dung đề gốc từ file PDF giáo viên cung cấp.
 */
export const EXAM_01_SECTIONS: ExamSection[] = [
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
        title: 'Part 1: Interview with a young film director (Questions 1–8)',
        shortTitle: 'Part 1 (1–8)',
        instruction:
          'Listen to an interview with a young film director, Lauren, talking about her life and work and choose the correct answer to each of the questions.',
        questions: [
          {
            number: 1,
            prompt: 'Why was Lauren prompted by her teachers to pursue a film-making career?',
            options: {
              A: 'Because they found her early attempts highly original.',
              B: 'Because they were impressed by how motivated she was.',
              C: 'Because they appreciated her ability to work within a budget.',
              D: 'Because they believed that she had potential.',
            },
          },
          {
            number: 2,
            prompt: "What is Lauren's opinion of criticism towards film schools?",
            options: {
              A: "She agrees that it's less useful for certain types of work.",
              B: 'She defends the record of the one that she attended.',
              C: 'She believes that such critics would benefit from joining it.',
              D: "She regrets that it's the only option for poorer students.",
            },
          },
          {
            number: 3,
            prompt: "Why didn't Lauren shoot a full-length film sooner?",
            options: {
              A: "Because she couldn't find financial support for it.",
              B: 'Because she was previously unsuccessful with them.',
              C: "Because she didn't get any offers from studios.",
              D: 'Because she wanted to be sure of her ability first.',
            },
          },
          {
            number: 4,
            prompt: 'What does Lauren say about the characters in her films?',
            options: {
              A: 'She accepts that the men may be more interesting.',
              B: 'She sets out to make them as complicated as possible.',
              C: 'She tries to surprise her audience with them.',
              D: 'She likes them to fit into well-defined types.',
            },
          },
          {
            number: 5,
            prompt: 'What challenge did Lauren face when making the film Hidden Valley Dreams?',
            options: {
              A: 'Managing limited resources for a period film.',
              B: 'Balancing humor with a social theme.',
              C: 'Finding actors suitable for a 1940s setting.',
              D: 'Writing the storyline took months of effort.',
            },
          },
          {
            number: 6,
            prompt: 'How does Lauren feel now about the film Hidden Valley Dreams?',
            options: {
              A: "She wishes she'd spent more time on the plot.",
              B: "She's surprised that it's proved so popular.",
              C: 'She regrets the setting she chose for it.',
              D: 'She regards it as being far from perfect.',
            },
          },
          {
            number: 7,
            prompt: 'How does Lauren feel about giving talks at schools?',
            options: {
              A: 'worried that she may not command the respect of the students',
              B: 'unsure whether to reveal her humble background',
              C: 'slightly uncomfortable with the idea of being a role model',
              D: 'concerned that she might give the kids unrealistic ambitions',
            },
          },
          {
            number: 8,
            prompt: 'What does Lauren want young people to take away from her talks at high schools?',
            options: {
              A: 'That their aspirations are achievable with hard work.',
              B: 'That success in filmmaking requires a privileged background.',
              C: 'That role models in the industry are essential for success.',
              D: 'That filmmaking is a glamorous and effortless career.',
            },
          },
        ],
      },
      {
        id: 'l-part-2',
        title: 'Part 2: Discussion (Questions 9–16)',
        shortTitle: 'Part 2 (9–16)',
        instruction: 'Listen to a discussion and choose the correct answer to each of the questions.',
        questions: [
          {
            number: 9,
            prompt: 'What is the discussion mainly about?',
            options: {
              A: 'The evolution of human sleep patterns',
              B: 'Ways to improve sleep quality',
              C: 'The difference between animal groups and human tribes',
              D: 'The importance of being in a cooperative tribe or group',
            },
          },
          {
            number: 10,
            prompt: 'According to the discussion, how many (known) environmental causes are there for depression?',
            options: {
              A: 'two',
              B: 'seven',
              C: 'zero',
              D: 'nine',
            },
          },
          {
            number: 11,
            prompt: 'Which of these statements is not mentioned by the speakers?',
            options: {
              A: 'There are more biological than environmental factors causing depression.',
              B: 'Ancient humans were good at working together.',
              C: 'Modern humans seem to be separating from their tribes.',
              D: 'Loneliness is one of the most important causes of depression.',
            },
          },
          {
            number: 12,
            prompt: 'What distinguished our ancestors from other species in their environment?',
            options: {
              A: 'Advanced tool-making abilities',
              B: 'A natural resistance to mental health issues',
              C: 'Cooperative behavior within groups',
              D: 'Exceptional hunting techniques',
            },
          },
          {
            number: 13,
            prompt: 'In what way are modern humans attempting something unprecedented in human history?',
            options: {
              A: 'Embracing individualism as a survival strategy',
              B: 'Abandoning the concept of cooperative tribes',
              C: "Adapting to life away from the savanna's",
              D: 'Disrupting traditional sleep patterns',
            },
          },
          {
            number: 14,
            prompt: "How can scientists measure people's loneliness?",
            options: {
              A: 'By counting the number of close personal relationships',
              B: 'By counting the frequency of night-time micro-awakenings',
              C: 'By evaluating the levels of happiness',
              D: 'By counting how much time people spend alone',
            },
          },
          {
            number: 15,
            prompt: 'According to the speaker, what factor is most strongly linked to high levels of micro-awakenings?',
            options: {
              A: 'Experiencing prolonged loneliness',
              B: 'Living in crowded environments',
              C: 'Adopting unhealthy dietary habits',
              D: 'Suffering from physical injuries',
            },
          },
          {
            number: 16,
            prompt: 'Why does the speaker talk about the Hutterites?',
            options: {
              A: 'To explain why ancient humans felt lonely',
              B: 'To show how modern technology harms sleep quality',
              C: 'To show how being in a tribe improves sleep quality',
              D: 'To urge people to copy their social structure',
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
    shortLabel: 'Reading & Use of English (17–80)',
    questionCount: 64,
    startQuestion: 17,
    endQuestion: 80,
    groups: [
      {
        id: 'r-announcement',
        title: 'Announcement Cloze (Questions 17–22)',
        shortTitle: 'Thông báo (17–22)',
        instruction:
          'Read the following announcement and mark the letter A, B, C, or D on your answer sheet to indicate the correct option that best fits each of the numbered blanks from 17 to 22.',
        passageTitle: "Blueprints for Tomorrow's Metropolises",
        sourceNote: '(Adapted from ResearchGate)',
        passage: `CITIES IN TRANSITION
By 2035, urban areas will undergo transformations that redefine how we interact, work, and live. Forecasts show that cities will soon house nearly 70% of the global population, requiring visionary planning and environmentally sustainable innovations.

FUTURE FORECASTS:
• Self-driving vehicles will handle 40% of urban commuting
• 60% of urban power will be derived from green energy sources
• Citizen-led initiatives will guide urban design

TECH INTEGRATION: Urban residents will need much resilience and versatility to adapt to (17) ____________.

CITY DESIGN: Urban planners should (18) ____________ initiatives aimed at creating environmentally friendly, interconnected spaces.

BUILDING COMMUNITY: Leaders must (19) ____________ efforts to unite communities across demographic lines and encourage cooperative development.

SUSTAINABLE GROWTH: (20) ____________ relentless urban expansion, advanced technology is critical to achieving environmental balance.

HOLISTIC DESIGN: The success of urban environments relies heavily on (21) ____________ that addresses both technological advancements and social equity.

RESOURCEFUL SOLUTIONS: Addressing (22) ____________ in urban access is crucial for fostering inclusive growth and ensuring all residents have equal opportunities.`,
        questions: [
          {
            number: 17,
            prompt: 'Blank (17):',
            options: {
              A: 'surrounding, high-tech ever-evolving',
              B: 'high-tech, ever-evolving surroundings',
              C: 'ever-evolving, surroundings high-tech',
              D: 'ever-evolving, high-tech surroundings',
            },
          },
          {
            number: 18,
            prompt: 'Blank (18):',
            options: { A: 'see off', B: 'roll out', C: 'run over', D: 'get across' },
          },
          {
            number: 19,
            prompt: 'Blank (19):',
            options: { A: 'arbitrate', B: 'incentivize', C: 'spearhead', D: 'anchor' },
          },
          {
            number: 20,
            prompt: 'Blank (20):',
            options: {
              A: 'On the foundation of',
              B: 'Under the weight of',
              C: 'In view of',
              D: 'In response to',
            },
          },
          {
            number: 21,
            prompt: 'Blank (21):',
            options: { A: 'consonance', B: 'equilibrium', C: 'reconciliation', D: 'equalization' },
          },
          {
            number: 22,
            prompt: 'Blank (22):',
            options: { A: 'inconsistencies', B: 'shortcomings', C: 'inadequacies', D: 'inequities' },
          },
        ],
      },
      {
        id: 'r-advertisement',
        title: 'Advertisement Cloze (Questions 23–28)',
        shortTitle: 'Quảng cáo (23–28)',
        instruction:
          'Read the following advertisements and mark the letter A, B, C, or D on your answer sheet to indicate the correct option that best fits each of the numbered blanks from 23 to 28.',
        passageTitle: 'The future of work: Are You Ready?',
        sourceNote: '(Adapted from Career Insights Institute)',
        passage: `RETHINKING CAREER IN 2025
The landscape of work is shifting dramatically. We need (23) ____________ approach to talent development, as traditional training methods become obsolete. A recent workplace survey reveals:
• 85% of tomorrow's jobs don't exist today
• Digital nomads will comprise 40% of the workforce
• AI collaboration, not replacement, is key

THE NEW WORKFORCE:
In this data-driven era, professionals must (24) ____________ new technologies rather than resisting inevitable change.

MINDSET MATTERS:
Industry leaders should (25) ____________ innovation across departments, ensuring ideas flow freely between teams.
(26) ____________ rapid technological advancement, organizations have recognized that human skills are essential for effective collaboration and innovation.

WORKPLACE EVOLUTION:
The (27) ____________ between human expertise and artificial intelligence defines modern productivity. Companies must (28) ____________ complex problems through systematic analysis and creative thinking.`,
        questions: [
          {
            number: 23,
            prompt: 'Blank (23):',
            options: { A: 'others', B: 'another', C: 'the other', D: 'the others' },
          },
          {
            number: 24,
            prompt: 'Blank (24):',
            options: { A: 'turn out', B: 'warm to', C: 'lean on', D: 'see through' },
          },
          {
            number: 25,
            prompt: 'Blank (25):',
            options: { A: 'divert', B: 'project', C: 'circulate', D: 'allocate' },
          },
          {
            number: 26,
            prompt: 'Blank (26):',
            options: {
              A: 'In the area of',
              B: 'In the wake of',
              C: 'On the verge of',
              D: 'At the close of',
            },
          },
          {
            number: 27,
            prompt: 'Blank (27):',
            options: { A: 'synergy', B: 'mixture', C: 'coalition', D: 'alliance' },
          },
          {
            number: 28,
            prompt: 'Blank (28):',
            options: { A: 'untangle', B: 'decipher', C: 'disentangle', D: 'decode' },
          },
        ],
      },
      {
        id: 'r-cloze-language',
        title: 'Guided Cloze (Questions 29–36)',
        shortTitle: 'Đục lỗ từ (29–36)',
        instruction:
          'Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the correct word(s) for each of the numbered blanks from 29 to 36.',
        passage: `It is not easy to have a rational discussion with people about the nature of their language. They feel that the language belongs to them, and they are therefore entitled to hold (29) ____________ and dried opinions about it. And when opinions differ, emotions run high. Arguments can easily stem from minor points of usage as from major educational policies. In English, the origin of many popular misconceptions (30) ____________ in the work of the linguists of the eighteenth century who first attempted to codify the English grammar. Unfortunately, they worked on the (31) ____________ that English grammar is derived from Latin grammar and that the rules of the latter necessarily determine the former. It was this fundamental misunderstanding that resulted in the absurd but (32) ____________ 'never-end-a-sentence-with-a-preposition' type of rules that many people still cling to. These days, many people that the Internet is the source of much unforgivable distortion of English, and that the ease and speed of email communication (33) ____________ a lazy approach to writing. This is possibly a (34) ____________ view: perhaps we should be more broad-minded and view such changes as potential enrichment rather than corruption of the language. Perhaps those who argue it is only the latter are guilty of (35) ____________ -in-the-mud mentality which is often not confined to their own language. The American linguist Leonard Bloomfield tells the story of a doctor who was quite firm in his view that the American language Chippewa had only a few hundred words. When Bloomfield attempted to dispute the point, the doctor had no thoughts of (36) ____________. He simply turned away and refused to listen.`,
        questions: [
          { number: 29, prompt: 'Blank (29):', options: { A: 'hung', B: 'blow', C: 'high', D: 'cut' } },
          { number: 30, prompt: 'Blank (30):', options: { A: 'laid', B: 'lain', C: 'lies', D: 'lay' } },
          { number: 31, prompt: 'Blank (31):', options: { A: 'basis', B: 'stipulation', C: 'premise', D: 'law' } },
          {
            number: 32,
            prompt: 'Blank (32):',
            options: { A: 'time-defying', B: 'time-honored', C: 'time-consuming', D: 'time-worn' },
          },
          {
            number: 33,
            prompt: 'Blank (33):',
            options: { A: 'engenders', B: 'instigates', C: 'absconds', D: 'barters' },
          },
          {
            number: 34,
            prompt: 'Blank (34):',
            options: { A: 'short-cut', B: 'short-tempered', C: 'short-sighted', D: 'short-wave' },
          },
          { number: 35, prompt: 'Blank (35):', options: { A: 'glue', B: 'put', C: 'push', D: 'stick' } },
          {
            number: 36,
            prompt: 'Blank (36):',
            options: { A: 'backing down', B: 'providing against', C: 'rooting for', D: 'sticking around' },
          },
        ],
      },
      {
        id: 'r-cloze-clouds',
        title: 'Sentence & Clause Completion (Questions 37–43)',
        shortTitle: 'Đục lỗ câu (37–43)',
        instruction:
          'Read the following text and circle the letter A, B, C, or D to indicate the correct option that best fits each numbered blank from 37 to 43.',
        passageTitle: 'Cloud Formation and Classification',
        passage: `Clouds occur in a wide variety of forms because they are shaped by many processes (37) ____________. The basic requirements for cloud formation are moist air and a lifting process. When humid air is lifted by rising currents, the water vapor eventually reaches its dew point, the temperature at which it condenses into. From the ground, we see these tiny particles as a cloud. If the droplets continue to acquire moisture and grow large enough, they fall from the cloud as rain or snow.

Clouds are classified according to their form, shape, and altitude, and by whether or not they produce precipitation. Based on form and shape, the simplest distinction is between clouds that have a heaped or a layered look. Based on altitude, the most common clouds are grouped into four families: low clouds, middle clouds, high clouds and clouds exhibiting vertical development. Low, middle, and high clouds are produced by gentle uplift of air over broad areas. (38) ____________

Among the first scientists to identify the importance of clouds in meteorology was British naturalist Luck Howard, who was also the fust to devise a system for grouping clouds. Howard classified clouds by their appearance - heaped or layered - and named the three principal categories of clouds cumulus, stratus, and cirrus. He also described several intermediate and compound modifications (39) ____________. Developed in 1803, the essentials of Howard's classification scheme are still in use today. Contemporary weather forecasters continue to divide clouds into two main groups: heaped clouds, resulting from rising unstable air currents; and layered clouds, resulting from stable air currents.

Most heaped clouds are cumulus: puffy white clouds capped with a cauliflower-like dome created by convection, the transfer of heat by moving air. Cumulus clouds form at low or middle altitudes, (40) ____________. Low-level cumulus clouds are detached from one another and generally have well-defined bases. Their outlines are sharp, and they often develop vertically in the form of rising puffs, mounds, domes, or towers. The sunlit parts are brilliant white; the base is relatively dark and roughly horizontal. Cumulus clouds are commonly known as fair-weather clouds because they usually do not produce precipitation. (41) ____________.

Stratus, or layered, clouds appear as large sheets, or strata, with minimal vertical and extended horizontal dimensions. The air around them is stable, with little or no convection present. (42) ____________. Stratus clouds have a relatively low base. They can be a uniform gray sheet, or a layer of patchy, shapeless, low gray clouds. The layer may be thin enough for the sun to shine through, but stratus clouds may also carry drizzle or snow, (43) ____________.`,
        questions: [
          {
            number: 37,
            prompt: 'Blank (37):',
            options: {
              A: 'operating in the atmosphere',
              B: 'operate in the atmosphere',
              C: 'operated in the atmosphere',
              D: 'to operate in the atmosphere',
            },
          },
          {
            number: 38,
            prompt: 'Blank (38):',
            options: {
              A: 'Generally, those with vertical development are associated with more vigorous uplift in addition to covering smaller areas.',
              B: 'In contrast, those with vertical development generally covering smaller areas associated with much more vigorous uplift.',
              C: 'Moreover, those with vertical development are associated with much more vigorous uplift and generally cover smaller areas.',
              D: 'In contrast, those with vertical development generally cover smaller areas and are associated with much more vigorous uplift.',
            },
          },
          {
            number: 39,
            prompt: 'Blank (39):',
            options: {
              A: 'in order to accommodate the transitions occurred between the forms',
              B: 'in order for the transitions to occur between the forms',
              C: 'in order to accommodate the transitions occur between the forms',
              D: 'in order to accommodate the transitions occurring between the forms',
            },
          },
          {
            number: 40,
            prompt: 'Blank (40):',
            options: {
              A: 'with bases ranged from 1,000 to 10,000 feet (303 to 3,033 meters) on the earth',
              B: 'with bases ranging from 1,000 to 10,000 feet (303 to 3,033 meters) above the earth',
              C: 'and bases are ranged from 1,000 to 10,000 feet (303 to 3,033 meters) above the earth',
              D: 'and bases range from 1,000 to 10,000 feet (303 to 3,033 meters) on the earth',
            },
          },
          {
            number: 41,
            prompt: 'Blank (41):',
            options: {
              A: 'A different type, cumulonimbus, is known for reaching impressive heights and having dense, icy tops that lead to heavy rainfall, hail, and thunderstorms.',
              B: 'Despite being a variation, cumulonimbus clouds can soar to significant heights and feature dense, glaciated tops capable of producing heavy rain, hail, or thunderstorms.',
              C: 'However, a variation known as cumulonimbus can reach great heights and have dense, glaciated tops that cause heavy rain, hail, or thunderstorms.',
              D: 'Cumulonimbus, a distinct variation, often forms at towering heights and exhibits dense, frozen tops, resulting in severe weather events such as rain, hail, or thunderstorms.',
            },
          },
          {
            number: 42,
            prompt: 'Blank (42):',
            options: {
              A: 'Stratus clouds which spread laterally forming layers sometimes cover the entire sky, to the horizon and beyond, like a formless blanket',
              B: 'Stratus clouds spreading laterally to form layers sometimes cover the entire sky, to the horizon and beyond, like a formless blanket',
              C: 'Stratus clouds spread laterally to forming layers that sometimes cover the entire sky, to the horizon and beyond, like a formless blanket',
              D: 'Stratus clouds spread laterally to form layers that sometimes cover the entire sky, to the horizon and beyond, like a formless blanket',
            },
          },
          {
            number: 43,
            prompt: 'Blank (43):',
            options: {
              A: 'in which case they are called nimbostratus',
              B: 'at which case they are called nimbostratus',
              C: 'at which case it is called nimbostratus',
              D: 'in which case it is called nimbostratus',
            },
          },
        ],
      },
      {
        id: 'r-arrangement',
        title: 'Utterance & Paragraph Arrangement (Questions 44–51)',
        shortTitle: 'Sắp xếp (44–51)',
        instruction:
          'Mark the letter A, B, C, or D on your answer sheet to indicate the best arrangement of utterances to make a meaningful exchange from 44 to 51.',
        questions: [
          {
            number: 44,
            prompt: `Dear Sam,
a. I'll be joining the tournament and thought it'd be fun if you participate too.
b. Make sure to bring your best sneakers and your game face on.
c. I wanted to let you know about the upcoming basketball tournament in our town next Saturday.
d. It starts at 10AM, so we need to arrive a little earlier to warm up.
e. The tournament will be a great opportunity to improve our skills and have some fun
f. Also, it'll be a chance to meet other players and build connections in the community. Best regard,
Alex`,
            options: { A: 'a-c-b-d-f-e', B: 'd-b-a-e-c-f', C: 'b-d-a-c-e-f', D: 'c-a-e-f-d-b' },
          },
          {
            number: 45,
            prompt: `a. Yeah. I've got no problem with that. It sounds good, actually. The last place I worked for was quite demanding too. We had to make sure we gave a really high level of service.
b. That's fine. I'm very used to working in that kind of environment.
c. That's good to hear because that will be equally important at Milo's. I know they want people who have an eye for detail.
d. OK. Now, they do have some quite specific requirements for the kind of person they're looking for. Milo's a young, dynamic company and they're really keen on creating a strong team. It's really important that you can fit in and get on well with everyone.
e. Perfect. So the only other thing that's required is good communication skills, so you'll need to have a certificate in English.`,
            options: { A: 'a-e-d-b-c', B: 'd-a-c-b-e', C: 'e-a-c-b-d', D: 'c-a-b-e-d' },
          },
          {
            number: 46,
            prompt: `Dear Jane,
a. What worked for me was setting up regular check-ins and making sure we were all on the same page about goals and expectations.
b. I heard that you are having some problems communicating with other team members at the company.
c. I think this method can also do wonders for you, and I highly recommend that you give it a try.
d. I am writing to tell you that I completely understand what you are going through and I hope I can help you with my advice.
e. I faced a similar situation a while ago where my team and I struggled to effectively communicate, causing misunderstandings and delays.
f. Please feel free to reach out if you have any questions or need further guidance.
g. If you're open to it, I'd be happy to help you implement this strategy within your team.
h. It can make a big difference in improving communication and ensuring everyone is aligned. Best wishes,
Trang`,
            options: {
              A: 'b-c-d-a-e-h-g-f',
              B: 'b-c-e-d-a-h-g-f',
              C: 'b-d-e-a-c-g-h-f',
              D: 'b-a-d-c-e-g-h-f',
            },
          },
          {
            number: 47,
            prompt: `a. Vegetarians brought up using Western cooking methods should, therefore, either change their cooking style or else adopt a non vegetarian diet.
b. There are some disadvantages to take into consideration before becoming a vegetarian.
c. Consequently, they will feel lethargic and unable to do anything energetic.
d. In conclusion, although healthy, a vegetarian diet is not for everyone and it requires care in the choice of foods and preparation of meals.
e. In addition, food which is eaten raw, steamed or stir-fried retains more vitamins and minerals than that which is boiled in water or deep-fried.
f. Thus, culinary traditions such as those in Vietnam are the most advisable ones to follow in preparing vegetarian meals.
g. Perhaps the principal one is that if a vegetarian's daily meals are not properly balanced, he or she might suffer from a lack of calories to meet his or her energy needs.`,
            options: {
              A: 'g-c-a-e-f-b-d',
              B: 'b-g-c-e-f-a-d',
              C: 'b-a-c-g-f-e-d',
              D: 'b-g-e-c-f-a-d',
            },
          },
          {
            number: 48,
            prompt: `a. Governments must act to protect vulnerable communities and address these omnipresent issues through sustainable policies.
b. However, globalization has also exacerbated disparities, such as the wealth gap and cultural homogenization.
c. Moreover, cultural exchange has flourished, allowing traditions, art, and cuisines to transcend borders.
d. On the economic front, globalization has stimulated international trade and investment, paving the way for unprecedented growth opportunities.
e. Ultimately, while globalization presents vast opportunities, its success hinges on managing its complexities with fairness and sustainability.
f. For instance, Vietnamese pho has become a global culinary favorite, while international festivals are now celebrated locally.
g. Over the past few decades, globalization has profoundly influenced nations, reshaping economies, societies, and cultures worldwide.
h. Education has also been transformed, as students increasingly access international programs and global learning resources.
i. This juxtaposition of benefits and challenges highlights the need for careful management of globalization's effects.`,
            options: {
              A: 'g-a-d-c-f-d-b-i-e',
              B: 'g-d-c-f-h-b-i-a-e',
              C: 'g-d-f-c-h-i-b-a-e',
              D: 'g-f-c-h-i-b-d-a-e',
            },
          },
          {
            number: 49,
            prompt: `a. That sounds lovely! Do you also have any tradition at home?
b. How does your family usually spend weekends together?
c. Yes, every Sunday, we cook a big family dinner together, and everyone helps out.
d. That's such a nice way to bond! I'll suggest it to my family.
e. You definitely should! It's surprising how much closer it brings everyone together.
f. We often go for walks in the parks and have a picnic if the weather is nice.`,
            options: { A: 'c-a-f-b-e-d', B: 'f-a-c-b-e-d', C: 'a-f-b-c-d-e', D: 'b-f-a-c-d-e' },
          },
          {
            number: 50,
            prompt: `a. I track my expenses using an app, so I know where my money goes.
b. How do you usually manage your budget?
c. What's the hardest thing about saving money?
d. I try to set clear goals for my savings, and I remind myself of them whenever I'm tempted to overspend.
e. Resisting the temptation to buy unnecessary things, especially online.
f. That must be challenging. Do you have any tips to stay disciplined?`,
            options: { A: 'b-a-c-f-e-d', B: 'f-e-c-d-b-a', C: 'b-a-c-e-f-d', D: 'c-a-b-f-e-d' },
          },
          {
            number: 51,
            prompt: `a. Social media has transformed the way people interact, allowing instant communication and the sharing of information on a global scale.
b. However, the rise of social media has also led to issues such as misinformation, cyberbullying, and the erosion of privacy.
c. One significant advantage of social media is its ability to amplify voices, enabling marginalized communities to advocate for their rights and connect with allies worldwide.
d. Moreover, businesses have leveraged social media platforms to engage directly with consumers, build brand loyalty, and promote their products more effectively.
e. Despite its benefits, over-reliance on social media has raised concerns about mental health, with studies linking excessive usage to anxiety, depression, and loneliness.
f. Another critical aspect of social media is its role in disseminating news, where platforms serve as primary sources of information for many users, particularly younger generations.
g. To fully harness the potential of social media, it is essential to address its negative impacts through stricter regulations, improved digital literacy, and ethical practices.
h. Ultimately, while social media has revolutionized communication and connectivity, its influence must be managed responsibly to ensure a balanced and positive impact on society.`,
            options: {
              A: 'a-c-f-d-b-e-g-h',
              B: 'a-f-d-c-b-e-g-h',
              C: 'a-c-d-f-e-b-g-h',
              D: 'a-d-c-f-e-g-h',
            },
          },
        ],
      },
      {
        id: 'r-passage-1',
        title: 'Reading Passage 1 (Questions 52–60)',
        shortTitle: 'Bài đọc 1 (52–60)',
        instruction:
          'Read the following passage and mark the letter A, B, C or D on your answer sheet to indicate the best answer to each of the following questions from 52 to 60.',
        passageTitle: 'Celebrity Couples & Marital Challenges',
        passage: `In today's society, many people look up to celebrity couples whose relationships seem perfect and full of romance. [I] These couples often become the subject of admiration and envy, with fans believing their love stories are the ideal to aspire to. [II] Whether it's actors in the entertainment industry or popular influencers on social media, these relationships are often **put on a pedestal**. [III] However, behind the spotlight, what we see is only a glimpse of their lives, and many of these relationships face the same struggles that any couple might experience. [IV]

Marriage, like any other relationship, comes with its own set of challenges. The pressures of fame, personal differences, and unrealistic expectations can all take a toll. Communication issues, financial strain, and the balancing act between career and family can also contribute to marital problems. In many cases, these challenges are not addressed in time, leading to growing frustration and emotional distance. When both partners fail to nurture their relationship, what once seemed like an unbreakable bond can slowly unravel.

The consequences of unresolved issues in marriage can be severe. Divorce, once considered taboo, has now become a more common outcome for couples who cannot reconcile their differences. Take Song Hye Kyo and Song Joong Ki, for example: their divorce shocked fans, demonstrating how even the most admired relationships can face the reality of **separation**. Similarly, influencers Xoài Non and Xemesis have also faced their own challenges, showing that social media's portrayal of a perfect relationship is often far from the truth. Divorce can leave lasting emotional scars and impact children, family dynamics, and even careers.

To avoid the pitfalls of divorce, it is crucial for couples to focus on maintaining open communication, mutual respect, and understanding. __Marriage requires constant effort, and it's essential to prioritize each other's emotional and mental well-being.__ Seeking professional counseling when necessary, setting aside quality time together, and keeping realistic expectations can help build a strong foundation. Remember, a successful marriage is not about perfection but about growing together and overcoming challenges as a team.`,
        questions: [
          {
            number: 52,
            prompt:
              'Where in paragraph 1 does the following sentence best fit?\n"The reality is that even those who appear to have the perfect partnership often face challenges that can test their bond."',
            options: { A: '[I]', B: '[II]', C: '[III]', D: '[IV]' },
          },
          {
            number: 53,
            prompt: 'The phrase "put on a pedestal" in paragraph 1 could be best replaced by ____________.',
            options: { A: 'admired', B: 'neglected', C: 'offended', D: 'disturbed' },
          },
          {
            number: 54,
            prompt: 'According to paragraph 2, which of the following is not mentioned as a marital problem?',
            options: {
              A: 'work-life balance',
              B: 'communication problems',
              C: 'personal health issues',
              D: 'money-related stress',
            },
          },
          {
            number: 55,
            prompt: 'Which of the following best summarizes paragraph 3?',
            options: {
              A: 'Divorce, once considered taboo, has become a more common outcome for couples who cannot resolve their differences.',
              B: 'Influencers and celebrities, like everyone else, face relationship challenges that can lead to separation, showing their public personas mask private struggle.',
              C: 'Social media often presents an idealized version of relationships, causing people to believe in unrealistic portrayals of love.',
              D: 'The effects of unresolved issues in marriage can lead to serious consequences, including emotional distress and impact on family life.',
            },
          },
          {
            number: 56,
            prompt: 'The word "separation" in paragraph 3 is OPPOSITE in meaning to ____________.',
            options: { A: 'division', B: 'union', C: 'segregation', D: 'disconnection' },
          },
          {
            number: 57,
            prompt: 'Which of the following is TRUE according to the passage?',
            options: {
              A: "Celebrity couples' relationships are always perfect and free from any challenges.",
              B: 'Celebrity couples experience fewer problems than ordinary couples because of their fame.',
              C: 'The pressures of fame and unrealistic expectations have no effect on celebrity couples.',
              D: 'Even celebrity couples can face the struggles and challenges that ordinary couples experience.',
            },
          },
          {
            number: 58,
            prompt: 'Which of the following best paraphrases the underlined sentence in paragraph 4?',
            options: {
              A: "Marriage demands ongoing effort, and it is crucial to give priority to each other's emotional and mental well-being.",
              B: "Marriage requires continuous effort, and it is normal to take each other's emotional and mental well-being for granted.",
              C: "Marriage implies ongoing effort, and it is straightforward to give priority to each other's emotional and mental well-being.",
              D: "Marriage commands ongoing effort, and it is important to express a strong preference for each other's emotional and mental well-being.",
            },
          },
          {
            number: 59,
            prompt: 'Which of the following can be inferred from the passage?',
            options: {
              A: 'Mutual understanding is more important than communication in maintaining a successful marriage.',
              B: 'Spending as much time as possible together and having high expectations will strengthen a marriage.',
              C: 'Marriage counseling is rarely necessary for celebrity couples as their fame provides enough support.',
              D: 'Successful marriages are about mutual growth and working together to overcome difficulties.',
            },
          },
          {
            number: 60,
            prompt: 'Which of the following best summarises the passage?',
            options: {
              A: "Celebrity couples are often admired for their seemingly perfect relationships, but they, like anyone else, face personal struggles and challenges that are often hidden behind the public's idealized image of them.",
              B: 'Celebrity couples often appear perfect, but like any relationship, they face challenges, and successful marriages require effort, communication, and mutual respect to overcome struggles and grow together as a team.',
              C: 'Divorce among celebrity couples can have severe consequences, including emotional scars, disruption of family dynamics, and potential damage to careers, showing that even public figures are affected.',
              D: 'Divorce, often seen as a last resort, becomes a reality for some celebrity couples when unresolved issues and emotional distance make it impossible to reconcile, despite efforts to maintain the relationship.',
            },
          },
        ],
      },
      {
        id: 'r-passage-2',
        title: 'Reading Passage 2 (Questions 61–70)',
        shortTitle: 'Bài đọc 2 (61–70)',
        instruction:
          'Read the following text and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 61 to 70.',
        passageTitle: 'Psychological Reactance',
        passage: `We've all been there before: you were planning to wash dishes but your mother suddenly demands you to do so before you can actually do it, and then you do not want to anymore. This is a classic example of psychological reactance.

[I] Psychological reactance is our automatic negative reaction to being told what to do. Almost everyone has this negative mental reflex. It kicks in whenever we sense that our autonomy – the ability to make our own decisions – is being threatened. [II] It's why you **bristle** when your manager asks you to do a task, even though when you think logically, you know that the task is critical. [III] This mental reaction isn't necessarily bad. After all, if people are too **compliant** all the time, they're vulnerable to being controlled and exploited by others. [IV] But psychological reactance can, at times, prevent us from doing things that we should do, sometimes even things we want to do. Most alarmingly, it can make us prevent our own progress.

How does that happen? That impulsive reaction of "Don't tell me what to do!" can occur even when it's you telling yourself what to do. This is common when you're trying to make commitments and follow through on them by building a schedule. You may have scheduled time for something like working out or doing homework. But when it comes time to perform those tasks as planned, you might feel a bit of reactance. The main reason for **this** is that, at that moment, it doesn't feel like you're deciding what to do. Rather, it's you in the past giving orders to your present self. And in the long run, this can **put a dent on** your productivity and drive for success.

Fortunately, now that you understand the theory of psychological reactance, you can lessen its power. Instead of giving up on commitments because of a irrational feeling, you can change your perspective on the situation. Instead of thinking you "have to" do something, tell yourself you "get to" or even "deserve to" do it. By changing the dialogue, you empower yourself: you're not being told what to do, but you're choosing to make time for something that matters to you. __Combating psychological reactance takes practice, but it's worth learning how to deal with this uncomfortable feeling that all too often leads us off track.__`,
        questions: [
          {
            number: 61,
            prompt: 'Which best serves as the title for this passage?',
            options: {
              A: 'Rethinking Automatic Reactions Can Help Maintain Productivity',
              B: 'The Mental Reflex Stopping You From Getting Things Done',
              C: 'Why Are We Annoyed When People Threaten Our Self-Control?',
              D: 'Making Use Of Psychological Reactance To Achieve Success',
            },
          },
          {
            number: 62,
            prompt: 'The word "bristle" in paragraph 2 is closest in meaning to ____________.',
            options: { A: 'get angry', B: 'feel worried', C: 'become depressed', D: 'be fearful' },
          },
          {
            number: 63,
            prompt: 'What do we learn about psychological reactance?',
            options: {
              A: 'It is a negative mental reflex that develops in some people.',
              B: 'It takes effect whenever we are making our own decisions.',
              C: 'It can push us to do things that we really do not want to do.',
              D: 'It might actually prove to be useful to people in many cases.',
            },
          },
          {
            number: 64,
            prompt: 'The word "This" in paragraph 3 refers to ____________.',
            options: {
              A: 'feeling reactance',
              B: 'making commitments',
              C: 'building a schedule',
              D: 'performing tasks',
            },
          },
          {
            number: 65,
            prompt: 'The phrase "put a dent on" in paragraph 3 can be best replaced by ____________.',
            options: { A: 'disdain', B: 'invigorate', C: 'defy', D: 'thwart' },
          },
          {
            number: 66,
            prompt: 'Which of the following is NOT mentioned to the passage?',
            options: {
              A: 'You need to spend a lot of effort to learn how to handle psychological reactance.',
              B: 'Knowledge of how psychological reactance works can help you reduce its effects.',
              C: 'Psychological reactance mostly happens when older people order us to do things',
              D: 'Planning tasks in advance may make you feel like being controlled in the future.',
            },
          },
          {
            number: 67,
            prompt: 'Which of the following can most likely be inferred from the passage?',
            options: {
              A: 'Our sense of autonomy can have an impact on our motivation to do things.',
              B: 'Psychological reactance is most severe in people with weak logical thinking.',
              C: 'Scheduling our tasks is an ineffective technique that should be replaced.',
              D: 'One way to reduce reactance is to ask why you have to do something.',
            },
          },
          {
            number: 68,
            prompt: 'Which of the following best paraphrases the underlined sentence in the final paragraph?',
            options: {
              A: 'Conquering emotional resistance demands persistence, but understanding it is unnecessary for personal growth.',
              B: 'Overcoming the tendency to resist control requires effort, but mastering it helps avoid distractions caused by this unpleasant reaction.',
              C: 'Fighting against psychological challenges is easy, though dealing with discomfort can derail us.',
              D: 'Addressing psychological barriers may be tough, but ignoring them prevents one from staying focused.',
            },
          },
          {
            number: 69,
            prompt: 'The word "compliant" in paragraph 2 is OPPOSITE in meaning to ____________.',
            options: { A: 'placid', B: 'enigmatic', C: 'defiant', D: 'pliable' },
          },
          {
            number: 70,
            prompt:
              'Where in paragraph 2 does the following sentence best fit?\n"It often stems from a fear of losing control, making individuals feel the need to assert their independence."',
            options: { A: '[I]', B: '[II]', C: '[IV]', D: '[III]' },
          },
        ],
      },
      {
        id: 'r-passage-3',
        title: 'Reading Passage 3 (Questions 71–80)',
        shortTitle: 'Bài đọc 3 (71–80)',
        instruction:
          'Read the following text and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 71 to 80.',
        passageTitle: 'Belgian Wedding Traditions',
        passage: `[I] Belgium features a fascinating mix of ancient traditions and contemporary legislation, showcasing the country's rich history. [II] In Belgium, the families of the bride and groom each **pitch in** by providing a sheet of paper for the wedding invitations, in line with a long-standing tradition. [III] The wedding invitations symbolize the new partnership and the merging of the two families. [IV]

In an old Belgian tradition meant to bring the two families closer together, the bride would pause halfway down the aisle to give her mother a solitary flower. They hold each other's arms. The newlyweds then make their way to the groom's mother-in-law during the recessional, where the bride presents her with a solitary flower as a token of her affection. As a sign of the bride's acceptance of her new mother, **they** embrace.

Carrying a uniquely **embroidered** handkerchief bearing the bride's name is one of the most significant and long-standing customs of the Belgian wedding. This handkerchief will be framed and displayed in a special spot after the wedding. Before each subsequent female member of the bride's family is married, the handkerchief is taken out of its frame, embroidered with the name of the new bride, and then passed down through the generations. A bridal handkerchief is a treasured memento that is passed down through the generations.

There are two big chairs placed near the altar where the bride and groom sit during the wedding mass, representing their throne as king and queen for the day and the location. As the ceremony comes to a close, the groom places the wedding ring on the third finger of the bride's left hand. Because it is a circle, the ring represents love that knows no bounds, and the third finger of the left hand represents love because it is thought to hold the vein that goes to the heart. Soon after the wedding, the newlyweds kiss for the first time as husband and wife. Because each partner takes a breath of their new spouse's spirit, the kiss is a metaphor for the couple's spiritual union.

Traditionally, as the bride and husband leave the church, the bridesmaids gather a handful of pennies and then **scatter** them among the less fortunate outside. The happy couple might increase their chances of financial success by donating to charity.

A honeymoon is for the newlyweds after the wedding. Honey wine, or mead, was traditionally drunk during the 28-day honeymoon, which corresponds to one lunar cycle, in ancient times. __The purpose of this was to prevent the bride's relatives from attempting to reclaim their daughter from her husband.__`,
        questions: [
          {
            number: 71,
            prompt:
              'Where in paragraph 1 does the following sentence best fit?\n"Marriages in Belgium can take place as either civil or religious ceremonies"',
            options: { A: '[III]', B: '[II]', C: '[I]', D: '[IV]' },
          },
          {
            number: 72,
            prompt: 'The phrase "pitch in" in paragraph 1 could be best replaced by ____________.',
            options: { A: 'help out', B: 'zone out', C: 'cave in', D: 'act up' },
          },
          {
            number: 73,
            prompt: 'The word "they" in paragraph 2 refers to ____________.',
            options: {
              A: 'The bride and her mother',
              B: 'Two families',
              C: 'The bride and her mother-in-law',
              D: 'The newlyweds',
            },
          },
          {
            number: 74,
            prompt: 'The word "embroidered" in paragraph 3 is CLOSEST in meaning to ____________.',
            options: { A: 'adorned', B: 'carved', C: 'stitched', D: 'engraved' },
          },
          {
            number: 75,
            prompt: 'Which of the following best summarises paragraph 3?',
            options: {
              A: 'The bridal handkerchief is an important family heirloom in Belgian weddings, symbolizing a tradition of passing down names through generations.',
              B: 'The handkerchief is often used by bridesmaids during the wedding ceremony for practical purposes.',
              C: 'The tradition of using a handkerchief in Belgian weddings is a recent development without much historical significance.',
              D: 'The bridal handkerchief is a simple accessory that serves no particular purpose during the wedding.',
            },
          },
          {
            number: 76,
            prompt: 'The word "scatter" in paragraph 5 is OPPOSITE in meaning to ____________.',
            options: { A: 'vegetate', B: 'congregate', C: 'dissipate', D: 'diffuse' },
          },
          {
            number: 77,
            prompt: 'According to the paragraph, what is TRUE about the wedding ring?',
            options: {
              A: 'At the start of the ceremony, the groom puts on the ring that belonged to his partner.',
              B: "The bride's right hand has it adorned on the third finger.",
              C: "The couple's limitless love is symbolized by the ring.",
              D: "Both their nation's queen and king present the ring to them.",
            },
          },
          {
            number: 78,
            prompt: 'Which of the following best paraphrases the underlined sentence in paragraph 6?',
            options: {
              A: 'The elaborate traditions associated with traditional Belgian marriages make this event captivating.',
              B: "The objective was to deter the bride's family from seeking to retrieve their daughter from her spouse.",
              C: 'It illustrates the distinction between contemporary and traditional wedding ceremonies in Belgium.',
              D: 'Celebrating the rich history of traditional Belgian weddings and the customs that have developed around them.',
            },
          },
          {
            number: 79,
            prompt: 'Which of the following can be inferred from the passage?',
            options: {
              A: "The honeymoon in Belgium is primarily meant to strengthen the couple's financial standing.",
              B: "The tradition of the bridal handkerchief symbolizes a connection between generations of women in the bride's family.",
              C: 'The wedding ceremony in Belgium always involves only religious rites, never civil ones.',
              D: 'Belgian weddings are centered around religious traditions with little emphasis on family customs.',
            },
          },
          {
            number: 80,
            prompt: 'Which of the following best summarises the passage?',
            options: {
              A: 'Weddings in Belgium are solely religious ceremonies that do not involve civil aspects or family traditions.',
              B: "Belgian weddings are primarily focused on the couple's love, with little emphasis on family or tradition.",
              C: 'The passage describes various traditions and customs associated with Belgian weddings, highlighting the importance of family, symbols of love, and a mix of civil and religious ceremonies.',
              D: "The passage mainly discusses the history of Belgium's legislation regarding marriage and its impact on modern weddings.",
            },
          },
        ],
      },
    ],
  },
];
