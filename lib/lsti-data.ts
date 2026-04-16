// 测试题目数据
export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    scores: {
      L?: number;
      R?: number;
      A?: number;
      D?: number;
      W?: number;
      S?: number;
      T?: number;
      P?: number;
    };
  }[];
}

export const questions: Question[] = [
  {
    id: 1,
    text: `老师问"恶法亦法吗"，你：`,
    options: [
      { text: `立刻进入自然法vs实证法的哲学对决，顺手引用三位德国法学家的原话，附带出版年份`, scores: { L: 1, A: 1 } },
      { text: `"看实务怎么判呗，理论又不能当饭吃"——说完继续刷手机`, scores: { R: 1, S: 1 } },
      { text: `飞速记下："这道题期末可能会考，先背住再说"`, scores: { D: 1, W: 1 } },
    ],
  },
  {
    id: 2,
    text: `朋友欠你3000块不还，你第一反应：`,
    options: [
      { text: `打开民法典，检索合同编第579条、担保制度司法解释，顺便算一下逾期利息`, scores: { L: 1, W: 1 } },
      { text: `怎么协商最快拿到钱——实在不行请他吃顿饭，让他不好意思不还`, scores: { R: 1, S: 1 } },
      { text: `直接找模板写起诉状，3000块也要立案，"为法治社会添砖加瓦"`, scores: { A: 1, T: 1 } },
    ],
  },
  {
    id: 3,
    text: `讨论热点案件，你更在意：`,
    options: [
      { text: `逻辑自洽、法理闭环——结论对不对不重要，推理过程必须无懈可击`, scores: { L: 1, T: 1 } },
      { text: `社会效果、当事人利益——老百姓觉得公平，才是真公平`, scores: { R: 1, P: 1 } },
    ],
  },
  {
    id: 4,
    text: `课堂被点名回答，你习惯：`,
    options: [
      { text: `直接输出观点，敢和老师对线，下课还要追出去继续聊`, scores: { A: 1, T: 1 } },
      { text: `谨慎组织语言，求稳不出错，每句话前面加"我个人认为""不一定对"`, scores: { D: 1, W: 1 } },
      { text: `假装断网/麦克风坏了/没听到——能混就混，不主动不拒绝`, scores: { S: 1, P: 1 } },
    ],
  },
  {
    id: 5,
    text: `模拟法庭选角色：`,
    options: [
      { text: `原告/公诉人，主打进攻，开庭陈词写三页，恨不得把对方律师说哭`, scores: { A: 1, T: 1 } },
      { text: `被告/辩护人，主打防御——"你举证啊？你这证据不行啊？这跟我当事人有什么关系？"`, scores: { D: 1, S: 1 } },
    ],
  },
  {
    id: 6,
    text: `小组作业出现分歧：`,
    options: [
      { text: `当场开辩，逐条反驳队友，直到对方沉默或退群`, scores: { A: 1, T: 1 } },
      { text: `嘴上"嗯嗯你说得对"，心里"行吧挂了算你的"，然后默默摆烂`, scores: { S: 1, P: 1 } },
    ],
  },
  {
    id: 7,
    text: `写论文/法律意见书：`,
    options: [
      { text: `越写越上头，脚注比正文长，参考文献格式不对会失眠`, scores: { L: 1, W: 1, T: 1 } },
      { text: `能短则短，凑够字数就行——查重过了就是胜利`, scores: { S: 1, P: 1 } },
      { text: `拖到最后一天极限赶工，凌晨三点开始写，早上八点交`, scores: { R: 1, P: 1 } },
    ],
  },
  {
    id: 8,
    text: `整理笔记：`,
    options: [
      { text: `体系化排版，颜色分类标注，逻辑清晰到可以出版`, scores: { W: 1, T: 1 } },
      { text: `潦草记一遍，看懂拉倒——笔记而已，又不是出书`, scores: { S: 1, P: 1 } },
    ],
  },
  {
    id: 9,
    text: `面对法条背诵：`,
    options: [
      { text: `主动梳理框架，反复默写，自己编口诀，睡前背、梦里背`, scores: { W: 1, T: 1 } },
      { text: `考前突击，背了就忘——赌它考到我记得的那几条`, scores: { S: 1, P: 1 } },
    ],
  },
  {
    id: 10,
    text: `别人观点有逻辑漏洞：`,
    options: [
      { text: `忍不住当场指出，放下手里的饭开始普法`, scores: { A: 1, T: 1 } },
      { text: `心里懂但懒得说，默默给对方的智商打个分，然后拉黑`, scores: { S: 1, P: 1 } },
    ],
  },
  {
    id: 11,
    text: `复习时遇到争议观点：`,
    options: [
      { text: `必须查明白，翻三本教材、两篇论文、一个知乎回答，不搞懂不睡觉`, scores: { L: 1, W: 1, T: 1 } },
      { text: `大概知道就行，不钻牛角尖——"这玩意儿肯定不会考"`, scores: { R: 1, S: 1, P: 1 } },
    ],
  },
  {
    id: 12,
    text: `考试写错一个小细节：`,
    options: [
      { text: `难受一整天，反复回想，梦里都在改答案`, scores: { T: 1, W: 1 } },
      { text: `考完就忘，下一门更重要——反正也改不了了`, scores: { P: 1, S: 1 } },
    ],
  },
  {
    id: 13,
    text: `看到离谱热搜判决：`,
    options: [
      { text: `长篇大论法理分析，从逻辑到法条到社会影响，评论区舌战群儒`, scores: { L: 1, A: 1, W: 1 } },
      { text: `吐槽两句"什么玩意儿"，该干嘛干嘛，划走`, scores: { R: 1, S: 1, P: 1 } },
    ],
  },
  {
    id: 14,
    text: `准备法考：`,
    options: [
      { text: `制定严格计划，精确到每小时，严格执行，发朋友圈立flag`, scores: { W: 1, T: 1 } },
      { text: `随缘刷题，过不过听天由命——"反正通过率也就那样"`, scores: { S: 1, P: 1 } },
    ],
  },
  {
    id: 15,
    text: `帮人咨询法律问题：`,
    options: [
      { text: `严谨分析风险，滴水不漏，先说十个免责声明再开口`, scores: { L: 1, D: 1, W: 1 } },
      { text: `直接给解决方案，简单粗暴——"你就这么干，出事找我"`, scores: { R: 1, A: 1, S: 1 } },
    ],
  },
  {
    id: 16,
    text: `小组展示PPT：`,
    options: [
      { text: `逐字逐句改逻辑、改措辞、改排版、改动画，完美主义发作`, scores: { W: 1, T: 1 } },
      { text: `能用就行，不追求完美——"老师又不看格式"`, scores: { S: 1, P: 1 } },
    ],
  },
  {
    id: 17,
    text: `面对"程序正义vs实体正义"：`,
    options: [
      { text: `坚定程序至上，逻辑优先——"没有程序，正义就是空话"`, scores: { L: 1, T: 1 } },
      { text: `看情况，结果正义更重要——"老百姓要的是结果，不是流程"`, scores: { R: 1, P: 1 } },
    ],
  },
  {
    id: 18,
    text: `期末周状态：`,
    options: [
      { text: `疯狂啃书，细节全抓，咖啡当水喝，图书馆钉子户`, scores: { W: 1, T: 1 } },
      { text: `重点背背，及格万岁，考完立刻火锅/KTV/旅游`, scores: { S: 1, P: 1 } },
    ],
  },
];

// 人格类型数据
export interface PersonalityType {
  code: string;
  name: string;
  mbti: string;
  quote: string;
  description: string;
  warning: string;
}

export const personalityTypes: Record<string, PersonalityType> = {
  LDWT: {
    code: "RULE",
    name: "法条原教旨主义者",
    mbti: "INTJ、INFJ",
    quote: `"你说法条不合理？那是你理解得不够深。"`,
    description:
      `行走的民法典人形版。写作业把脚注当正文写，参考文献格式不对会重新排版。小组讨论时，别人说"大概意思你懂就行"，他会说"我不懂，请你精确表达"。对法条的敬畏感拉满，坚信"法律的生命在于逻辑"。`,
    warning:
      `你这种性格，律所合伙人会觉得你"很难带"——但你自己可能先看不上他。`,
  },
  LDWP: {
    code: "NOTE",
    name: "笔记整理大师",
    mbti: "ISTJ、ISFJ",
    quote: `"等一下，我先把这个记下来。"`,
    description:
      `全班都想借你的笔记。用三种颜色标注重点，用思维导图梳理体系，用表格对比相似制度。考试前你被全班当成救世主，考完后没人记得你。写文书认真细致，绝对不会出现低级错误。`,
    warning:
      `你帮别人提高了10分，但你自己可能只提高了5分——因为你花太多时间做笔记了。`,
  },
  LDST: {
    code: "MUSE",
    name: "沉默的较真者",
    mbti: "INTP、ISTP",
    quote: `"我不说，不代表我没发现你的错误。"`,
    description:
      `表面安静，内心弹幕刷屏。上课从不举手，但心里已经把老师的逻辑漏洞排了序。笔记潦草但脑子清楚，不喜欢输出但喜欢纠错。期末复习时默默把所有考点理了一遍，但别人问起来只说"我也没复习"。`,
    warning:
      `你的内心戏很足，但别人看不到。建议适当输出，不然你的才华只有你自己知道。`,
  },
  LDSP: {
    code: "ZEN",
    name: "佛系法理人",
    mbti: "INFP、ISFP",
    quote: `"法理我懂，但没必要争。"`,
    description:
      `懂法理，但不执着。上课听了就听了，考试考了就考了。不卷不争不吵不闹，对法学有自己的一套理解，但懒得说服别人。期末不突击也不长期备战，按自己的节奏走。别人焦虑的时候他在冥想，别人熬夜的时候他早睡了。`,
    warning:
      `你的心态很好，但法考不看心态。另外，你的"随缘"可能会被误解为"躺平"。`,
  },
  LAWT: {
    code: "THESIS",
    name: "学术斗士",
    mbti: "ENTP、ENFP",
    quote: `"你的论文逻辑有问题，我帮你重写吧。"`,
    description:
      `学术圈预备役，论文狂魔，喜欢在课堂上和老师探讨学术问题（别人眼里的抬杠）。写论文时战斗力爆表，引经据典，脚注比正文长。喜欢参加学术会议，不是为了社交，是为了找人和他辩论。`,
    warning:
      `你的学术热情很感人，但实务中没人关心"德国学者怎么说"。建议去读博，别来律所折磨合伙人。`,
  },
  LAWP: {
    code: "TORT",
    name: "侵权纠纷雷达",
    mbti: "INTP、ISTP",
    quote: `"你刚才转发的那篇文章，可能侵犯了信息网络传播权。"`,
    description:
      `看谁都觉得对方要侵权。室友发个朋友圈晒图，他问"你有摄影作品的著作权吗？"看合同比看小说还认真，每一条都能找出三个风险点。冷静、理智、观察力极强，写文书时注重逻辑和细节，但做事比较随缘。`,
    warning:
      `没人愿意和你一起看电影（你会在片头分析版权归属）。但合同审核岗会爱你爱得要死。`,
  },
  LAST: {
    code: "ARGE",
    name: "对线永动机",
    mbti: "ENTP、ENFP",
    quote: `"你刚才说的那句话，有三个逻辑漏洞，我一个个说。"`,
    description:
      `上课最爱和老师抬杠，下课最爱和同学辩论。口头表达能力MAX，书面表达能力MIN——让他写两千字论文不如让他死。逻辑思维极强，但极度排斥繁琐的事务，写作业、整理笔记、背法条都是"老大难"。`,
    warning:
      `你的辩论能力很强，但你的期末论文分数很弱。只要能克服"懒"，你就是无敌的——但你可能懒得克服。`,
  },
  LASP: {
    code: "SPARK",
    name: "灵感型辩手",
    mbti: "ENFP、ESFP",
    quote: `"我突然想到一个角度...算了不说了，反正也来不及了。"`,
    description:
      `思维跳跃，灵感爆发型选手。讨论时总能提出别人想不到的角度，但说完就忘，也懒得深入。不喜欢写东西，因为"写下来灵感就死了"。考试靠临场发挥，成绩忽高忽低，全看题目对不对胃口。`,
    warning:
      `你的灵感很宝贵，但不写下来等于没有。另外，法考不考灵感，考的是死记硬背。`,
  },
  RDWT: {
    code: "SOLID",
    name: "严谨实务派",
    mbti: "ESTJ、ISTJ",
    quote: `"流程走完再说话。"`,
    description:
      `做事讲究程序和规范，文书格式必须标准，引用来源必须可靠。不喜欢冒险，每一步都要确认无误才走。实习时最受带教律师喜欢，因为"这孩子靠谱，不会出幺蛾子"。`,
    warning:
      `你很靠谱，但有时候太慢了。法律行业讲究"及时性"，你的"严谨"和客户的"着急"之间，需要找到平衡。`,
  },
  RDWP: {
    code: "RELY",
    name: "可靠执行者",
    mbti: "ESFJ、ENFJ",
    quote: `"你安排的事，我一定按时交。"`,
    description:
      `执行力强，交代的任务从不拖延。不喜欢主动提想法，但别人说了他就去做，而且做得很好。小组作业里是"最好的队友"——不抢功、不甩锅、按时交活。性格温和，好相处。`,
    warning:
      `你很可靠，但缺乏一点"存在感"。在职场里，"会做"和"会展示"同样重要。建议适当刷存在感。`,
  },
  RDST: {
    code: "DEED",
    name: "务实行动派",
    mbti: "ESTP、ESFJ",
    quote: `"别分析了，先做。出了问题再说。"`,
    description:
      `最讨厌"理论上说"。遇到问题第一反应不是"法律依据是什么"，而是"谁能解决、多少钱、多久"。沟通能力MAX，对文书工作比较敷衍，能完成就行，但在涉及核心风险的问题上会变得格外较真。`,
    warning:
      `你的"先做了再说"风格，建议配上书面记录，不然容易背锅。另外，写不好毕业论文但能赚到钱——后者可能更重要。`,
  },
  RDSP: {
    code: "PILE",
    name: "摆烂学法人",
    mbti: "ISFP、INFP",
    quote: `"及格和优秀，在毕业证上长得一样。"`,
    description:
      `选法学是因为"分够了/家里让选的/别的也不会"。上课坐最后一排，笔记记在餐巾纸上。期末前三天开始预习，目标是60分不是100分。看到别人卷，内心毫无波澜甚至想笑。`,
    warning:
      `你的法律职业生涯长度，可能还没你本科四年长。但说实话，你可能是这16种人里最快乐的那个。`,
  },
  RAWT: {
    code: "CASE",
    name: "实务卷王",
    mbti: "ENTJ、ESTJ",
    quote: `"别跟我说理论，这个案子怎么赢？"`,
    description:
      `大一就开始实习，大二简历已经写不下。模拟法庭永远抢原告/公诉人，发言时语速飞快、气场拉满。看到热点案件第一反应不是"法理如何"，而是"如果是我的当事人我怎么办"。写文书注重实用性，不追求华丽辞藻，但求精准、高效。`,
    warning:
      `你这种人，会让同届同学焦虑到失眠——但他们不会告诉你。合伙人不会因为你本科实习多就给涨薪。`,
  },
  RAWP: {
    code: "SOLVE",
    name: "高效解决问题者",
    mbti: "ESTP、ENTP",
    quote: `"方案A不行？那我给你方案B、C、D。"`,
    description:
      `实用主义天花板。遇到问题立刻出方案，A不行就B，B不行就C。写文书不求完美，但求能用、好用、对方挑不出大毛病。不喜欢纠结理论，只关心"这事怎么解决"。思维灵活，变通能力强。`,
    warning:
      `你的效率很高，但有时候"快"不等于"好"。建议在关键问题上多花点时间，不然容易返工。`,
  },
  RAST: {
    code: "RASH",
    name: "激进辩手",
    mbti: "ENFP、ESTP",
    quote: `"你说完了吗？好，现在听我说。"`,
    description:
      `模拟法庭上语速最快的那个人，辩论赛上攻击性最强的那个人。写起诉状恨不得把对方骂进去（虽然格式不允许）。做事较真，尤其在涉及自己观点和原则的问题上绝不妥协。注重现实效果，辩论时更倾向于用事实、证据说话。`,
    warning:
      `你的气场很强，但法官可能会让你"冷静一点"。另外，你的文书能力需要加强——法庭上不能只靠嘴。`,
  },
  RASP: {
    code: "JOKE",
    name: "法学生段子手",
    mbti: "ESFP、ENFP",
    quote: `"罗翔老师说...（此处省略500字段子）"`,
    description:
      `能把刑法案例讲成相声，能把民法纠纷编成段子。社交平台粉丝比全班同学都多，但期末成绩比全班同学都低。学法全靠兴趣，对自己感兴趣的内容会主动了解，不感兴趣的就敷衍了事。社交牛逼症加持。`,
    warning:
      `你的段子很精彩，但法考不考段子。另外，你的实习简历可能需要一点"不那么有趣"的内容。`,
  },
};

// 计算结果
export function calculateResult(answers: Record<number, number>): string {
  const scores = {
    L: 0,
    R: 0,
    A: 0,
    D: 0,
    W: 0,
    S: 0,
    T: 0,
    P: 0,
  };

  // 计算每个维度的得分
  questions.forEach((question) => {
    const selectedOptionIndex = answers[question.id];
    if (selectedOptionIndex !== undefined) {
      const option = question.options[selectedOptionIndex];
      if (option) {
        Object.entries(option.scores).forEach(([dimension, score]) => {
          if (score) {
            scores[dimension as keyof typeof scores] += score;
          }
        });
      }
    }
  });

  // 确定每个维度的结果
  const dim1 = scores.L >= scores.R ? "L" : "R";
  const dim2 = scores.A >= scores.D ? "A" : "D";
  const dim3 = scores.W >= scores.S ? "W" : "S";
  const dim4 = scores.T >= scores.P ? "T" : "P";

  return dim1 + dim2 + dim3 + dim4;
}
