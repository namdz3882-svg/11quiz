
import { Question, QuestionType } from './types';

// Helper to create options quickly
const opts = (a: string, b: string, c: string, d: string, e?: string) => {
    const res = [a, b, c, d];
    if (e) res.push(e);
    return res;
};

export const QUESTIONS: Question[] = [
  // === Chapter 1: China National Defense ===
  // Fill in the blanks
  { 
    id: '1-f-1', 
    type: QuestionType.Fill, 
    content: '（ ）是国家生存和发展的安全保障。', 
    answer: '国防',
    explanation: '国防不仅是抵御外来侵略的武装力量，更是国家生存和发展的重要安全保障，关乎国家命运。'
  },
  { 
    id: '1-f-2', 
    type: QuestionType.Fill, 
    content: '国防的主体是（ ）。', 
    answer: '国家',
    explanation: '国防是国家的防务，其主体自然是国家，而非某一政党或团体。'
  },
  { 
    id: '1-f-3', 
    type: QuestionType.Fill, 
    content: '国防的对象是（ ）与（ ）。', 
    answer: '侵略 武装颠覆',
    explanation: '国防主要针对的是外来的侵略行为以及内部的武装颠覆活动。'
  },
  { 
    id: '1-f-4', 
    type: QuestionType.Fill, 
    content: '（ ）是国家的事业，是国家机构的基本职能、社会公民的神圣职责。', 
    answer: '国防',
    explanation: '国防建设涉及国家根本利益，是全民的共同责任。'
  },
  { 
    id: '1-f-5', 
    type: QuestionType.Fill, 
    content: '（ ）是国防的主要手段。', 
    answer: '军事手段',
    explanation: '虽然国防手段包括政治、经济、外交等，但军事手段是最根本、最核心的手段。'
  },
  { 
    id: '1-f-6', 
    type: QuestionType.Fill, 
    content: '国防的目的是保卫国家的（ ）、（ ）、（ ）和（ ）。', 
    answer: '主权 统一 领土完整 安全',
    explanation: '这四项是国家核心利益，也是国防所要保卫的根本目标。'
  },
  { 
    id: '1-f-7', 
    type: QuestionType.Fill, 
    content: '国防的基本要素包括（ ）要素、（ ）要素、（ ）要素和（ ）要素。', 
    answer: '主体 对象 目的 手段',
    explanation: '国防是一个系统工程，由主体（国家）、对象（侵略/颠覆）、目的（保卫安全）和手段（军事为主）构成。'
  },
  { 
    id: '1-f-8', 
    type: QuestionType.Fill, 
    content: '中国的社会主义制度和国防政策，以及防御性的军事战略，决定了其国防是（ ）国防、（ ）国防。', 
    answer: '防御型 独立自主型',
    explanation: '我国坚持走和平发展道路，奉行防御性国防政策，且坚持独立自主，不依附于任何大国。'
  },
  { 
    id: '1-f-9', 
    type: QuestionType.Fill, 
    content: '在武装力量体制上，我国古代一般区分为（ ）、（ ）和（ ）。', 
    answer: '中央军 地方军 边防军',
    explanation: '中国古代兵制通常将军队分为驻守京师的中央军、驻守地方的地方军和驻守边疆的边防军。'
  },
  { 
    id: '1-f-10', 
    type: QuestionType.Fill, 
    content: '（ ）虽然推翻了清朝的统治，建立了中华民国，但并没有改变中国任人宰割的状况。', 
    answer: '辛亥革命',
    explanation: '辛亥革命推翻了帝制，但未能解决中国半殖民地半封建的社会性质，国防依然孱弱。'
  },
  { 
    id: '1-f-11', 
    type: QuestionType.Fill, 
    content: '（ ）年（ ）月，中国共产党成立，把中国人民的救亡图存斗争推向新阶段。', 
    answer: '1921 7',
    explanation: '1921年7月中国共产党的成立是中国历史上开天辟地的大事变。'
  },
  { 
    id: '1-f-12', 
    type: QuestionType.Fill, 
    content: '1937 年 7 月 7 日，日本发动（ ），标志着日本帝国主义蓄谋已久的全面侵华战争开始。', 
    answer: '七七事变',
    explanation: '七七事变（卢沟桥事变）标志着中国全民族抗战的开始。'
  },
  { 
    id: '1-f-13', 
    type: QuestionType.Fill, 
    content: '我国现行的国防法规体系区分为四个层次：第一是（ ）；第二是（ ）；第三是（ ）；第四是（ ）。', 
    answer: '法律 法规 规章 地方性法规',
    explanation: '这是我国法律体系的层级结构在国防领域的体现。'
  },
  { 
    id: '1-f-14', 
    type: QuestionType.Fill, 
    content: '（ ）是国家或政治集团所拥有的各种武装组织的总称。', 
    answer: '武装力量',
    explanation: '武装力量不仅包括正规军，还包括预备役、警察、民兵等武装组织。'
  },
  { 
    id: '1-f-15', 
    type: QuestionType.Fill, 
    content: '根据宪法和国防法，中华人民共和国的国防领导职权由（ ）、（ ）、（ ）、（ ）、（ ）行使。', 
    answer: '中共中央 全国人大及其常务委员会 国家主席 国务院 中央军委',
    explanation: '这是我国国防领导体制的构成，体现了党对军队的绝对领导和国家机构的职能。'
  },
  { 
    id: '1-f-16', 
    type: QuestionType.Fill, 
    content: '按照军委管总、战区主战、军种主建的总原则，我军的战区包括（ ）、（ ）、（ ）、（ ）和（ ）。', 
    answer: '东部战区 南部战区 西部战区 北部战区 中部战区',
    explanation: '军改后，七大军区调整为五大战区，分别应对不同战略方向的安全威胁。'
  },
  { 
    id: '1-f-17', 
    type: QuestionType.Fill, 
    content: '我军的军兵种包括（ ）、（ ）、（ ）、（ ）、（ ）、（ ）、（ ）和（ ）。', 
    answer: '陆军 海军 空军 火箭军 信息支援部队 军事航天部队 网络空间部队 联勤保障部队',
    explanation: '我军军种和兵种结构不断优化，涵盖陆军、海军、空军、火箭军等军种，以及信息支援部队、军事航天部队、网络空间部队、联勤保障部队等兵种。'
  },
  { 
    id: '1-f-18', 
    type: QuestionType.Fill, 
    content: '我国的武装力量由（ ）、（ ）和（ ）组成。', 
    answer: '中国人民解放军 中国人民武装警察部队 民兵',
    explanation: '这是我国武装力量的“三结合”体制。'
  },
  { 
    id: '1-f-19', 
    type: QuestionType.Fill, 
    content: '（ ）是中国武装力量的主体力量。', 
    answer: '中国人民解放军',
    explanation: '解放军是正规军，承担主要的防卫作战任务。'
  },
  { 
    id: '1-f-20', 
    type: QuestionType.Fill, 
    content: '（ ）是党领导的人民武装力量的重要组成部分，肩负着维护国家安全和社会稳定、保卫人民美好生活的神圣使命。', 
    answer: '中国人民武装警察部队',
    explanation: '武警部队主要担负执勤、处突、反恐、海上维权、抢险救援等任务。'
  },
  { 
    id: '1-f-21', 
    type: QuestionType.Fill, 
    content: '中国人民解放军诞生于1927年8月1日。初创时期称（ ），后改称（ ）；抗日战争时期改编为（ ）和（ ）。', 
    answer: '中国工农革命军 中国工农红军 八路军 新四军',
    explanation: '南昌起义建立工农革命军，后改红军。抗战时期国共合作，红军主力改编为八路军和新四军。'
  },
  { 
    id: '1-f-22', 
    type: QuestionType.Fill, 
    content: '（ ）是不脱离生产的群众武装组织，是中国武装力量的重要组成部分。', 
    answer: '民兵',
    explanation: '民兵是寓兵于民的重要形式，平时生产，战时参战支前。'
  },
  { 
    id: '1-f-23', 
    type: QuestionType.Fill, 
    content: '（ ）是国家为应对战争或其他安全威胁，使社会诸领域的全部或部分由平时状态转入战时状态或紧急状态的活动。', 
    answer: '国防动员',
    explanation: '国防动员是将国防潜力转化为国防实力的关键环节。'
  },
  { 
    id: '1-f-24', 
    type: QuestionType.Fill, 
    content: '党的十八大以来，中国特色社会主义进入（ ），国防和军队建设也进入（ ）。', 
    answer: '新时代 新时代',
    explanation: '党的十八大标志着中国特色社会主义进入了新时代，国防和军队建设也站在了新的历史起点上。'
  },
  { 
    id: '1-f-25', 
    type: QuestionType.Fill, 
    content: '（ ）是公民最重要的一项国防义务。', 
    answer: '服兵役',
    explanation: '依法服兵役是公民的光荣义务，也是国防力量的源泉。'
  },
  { 
    id: '1-f-26', 
    type: QuestionType.Fill, 
    content: '决定了中国始终不渝奉行（ ）国防政策。', 
    answer: '防御性',
    explanation: '中国的国家性质、历史传统和发展道路决定了我们不会侵略他人，始终奉行防御性国防政策。'
  },
  { 
    id: '1-f-27', 
    type: QuestionType.Fill, 
    content: '中国武装力量必须坚持（ ）的根本宗旨。', 
    answer: '全心全意为人民服务',
    explanation: '这是人民军队的唯一宗旨，体现了军队的人民性。'
  },
  { 
    id: '1-f-28', 
    type: QuestionType.Fill, 
    content: '中国武装力量受（ ）领导。', 
    answer: '中国共产党',
    explanation: '党对军队的绝对领导是我军的建军之本、强军之魂。'
  },
  { 
    id: '1-f-29', 
    type: QuestionType.Fill, 
    content: '中国武装力量属于（ ）。', 
    answer: '人民',
    explanation: '我国宪法规定，中华人民共和国的武装力量属于人民。'
  },
  { 
    id: '1-f-30', 
    type: QuestionType.Fill, 
    content: '必须统筹经济建设和国防建设，走出一条（ ）式发展路子。', 
    answer: '军民融合',
    explanation: '军民融合发展是实现富国和强军相统一的必由之路。'
  },
  { 
    id: '1-f-32', 
    type: QuestionType.Fill, 
    content: '宪法规定，（ ）、（ ）是中华人民共和国每一个公民的神圣职责。', 
    answer: '保卫祖国 抵抗侵略',
    explanation: '这是宪法赋予每个公民的崇高职责。'
  },
  { 
    id: '1-f-33', 
    type: QuestionType.Fill, 
    content: '（ ）是新时代中国国防的根本目标。', 
    answer: '坚决捍卫国家主权、安全、发展利益',
    explanation: '新时代国防必须服务于国家核心利益，保障国家安全发展。'
  },
  { 
    id: '1-f-34', 
    type: QuestionType.Fill, 
    content: '（ ）是新时代中国国防的鲜明特征。', 
    answer: '坚持永不称霸、永不扩张、永不谋求势力范围',
    explanation: '这体现了中国国防的防御性质和中国走和平发展道路的决心。'
  },
  { 
    id: '1-f-35', 
    type: QuestionType.Fill, 
    content: '（ ）是新时代中国国防的战略指导。', 
    answer: '贯彻落实新时代军事战略方针',
    explanation: '新时代军事战略方针统揽军事力量建设和运用。'
  },
  { 
    id: '1-f-36', 
    type: QuestionType.Fill, 
    content: '（ ）是新时代中国国防的发展路径。', 
    answer: '坚持走中国特色强军之路',
    explanation: '中国特色强军之路是建设世界一流军队的必由之路。'
  },
  { 
    id: '1-f-37', 
    type: QuestionType.Fill, 
    content: '（ ）是新时代中国国防的世界意义。', 
    answer: '服务构建人类命运共同体',
    explanation: '中国军队是维护世界和平的坚定力量，为构建人类命运共同体提供战略支撑。'
  },
  { 
    id: '1-f-38', 
    type: QuestionType.Fill, 
    content: '（ ）、（ ），是中华民族的根本利益。', 
    answer: '解决台湾问题 实现国家完全统一',
    explanation: '国家统一是民族复兴的前提，是全体中华儿女的共同愿望。'
  },
  { 
    id: '1-f-39', 
    type: QuestionType.Fill, 
    content: '2021年4月29日，中国空间站（ ）在我国文昌航天发射场发射升空。', 
    answer: '天和核心舱',
    explanation: '天和核心舱发射成功，标志着中国空间站建造进入全面实施阶段。'
  },

  // Choice
  {
    id: '1-c-1',
    type: QuestionType.Single,
    content: '国防的主体是（）。',
    options: opts('军队', '国家', '政府', '人民'),
    answer: 'B',
    explanation: '国防是国家的防务，其主体是国家。'
  },
  {
    id: '1-c-2',
    type: QuestionType.Single,
    content: '（）年，中国共产党成立，中国工人阶级开始以自觉的姿态登上历史舞台。',
    options: opts('1911', '1919', '1920', '1921'),
    answer: 'D',
    explanation: '1921年中共一大召开，标志着中国共产党正式成立。'
  },
  {
    id: '1-c-3',
    type: QuestionType.Single,
    content: '（）是国防强大的基础。',
    options: opts('政治开明', '军事科技发展', '军队人才培养', '经济发展'),
    answer: 'D',
    explanation: '经济是国防的基础，国防建设必须建立在经济发展的基础之上。'
  },
  {
    id: '1-c-4',
    type: QuestionType.Multi,
    content: '中国古代的兵役制度主要有（ ）等形式。',
    options: opts('民军制', '征兵制', '府兵制', '募兵制'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '中国古代兵役制度丰富多样，包括征兵、募兵、府兵、世兵等多种形式。'
  },
  {
    id: '1-c-5',
    type: QuestionType.Single,
    content: '《中国人民解放军内务条令》属于（ ）。',
    options: opts('法律', '法规', '规章', '地方性法规'),
    answer: 'C',
    explanation: '军队条令条例通常属于军事规章范畴。'
  },
  {
    id: '1-c-6',
    type: QuestionType.Single,
    content: '中国人民解放军现设有（）个战区。',
    options: opts('5', '6', '7', '8'),
    answer: 'A',
    explanation: '军改后设有东部、南部、西部、北部、中部五大战区。'
  },
  {
    id: '1-c-7',
    type: QuestionType.Single,
    content: '每年九月的（）个星期六为“全民国防教育日”。',
    options: opts('第一', '第二', '第三', '第四'),
    answer: 'C',
    explanation: '国防教育法规定，每年9月的第三个星期六为全民国防教育日。'
  },
  {
    id: '1-c-8',
    type: QuestionType.Multi,
    content: '国防的目的是( )。',
    options: opts('捍卫国家主权', '维护国家统一', '保卫国家领土', '确保国家安全', '保障国家发展'),
    answer: ['A', 'B', 'C', 'D', 'E'],
    explanation: '国防不仅保卫安全，也为国家发展提供保障。'
  },
  {
    id: '1-c-9',
    type: QuestionType.Multi,
    content: '根据《中华人民共和国国防法》的规定，公民负有（）等方面的国防义务。',
    options: opts('服兵役义务', '接受国防教育的义务', '保护国防设施的义务', '保守国防秘密的义务', '协助国防活动的义务'),
    answer: ['A', 'B', 'C', 'D', 'E'],
    explanation: '这些都是公民应尽的国防义务。'
  },
  {
    id: '1-c-10',
    type: QuestionType.Multi,
    content: '中华人民共和国的武装力量组成部分为（）。',
    options: opts('解放军现役部队', '解放军预备役部队', '警察部队', '民兵'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '武装力量包括解放军（现役+预备役）、武警部队（此题选项用警察部队指代武警，语境下通常选）和民兵。注：现代分类通常表述为解放军、武警、民兵。'
  },
  {
    id: '1-c-11',
    type: QuestionType.Multi,
    content: '按军事战略和国防建设的目标，国防可分为（）。',
    options: opts('中立型国防', '防御型国防', '自卫型国防', '扩张型国防'),
    answer: ['B', 'D'],
    explanation: '按目标和手段通常分为防御型、扩张型等。自卫型和防御型相近，中立型也是一类，但题目答案给的是BD。'
  },
  {
    id: '1-c-12',
    type: QuestionType.Multi,
    content: '按国防力量的构成方式，国防可分为（）。',
    options: opts('中立型国防', '独立自主型国防', '联盟型国防', '扩张型国防'),
    answer: ['A', 'B', 'C'],
    explanation: '按力量运用方式分为独立自主、联盟和中立型。'
  },
  {
    id: '1-c-13',
    type: QuestionType.Single,
    content: '中日甲午战争结束后，清政府被迫与日本签订了（）。',
    options: opts('《天津条约》', '《辛丑条约》', '《马关条约》', '《北京条约》'),
    answer: 'C',
    explanation: '1895年签订《马关条约》，割让台湾，赔款白银2亿两。'
  },
  {
    id: '1-c-14',
    type: QuestionType.Single,
    content: '( ）我国第一颗原子弹爆炸成功。',
    options: opts('1964 年 10 月', '1966 年 10 月', '1967 年 6 月', '1970 年 4 月'),
    answer: 'A',
    explanation: '1964年10月16日，中国第一颗原子弹爆炸成功。'
  },
  {
    id: '1-c-15',
    type: QuestionType.Single,
    content: '《征兵工作条例》属于（ ）。',
    options: opts('法律', '法规', '规章', '地方性法规'),
    answer: 'B',
    explanation: '条例通常属于行政法规或军事法规。'
  },
  {
    id: '1-c-16',
    type: QuestionType.Single,
    content: '（ ）的制定是新中国成立以来我国国防领域最重要的立法活动。',
    options: opts('《中华人民共和国兵役法》', '《中华人民共和国国防法》', '《中华人民共和国国防动员法》', '《中华人民共和国国防教育法》'),
    answer: 'B',
    explanation: '国防法是国防领域的基本法。'
  },
  {
    id: '1-c-17',
    type: QuestionType.Single,
    content: '（）是规范中华人民共和国公民履行兵役义务的基本法律依据。',
    options: opts('《中华人民共和国兵役法》', '《中华人民共和国国防法》', '《中华人民共和国国防动员法》', '《中华人民共和国国防教育法》'),
    answer: 'A',
    explanation: '兵役法专门规范兵役制度。'
  },
  {
    id: '1-c-18',
    type: QuestionType.Multi,
    content: '根据《兵役法》规定，公民履行兵役义务主要形式有（）。',
    options: opts('服现役', '服预备役', '参加军事训练', '参加军事夏令营'),
    answer: ['A', 'B', 'C'],
    explanation: '军事夏令营通常是国防教育活动，不是兵役义务形式。'
  },
  {
    id: '1-c-19',
    type: QuestionType.Single,
    content: '（ ）是维护国家安全的新型作战力量，是我军新质作战能力的重要增长点。',
    options: opts('战略支援部队', '联勤保障部队', '武装警察部队', '火箭军'),
    answer: 'A',
    explanation: '战略支援部队（现调整为信息支援等）代表了新型作战力量。'
  },
  {
    id: '1-c-20',
    type: QuestionType.Multi,
    content: '（ ）决定了中国始终不渝奉行防御性国防政策。',
    options: opts('中国的社会主义国家性质', '走和平发展道路的战略抉择', '独立自主的和平外交政策', '“和为贵”的中华文化传统'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '国家性质、战略抉择、外交政策和文化传统共同决定了防御性国防政策。'
  },
  {
    id: '1-c-21',
    type: QuestionType.Single,
    content: '（ ）是中国共产党最早建立和领导的武装力量，是人民解放军的基础。',
    options: opts('陆军', '海军', '空军', '火箭军'),
    answer: 'A',
    explanation: '南昌起义建立的是陆军部队，陆军是我军最早的军种。'
  },
  {
    id: '1-c-22',
    type: QuestionType.Single,
    content: '我国古代军队最早可以追溯到（）朝时期。',
    options: opts('夏', '商', '周', '秦'),
    answer: 'A',
    explanation: '夏朝建立了中国最早的国家军队。'
  },
  {
    id: '1-c-23',
    type: QuestionType.Single,
    content: '战时宣传教育和面向社会的思想发动属于（ ）。',
    options: opts('武装力量动员', '人民防空动员', '信息动员', '政治动员'),
    answer: 'D',
    explanation: '政治动员旨在凝聚军心民心，激发参战热情。'
  },
  {
    id: '1-c-24',
    type: QuestionType.Multi,
    content: '中国军队坚持（ ）的安全观。',
    options: opts('共同', '综合', '合作', '可持续'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '这是新安全观的核心内容。'
  },

  // Judgement
  { 
    id: '1-j-1', 
    type: QuestionType.Judge, 
    content: '防止武装侵略和非武装侵略，是国防的首要任务。', 
    answer: 'Y',
    explanation: '国防首要任务是保卫国家主权和领土完整，抵御侵略。'
  },
  { 
    id: '1-j-2', 
    type: QuestionType.Judge, 
    content: '军事手段是国防的唯一手段。', 
    answer: 'N',
    explanation: '军事是主要手段，但不是唯一，还有政治、经济、外交等手段。'
  },
  { 
    id: '1-j-3', 
    type: QuestionType.Judge, 
    content: '国家的社会制度不同，奉行的国防政策和追求的国防目标不同，国防的类型也就各不相同。', 
    answer: 'Y',
    explanation: '国防类型受国家性质和战略目标制约。'
  },
  { 
    id: '1-j-4', 
    type: QuestionType.Judge, 
    content: '公民和组织在国防活动中享有的经济损失补偿，与其在民事活动中享有的损害赔偿是相同的。', 
    answer: 'N',
    explanation: '国防补偿通常遵循公平、合理原则，但因其特殊性，可能与民事赔偿标准不完全一致。'
  },
  { 
    id: '1-j-5', 
    type: QuestionType.Judge, 
    content: '我国国防领导体制的一个基本特征，就是强调中国共产党在国防领导中的决定性地位和作用。', 
    answer: 'Y',
    explanation: '坚持党对军队的绝对领导是我国国防体制的根本特征。'
  },
  { 
    id: '1-j-6', 
    type: QuestionType.Judge, 
    content: '中国人民解放军预备役部队由党中央、中央军委集中统一领导。', 
    answer: 'Y',
    explanation: '预备役部队已纳入军队领导指挥体系，由中央军委统一领导。'
  },
  { 
    id: '1-j-7', 
    type: QuestionType.Judge, 
    content: '国防的类型是根据不同社会制度国家国防政策及国防目标而确定的。', 
    answer: 'Y',
    explanation: '国防类型反映了国家的战略意图。'
  },
  { 
    id: '1-j-8', 
    type: QuestionType.Judge, 
    content: '国防政策有其鲜明的阶级性，不同的国家有不同的国防政策。', 
    answer: 'Y',
    explanation: '国防政策服务于国家利益和统治阶级利益。'
  },
  { 
    id: '1-j-9', 
    type: QuestionType.Judge, 
    content: '后勤建设是军民融合发展的重点，也是衡量军民融合发展水平的重要标志。', 
    answer: 'N',
    explanation: '科技和装备建设通常被认为是军民融合的重点领域。'
  },
  { 
    id: '1-j-10', 
    type: QuestionType.Judge, 
    content: '国防的目的主要是捍卫国家的主权，统一，领土完整和安全。', 
    answer: 'Y',
    explanation: '这是国防的根本职能。'
  },
  { 
    id: '1-j-11', 
    type: QuestionType.Judge, 
    content: '国防活动中，权利和义务的一致性并不直观，甚至在一定范围或一定层次上表现为不对等、不平等。', 
    answer: 'Y',
    explanation: '为了国家安全，公民可能需要让渡部分权利，承担更多义务。'
  },

  // === Chapter 2: National Security ===
  // Fill
  { 
    id: '2-f-1', 
    type: QuestionType.Fill, 
    content: '（ ）是国泰民安的基本保障，也是安邦治国的头等大事。', 
    answer: '国家安全',
    explanation: '国家安全是国家发展的基石。'
  },
  { 
    id: '2-f-2', 
    type: QuestionType.Fill, 
    content: '当前我国国家安全（ ）比历史上任何时候都要丰富，（ ）比历史上任何时候都要宽广，（ ）比历史上任何时候都要复杂。', 
    answer: '内涵和外延 时空领域 内外因素',
    explanation: '这概括了总体国家安全观面临的新形势。'
  },
  { 
    id: '2-f-3', 
    type: QuestionType.Fill, 
    content: '2013 年 11 月，党的十八届三中全会决定，设立（ ），完善国家安全体制和国家安全战略。', 
    answer: '国家安全委员会',
    explanation: '国安委的设立加强了党对国家安全工作的集中统一领导。'
  },
  { 
    id: '2-f-4', 
    type: QuestionType.Fill, 
    content: '2014 年 4 月 15 日，习近平总书记强调，要坚持（ ），走出一条（ ）。', 
    answer: '总体国家安全观 中国特色国家安全道路',
    explanation: '总体国家安全观是新时代国家安全工作的指导思想。'
  },
  { 
    id: '2-f-5', 
    type: QuestionType.Fill, 
    content: '2015 年 7 月 1 日，《国家安全法》规定每年（ ）为全民国家安全教育日。', 
    answer: '4月15日',
    explanation: '4月15日是全民国家安全教育日。'
  },
  { 
    id: '2-f-6', 
    type: QuestionType.Fill, 
    content: '（ ）是影响国家安全的基本因素之一。', 
    answer: '地缘环境',
    explanation: '地缘政治环境直接关系国家周边安全。'
  },
  { 
    id: '2-f-7', 
    type: QuestionType.Fill, 
    content: '（ ），是做好国家安全工作的根本原则。', 
    answer: '坚持党对国家安全工作的领导',
    explanation: '党的领导是国家安全工作的根本保证。'
  },
  { 
    id: '2-f-8', 
    type: QuestionType.Fill, 
    content: '（ ）是维护国家安全必须坚持的最高准则。', 
    answer: '国家利益至上',
    explanation: '国家利益高于一切，维护国家安全就是维护国家利益。'
  },
  { 
    id: '2-f-9', 
    type: QuestionType.Fill, 
    content: '国家利益一般按（ ）、（ ）和（ ）进行分类。', 
    answer: '核心利益 重要利益 一般利益',
    explanation: '国家利益分级有助于确定战略优先级。'
  },
  { 
    id: '2-f-10', 
    type: QuestionType.Fill, 
    content: '进入新时代，我们要把（ ）作为维护国家安全的战略重点。', 
    answer: '维护战略机遇期稳定',
    explanation: '战略机遇期是国家发展的重要时间窗口，必须全力维护。'
  },
  { 
    id: '2-f-11', 
    type: QuestionType.Fill, 
    content: '2015 年 7 月，全国人大修订颁布（ ）。', 
    answer: '《中华人民共和国国家安全法》',
    explanation: '新国安法是国家安全领域的综合性、全局性、基础性法律。'
  },
  { 
    id: '2-f-12', 
    type: QuestionType.Fill, 
    content: '（ ）是社会历史的创造者，也是国家安全的根基所在。', 
    answer: '人民群众',
    explanation: '国家安全为了人民，依靠人民。'
  },
  { 
    id: '2-f-13', 
    type: QuestionType.Fill, 
    content: '（ ）是国家安全的重心和根本。', 
    answer: '政治安全',
    explanation: '政治安全涉及政权和制度安全，是核心中的核心。'
  },
  { 
    id: '2-f-14', 
    type: QuestionType.Fill, 
    content: '对我国而言，政治安全最为核心的内容是（ ）的巩固和（ ）的稳定。', 
    answer: '中国共产党执政地位 国家政治秩序',
    explanation: '维护党的领导和政治秩序是政治安全的根本。'
  },
  { 
    id: '2-f-15', 
    type: QuestionType.Fill, 
    content: '“四种考验”是指（ ）考验、（ ）考验、（ ）考验、（ ）考验等。', 
    answer: '执政 改革开放 市场经济 外部环境',
    explanation: '这是党在长期执政过程中面临的主要考验。'
  },
  { 
    id: '2-f-16', 
    type: QuestionType.Fill, 
    content: '（ ）的实质是外部势力通过各种手段...推翻现政权的一种政治颠覆活动。', 
    answer: '颜色革命',
    explanation: '颜色革命是西方国家和平演变策略的体现，威胁政治安全。'
  },
  { 
    id: '2-f-17', 
    type: QuestionType.Fill, 
    content: '（ ）已成为国际战略竞争的制高点。', 
    answer: '太空',
    explanation: '太空领域的控制权对现代战争和国家安全至关重要。'
  },
  { 
    id: '2-f-18', 
    type: QuestionType.Fill, 
    content: '南海共有（ ）、（ ）、（ ）、（ ）等四个群岛。', 
    answer: '西沙群岛 东沙群岛 中沙群岛 南沙群岛',
    explanation: '这是中国南海诸岛的主要组成部分。'
  },
  { 
    id: '2-f-19', 
    type: QuestionType.Fill, 
    content: '我国在有关南海问题上一贯坚持（ ）、（ ）、（ ）原则。', 
    answer: '主权属我 搁置争议 共同开发',
    explanation: '这是邓小平提出的解决领土争端的重要思想。'
  },
  { 
    id: '2-f-20', 
    type: QuestionType.Fill, 
    content: '以“藏独”和“东突”为代表的（ ）、（ ）和（ ）等三股恶势力...严重威胁我国安全。', 
    answer: '民族分裂势力 极端恐怖势力 宗教极端势力',
    explanation: '“三股势力”是影响我国西北边疆稳定的主要威胁。'
  },
  { 
    id: '2-f-21', 
    type: QuestionType.Fill, 
    content: '特朗普新的( )实际上延续了奥巴马时期的( )精髓，是( )和( )的继续。', 
    answer: '印太战略 亚太“再平衡”战略 冷战思维 零和游戏',
    explanation: '美国对华战略遏制态势的延续和升级。'
  },
  { 
    id: '2-f-22', 
    type: QuestionType.Fill, 
    content: '美国新一届拜登政府在( )口号下，继续实行单边主义。', 
    answer: '美国优先',
    explanation: '“美国优先”反映了美国的霸权心态和单边主义政策。'
  },
  { 
    id: '2-f-23', 
    type: QuestionType.Fill, 
    content: '( )在全球范围的回潮势头明显。', 
    answer: '民粹思潮',
    explanation: '民粹主义的兴起对全球政治经济秩序造成冲击。'
  },
  { 
    id: '2-f-24', 
    type: QuestionType.Fill, 
    content: '2018 年 5 月 9 日，普京第( )次当选俄罗斯总统，继续实施( )战略。', 
    answer: '四 现实遏制',
    explanation: '普京致力于恢复俄罗斯大国地位，对西方采取强硬立场。'
  },
  { 
    id: '2-f-25', 
    type: QuestionType.Fill, 
    content: '安倍政府推动“新安保法案”意味着日本的( )安保政策发生重大变化。', 
    answer: '专守防卫',
    explanation: '日本突破“专守防卫”原则，解禁集体自卫权，引起邻国警惕。'
  },
  { 
    id: '2-f-26', 
    type: QuestionType.Fill, 
    content: '( )是印度国家战略长期追求的总目标。', 
    answer: '称霸南亚，控制印度洋，争当世界一流强国',
    explanation: '印度的地缘战略目标非常明确。'
  },
  { 
    id: '2-f-27', 
    type: QuestionType.Fill, 
    content: '新冠肺炎疫情发生后，习近平提出要把( )纳入国家安全体系。', 
    answer: '生物安全',
    explanation: '疫情凸显了生物安全在非传统安全领域的重要性。'
  },

  // Choice
  {
    id: '2-c-1',
    type: QuestionType.Single,
    content: '( )是国家生存和发展的最基本条件。',
    options: opts('文化安全', '生态安全', '国土安全', '网络安全'),
    answer: 'C',
    explanation: '国土安全是国家生存的空间基础。'
  },
  {
    id: '2-c-2',
    type: QuestionType.Single,
    content: '( )在整个国家安全体系中发挥至关重要的支柱和保障作用。',
    options: opts('社会安全', '军事安全', '资源安全', '科技安全'),
    answer: 'B',
    explanation: '军事安全是国家安全的坚强后盾，具有保底作用。'
  },
  {
    id: '2-c-3',
    type: QuestionType.Single,
    content: '( )在国家安全体系中居于最高层次和核心地位，是国家安全的根本。',
    options: opts('社会安全', '政治安全', '军事安全', '经济安全'),
    answer: 'B',
    explanation: '政治安全决定国家性质，是根本安全。'
  },
  {
    id: '2-c-4',
    type: QuestionType.Single,
    content: '（）实施固本联邻的“现实遏制”战略。',
    options: opts('美国', '俄罗斯', '欧盟', '日本'),
    answer: 'B',
    explanation: '俄罗斯面对北约东扩，采取务实遏制策略。'
  },
  {
    id: '2-c-5',
    type: QuestionType.Multi,
    content: '美国武装力量由（ ）组成。',
    options: opts('现役部队', '后备役部队', '文职人员', '武装警察部队'),
    answer: ['A', 'B', 'C'],
    explanation: '美国武装力量结构包括现役、后备役和大量文职人员。'
  },
  {
    id: '2-c-6',
    type: QuestionType.Single,
    content: '（）正在进行由地区性军事大国向全球性军事大国的军事战略调整。',
    options: opts('伊朗', '日本', '朝鲜', '印度'),
    answer: 'D',
    explanation: '印度谋求从区域大国走向世界大国。'
  },
  {
    id: '2-c-7',
    type: QuestionType.Single,
    content: '我国有（）的海岸线。',
    options: opts('2.2 万千米', '1.8 万千米', '2.8 万千米', '3.7 万千米'),
    answer: 'B',
    explanation: '我国大陆海岸线长达1.8万多公里。'
  },
  {
    id: '2-c-8',
    type: QuestionType.Single,
    content: '与我们国家陆地上相接壤的国家有（）。',
    options: opts('13 个', '14 个', '15 个', '16 个'),
    answer: 'B',
    explanation: '我国有14个陆上邻国。'
  },
  {
    id: '2-c-9',
    type: QuestionType.Single,
    content: '我国的陆地边界长度是（）。',
    options: opts('2.2 万千米', '1.8 万千米', '3 万千米', '4 万千米'),
    answer: 'A',
    explanation: '我国陆地边界线长约2.2万公里。'
  },
  {
    id: '2-c-10',
    type: QuestionType.Multi,
    content: '新型领域的国家安全主要是指（ ）。',
    options: opts('太空安全', '深海安全', '极地安全', '核安全'),
    answer: ['A', 'B', 'C'],
    explanation: '太空、深海、极地被称为战略新疆域。'
  },
  {
    id: '2-c-11',
    type: QuestionType.Single,
    content: '我国与( )个国家海上相邻或者相向。',
    options: opts('6', '7', '8', '9'),
    answer: 'C',
    explanation: '我国有8个海上邻国（韩、日、菲、马、文、印尼、新、越）。注：越南既是陆邻也是海邻。'
  },
  {
    id: '2-c-12',
    type: QuestionType.Single,
    content: '美军在全球设有( )个区域型的战区司令部，( )个功能型的职能司令部。',
    options: opts('6 5', '5 6', '7 4', '4 7'),
    answer: 'A',
    explanation: '美军设有北方、南方、中央、欧洲、非洲、印太6大地区司令部，以及战略、特战等功能司令部。'
  },
  {
    id: '2-c-13',
    type: QuestionType.Single,
    content: '“天下虽安，忘战必危”出自（ ）。',
    options: opts('《易·系辞下》', '《司马法·仁本》', '《国策·齐策六》', '《孙子兵法》'),
    answer: 'B',
    explanation: '这是《司马法》中的名句，强调居安思危。'
  },
  {
    id: '2-c-14',
    type: QuestionType.Single,
    content: '（ ）是一种认识方法和实践观点，意味着直面风险挑战，坚持原则问题不动摇，立足最坏局面。',
    options: opts('战略思维', '辩证思维', '创新思维', '底线思维'),
    answer: 'D',
    explanation: '底线思维就是从最坏处准备，争取最好结果。'
  },
  {
    id: '2-c-15',
    type: QuestionType.Single,
    content: '“要谋求自身安全，必须也让别人安全。要谋求自身过得好，也必须让别人过得好”强调的是（ ）。',
    options: opts('既重视外部安全，又重视内部安全', '既重视国土安全，又重视国民安全', '既重视发展问题，又重视安全问题', '既重视自身安全，又重视共同安全'),
    answer: 'D',
    explanation: '这体现了共同安全的理念，安全是不可分割的。'
  },

  // Judge
  { 
    id: '2-j-1', 
    type: QuestionType.Judge, 
    content: '传统安全与非传统安全不仅有产生先后、表现形式不同的区分，也有轻重的区分。', 
    answer: 'N',
    explanation: '安全威胁无轻重之分，都可能对国家造成严重危害。'
  },
  { 
    id: '2-j-2', 
    type: QuestionType.Judge, 
    content: '事关国家政权、主权和领土完整等核心利益，维护安全必须有保底手段，绝不退让。', 
    answer: 'Y',
    explanation: '核心利益不容交易。'
  },
  { 
    id: '2-j-3', 
    type: QuestionType.Judge, 
    content: '国家安全是一个动态概念，威胁国家安全的危险要素是随着时代发展而变化的。', 
    answer: 'Y',
    explanation: '安全环境随时代变迁而变化。'
  },
  { 
    id: '2-j-4', 
    type: QuestionType.Judge, 
    content: '印度在作战对象上，由过去强调 “淡巴重中”调整为“中巴并重”。', 
    answer: 'N',
    explanation: '印度战略调整方向应是针对中国和巴基斯坦的平衡。'
  },
  { 
    id: '2-j-5', 
    type: QuestionType.Judge, 
    content: '“一超多强”是当前乃至今后相当长时期内世界主要战略力量对比的总体态势。', 
    answer: 'Y',
    explanation: '美国超级大国地位短期内难以动摇，多极化趋势在发展。'
  },
  { 
    id: '2-j-6', 
    type: QuestionType.Judge, 
    content: '台湾问题事关国家主权和领土完整，是中国国家核心利益所在。', 
    answer: 'Y',
    explanation: '台湾是中国不可分割的一部分。'
  },
  { 
    id: '2-j-7', 
    type: QuestionType.Judge, 
    content: '世界很多国家和地区因传统政治体制危机明显削弱,为民粹主义的发展提供了机会。', 
    answer: 'Y',
    explanation: '治理失效往往导致极端思潮泛滥。'
  },
  { 
    id: '2-j-8', 
    type: QuestionType.Judge, 
    content: '“台独”分裂势力及其分裂活动仍然是两岸关系和平发展的最大威胁。', 
    answer: 'Y',
    explanation: '反对“台独”是维护两岸和平的关键。'
  },
  { 
    id: '2-j-9', 
    type: QuestionType.Judge, 
    content: '与我们国家陆地上相接壤的国家有 15 个。', 
    answer: 'N',
    explanation: '是14个邻国。'
  },
  { 
    id: '2-j-10', 
    type: QuestionType.Judge, 
    content: '当今世界，意识形态领域看不见硝烟的战争无处不在。', 
    answer: 'Y',
    explanation: '意识形态渗透是西方和平演变的重要手段。'
  },
  { 
    id: '2-j-11', 
    type: QuestionType.Judge, 
    content: '半岛核问题的根源，在于美国对朝鲜的长期施压导致朝方采取强烈的反弹举措。', 
    answer: 'Y',
    explanation: '安全困境导致核问题难以解决。'
  },

  // === Chapter 3: Military Thoughts ===
  // Fill
  { 
    id: '3-f-1', 
    type: QuestionType.Fill, 
    content: '（ ）就是战斗力，一支强大的军队必须有科学理论作指导。', 
    answer: '科学的军事理论',
    explanation: '理论指导实践，军事理论是军事实践的指南。'
  },
  { 
    id: '3-f-2', 
    type: QuestionType.Fill, 
    content: '北宋朝廷将《孙子兵法》等7部兵书汇编为（ ）。', 
    answer: '《武经七书》',
    explanation: '武经七书是中国古代第一部官修兵书丛书。'
  },
  { 
    id: '3-f-3', 
    type: QuestionType.Fill, 
    content: '先进的（ ），是战争的重要制胜因素。', 
    answer: '军事思想',
    explanation: '思想领先是根本的领先。'
  },
  { 
    id: '3-f-4', 
    type: QuestionType.Fill, 
    content: '我国有史可查的最早的兵书（ ）大约出现于西周。', 
    answer: '《军志》',
    explanation: '《军志》和《军政》是中国最早的兵书。'
  },
  { 
    id: '3-f-5', 
    type: QuestionType.Fill, 
    content: '早在先秦时期，兵家就把（ ）作为思考战争问题的逻辑起点。', 
    answer: '止戈为武',
    explanation: '“武”字由“止”和“戈”组成，意为止息兵戈，体现了对和平的追求。'
  },
  { 
    id: '3-f-6', 
    type: QuestionType.Fill, 
    content: '孙子提出的（ ）的战争指导规律，就普适于政治、外交等多个领域。', 
    answer: '知彼知己，百战不殆',
    explanation: '知彼知己是孙子兵法的核心思想，具有普遍的方法论意义。'
  },
  { 
    id: '3-f-7', 
    type: QuestionType.Fill, 
    content: '英国的（ ）提出了机械化战争理论。', 
    answer: '富勒',
    explanation: '富勒是坦克制胜论的代表人物。'
  },
  { 
    id: '3-f-8', 
    type: QuestionType.Fill, 
    content: '军事思想具有（ ）、（ ）、（ ）、（ ）和（ ）等基本特征。', 
    answer: '阶级性 实践性 时代性 继承性 超前性',
    explanation: '这些特征反映了军事思想的本质属性。'
  },
  { 
    id: '3-f-9', 
    type: QuestionType.Fill, 
    content: '（ ）时期的军事思想，是我国军事思想史上的第一个高峰。', 
    answer: '春秋战国',
    explanation: '百家争鸣时期，兵家思想极为活跃，诞生了《孙子兵法》等巨著。'
  },
  { 
    id: '3-f-10', 
    type: QuestionType.Fill, 
    content: '（ ）和（ ）的问世，标志着近代资产阶级军事思想体系的基本确立。', 
    answer: '《战争论》 《战争艺术概论》',
    explanation: '克劳塞维茨和若米尼是近代西方军事思想的双子星。'
  },
  { 
    id: '3-f-11', 
    type: QuestionType.Fill, 
    content: '美国（ ）撰写的《21 世纪冲突：混合战争的兴起》一书，提出未来战争形式将是一种融合多种样式的“混合战争”。', 
    answer: '弗兰克·霍夫曼',
    explanation: '混合战争理论强调正规战与非正规战的界限模糊。'
  },
  { 
    id: '3-f-12', 
    type: QuestionType.Fill, 
    content: '杜黑系统地提出了（ ）理论。', 
    answer: '制空权',
    explanation: '杜黑认为空中力量可以决定战争胜负。'
  },
  { 
    id: '3-f-13', 
    type: QuestionType.Fill, 
    content: '孙子提出的（ ）的全胜思想是中国古代军事思想中的重要战略战术原则。', 
    answer: '不战而屈人之兵',
    explanation: '全胜策追求以最小代价换取最大胜利。'
  },
  { 
    id: '3-f-14', 
    type: QuestionType.Fill, 
    content: '《孙子兵法》提出了（ ）的千古名言，讲的是关于战争的主动权问题。', 
    answer: '致人而不致于人',
    explanation: '调动敌人而不被敌人调动，是掌握主动权的关键。'
  },
  { 
    id: '3-f-15', 
    type: QuestionType.Fill, 
    content: '（ ）是明代著名军事家戚继光练兵和治军经验的总结。', 
    answer: '《纪效新书》',
    explanation: '戚继光结合抗倭经验撰写此书，实用性极强。'
  },
  { 
    id: '3-f-16', 
    type: QuestionType.Fill, 
    content: '《孙子兵法》开篇就指出（ ）。', 
    answer: '兵者，国之大事，死生之地，存亡之道，不可不察也',
    explanation: '强调慎战思想，战争关系国家存亡。'
  },
  { 
    id: '3-f-17', 
    type: QuestionType.Fill, 
    content: '《孙子兵法》提出了（ ）、（ ）、（ ）、（ ）、（ ）五个战争取胜因素。', 
    answer: '道 天 地 将 法',
    explanation: '五事是分析战争胜负的基本要素。'
  },
  { 
    id: '3-f-18', 
    type: QuestionType.Fill, 
    content: '《孙子兵法》提出了（ ）、（ ）、（ ）、（ ）、（ ）五项将帅素质指标。', 
    answer: '智 信 仁 勇 严',
    explanation: '将领必须具备这五种素质才能统兵打仗。'
  },
  { 
    id: '3-f-19', 
    type: QuestionType.Fill, 
    content: '克劳塞维茨的（ ）是外国军事思想的杰出代表。', 
    answer: '《战争论》',
    explanation: '《战争论》被誉为西方的兵学圣典。'
  },
  { 
    id: '3-f-20', 
    type: QuestionType.Fill, 
    content: '（ ）的诞生，是人类军事思想发展史上一次划时代的伟大革命。', 
    answer: '马克思主义军事理论',
    explanation: '马克思主义揭示了战争的社会根源和本质。'
  },
  { 
    id: '3-f-21', 
    type: QuestionType.Fill, 
    content: '林则徐、魏源等有识之士提出的（ ）主张，标志着变革传统军事思想的开端。', 
    answer: '师夷长技以制夷',
    explanation: '学习西方先进技术来抵抗侵略。'
  },
  { 
    id: '3-f-22', 
    type: QuestionType.Fill, 
    content: '美国的（ ）提出，谁控制了海洋谁就能控制世界。', 
    answer: '马汉',
    explanation: '马汉的海权论深刻影响了世界海军发展。'
  },
  { 
    id: '3-f-23', 
    type: QuestionType.Fill, 
    content: '（ ），这是毛泽东关于战争与政治关系的基本观点。', 
    answer: '战争是流血的政治',
    explanation: '战争是政治的延续，具有鲜明的政治性。'
  },
  { 
    id: '3-f-24', 
    type: QuestionType.Fill, 
    content: '19 世纪，普鲁士军事理论家（ ）提出：战争无非是政治通过另一种手段的继续。', 
    answer: '克劳塞维茨',
    explanation: '这是对战争本质的最经典论述。'
  },
  { 
    id: '3-f-25', 
    type: QuestionType.Fill, 
    content: '（ ），这是毛泽东关于战争与经济之间关系的重要观点。', 
    answer: '战争是经济的竞赛',
    explanation: '经济基础决定战争能力。'
  },
  { 
    id: '3-f-26', 
    type: QuestionType.Fill, 
    content: '（ ）是毛泽东军事思想的核心。', 
    answer: '人民战争思想',
    explanation: '依靠人民群众进行战争，是弱国战胜强国的法宝。'
  },
  { 
    id: '3-f-27', 
    type: QuestionType.Fill, 
    content: '邓小平指出（ ）是当今时代的主题。', 
    answer: '和平与发展',
    explanation: '这一判断为我国集中精力进行经济建设提供了理论依据。'
  },
  { 
    id: '3-f-28', 
    type: QuestionType.Fill, 
    content: '江泽民把解决好（ ）、（ ）两个历史性课题郑重提到全军面前。', 
    answer: '打得赢 不变质',
    explanation: '既要能打胜仗，又要保持人民军队性质。'
  },
  { 
    id: '3-f-29', 
    type: QuestionType.Fill, 
    content: '胡锦涛提出了“（ ）”的战略思想。', 
    answer: '以推进国防和军队建设科学发展为主题，以加快转变战斗力生成模式为主线',
    explanation: '科学发展观在国防和军队建设中的体现。'
  },
  { 
    id: '3-f-30', 
    type: QuestionType.Fill, 
    content: '党在新时代的强军目标是建设一支（ ）、（ ）、（ ）的人民军队。', 
    answer: '听党指挥 能打胜仗 作风优良',
    explanation: '这是新时代建设强大军队的总要求。'
  },
  { 
    id: '3-f-31', 
    type: QuestionType.Fill, 
    content: '党的十九大鲜明提出（ ），为实现党在新时代的强军目标提供科学指南。', 
    answer: '习近平强军思想',
    explanation: '习近平强军思想是新时代建军治军的根本遵循。'
  },

  // Choice
  {
    id: '3-c-1',
    type: QuestionType.Single,
    content: '《战争论》的作者是（ ）',
    options: opts('克劳塞维茨', '拿破仑', '斯大林', '艾森豪威尔'),
    answer: 'A',
    explanation: '克劳塞维茨是普鲁士军事理论家。'
  },
  {
    id: '3-c-2',
    type: QuestionType.Single,
    content: '决定战争胜负的关键因素是（ ）。',
    options: opts('武器的因素', '人的因素', '经济的因素', '政治的因素'),
    answer: 'B',
    explanation: '毛泽东强调：武器是战争的重要因素，但不是决定因素，决定的因素是人不是物。'
  },
  {
    id: '3-c-3',
    type: QuestionType.Single,
    content: '“政治是不流血的战争，战争是流血的政治”形象地说明（ ）。',
    options: opts('战争与经济的关系', '战争的规律', '战争的性质', '战争与政治的关系'),
    answer: 'D',
    explanation: '强调战争的政治属性。'
  },
  {
    id: '3-c-4',
    type: QuestionType.Single,
    content: '（ ）中国军事思想发展到一个全新的阶段，且在第三世界国家产生深远影响。',
    options: opts('孙子兵法', '毛泽东军事思想', '邓小平新时期军队建设思想', '江泽民国防和军队建设思想'),
    answer: 'B',
    explanation: '毛泽东军事思想指导中国革命取得胜利，对世界被压迫民族解放斗争产生重要影响。'
  },
  {
    id: '3-c-5',
    type: QuestionType.Single,
    content: '和平与发展是当今世界的主题，这一论断是由（ ）提出来的。',
    options: opts('毛泽东', '邓小平', '江泽民', '胡锦涛'),
    answer: 'B',
    explanation: '邓小平对时代主题的敏锐判断。'
  },
  {
    id: '3-c-6',
    type: QuestionType.Single,
    content: '提出了“内修文德，外治武备”的战略思想的是（ ）。',
    options: opts('孙子', '吴子', '墨子', '戚继光'),
    answer: 'B',
    explanation: '吴起（吴子）强调文德与武备并重。'
  },
  {
    id: '3-c-7',
    type: QuestionType.Single,
    content: '要造成一种无形和有形的力量，使敌人想打而不敢打...这种军事战略被称为（ ）。',
    options: opts('遏制战略', '打赢战略', '防御战略', '和平战略'),
    answer: 'A',
    explanation: '通过威慑来遏制战争。'
  },
  {
    id: '3-c-8',
    type: QuestionType.Single,
    content: '创新和发展我党我军的军事指导理论，必须围绕解决（ ）两个历史性课题。',
    options: opts('和平与发展', '人和物', '打得赢，不变质', '科技与人才'),
    answer: 'C',
    explanation: '这是江泽民国防和军队建设思想的核心课题。'
  },
  {
    id: '3-c-9',
    type: QuestionType.Multi,
    content: '对《孙子兵法》的地位评价正确的有（ ）。',
    options: opts('被推崇为“兵学圣典”', '流传广泛，影响深远', '是马克思主义军事科学的重要来源', '是武经七书之一'),
    answer: ['A', 'B', 'D'],
    explanation: '马克思主义军事科学来源于马克思主义哲学和革命实践，孙子兵法是其参考但非直接“重要来源”属性的描述。'
  },
  {
    id: '3-c-10',
    type: QuestionType.Multi,
    content: '胡锦涛...提出了（ ）的战略思想。',
    options: opts('以推进国防和军队建设科学发展为主题', '以经济建设为中心', '以加快转变战斗力生成模式为主线', '以信息化为主导'),
    answer: ['A', 'C'],
    explanation: '科学发展主题和战斗力生成模式主线是胡锦涛思想的重要内容。'
  },
  {
    id: '3-c-11',
    type: QuestionType.Multi,
    content: '军事思想是关于军事领域基本问题的理性认识，通常包括（ ）等。',
    options: opts('战争观', '军事问题认识论和方法论', '战争指导思想', '国防和军队建设思想'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '军事思想体系结构。'
  },
  {
    id: '3-c-12',
    type: QuestionType.Single,
    content: '听党指挥是（ ），决定军队建设的政治方向。',
    options: opts('核心', '保证', '灵魂', '关键'),
    answer: 'C',
    explanation: '听党指挥是强军之魂。'
  },
  {
    id: '3-c-13',
    type: QuestionType.Single,
    content: '（ ）是毛泽东军事思想的核心内容。',
    options: opts('人民战争思想', '积极防御', '运动战', '游击战'),
    answer: 'A',
    explanation: '人民战争是毛泽东军事思想的精髓。'
  },
  {
    id: '3-c-14',
    type: QuestionType.Single,
    content: '“财不盖天下，不能正天下”说的是（ ）问题。',
    options: opts('战争起因', '战争性质', '战争与政治的关系', '战争与经济的关系'),
    answer: 'D',
    explanation: '强调经济实力对统一天下的重要性。'
  },
  {
    id: '3-c-15',
    type: QuestionType.Single,
    content: '能打胜仗是（ ），反映军队的根本职能和军队建设的根本指向。',
    options: opts('核心', '保证', '灵魂', '关键'),
    answer: 'A',
    explanation: '军队的根本职能是打仗，能打胜仗是核心要求。'
  },
  {
    id: '3-c-16',
    type: QuestionType.Single,
    content: '（ ）的问世，标志着封建社会军事思想的成熟。',
    options: opts('《吴子兵法》', '《孙膑兵法》', '《孙子兵法》', '《司马法》'),
    answer: 'C',
    explanation: '《孙子兵法》构建了完整的军事理论体系。'
  },
  {
    id: '3-c-17',
    type: QuestionType.Single,
    content: '（ ）深刻地揭示了两军相争的战争目的和战争本质。',
    options: opts('依靠人民群众进行战争', '不打无准备之仗', '保存自己，消灭敌人', '先打分散孤立之敌'),
    answer: 'C',
    explanation: '保存自己是消灭敌人的基础，消灭敌人是保存自己的手段。'
  },
  {
    id: '3-c-18',
    type: QuestionType.Multi,
    content: '深化国防和军队改革...建立（ ）的新格局。',
    options: opts('军委管总', '联指主战', '战区主战', '军种主建'),
    answer: ['A', 'C', 'D'],
    explanation: '这是军改后的新格局描述（“军委管总、战区主战、军种主建”）。'
  },

  // Judge
  { 
    id: '3-j-1', 
    type: QuestionType.Judge, 
    content: '孙武主张上兵伐谋，其次伐交，其次伐兵，其下攻城。', 
    answer: 'Y',
    explanation: '这是孙子关于战争全胜战略的经典论述。'
  },
  { 
    id: '3-j-2', 
    type: QuestionType.Judge, 
    content: '军事思想来源于军事实践，又给军事实践以理论指导。', 
    answer: 'Y',
    explanation: '理论与实践的辩证关系。'
  },
  { 
    id: '3-j-3', 
    type: QuestionType.Judge, 
    content: '在战争与政治的关系问题上，古人认识到战争对于政治的从属性，认为战争是本质，政治是现象。', 
    answer: 'N',
    explanation: '政治是本质，战争是现象（政治的延续）。'
  },
  { 
    id: '3-j-4', 
    type: QuestionType.Judge, 
    content: '战争的根本目的在于政治，而不在于经济。', 
    answer: 'N',
    explanation: '政治目的背后往往有深刻的经济动因，但在直接表现上，政治目的是首要的。不过题目可能强调经济基础，或者表述为“不在于经济”太绝对。根据PDF答案为【错】，可能是因为战争最终往往为了经济利益。'
  },
  { 
    id: '3-j-5', 
    type: QuestionType.Judge, 
    content: '毛泽东军事思想是马列主义普遍原理与中国革命战争和国防建设实际相结合的产物。', 
    answer: 'Y',
    explanation: '这是毛泽东军事思想的定义。'
  },
  { 
    id: '3-j-6', 
    type: QuestionType.Judge, 
    content: '战争是阶级社会的特有现象。', 
    answer: 'Y',
    explanation: '战争随着私有制和阶级的出现而产生。'
  },
  { 
    id: '3-j-7', 
    type: QuestionType.Judge, 
    content: '军事思想作为独立的意识形态，始于封建社会。', 
    answer: 'N',
    explanation: '军事思想在奴隶社会就已经萌芽并逐步发展（如《军志》）。'
  },
  { 
    id: '3-j-8', 
    type: QuestionType.Judge, 
    content: '在具备一定的客观物质基础之上，军事思想正确与否决定战争胜败。', 
    answer: 'Y',
    explanation: '主观指导的正确性对战争胜负起决定性作用。'
  },
  { 
    id: '3-j-9', 
    type: QuestionType.Judge, 
    content: '在战争性质问题上，古人很早就将战争区分为正义和非正义两种不同的性质。', 
    answer: 'Y',
    explanation: '如“兵以义动”。'
  },
  { 
    id: '3-j-10', 
    type: QuestionType.Judge, 
    content: '在战争与政治的关系问题上，古人认识到战争对于政治的从属性，认为战争是现象，政治是本质。', 
    answer: 'Y',
    explanation: '正确理解了政治与战争的关系。'
  },

  // === Chapter 4: Modern Warfare ===
  // Fill
  { 
    id: '4-f-1', 
    type: QuestionType.Fill, 
    content: '以主战兵器作为划分战争形态的主要标准，将战争形态分为（ ）、（ ）、（ ）、（ ）。', 
    answer: '冷兵器战争 热兵器战争 机械化战争 信息化战争',
    explanation: '这是按主战兵器对战争形态的经典分类。'
  },
  { 
    id: '4-f-2', 
    type: QuestionType.Fill, 
    content: '冷兵器战争可分为三个阶段，即（ ）、（ ）、（ ）。', 
    answer: '石器时代 青铜器时代 铁器时代',
    explanation: '按材质划分冷兵器发展阶段。'
  },
  { 
    id: '4-f-3', 
    type: QuestionType.Fill, 
    content: '13 世纪中期中国创制的（ ），是世界上最早自发运用射击原理的管形射击火器。', 
    answer: '突火枪',
    explanation: '突火枪是现代管形火器的鼻祖。'
  },
  { 
    id: '4-f-4', 
    type: QuestionType.Fill, 
    content: '新军事革命的本质与核心是实现军队和武器装备的（ ）。', 
    answer: '信息化',
    explanation: '信息化是新军事革命的根本特征。'
  },
  { 
    id: '4-f-5', 
    type: QuestionType.Fill, 
    content: '美国社会预测学家（ ）将信息化战争称之为（ ）。', 
    answer: '托夫勒 第三次浪潮战争',
    explanation: '阿尔文·托夫勒在《第三次浪潮》中提出了这一概念。'
  },
  { 
    id: '4-f-6', 
    type: QuestionType.Fill, 
    content: '俄罗斯著名军事理论家斯里普琴科将信息化战争称之为（ ）。', 
    answer: '第六代战争',
    explanation: '斯里普琴科的代际划分理论。'
  },
  { 
    id: '4-f-7', 
    type: QuestionType.Fill, 
    content: '（ ）是与信息化战争相适应的基本作战形式。', 
    answer: '一体化联合作战',
    explanation: '信息化条件下，各军兵种必须高度融合，实行一体化联合作战。'
  },
  { 
    id: '4-f-8', 
    type: QuestionType.Fill, 
    content: '六维空间是指（ ）、（ ）、（ ）、（ ）、（ ）、（ ）。', 
    answer: '陆 海 空 天 网络电磁 认知领域',
    explanation: '现代战争空间已扩展到全维领域。'
  },
  { 
    id: '4-f-9', 
    type: QuestionType.Fill, 
    content: '（ ）是第二次世界大战中苏联卫国战争的转折点。', 
    answer: '斯大林格勒会战',
    explanation: '此役不仅是苏德战争转折点，也是二战转折点。'
  },
  { 
    id: '4-f-10', 
    type: QuestionType.Fill, 
    content: '把努力构建能够打赢信息化战争、有效履行使命任务的（ ）作为 2020 年前深化国防和军队改革目标。', 
    answer: '中国特色现代军事力量体系',
    explanation: '这是军改的阶段性目标。'
  },
  { 
    id: '4-f-11', 
    type: QuestionType.Fill, 
    content: '（ ）年（ ）月，美国在日本投下了两颗原子弹，宣告核时代的到来。', 
    answer: '1945 8',
    explanation: '广岛和长崎原子弹爆炸震惊世界。'
  },
  { 
    id: '4-f-12', 
    type: QuestionType.Fill, 
    content: '信息化战争中的体系较量主要体现在“三大系统”的对抗上。即（ ）、（ ）、（ ）。', 
    answer: '战场认知系统 战场通信系统 指挥控制系统',
    explanation: 'C4ISR系统的核心对抗。'
  },
  { 
    id: '4-f-13', 
    type: QuestionType.Fill, 
    content: '随着“信息化”最终取代“机械化”的主导地位，战争将由（ ）为中心转向以（ ）为中心。', 
    answer: '平台 体系',
    explanation: '平台中心战向网络中心战/体系中心战转变。'
  },
  { 
    id: '4-f-14', 
    type: QuestionType.Fill, 
    content: '信息化战争是人类社会由（ ）步入（ ）的产物。', 
    answer: '工业社会 信息社会',
    explanation: '战争形态与社会形态紧密相关。'
  },
  { 
    id: '4-f-15', 
    type: QuestionType.Fill, 
    content: '军事创新主要包括军事（ ）创新、军事（ ）创新和军事（ ）创新。', 
    answer: '理论 技术 制度',
    explanation: '军事创新的三大支柱。'
  },
  { 
    id: '4-f-16', 
    type: QuestionType.Fill, 
    content: '（ ），准备打才可能不必打，越不能打越可能挨打。', 
    answer: '能战方能止战',
    explanation: '强大的战争能力是遏制战争的前提。'
  },
  { 
    id: '4-f-17', 
    type: QuestionType.Fill, 
    content: '机械化战争围绕“物质和能量对抗”这一核心，沿（ ）、（ ）和（ ）三大轴线对抗发展。', 
    answer: '火力 机动力 突击力',
    explanation: '机械化战争强调火力、机动和防护（突击）的结合。'
  },
  { 
    id: '4-f-18', 
    type: QuestionType.Fill, 
    content: '信息化战争发展过程将经历由低级到高级的（ ）、（ ）、（ ）三个阶段。', 
    answer: '数字化 网络化 智能化',
    explanation: '信息化发展的必然逻辑。'
  },
  { 
    id: '4-f-19', 
    type: QuestionType.Fill, 
    content: '机械化战争理论的核心是（ ）。', 
    answer: '坦克制胜论',
    explanation: '机械化战争初期，坦克作为突击力量的核心地位。'
  },
  { 
    id: '4-f-20', 
    type: QuestionType.Fill, 
    content: '在信息化战争中武器装备的作战效能则主要是由( )。', 
    answer: '信息主导',
    explanation: '信息成为倍增器，主导效能发挥。'
  },
  { 
    id: '4-f-21', 
    type: QuestionType.Fill, 
    content: '在长期的中国革命战争过程中...我军采取的基本作战形式是( )、( )、( )。', 
    answer: '运动战 阵地战 游击战',
    explanation: '毛泽东军事思想中的三种基本作战形式。'
  },
  { 
    id: '4-f-22', 
    type: QuestionType.Fill, 
    content: '在信息化条件下，( )已发展成为一种具有普遍意义的作战理念，成为诸军兵种部队作战的基本形式。', 
    answer: '联合作战',
    explanation: '联合作战是信息化战争的常态。'
  },
  { 
    id: '4-f-23', 
    type: QuestionType.Fill, 
    content: '美军研发的( )系统，使战场综合电子信息系统和所有武器系统实现了一体化。', 
    answer: 'C4KISR',
    explanation: '指挥、控制、通信、计算机、杀伤、情报、监视、侦察一体化。'
  },

  // Choice
  {
    id: '4-c-1',
    type: QuestionType.Single,
    content: '党的十九大报告明确提出...力争到（ ）年基本实现国防和军队现代化。',
    options: opts('二○二五', '二○三五', '二○四五', '二○五○'),
    answer: 'B',
    explanation: '2035年基本实现国防和军队现代化。'
  },
  {
    id: '4-c-2',
    type: QuestionType.Single,
    content: '在信息化战争中，（ ）成为衡量双方力量优劣的首要标志。',
    options: opts('火力优势', '兵力优势', '机动优势', '信息优势'),
    answer: 'D',
    explanation: '制信息权成为战场制高点。'
  },
  {
    id: '4-c-3',
    type: QuestionType.Multi,
    content: '太空战的作战样式主要包括（ ）。',
    options: opts('导弹拦截战', '卫星攻击战', '天对地攻击战', '太空作战平台攻防战'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '太空战场的主要对抗形式。'
  },
  {
    id: '4-c-4',
    type: QuestionType.Single,
    content: '首次将网络战用于实战的是( )。',
    options: opts('海湾战争', '科索沃战争', '阿富汗战争', '伊拉克战争'),
    answer: 'A',
    explanation: '海湾战争中，美军首次实施了初步的网络攻击。'
  },
  {
    id: '4-c-5',
    type: QuestionType.Single,
    content: '（ ）中，“快速决定性作战”理论通过了实战的考验。',
    options: opts('海湾战争', '科索沃战争', '阿富汗战争', '伊拉克战争'),
    answer: 'D',
    explanation: '伊拉克战争展示了快速决定性作战的威力。'
  },
  {
    id: '4-c-6',
    type: QuestionType.Multi,
    content: '信息化战争中的网络战分为（ ）。',
    options: opts('战略网络战', '战役网络战', '战术网络战', '战场网络战'),
    answer: ['A', 'D'],
    explanation: '主要分为战略层面和战场战术层面。'
  },
  {
    id: '4-c-7',
    type: QuestionType.Single,
    content: '科索沃战争是北约在战区外指挥的规模较大的局部战争，以（ ）为主要交战方式。',
    options: opts('近距离非接触精确作战', '远距离非接触精确作战', '远距离非线性精确作战', '远距离非线性精确作战'),
    answer: 'B',
    explanation: '非接触作战是科索沃战争的显著特点。'
  },
  {
    id: '4-c-8',
    type: QuestionType.Multi,
    content: '新军事革命的主要内容包括（ ）。',
    options: opts('创新军事技术', '创新体制编制', '创新军事理论', '创新作战方式'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '全方位变革。'
  },
  {
    id: '4-c-9',
    type: QuestionType.Multi,
    content: '战争的特点主要有（ ）。',
    options: opts('政治性', '暴力性', '有限性', '可控性'),
    answer: ['A', 'B', 'C'],
    explanation: '战争是政治的延续（政治性），是流血的政治（暴力性），现代战争往往受限（有限性）。'
  },
  {
    id: '4-c-10',
    type: QuestionType.Single,
    content: '（ ）战争中，F-22 战斗机首次参加实战。',
    options: opts('利比亚', '叙利亚', '阿富汗', '伊拉克'),
    answer: 'B',
    explanation: 'F-22在打击叙利亚境内ISIS目标时首次实战。'
  },

  // Judge
  { 
    id: '4-j-1', 
    type: QuestionType.Judge, 
    content: '铜器时代的到来标志着冷兵器进入了成熟阶段。', 
    answer: 'N',
    explanation: '铁器时代标志着冷兵器成熟。'
  },
  { 
    id: '4-j-2', 
    type: QuestionType.Judge, 
    content: '俄罗斯著名军事理论家斯里普琴科...将信息化战争称之为“第五代战争”。', 
    answer: 'N',
    explanation: '斯里普琴科称之为“第六代战争”。'
  },
  { 
    id: '4-j-3', 
    type: QuestionType.Judge, 
    content: '一场军事革命的完成，是以军队组织结构调整的最终实现为标志。', 
    answer: 'Y',
    explanation: '体制编制调整往往滞后于技术和理论，是革命完成的标志。'
  },
  { 
    id: '4-j-4', 
    type: QuestionType.Judge, 
    content: '在现代科技发展到信息时代的今天，战争仍然是...军事对抗行为。', 
    answer: 'Y',
    explanation: '战争的本质属性未变。'
  },
  { 
    id: '4-j-5', 
    type: QuestionType.Judge, 
    content: '先进的军事理论，历来是武器装备和军队建设的先导，也是战争制胜的前提条件。', 
    answer: 'Y',
    explanation: '理论先导作用。'
  },
  { 
    id: '4-j-7', 
    type: QuestionType.Judge, 
    content: '一般来说，在一场全面军事革命中，最先发生变化的是军事技术和武器装备。', 
    answer: 'Y',
    explanation: '技术是最活跃的因素。'
  },
  { 
    id: '4-j-8', 
    type: QuestionType.Judge, 
    content: '导弹拦截战是太空战的一种作战样式。', 
    answer: 'Y',
    explanation: '反导作战往往涉及太空空间。'
  },
  { 
    id: '4-j-9', 
    type: QuestionType.Judge, 
    content: '机械化战争是以平台为中心，信息化战争则是以体系为中心。', 
    answer: 'Y',
    explanation: '核心区别。'
  },
  { 
    id: '4-j-10', 
    type: QuestionType.Judge, 
    content: '战争目的的有限性以及战争的范围和使用手段的可控性是现代战争的两个重要特征。', 
    answer: 'Y',
    explanation: '可控性是现代战争的重要特征。'
  },
  { 
    id: '4-j-11', 
    type: QuestionType.Judge, 
    content: '在信息化战争中，信息优势取代火力、机动力成为衡量双方力量优劣的首要标志。', 
    answer: 'Y',
    explanation: '信息优势是制胜关键。'
  },
  { 
    id: '4-j-12', 
    type: QuestionType.Judge, 
    content: '联合作战是信息化战争的基本作战形式。', 
    answer: 'N',
    explanation: '应为“一体化联合作战”，强调深度融合。'
  },
  { 
    id: '4-j-13', 
    type: QuestionType.Judge, 
    content: '没有制天权，就不可能掌握制信息权和制空权，也就没有制海、制陆和制电磁权。', 
    answer: 'Y',
    explanation: '天权是制高点。'
  },

  // === Chapter 5: Informatized Equipment ===
  // Fill
  { 
    id: '5-f-1', 
    type: QuestionType.Fill, 
    content: '（ ）是军队现代化的重要标志，是国家安全和民族复兴的重要支撑。', 
    answer: '武器装备',
    explanation: '先进的武器装备是军队现代化的物质基础。'
  },
  { 
    id: '5-f-2', 
    type: QuestionType.Fill, 
    content: '（ ）是装有大量电子设备并与军事信息系统联网的装甲车辆、作战飞机、作战舰艇等。', 
    answer: '信息化作战平台',
    explanation: '信息化作战平台是信息战的节点。'
  },
  { 
    id: '5-f-3', 
    type: QuestionType.Fill, 
    content: '（ ）是我国完全自主研制的新型万吨级驱逐舰。', 
    answer: '055型驱逐舰',
    explanation: '055大驱是我国海军现代化的标志性装备。'
  },
  { 
    id: '5-f-4', 
    type: QuestionType.Fill, 
    content: '（ ）是世界上第一种完全隐身的现役战略轰炸机。', 
    answer: 'B-2',
    explanation: 'B-2“幽灵”轰炸机。'
  },
  { 
    id: '5-f-5', 
    type: QuestionType.Fill, 
    content: '（ ）是综合电子信息系统的核心。', 
    answer: '指挥控制系统',
    explanation: 'C2系统是大脑。'
  },
  { 
    id: '5-f-6', 
    type: QuestionType.Fill, 
    content: '（ ）是指工作原理、毁伤机理和作战运用方式与传统武器有显著不同的各类高技术武器的统称。', 
    answer: '新概念武器',
    explanation: '如激光武器、动能武器等。'
  },
  { 
    id: '5-f-7', 
    type: QuestionType.Fill, 
    content: '（ ）的出现，被称为战争史上继火药、核武器之后的“第三次革命”。', 
    answer: '人工智能武器',
    explanation: 'AI武器将改变战争规则。'
  },
  { 
    id: '5-f-8', 
    type: QuestionType.Fill, 
    content: '（ ）期间,无线电台大量装备部队,电子战开始出现。', 
    answer: '第一次世界大战',
    explanation: '一战中电子对抗初现端倪。'
  },
  { 
    id: '5-f-9', 
    type: QuestionType.Fill, 
    content: '2011 年开始的（ ），新的信息化装备被广泛应用，战斗机器人开始进入战场。', 
    answer: '叙利亚战争',
    explanation: '叙利亚战场成为新武器试验场。'
  },
  { 
    id: '5-f-10', 
    type: QuestionType.Fill, 
    content: '当前世界新军事革命的核心是（ ）。', 
    answer: '信息化革命',
    explanation: '信息化是核心。'
  },
  { 
    id: '5-f-11', 
    type: QuestionType.Fill, 
    content: '（ ）是美国陆军主战坦克中最先进的型号。', 
    answer: 'M1A2 SEP坦克',
    explanation: 'M1艾布拉姆斯的最新改进型。'
  },
  { 
    id: '5-f-12', 
    type: QuestionType.Fill, 
    content: '潜艇按动力分为（ ）潜艇与（ ）潜艇。', 
    answer: '常规动力 核动力',
    explanation: '主要分类方式。'
  },
  { 
    id: '5-f-13', 
    type: QuestionType.Fill, 
    content: '（ ）是美军第三代核动力航空母舰，是目前全世界最大的航空母舰。', 
    answer: '“福特”级航空母舰',
    explanation: '福特级是最新一代。'
  },
  { 
    id: '5-f-14', 
    type: QuestionType.Fill, 
    content: '2015 年 8 月 1 日，俄正式成立（ ）。', 
    answer: '空天军',
    explanation: '俄罗斯整合空军和空天防御军成立空天军。'
  },
  { 
    id: '5-f-15', 
    type: QuestionType.Fill, 
    content: '（ ）是中国自行研制的全球卫星导航定位与通信系统。', 
    answer: '“北斗”卫星导航定位系统',
    explanation: '北斗是我国自主建设的卫星导航系统。'
  },
  { 
    id: '5-f-16', 
    type: QuestionType.Fill, 
    content: '（ ），是目前世界上唯一覆盖各种类型弹道导弹的陆基弹道导弹系列。', 
    answer: '东风系列导弹',
    explanation: '东风快递，使命必达。'
  },
  { 
    id: '5-f-17', 
    type: QuestionType.Fill, 
    content: 'C4KISR 系统即（ ）、（ ）、（ ）、（ ）、（ ）、（ ）、（ ）、（ ）系统的简称。', 
    answer: '指挥 控制 通信 计算机 杀伤 情报 监视 侦察',
    explanation: '现代指挥信息系统的全称。'
  },
  { 
    id: '5-f-18', 
    type: QuestionType.Fill, 
    content: '“战斧”巡航导弹在航行中采用（ ）加（ ）和（ ）。', 
    answer: '惯性制导 地形匹配制导 景象匹配',
    explanation: '复合制导保证了高精度。'
  },

  // Choice
  {
    id: '5-c-1',
    type: QuestionType.Single,
    content: '信息化装备的核心是（ ）。',
    options: opts('军事通讯系统', '军事侦察系统', '军事信息系统', '军事导航系统'),
    answer: 'C',
    explanation: '军事信息系统将各类装备联为一体。'
  },
  {
    id: '5-c-2',
    type: QuestionType.Multi,
    content: '陆军平台的隐身波段应该覆盖（ ）波段。',
    options: opts('声', '雷达', '红外', '可见光'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '全频谱隐身。'
  },
  {
    id: '5-c-3',
    type: QuestionType.Single,
    content: '美陆军的 M 系列的坦克装甲车,俄罗斯的 T 系列坦克等都是（ ）的地面主战装备。',
    options: opts('标准化', '通用化', '体系化', '系列化'),
    answer: 'D',
    explanation: '系列化发展。'
  },
  {
    id: '5-c-4',
    type: QuestionType.Single,
    content: '（ ）期间,航空母舰开始广泛运用。',
    options: opts('第一次世界大战', '第二次世界大战', '海湾战争', '伊拉克战争'),
    answer: 'B',
    explanation: '二战中航母取代战列舰成为海战主角。'
  },
  {
    id: '5-c-5',
    type: QuestionType.Multi,
    content: '第五代超声速战斗机的代表机型有（ ）。',
    options: opts('F-22', '歼-20', '苏-57', 'B-2'),
    answer: ['A', 'B', 'C'],
    explanation: 'B-2是轰炸机，不是战斗机。'
  },
  {
    id: '5-c-6',
    type: QuestionType.Multi,
    content: '载人航天器主要包括( )。',
    options: opts('载人飞船', '空间站', '航天飞机', '空天飞机'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '各类载人航天器。'
  },
  {
    id: '5-c-7',
    type: QuestionType.Single,
    content: '一般认为直接命中概率达（ ）以上的制导武器才能称为精确制导武器。',
    options: opts('40%', '50%', '60%', '70%'),
    answer: 'B',
    explanation: '50%是精确制导武器的门槛标准。'
  },
  {
    id: '5-c-8',
    type: QuestionType.Single,
    content: '（ ）成为美国国防部的第 11 个联合作战司令部。',
    options: opts('印太司令部', '网络司令部', '特种作战司令部', '太空司令部'),
    answer: 'D',
    explanation: '美军成立太空司令部，重视太空作战。'
  },
  {
    id: '5-c-9',
    type: QuestionType.Multi,
    content: '按装载平台的不同, 信息化装备可分为（ ）。',
    options: opts('陆上信息化装备', '海上信息化装备', '空中信息化装备', '太空信息化装备'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '按平台分类。'
  },
  {
    id: '5-c-10',
    type: QuestionType.Single,
    content: '（ ）成为信息化装备全面走上战争舞台的标志。',
    options: opts('海湾战争', '利比亚战争', '伊拉克战争', '叙利亚战争'),
    answer: 'A',
    explanation: '海湾战争被视为第一场高科技局部战争。'
  },
  {
    id: '5-c-11',
    type: QuestionType.Multi,
    content: '电子战系统按运载平台主要区分为( )。',
    options: opts('地面电子战系统', '舰载电子战系统', '机载电子战系统', '星载电子战系统'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '全平台电子战。'
  },
  {
    id: '5-c-12',
    type: QuestionType.Single,
    content: '（ ）年，第一艘超级战列舰“无畏”号的下水,开创了“大舰巨炮”时代。',
    options: opts('1904', '1905', '1906', '1907'),
    answer: 'B',
    explanation: '1905年（或1906服役）无畏号下水。'
  },
  {
    id: '5-c-13',
    type: QuestionType.Single,
    content: '( )年 10 月 4 日，苏联把世界上第一颗人造地球卫星送入地球近地轨道。',
    options: opts('1957', '1958', '1959', '1968'),
    answer: 'A',
    explanation: '1957年，斯普特尼克时刻。'
  },
  {
    id: '5-c-13-2',
    type: QuestionType.Single,
    content: '( )年 8 月，美国间谍卫星“发现者”13 号回收成功，标志着人类开始利用太空进行军事活动。',
    options: opts('1959', '1960', '1961', '1962'),
    answer: 'B',
    explanation: '1960年，军事航天起步。'
  },
  {
    id: '5-c-14',
    type: QuestionType.Multi,
    content: '新概念武器与其它武器本质的区别，主要表现在( )等方面。',
    options: opts('基本原理不同', '杀伤机理不同', '作战方式不同', '使用时机不同'),
    answer: ['A', 'B', 'C', 'D'],
    explanation: '新概念武器在原理和机理上有质的突破。'
  },
  {
    id: '5-c-15',
    type: QuestionType.Single,
    content: '化学武器大规模使用始于（ ）。',
    options: opts('第一次世界大战', '第二次世界大战', '美侵朝战争', '美侵越战争'),
    answer: 'A',
    explanation: '一战中伊普尔战役首次大规模使用毒气。'
  },

  // Judge
  { 
    id: '5-j-1', 
    type: QuestionType.Judge, 
    content: '商、周时期的战车是最早的陆战平台,乘员有明确的分工与协调。', 
    answer: 'Y',
    explanation: '车战是当时的主要作战方式。'
  },
  { 
    id: '5-j-2', 
    type: QuestionType.Judge, 
    content: '第一次世界大战期间，雷达投入作战使用...是当时电子战的重要装备。', 
    answer: 'N',
    explanation: '雷达是二战前夕发明的（约1935年），一战尚未应用。'
  },
  { 
    id: '5-j-3', 
    type: QuestionType.Judge, 
    content: '军队信息化建设的重点是发展信息化武器装备。', 
    answer: 'Y',
    explanation: '装备是信息化的物质载体。'
  },
  { 
    id: '5-j-4', 
    type: QuestionType.Judge, 
    content: '美国人于 1917 年发明了自行火炮。', 
    answer: 'N',
    explanation: '法国人最早研制。'
  },
  { 
    id: '5-j-5', 
    type: QuestionType.Judge, 
    content: '无人化兵器登上战争舞台，必将对传统的军事思想...带来一系列新的变革和挑战。', 
    answer: 'Y',
    explanation: '无人化是未来战争的重要趋势。'
  },
  { 
    id: '5-j-6', 
    type: QuestionType.Judge, 
    content: '作战平台的大型化和重量化是陆上装备的重要发展趋势之一。', 
    answer: 'N',
    explanation: '趋势是轻型化、隐身化、无人化。'
  },
  { 
    id: '5-j-7', 
    type: QuestionType.Judge, 
    content: '智能化作战平台归根结底仍然是人的能力的延伸和发展。', 
    answer: 'Y',
    explanation: '人是战争的决定因素，智能机器是工具。'
  },
  { 
    id: '5-j-8', 
    type: QuestionType.Judge, 
    content: 'F-35 被认为是第五代战斗机的典型代表。', 
    answer: 'N',
    explanation: 'F-22是典型代表，F-35是低成本多用途配合机型。（注：PDF原文答案为错，可能认为F-22更典型，或强调F-35的问题，按原文答案为准）。实际上F-35也是五代机，但题目可能设陷。'
  },
  { 
    id: '5-j-9', 
    type: QuestionType.Judge, 
    content: '“直接命中”也包括战斗部爆炸后形成的破片直接命中目标并将它击毁。', 
    answer: 'Y',
    explanation: '这是直接命中的广义理解。'
  },
  { 
    id: '5-j-10', 
    type: QuestionType.Judge, 
    content: '第一次世界大战时期，人类战争史上第一次使用也是唯一次使用核武器。', 
    answer: 'N',
    explanation: '是第二次世界大战。'
  },
  { 
    id: '5-j-11', 
    type: QuestionType.Judge, 
    content: '1915 年,法军制成了世界上第一辆坦克。', 
    answer: 'N',
    explanation: '英国人发明了第一辆坦克（马克I型）。'
  },
  { 
    id: '5-j-12', 
    type: QuestionType.Judge, 
    content: '潜艇最大的特点是隐蔽性好，这是其他任何兵器无法比拟的。', 
    answer: 'Y',
    explanation: '隐蔽性是潜艇的生命。'
  },
  { 
    id: '5-j-13', 
    type: QuestionType.Judge, 
    content: '次声波是频率在 20 赫兹以下的波，人类的耳朵可以听到。', 
    answer: 'N',
    explanation: '人耳听不到次声波。'
  },
  { 
    id: '5-j-14', 
    type: QuestionType.Judge, 
    content: '20 世纪 80 年代以来,陆上作战平台进入了信息化时期。', 
    answer: 'Y',
    explanation: '数字化部队建设开始。'
  },
  { 
    id: '5-j-15', 
    type: QuestionType.Judge, 
    content: 'C-17 运输机是美国空军现役最大的战略运输机。', 
    answer: 'N',
    explanation: 'C-5“银河”是最大的。'
  },
];
