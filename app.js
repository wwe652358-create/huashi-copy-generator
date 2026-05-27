/* ===================================================================
   画室招生文案生成器 — app.js
   =================================================================== */

// ==============================
// 一、场景描述词库
// ==============================

const SCENE_CONTEXT = {
  '春季班招生': {
    season: '春天', mood: '万物复苏，创意萌芽的好时节',
    hook: '春天是孩子想象力的播种季',
    urgency: '春季班名额有限',
    tag: '#春季班招生 #少儿美术 #画画',
  },
  '暑假班招生': {
    season: '暑假', mood: '漫长的暑假，给孩子一个充实的艺术假期',
    hook: '暑假不虚度，来画室度过一个色彩斑斓的夏天',
    urgency: '暑假班早鸟优惠进行中',
    tag: '#暑假班 #暑期兴趣班 #少儿美术',
  },
  '寒假班招生': {
    season: '寒假', mood: '寒假虽短，但足够孩子打开艺术的大门',
    hook: '寒假来画画，新年作品带回家',
    urgency: '寒假班火热报名中',
    tag: '#寒假班 #少儿美术 #新年活动',
  },
  '周末兴趣班': {
    season: '周末', mood: '周末不只是补习，让孩子在画笔中找到快乐',
    hook: '把周末还给孩子，还给色彩',
    urgency: '周末班少量名额',
    tag: '#周末兴趣班 #少儿美术 #素质教育',
  },
  '试听课邀请': {
    season: '', mood: '先体验，再决定，给孩子一个尝试的机会',
    hook: '不确定孩子喜不喜欢？来试一节就知道了',
    urgency: '试听名额每日限 5 组',
    tag: '#免费试听 #少儿美术 #体验课',
  },
  '节日主题活动': {
    season: '节日', mood: '节日是最好的教育时机，用画笔记录特别的时光',
    hook: '每个节日，都是孩子表达爱的机会',
    urgency: '节日主题活动名额有限',
    tag: '#节日活动 #亲子活动 #少儿美术',
  },
  '学员作品展示': {
    season: '', mood: '孩子的每一幅画，都是成长的印记',
    hook: '看看我们的孩子们有多棒',
    urgency: '',
    tag: '#少儿美术作品 #画画 #儿童画',
  },
  '老带新活动': {
    season: '', mood: '好朋友一起学画画，快乐加倍',
    hook: '最好的推荐，来自最信任的人',
    urgency: '老带新优惠限时进行中',
    tag: '#老带新 #推荐有礼 #少儿美术',
  },
};

// ==============================
// 二、模板引擎
// ==============================

function pick(data, field, fallback) {
  return (data[field] && data[field].trim()) || fallback;
}

function has(data, field) {
  return data[field] && data[field].trim().length > 0;
}

function scenarioCtx(data) {
  return SCENE_CONTEXT[data.scenario] || SCENE_CONTEXT['春季班招生'];
}

/* ---------- 朋友圈文案 ---------- */
function genMomentsGentle(data) {
  const s = scenarioCtx(data);
  const name = pick(data, 'studioName', '我们画室');
  const course = pick(data, 'courseName', '美术课');
  const age = pick(data, 'ageRange', '4-12 岁');
  const addr = pick(data, 'address', '');
  const price = pick(data, 'price', '');
  const trial = has(data, 'freeTrial');

  const lines = [];
  lines.push(s.hook + '。');
  lines.push('');
  if (s.season) lines.push(s.season + '来了，' + s.mood + '。');
  lines.push(name + '的「' + course + '」正在招生，适合 ' + age + ' 的小朋友。');
  if (has(data, 'highlights')) lines.push('课程特色：' + pick(data, 'highlights', ''));
  if (has(data, 'schedule')) lines.push('上课时间：' + pick(data, 'schedule', ''));
  if (price) lines.push('当前优惠：' + price);
  lines.push('');
  lines.push('我们不做流水线式的培训，每个孩子都有自己的节奏。老师会蹲下来，和孩子一起看世界，再用画笔表达出来。');
  if (trial) lines.push('欢迎带孩子来免费试听一节，感受一下画室的氛围，不报名也没关系。');
  if (addr) lines.push('');
  if (addr) lines.push('画室地址：' + addr);
  lines.push('');
  if (has(data, 'contact')) lines.push('想了解的家长可以直接私信我，或者留言，我会一一回复～');

  return lines.join('\n');
}

function genMomentsProfessional(data) {
  const s = scenarioCtx(data);
  const name = pick(data, 'studioName', '本画室');
  const course = pick(data, 'courseName', '美术课程');
  const age = pick(data, 'ageRange', '适龄儿童');
  const price = pick(data, 'price', '');
  const addr = pick(data, 'address', '');

  const lines = [];
  lines.push('【招生通知】' + name + ' · ' + course);
  lines.push('');
  lines.push('招生对象：' + age);
  if (has(data, 'courseType')) lines.push('课程方向：' + pick(data, 'courseType', ''));
  if (has(data, 'schedule')) lines.push('课程时间：' + pick(data, 'schedule', ''));
  if (has(data, 'highlights')) lines.push('课程亮点：' + pick(data, 'highlights', ''));
  if (price) lines.push('活动价格：' + price);
  if (addr) lines.push('上课地址：' + addr);
  lines.push('');
  if (s.urgency) lines.push('【' + s.urgency + '】');
  if (has(data, 'contact')) lines.push('咨询/报名：' + pick(data, 'contact', ''));
  if (has(data, 'freeTrial')) lines.push('支持免费试听，欢迎预约体验。');

  return lines.join('\n');
}

function genMomentsXHS(data) {
  const s = scenarioCtx(data);
  const name = pick(data, 'studioName', '我们画室');
  const course = pick(data, 'courseName', '美术课');
  const price = pick(data, 'price', '');

  const lines = [];
  lines.push('姐妹们！发现一家宝藏画室 ' + name + '！');
  lines.push('');
  lines.push('最近给娃报了一个「' + course + '」，真的超出预期！');
  if (has(data, 'highlights')) lines.push(pick(data, 'highlights', ''));
  lines.push('老师特别有耐心，不是那种应付式的教学，是真的在启发孩子的创造力和审美 ' + (Math.random() > 0.5 ? '✨' : ''));
  lines.push('');
  lines.push('每次下课孩子都舍不得走，回家还会主动画给我们看，老母亲很欣慰 ' + (Math.random() > 0.5 ? '🥹' : ''));
  if (price) lines.push('而且现在 ' + price + '，性价比真的很高！');
  if (has(data, 'freeTrial')) lines.push('可以先约免费试听课，试试看再说～');
  lines.push('');
  if (has(data, 'contact')) lines.push('想了解的姐妹私信我，我把老师联系方式发你 ' + (Math.random() > 0.5 ? '💌' : ''));

  return lines.join('\n');
}

/* ---------- 小红书标题 ---------- */
function genXHSTitlesGentle(data) {
  const name = pick(data, 'studioName', '画室');
  const course = pick(data, 'courseName', '美术课');
  const age = pick(data, 'ageRange', '小朋友');
  const s = scenarioCtx(data);

  return [
    '孩子学画画一年了，想说几句心里话',
    age + '的家长看过来，' + name + '的' + course + '真的不一样',
    '不卷不鸡娃，我们就这样安安静静学画画',
    '在' + name + '，每一幅画都被认真对待',
    '为什么我坚持让孩子学画画？答案在这里',
    s.season + s.mood + '｜' + name + '招生中',
    '给孩子选画室，我看重这三点',
  ];
}

function genXHSTitlesProfessional(data) {
  const name = pick(data, 'studioName', '画室');
  const course = pick(data, 'courseName', '美术课程');
  const age = pick(data, 'ageRange', '适龄');
  const s = scenarioCtx(data);

  return [
    name + '｜' + course + '｜' + age + '｜' + s.season + '招新',
    '孩子在' + name + '学了一学期，变化有多大？',
    '美术启蒙关键期，选对画室比选对教材更重要',
    name + '招生简章｜' + course + '｜小班教学｜欢迎试听',
    '画室老师说实话：儿童学画画的三大误区',
    s.season + '限定｜' + name + '｜' + course + '招募小学员',
    '专业画室 vs 随便学学，区别到底在哪里？',
  ];
}

function genXHSTitlesXHS(data) {
  const name = pick(data, 'studioName', '这家画室');
  const course = pick(data, 'courseName', '美术课');
  const age = pick(data, 'ageRange', '娃');
  const price = pick(data, 'price', '价格美丽');
  const s = scenarioCtx(data);

  const titles = [
    '绝了！' + name + '的' + course + '，' + age + '学完变化太大了',
    '挖到宝了 ' + name + '的' + course + '也太香了吧',
    '后悔没早点报！' + name + '的画画课真的可',
    '这个' + course + '直接冲！' + price,
    '闺蜜推荐的画室绝了，' + age + '学得停不下来',
    s.season + '给娃安排了' + course + '，太值了！',
    '求求了，家长们都去看看' + name + '的试听课',
    '一节课就爱上了 ' + name + '的' + course + '实录',
    '家有' + age + '的看过来，这个画室真的不一样',
  ];
  return titles;
}

/* ---------- 小红书正文 ---------- */
function genXHSBodyGentle(data) {
  const s = scenarioCtx(data);
  const name = pick(data, 'studioName', '我们画室');
  const course = pick(data, 'courseName', '美术课');
  const age = pick(data, 'ageRange', '小朋友');
  const addr = pick(data, 'address', '');

  const lines = [];
  lines.push('今天想跟大家聊聊孩子学画画这件事。');
  lines.push('');
  lines.push('其实一开始给孩子报' + course + '，没想太多，就是想让他有一个可以安静下来的地方。没想到一学就是大半年，变化真的很大。');
  lines.push('');
  lines.push('关于「' + name + '」');
  if (has(data, 'highlights')) lines.push(pick(data, 'highlights', ''));
  lines.push('适合年龄：' + age);
  if (has(data, 'schedule')) lines.push('上课时间：' + pick(data, 'schedule', ''));
  lines.push('');
  lines.push('最让我放心的是，这里的老师是真的爱孩子。他们不会要求孩子必须画成什么样，而是顺着孩子的兴趣去引导。每次下课，孩子都特别有成就感。');
  if (has(data, 'freeTrial')) lines.push('');
  if (has(data, 'freeTrial')) lines.push('如果还在犹豫要不要让孩子学画画的家长，可以先去试听一节，看看孩子的反应再做决定。');
  if (addr) lines.push('');
  if (addr) lines.push('我们在 ' + addr + '，欢迎来玩。');
  lines.push('');
  lines.push(s.tag);

  return lines.join('\n');
}

function genXHSBodyProfessional(data) {
  const s = scenarioCtx(data);
  const name = pick(data, 'studioName', '本画室');
  const course = pick(data, 'courseName', '美术课程');
  const age = pick(data, 'ageRange', '适龄儿童');
  const price = pick(data, 'price', '');
  const addr = pick(data, 'address', '');

  const lines = [];
  lines.push('【' + name + '】' + s.season + '招生正式启动');
  lines.push('');
  lines.push('课程名称：' + course);
  lines.push('招生对象：' + age);
  if (has(data, 'courseType')) lines.push('课程类型：' + pick(data, 'courseType', ''));
  if (has(data, 'schedule')) lines.push('上课时间：' + pick(data, 'schedule', ''));
  lines.push('');
  lines.push('为什么选择我们：');
  lines.push('1. 小班制教学，每班不超过 8 人，确保每个孩子都能得到充分关注');
  lines.push('2. 专业美院体系课程，从启蒙到进阶有完整的学习路径');
  if (has(data, 'highlights')) lines.push('3. ' + pick(data, 'highlights', ''));
  lines.push('');
  if (price) lines.push('费用说明：' + price);
  if (has(data, 'freeTrial')) lines.push('试听政策：支持免费试听一节课');
  if (addr) lines.push('');
  if (addr) lines.push('画室地址：' + addr);
  if (has(data, 'contact')) lines.push('联系方式：' + pick(data, 'contact', ''));
  lines.push('');
  lines.push(s.tag);

  return lines.join('\n');
}

function genXHSBodyXHS(data) {
  const s = scenarioCtx(data);
  const name = pick(data, 'studioName', '这家画室');
  const course = pick(data, 'courseName', '美术课');
  const age = pick(data, 'ageRange', '娃');
  const price = pick(data, 'price', '');
  const addr = pick(data, 'address', '');
  const trial = has(data, 'freeTrial');

  const emojis = ['✨', '🎨', '🖌️', '💫', '🌟', '🧒', '🖼️'];
  var e = function() { return emojis[Math.floor(Math.random() * emojis.length)]; };

  var lines = [];
  lines.push('哈喽宝子们 ' + e());
  lines.push('');
  lines.push('今天必须给大家安利一下 ' + name + ' 的 ' + course + '！');
  lines.push('');
  lines.push(e() + ' 适合年龄：' + age);
  if (has(data, 'schedule')) lines.push(e() + ' 上课时间：' + pick(data, 'schedule', ''));
  if (has(data, 'highlights')) lines.push(e() + ' 亮点：' + pick(data, 'highlights', ''));
  lines.push('');
  lines.push('带娃上了一个月，最大的感受就是——老师太会教了！不是那种让孩子照着画的模式，而是引导孩子自己去观察、去想象。每节课的作品都不一样，能看出来孩子真的有在思考。');
  lines.push('');
  if (price) lines.push(e() + ' 价格：' + price);
  if (trial) lines.push(e() + ' 支持免费试听！先体验再决定');
  if (addr) lines.push(e() + ' 地址：' + addr);
  lines.push('');
  lines.push('真心觉得好的画室值得被更多人看到 ' + e());
  if (has(data, 'contact')) lines.push('感兴趣的宝子可以戳我，帮你们约试听～');
  lines.push('');
  lines.push(s.tag + ' #画室推荐 #儿童美育');

  return lines.join('\n');
}

/* ---------- 家长群通知 ---------- */
function genParentNoticeGentle(data) {
  const name = pick(data, 'studioName', '画室');
  const course = pick(data, 'courseName', '美术课');
  const age = pick(data, 'ageRange', '小朋友');
  const s = scenarioCtx(data);
  const price = pick(data, 'price', '');
  const addr = pick(data, 'address', '');
  const trial = has(data, 'freeTrial');

  const lines = [];
  lines.push('各位家长好呀～');
  lines.push('');
  lines.push('跟大家分享一个消息：' + name + '的' + course + '开始招生啦！');
  lines.push('');
  lines.push('适合年龄：' + age);
  if (has(data, 'highlights')) lines.push('课程特点：' + pick(data, 'highlights', ''));
  if (has(data, 'schedule')) lines.push('上课时间：' + pick(data, 'schedule', ''));
  if (price) lines.push('目前优惠：' + price);
  if (addr) lines.push('上课地点：' + addr);
  lines.push('');
  if (trial) lines.push('可以免费试听一节，带孩子来感受一下，觉得合适再报名。');
  if (has(data, 'contact')) lines.push('有需要的家长可以私聊我，或者直接联系：' + pick(data, 'contact', ''));
  lines.push('');
  lines.push('—— ' + name);

  return lines.join('\n');
}

function genParentNoticeProfessional(data) {
  const name = pick(data, 'studioName', '画室');
  const course = pick(data, 'courseName', '美术课程');
  const age = pick(data, 'ageRange', '适龄学员');
  const s = scenarioCtx(data);
  const price = pick(data, 'price', '');
  const addr = pick(data, 'address', '');

  const lines = [];
  lines.push('【' + name + '招生通知】');
  lines.push('');
  if (s.season) lines.push('各位家长，' + s.season + '即将到来，' + name + '现面向 ' + age + ' 学员开设「' + course + '」。');
  else lines.push('各位家长，' + name + '现面向 ' + age + ' 学员开设「' + course + '」。');
  lines.push('');
  lines.push('课程详情：');
  if (has(data, 'courseType')) lines.push('  - 课程类型：' + pick(data, 'courseType', ''));
  if (has(data, 'schedule')) lines.push('  - 上课时间：' + pick(data, 'schedule', ''));
  if (has(data, 'highlights')) lines.push('  - 课程亮点：' + pick(data, 'highlights', ''));
  if (price) lines.push('  - 收费标准：' + price);
  if (addr) lines.push('  - 上课地址：' + addr);
  lines.push('');
  if (has(data, 'freeTrial')) lines.push('本课程支持免费试听，欢迎预约体验。');
  if (s.urgency) lines.push(s.urgency + '，请有需要的家长尽快联系。');
  lines.push('');
  if (has(data, 'contact')) lines.push('咨询/报名请联系：' + pick(data, 'contact', ''));
  lines.push('');
  lines.push(name + ' 教务组');

  return lines.join('\n');
}

function genParentNoticeXHS(data) {
  const name = pick(data, 'studioName', '画室');
  const course = pick(data, 'courseName', '美术课');
  const age = pick(data, 'ageRange', '小可爱们');
  const s = scenarioCtx(data);
  const price = pick(data, 'price', '');
  const addr = pick(data, 'address', '');
  const trial = has(data, 'freeTrial');

  const lines = [];
  lines.push('亲爱的爸爸妈妈们～');
  lines.push('');
  lines.push(name + '的' + course + '开放报名啦！适合 ' + age + ' 哦～');
  lines.push('');
  if (has(data, 'highlights')) lines.push('' + pick(data, 'highlights', ''));
  if (has(data, 'schedule')) lines.push('' + pick(data, 'schedule', ''));
  if (price) lines.push('' + price + '');
  if (addr) lines.push('' + addr + '');
  lines.push('');
  if (trial) lines.push('第一次来可以免费试听，让孩子先试试看，喜欢再报名～');
  lines.push('');
  if (has(data, 'contact')) lines.push('想报名或者有疑问的，直接找我哈：' + pick(data, 'contact', ''));
  lines.push('');
  lines.push('一起给孩子一个五彩斑斓的' + (s.season || '时光') + '吧 ' + (Math.random() > 0.5 ? '🎨' : '✨'));

  return lines.join('\n');
}

/* ---------- 海报短句 ---------- */
function genPosterSlogansGentle(data) {
  const name = pick(data, 'studioName', '画室');
  const course = pick(data, 'courseName', '美术课');
  const s = scenarioCtx(data);

  return [
    '在' + name + '，每一笔都是成长的印记',
    s.hook,
    '给孩子一支画笔，他会还你一个世界',
    '好的教育，是陪孩子一起发现美',
    '不设限，不比较，每一个孩子都是独一无二的艺术家',
  ];
}

function genPosterSlogansProfessional(data) {
  const name = pick(data, 'studioName', '画室');
  const course = pick(data, 'courseName', '美术课程');
  const s = scenarioCtx(data);

  return [
    name + ' · 专注少儿美术教育',
    s.season + course + '｜火热招生中',
    '小班教学 · 专业师资 · 系统课程',
    '从这里起步，看见艺术的可能',
    '为每一个热爱画画的孩子，提供最好的成长土壤',
  ];
}

function genPosterSlogansXHS(data) {
  const name = pick(data, 'studioName', '画室');
  const course = pick(data, 'courseName', '美术课');
  const s = scenarioCtx(data);

  return [
    '这个' + s.season + '，一起画画吧！',
    name + '｜让天赋被看见',
    '画得开心，学得认真',
    '不试试怎么知道孩子有多棒？',
    '好画室，自己会说话',
  ];
}

/* ---------- 作品展示文案 ---------- */
function genWorkShowGentle(data) {
  const name = pick(data, 'studioName', '我们画室');
  const course = pick(data, 'courseName', '美术课');
  const age = pick(data, 'ageRange', '小朋友');

  const lines = [];
  lines.push('这是' + name + '的孩子们最近的作品。');
  lines.push('');
  lines.push('年龄：' + age);
  if (has(data, 'courseType')) lines.push('课程：' + pick(data, 'courseType', ''));
  lines.push('');
  lines.push('同一节课，同一个主题，每个孩子画出来的都不一样。有的色彩大胆，有的线条细腻，有的构图出人意料——这就是我们最珍惜的东西：每个孩子自己的表达。');
  lines.push('');
  lines.push('每节课结束后，孩子们都会把自己的作品带回家。从第一幅到第十幅，你能清楚地看到他们的成长轨迹。那种变化，比任何语言都有说服力。');
  lines.push('');
  if (has(data, 'contact')) lines.push('想了解课程的家长，欢迎联系我们：' + pick(data, 'contact', ''));

  return lines.join('\n');
}

function genWorkShowProfessional(data) {
  const name = pick(data, 'studioName', '本画室');
  const course = pick(data, 'courseName', '美术课程');
  const age = pick(data, 'ageRange', '学员');

  const lines = [];
  lines.push('【学员作品展示】' + name + ' · ' + course);
  lines.push('');
  lines.push('作者年龄：' + age);
  if (has(data, 'courseType')) lines.push('课程类型：' + pick(data, 'courseType', ''));
  lines.push('学习周期：一学期');
  lines.push('');
  lines.push('本作品体现了学员在构图、色彩运用和细节表现方面的明显进步。通过系统的课程训练，学员已经能够独立完成主题创作，并形成个人的绘画风格倾向。');
  lines.push('');
  lines.push('我们相信，每一幅作品背后，都是孩子观察世界、表达自我的能力在生长。');
  lines.push('');
  if (has(data, 'contact')) lines.push('了解更多课程信息：' + pick(data, 'contact', ''));
  lines.push('');
  lines.push('#少儿美术 #学员作品 #' + pick(data, 'courseType', '画画'));

  return lines.join('\n');
}

function genWorkShowXHS(data) {
  const name = pick(data, 'studioName', '画室');
  const course = pick(data, 'courseName', '美术课');
  const age = pick(data, 'ageRange', '小朋友');
  const emojis = ['🎨', '🖼️', '✨', '👏', '💫', '🌟'];
  var e = function() { return emojis[Math.floor(Math.random() * emojis.length)]; };

  var lines = [];
  lines.push('来看看' + name + '小学员们的作品！' + e());
  lines.push('');
  lines.push('这些作品来自 ' + age + ' 的孩子，学的都是 ' + course + (has(data, 'courseType') ? '（' + pick(data, 'courseType', '') + '）' : '') + '。');
  lines.push('');
  lines.push('说真的，每次看到孩子们的作品我都觉得好惊喜！同样的主题，每个孩子都有自己的理解和表达方式，完全不是千篇一律的流水线作品。');
  lines.push('');
  lines.push('有些孩子刚来的时候连笔都不敢下，现在已经能独立完成一幅完整的作品了。这种变化，不是一两天的事，但是坚持下去，一定看得到。');
  lines.push('');
  if (has(data, 'freeTrial')) lines.push('如果也想让孩子来试试，可以约免费试听课哦～');
  if (has(data, 'contact')) lines.push('私信我了解更多：' + pick(data, 'contact', ''));
  lines.push('');
  lines.push('#少儿美术 #画画 #学员作品 #' + pick(data, 'courseType', '儿童画'));

  return lines.join('\n');
}

/* ---------- 模板调度 ---------- */
const TEMPLATES = {
  moments: {
    gentle: genMomentsGentle,
    professional: genMomentsProfessional,
    xhs: genMomentsXHS,
  },
  xhsTitles: {
    gentle: genXHSTitlesGentle,
    professional: genXHSTitlesProfessional,
    xhs: genXHSTitlesXHS,
  },
  xhsBody: {
    gentle: genXHSBodyGentle,
    professional: genXHSBodyProfessional,
    xhs: genXHSBodyXHS,
  },
  parentNotice: {
    gentle: genParentNoticeGentle,
    professional: genParentNoticeProfessional,
    xhs: genParentNoticeXHS,
  },
  posterSlogans: {
    gentle: genPosterSlogansGentle,
    professional: genPosterSlogansProfessional,
    xhs: genPosterSlogansXHS,
  },
  workShow: {
    gentle: genWorkShowGentle,
    professional: genWorkShowProfessional,
    xhs: genWorkShowXHS,
  },
};

const STYLE_LABELS = {
  gentle: '温柔家长风',
  professional: '专业机构风',
  xhs: '小红书种草风',
};

function styleKey(tone) {
  if (tone === '温柔家长' || tone === '亲切') return 'gentle';
  if (tone === '专业' || tone === '高级' || tone === '紧迫感强') return 'professional';
  if (tone === '小红书种草' || tone === '小红书' || tone === '活泼') return 'xhs';
  return 'gentle';
}

function mapToneToStyles(tone) {
  const sk = styleKey(tone);
  const allStyles = ['gentle', 'professional', 'xhs'];
  return [sk].concat(allStyles.filter(function(s) { return s !== sk; }));
}

function generateAll(data) {
  var tone = data.tone || '亲切';
  var styles = mapToneToStyles(tone);
  var results = {};

  results.moments = styles.map(function(s) {
    return { style: s, label: STYLE_LABELS[s], text: TEMPLATES.moments[s](data) };
  });

  results.xhsTitles = [];
  styles.forEach(function(s) {
    var titles = TEMPLATES.xhsTitles[s](data);
    titles.forEach(function(t) {
      results.xhsTitles.push({ style: s, label: STYLE_LABELS[s], text: t });
    });
  });

  results.xhsBody = styles.map(function(s) {
    return { style: s, label: STYLE_LABELS[s], text: TEMPLATES.xhsBody[s](data) };
  });

  results.parentNotice = styles.map(function(s) {
    return { style: s, label: STYLE_LABELS[s], text: TEMPLATES.parentNotice[s](data) };
  });

  results.posterSlogans = [];
  styles.forEach(function(s) {
    var slogans = TEMPLATES.posterSlogans[s](data);
    slogans.forEach(function(slogan) {
      results.posterSlogans.push({ style: s, label: STYLE_LABELS[s], text: slogan });
    });
  });

  results.workShow = styles.map(function(s) {
    return { style: s, label: STYLE_LABELS[s], text: TEMPLATES.workShow[s](data) };
  });

  return results;
}


// ==============================
// 三、存储管理
// ==============================

var Storage = {
  getSettings: function() {
    try {
      var raw = localStorage.getItem('studio_settings');
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  },

  saveSettings: function(data) {
    try {
      localStorage.setItem('studio_settings', JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  },

  getHistory: function() {
    try {
      var raw = localStorage.getItem('generation_history');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  saveHistory: function(items) {
    try {
      localStorage.setItem('generation_history', JSON.stringify(items));
    } catch (e) {
      // silently fail if localStorage is full
    }
  },

  addHistory: function(record) {
    var items = this.getHistory();
    items.unshift(record);
    if (items.length > 10) items = items.slice(0, 10);
    this.saveHistory(items);
  },

  clearHistory: function() {
    localStorage.removeItem('generation_history');
  },
};


// ==============================
// 四、文案优化引擎
// ==============================

var Optimizer = {
  optimize: function(text, directions) {
    var result = text;
    directions.forEach(function(dir) {
      result = Optimizer._apply(result, dir);
    });
    return result.trim();
  },

  _apply: function(text, direction) {
    switch (direction) {
      case '朋友圈': return this._toMoments(text);
      case '小红书': return this._toXHS(text);
      case '亲切': return this._toWarm(text);
      case '专业': return this._toProfessional(text);
      case '更短': return this._toShort(text);
      case '招生转化': return this._toConversion(text);
      default: return text;
    }
  },

  _toMoments: function(text) {
    var t = text.trim();
    if (!t.match(/[～。！？]$/)) t += '～';
    t = t.replace(/【.*?】/g, '');
    t = t.replace(/尊敬的各位家长[：:]?\s*/g, '');
    t = t.replace(/招生通知/g, '分享一个好消息');
    t = t.replace(/请尽快联系/g, '欢迎来找我');
    t = t.replace(/报名从速/g, '有兴趣的可以私我');
    if (t.indexOf('\n') === -1 && t.length > 40) {
      var sentences = t.split(/[。！？]/);
      var newLines = [];
      var chunk = '';
      sentences.forEach(function(s) {
        if (s.trim().length === 0) return;
        chunk += s.trim() + '。';
        if (chunk.length > 30) {
          newLines.push(chunk);
          chunk = '';
        }
      });
      if (chunk.trim()) newLines.push(chunk);
      if (newLines.length > 1) t = newLines.join('\n');
    }
    return t;
  },

  _toXHS: function(text) {
    var t = text.trim();
    var emojis = ['✨', '🎨', '🌟', '💫', '🖌️', '👏', '💡', '📢'];
    var lines = t.split('\n').filter(function(l) { return l.trim(); });
    t = lines.map(function(l, i) {
      if (i === 0) return emojis[i % emojis.length] + ' ' + l;
      return emojis[(i + 1) % emojis.length] + ' ' + l;
    }).join('\n\n');
    if (!t.match(/#\S+/)) {
      t += '\n\n#少儿美术 #画画 #招生';
    }
    return t;
  },

  _toWarm: function(text) {
    var t = text.trim();
    t = t.replace(/尊敬的各位家长[：:]?/g, '亲爱的家长朋友们～');
    t = t.replace(/(\d{11})/g, '可以联系我哦');
    t = t.replace(/报名/g, '加入我们');
    t = t.replace(/招生/g, '欢迎新朋友');
    t = t.replace(/通知/g, '分享');
    if (t.indexOf('～') === -1 && t.indexOf('~') === -1 && t.indexOf('！') === -1) {
      // 最后一句加个波浪线
      var lastPeriod = t.lastIndexOf('。');
      if (lastPeriod > 0) {
        t = t.substring(0, lastPeriod) + '～' + t.substring(lastPeriod + 1);
      }
    }
    return t;
  },

  _toProfessional: function(text) {
    var t = text.trim();
    t = t.replace(/～/g, '');
    t = t.replace(/~/g, '');
    t = t.replace(/呀|啦|哦|嘛/g, '');
    t = t.replace(/！{2,}/g, '！');
    t = t.replace(/亲/g, '家');
    // 如果没有标题加一个
    if (!t.match(/^【/)) {
      t = '【招生通知】\n' + t;
    }
    return t;
  },

  _toShort: function(text) {
    var sentences = text.split(/[。！？\n]/).filter(function(s) { return s.trim().length > 0; });
    if (sentences.length <= 3) return text;
    // Keep first, last, and most substantive sentences
    var important = [];
    var keywords = ['招生', '课程', '优惠', '价格', '地址', '联系', '时间', '年龄', '试听', '报名'];
    sentences.forEach(function(s, i) {
      var score = 0;
      if (i === 0 || i === sentences.length - 1) score += 2;
      keywords.forEach(function(kw) {
        if (s.indexOf(kw) !== -1) score += 1;
      });
      if (score >= 1) important.push({ s: s, score: score });
    });
    important.sort(function(a, b) { return b.score - a.score; });
    var kept = important.slice(0, Math.max(3, Math.ceil(sentences.length * 0.4)));
    kept.sort(function(a, b) {
      return sentences.indexOf(a.s) - sentences.indexOf(b.s);
    });
    return kept.map(function(x) { return x.s.trim() + '。'; }).join('\n');
  },

  _toConversion: function(text) {
    var t = text.trim();
    var urgencyPhrases = [
      '名额有限，先到先得',
      '限时优惠，错过就没有了',
      '仅剩少量名额',
      '本周报名可享额外优惠',
      '前 10 名报名送画材礼包',
    ];
    var ctaPhrases = [
      '现在就联系老师预约吧！',
      '扫码立即报名',
      '私信我，帮你锁定名额',
      '别犹豫了，孩子的成长不等人',
    ];
    var urgency = urgencyPhrases[Math.floor(Math.random() * urgencyPhrases.length)];
    var cta = ctaPhrases[Math.floor(Math.random() * ctaPhrases.length)];
    t += '\n\n' + urgency + '！\n' + cta;
    // Remove soft endings
    t = t.replace(/～$/, '！');
    return t;
  },
};


// ==============================
// 五、UI 控制器
// ==============================

var UI = {
  currentTab: 'generate',

  init: function() {
    this.bindTabs();
    this.bindGenerate();
    this.bindOptimize();
    this.bindHistory();
    this.bindSettings();
    this.loadSettingsIntoForm();
    this.renderHistory();
  },

  /* ---- Tab Switch ---- */
  bindTabs: function() {
    var self = this;
    var tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        var name = this.dataset.tab;
        self.switchTab(name);
      });
    });
  },

  switchTab: function(name) {
    this.currentTab = name;
    document.querySelectorAll('.nav-tab').forEach(function(t) {
      t.classList.toggle('active', t.dataset.tab === name);
    });
    document.querySelectorAll('.page').forEach(function(p) {
      p.classList.toggle('active', p.id === 'page-' + name);
    });
    if (name === 'history') this.renderHistory();
  },

  /* ---- Toast ---- */
  showToast: function(msg) {
    var toast = document.getElementById('toast');
    var text = document.getElementById('toastText');
    text.textContent = msg;
    toast.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(function() {
      toast.classList.remove('show');
    }, 1800);
  },

  /* ---- Copy ---- */
  copyText: function(text, btn) {
    var self = this;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function() {
        self.showToast('已复制到剪贴板');
        if (btn) {
          btn.textContent = '已复制';
          setTimeout(function() { btn.textContent = '复制'; }, 1500);
        }
      }).catch(function() {
        self._fallbackCopy(text, btn);
      });
    } else {
      this._fallbackCopy(text, btn);
    }
  },

  _fallbackCopy: function(text, btn) {
    var self = this;
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      self.showToast('已复制到剪贴板');
      if (btn) {
        btn.textContent = '已复制';
        setTimeout(function() { btn.textContent = '复制'; }, 1500);
      }
    } catch (e) {
      self.showToast('复制失败，请手动复制');
    }
    document.body.removeChild(ta);
  },

  /* ---- Collect Form Data ---- */
  collectFormData: function() {
    var toneEls = document.getElementsByName('tone');
    var tone = '亲切';
    for (var i = 0; i < toneEls.length; i++) {
      if (toneEls[i].checked) { tone = toneEls[i].value; break; }
    }
    return {
      scenario: document.getElementById('scenario').value,
      studioName: document.getElementById('studioName').value,
      courseName: document.getElementById('courseName').value,
      ageRange: document.getElementById('ageRange').value,
      courseType: document.getElementById('courseType').value,
      highlights: document.getElementById('highlights').value,
      schedule: document.getElementById('schedule').value,
      price: document.getElementById('price').value,
      address: document.getElementById('address').value,
      contact: document.getElementById('contact').value,
      freeTrial: document.getElementById('freeTrial').checked ? 'yes' : '',
      tone: tone,
    };
  },

  /* ---- Generate ---- */
  bindGenerate: function() {
    var self = this;
    document.getElementById('btnGenerate').addEventListener('click', function() {
      self.doGenerate();
    });
    document.getElementById('btnRegenerate').addEventListener('click', function() {
      self.doGenerate();
    });
  },

  doGenerate: function() {
    var data = this.collectFormData();
    if (!data.scenario) {
      this.showToast('请先选择场景');
      return;
    }
    if (!data.courseName.trim()) {
      this.showToast('请填写课程名称');
      return;
    }

    var results = generateAll(data);
    this.renderResults(results, data);

    // 保存到历史
    var summary = '';
    var firstMoments = results.moments[0];
    if (firstMoments) {
      summary = firstMoments.text.replace(/\n/g, ' ').substring(0, 80);
    }
    Storage.addHistory({
      time: Date.now(),
      scenario: data.scenario,
      courseName: data.courseName,
      summary: summary,
      results: results,
    });

    document.getElementById('resultEmpty').style.display = 'none';
    document.getElementById('resultContent').style.display = 'block';
    document.getElementById('resultContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  renderResults: function(results, data) {
    var self = this;
    var container = document.getElementById('resultCards');
    var html = '';

    // 朋友圈文案
    html += '<div class="result-card">';
    html += '<div class="card-label">朋友圈文案</div>';
    results.moments.forEach(function(item) {
      html += '<div class="style-section">';
      html += '<div class="style-label">' + item.label + '</div>';
      html += '<div class="style-text">' + self._escapeHTML(item.text) + '</div>';
      html += '</div>';
    });
    html += '<div class="card-footer"><button class="btn btn-copy btn-sm" data-copy="moments-all">一键复制全部</button></div>';
    html += '</div>';

    // 小红书标题
    html += '<div class="result-card">';
    html += '<div class="card-label">小红书标题（' + results.xhsTitles.length + ' 个）</div>';
    html += '<div class="card-body xhs-titles">';
    results.xhsTitles.forEach(function(item, i) {
      html += '<div class="xhs-title-item">';
      html += '<span class="xhs-title-num">' + (i + 1) + '.</span>';
      html += '<span>' + self._escapeHTML(item.text) + ' <small style="color:#999">[' + item.label + ']</small></span>';
      html += '</div>';
    });
    html += '</div>';
    html += '<div class="card-footer"><button class="btn btn-copy btn-sm" data-copy="xhs-titles-all">一键复制全部标题</button></div>';
    html += '</div>';

    // 小红书正文
    html += '<div class="result-card">';
    html += '<div class="card-label">小红书正文</div>';
    results.xhsBody.forEach(function(item) {
      html += '<div class="style-section">';
      html += '<div class="style-label">' + item.label + '</div>';
      html += '<div class="style-text">' + self._escapeHTML(item.text) + '</div>';
      html += '</div>';
    });
    html += '<div class="card-footer"><button class="btn btn-copy btn-sm" data-copy="xhs-body-all">一键复制全部</button></div>';
    html += '</div>';

    // 家长群通知
    html += '<div class="result-card">';
    html += '<div class="card-label">家长群通知</div>';
    results.parentNotice.forEach(function(item) {
      html += '<div class="style-section">';
      html += '<div class="style-label">' + item.label + '</div>';
      html += '<div class="style-text">' + self._escapeHTML(item.text) + '</div>';
      html += '</div>';
    });
    html += '<div class="card-footer"><button class="btn btn-copy btn-sm" data-copy="notice-all">一键复制全部</button></div>';
    html += '</div>';

    // 海报短句
    html += '<div class="result-card">';
    html += '<div class="card-label">招生海报短句</div>';
    html += '<div class="card-body poster-slogans">';
    results.posterSlogans.forEach(function(item, i) {
      html += '<div class="slogan-item">' + self._escapeHTML(item.text) + ' <small style="color:#999">[' + item.label + ']</small></div>';
    });
    html += '</div>';
    html += '<div class="card-footer"><button class="btn btn-copy btn-sm" data-copy="slogans-all">一键复制全部短句</button></div>';
    html += '</div>';

    // 作品展示文案
    html += '<div class="result-card">';
    html += '<div class="card-label">学员作品展示文案</div>';
    results.workShow.forEach(function(item) {
      html += '<div class="style-section">';
      html += '<div class="style-label">' + item.label + '</div>';
      html += '<div class="style-text">' + self._escapeHTML(item.text) + '</div>';
      html += '</div>';
    });
    html += '<div class="card-footer"><button class="btn btn-copy btn-sm" data-copy="workshow-all">一键复制全部</button></div>';
    html += '</div>';

    container.innerHTML = html;

    // 存储到 data 属性以便 copy 使用
    container._results = results;

    // 绑定复制按钮
    this.bindCopyButtons(container, results);
  },

  _escapeHTML: function(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  },

  bindCopyButtons: function(container, results) {
    var self = this;
    container.querySelectorAll('[data-copy]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var target = this.dataset.copy;
        var text = '';
        switch (target) {
          case 'moments-all':
            text = results.moments.map(function(m) { return '【' + m.label + '】\n' + m.text; }).join('\n\n---\n\n');
            break;
          case 'xhs-titles-all':
            text = results.xhsTitles.map(function(t, i) { return (i + 1) + '. ' + t.text; }).join('\n');
            break;
          case 'xhs-body-all':
            text = results.xhsBody.map(function(m) { return '【' + m.label + '】\n' + m.text; }).join('\n\n---\n\n');
            break;
          case 'notice-all':
            text = results.parentNotice.map(function(m) { return '【' + m.label + '】\n' + m.text; }).join('\n\n---\n\n');
            break;
          case 'slogans-all':
            text = results.posterSlogans.map(function(s) { return s.text; }).join('\n');
            break;
          case 'workshow-all':
            text = results.workShow.map(function(m) { return '【' + m.label + '】\n' + m.text; }).join('\n\n---\n\n');
            break;
        }
        self.copyText(text, this);
      });
    });
  },

  /* ---- Optimize ---- */
  bindOptimize: function() {
    var self = this;
    document.getElementById('btnOptimize').addEventListener('click', function() {
      var text = document.getElementById('originalText').value.trim();
      if (!text) {
        self.showToast('请先粘贴待优化的文案');
        return;
      }
      var checked = document.querySelectorAll('#optimizeDirections input:checked');
      if (checked.length === 0) {
        self.showToast('请至少选择一个优化方向');
        return;
      }
      var directions = [];
      checked.forEach(function(cb) { directions.push(cb.value); });
      var result = Optimizer.optimize(text, directions);

      var resultDiv = document.getElementById('optimizeResult');
      var textDiv = document.getElementById('optimizedText');
      resultDiv.style.display = 'block';
      textDiv.textContent = result;

      // 绑定 copy
      var copyBtn = resultDiv.querySelector('[data-copy-target]');
      copyBtn.onclick = function() {
        self.copyText(result, copyBtn);
      };

      resultDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  },

  /* ---- History ---- */
  bindHistory: function() {
    var self = this;
    document.getElementById('btnClearHistory').addEventListener('click', function() {
      if (confirm('确定要清空所有历史记录吗？')) {
        Storage.clearHistory();
        self.renderHistory();
        self.showToast('历史记录已清空');
      }
    });
  },

  renderHistory: function() {
    var items = Storage.getHistory();
    var container = document.getElementById('historyList');

    if (items.length === 0) {
      container.innerHTML = '<div class="history-empty">暂无历史记录，快去生成第一条文案吧</div>';
      return;
    }

    var self = this;
    var html = '';
    items.forEach(function(item, idx) {
      var d = new Date(item.time);
      var timeStr = d.getFullYear() + '-' +
        String(d.getMonth() + 1).padStart(2, '0') + '-' +
        String(d.getDate()).padStart(2, '0') + ' ' +
        String(d.getHours()).padStart(2, '0') + ':' +
        String(d.getMinutes()).padStart(2, '0');

      html += '<div class="history-item">';
      html += '<div class="history-item-header">';
      html += '<span class="history-time">' + timeStr + '</span>';
      html += '<span class="history-scenario">' + self._escapeHTML(item.scenario) + '</span>';
      html += '</div>';
      html += '<div class="history-course">' + self._escapeHTML(item.courseName) + '</div>';
      html += '<div class="history-summary">' + self._escapeHTML(item.summary) + '</div>';
      html += '<div class="history-item-actions">';
      html += '<button class="btn btn-outline btn-sm" data-history-view="' + idx + '">查看详情</button>';
      html += '<button class="btn btn-copy btn-sm" data-history-copy="' + idx + '">复制朋友圈文案</button>';
      html += '</div>';
      html += '</div>';
    });

    container.innerHTML = html;

    // 绑定历史操作
    container.querySelectorAll('[data-history-view]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var idx = parseInt(this.dataset.historyView);
        var record = items[idx];
        if (record && record.results) {
          self.showHistoryDetail(record);
        }
      });
    });

    container.querySelectorAll('[data-history-copy]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var idx = parseInt(this.dataset.historyCopy);
        var record = items[idx];
        if (record && record.results && record.results.moments && record.results.moments[0]) {
          self.copyText(record.results.moments[0].text, this);
        }
      });
    });
  },

  showHistoryDetail: function(record) {
    var self = this;
    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    var html = '<div class="modal">';
    html += '<div class="modal-header">';
    html += '<h3 class="modal-title">' + this._escapeHTML(record.courseName) + ' · ' + this._escapeHTML(record.scenario) + '</h3>';
    html += '<button class="modal-close">&times;</button>';
    html += '</div>';

    var r = record.results;

    if (r.moments && r.moments.length > 0) {
      html += '<div class="result-card"><div class="card-label">朋友圈文案</div>';
      r.moments.forEach(function(m) {
        html += '<div class="style-section"><div class="style-label">' + m.label + '</div>';
        html += '<div class="style-text">' + self._escapeHTML(m.text) + '</div></div>';
      });
      html += '<div class="card-footer"><button class="btn btn-copy btn-sm" data-modal-copy="moments">复制全部</button></div></div>';
    }

    if (r.xhsTitles && r.xhsTitles.length > 0) {
      html += '<div class="result-card"><div class="card-label">小红书标题</div><div class="card-body xhs-titles">';
      r.xhsTitles.forEach(function(t, i) {
        html += '<div class="xhs-title-item"><span class="xhs-title-num">' + (i + 1) + '.</span>' + self._escapeHTML(t.text) + '</div>';
      });
      html += '</div><div class="card-footer"><button class="btn btn-copy btn-sm" data-modal-copy="titles">复制全部标题</button></div></div>';
    }

    if (r.xhsBody && r.xhsBody.length > 0) {
      html += '<div class="result-card"><div class="card-label">小红书正文</div>';
      r.xhsBody.forEach(function(m) {
        html += '<div class="style-section"><div class="style-label">' + m.label + '</div>';
        html += '<div class="style-text">' + self._escapeHTML(m.text) + '</div></div>';
      });
      html += '<div class="card-footer"><button class="btn btn-copy btn-sm" data-modal-copy="xhsbody">复制全部</button></div></div>';
    }

    if (r.parentNotice && r.parentNotice.length > 0) {
      html += '<div class="result-card"><div class="card-label">家长群通知</div>';
      r.parentNotice.forEach(function(m) {
        html += '<div class="style-section"><div class="style-label">' + m.label + '</div>';
        html += '<div class="style-text">' + self._escapeHTML(m.text) + '</div></div>';
      });
      html += '<div class="card-footer"><button class="btn btn-copy btn-sm" data-modal-copy="notice">复制全部</button></div></div>';
    }

    if (r.posterSlogans && r.posterSlogans.length > 0) {
      html += '<div class="result-card"><div class="card-label">海报短句</div><div class="card-body poster-slogans">';
      r.posterSlogans.forEach(function(s) {
        html += '<div class="slogan-item">' + self._escapeHTML(s.text) + '</div>';
      });
      html += '</div><div class="card-footer"><button class="btn btn-copy btn-sm" data-modal-copy="slogans">复制全部</button></div></div>';
    }

    if (r.workShow && r.workShow.length > 0) {
      html += '<div class="result-card"><div class="card-label">作品展示文案</div>';
      r.workShow.forEach(function(m) {
        html += '<div class="style-section"><div class="style-label">' + m.label + '</div>';
        html += '<div class="style-text">' + self._escapeHTML(m.text) + '</div></div>';
      });
      html += '<div class="card-footer"><button class="btn btn-copy btn-sm" data-modal-copy="workshow">复制全部</button></div></div>';
    }

    html += '</div>';
    overlay.innerHTML = html;

    document.body.appendChild(overlay);

    // Close handlers
    overlay.querySelector('.modal-close').addEventListener('click', function() {
      document.body.removeChild(overlay);
    });
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) document.body.removeChild(overlay);
    });

    // Modal copy buttons
    overlay.querySelectorAll('[data-modal-copy]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var target = this.dataset.modalCopy;
        var text = '';
        switch (target) {
          case 'moments':
            text = r.moments.map(function(m) { return '【' + m.label + '】\n' + m.text; }).join('\n\n---\n\n');
            break;
          case 'titles':
            text = r.xhsTitles.map(function(t, i) { return (i + 1) + '. ' + t.text; }).join('\n');
            break;
          case 'xhsbody':
            text = r.xhsBody.map(function(m) { return '【' + m.label + '】\n' + m.text; }).join('\n\n---\n\n');
            break;
          case 'notice':
            text = r.parentNotice.map(function(m) { return '【' + m.label + '】\n' + m.text; }).join('\n\n---\n\n');
            break;
          case 'slogans':
            text = r.posterSlogans.map(function(s) { return s.text; }).join('\n');
            break;
          case 'workshow':
            text = r.workShow.map(function(m) { return '【' + m.label + '】\n' + m.text; }).join('\n\n---\n\n');
            break;
        }
        self.copyText(text, this);
      });
    });
  },

  /* ---- Settings ---- */
  bindSettings: function() {
    var self = this;
    document.getElementById('btnSaveSettings').addEventListener('click', function() {
      var data = {
        studioName: document.getElementById('setStudioName').value,
        address: document.getElementById('setAddress').value,
        contact: document.getElementById('setContact').value,
        mainCourse: document.getElementById('setMainCourse').value,
        feature: document.getElementById('setFeature').value,
      };
      if (Storage.saveSettings(data)) {
        var fb = document.getElementById('settingsFeedback');
        fb.textContent = '设置已保存';
        fb.style.color = 'var(--secondary)';
        setTimeout(function() { fb.textContent = ''; }, 2000);
      }
    });

    document.getElementById('btnLoadSettingsToForm').addEventListener('click', function() {
      self.loadSettingsIntoForm();
      self.showToast('已应用到生成表单');
      self.switchTab('generate');
    });
  },

  loadSettingsIntoForm: function() {
    var s = Storage.getSettings();
    if (s.studioName) document.getElementById('studioName').value = s.studioName;
    if (s.address) document.getElementById('address').value = s.address;
    if (s.contact) document.getElementById('contact').value = s.contact;
    // 这些是用户级覆盖，不覆盖用户已有的手动输入
    if (s.studioName) document.getElementById('setStudioName').value = s.studioName;
    if (s.address) document.getElementById('setAddress').value = s.address;
    if (s.contact) document.getElementById('setContact').value = s.contact;
    if (s.mainCourse) document.getElementById('setMainCourse').value = s.mainCourse;
    if (s.feature) document.getElementById('setFeature').value = s.feature;
  },
};


// ==============================
// 六、启动
// ==============================

document.addEventListener('DOMContentLoaded', function() {
  UI.init();
});
