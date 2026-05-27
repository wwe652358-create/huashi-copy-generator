/* ===================================================================
   画室招生运营助手 V2 — app.js
   =================================================================== */

// ==============================
// 一、场景描述词库（V1 保留）
// ==============================

var SCENE_CONTEXT = {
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

function pick(data, field, fallback) {
  return (data[field] && data[field].trim()) || fallback;
}

function has(data, field) {
  return data[field] && data[field].trim().length > 0;
}

function scenarioCtx(data) {
  return SCENE_CONTEXT[data.scenario] || SCENE_CONTEXT['春季班招生'];
}


// ==============================
// 二、模板引擎 — 场景生成（V1 保留 18 个模板函数）
// ==============================

function genMomentsGentle(data) {
  var s = scenarioCtx(data);
  var name = pick(data, 'studioName', '我们画室');
  var course = pick(data, 'courseName', '美术课');
  var age = pick(data, 'ageRange', '4-12 岁');
  var addr = pick(data, 'address', '');
  var price = pick(data, 'price', '');
  var trial = has(data, 'freeTrial');

  var lines = [];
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
  var s = scenarioCtx(data);
  var name = pick(data, 'studioName', '本画室');
  var course = pick(data, 'courseName', '美术课程');
  var age = pick(data, 'ageRange', '适龄儿童');
  var price = pick(data, 'price', '');
  var addr = pick(data, 'address', '');

  var lines = [];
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
  var s = scenarioCtx(data);
  var name = pick(data, 'studioName', '我们画室');
  var course = pick(data, 'courseName', '美术课');
  var price = pick(data, 'price', '');

  var lines = [];
  lines.push('🎨 小可爱们又在认真画画了！');
  lines.push('');
  lines.push(name + ' 的 ' + course + '真的超出预期');
  if (has(data, 'highlights')) lines.push(pick(data, 'highlights', ''));
  lines.push('不是套路化的教学，是真的在启发创造力 max！');
  lines.push('');
  lines.push('每次下课崽崽们都不想走');
  lines.push('回家还主动画给爸爸妈妈看');
  lines.push('这种自驱力才是学画画真正的收获吧');
  if (price) lines.push('');
  if (price) lines.push(price + '！真的超值');
  if (has(data, 'freeTrial')) lines.push('可以先约免费试听课感受一下～');
  lines.push('');
  if (has(data, 'contact')) lines.push('感兴趣的宝子私信我 ' + (Math.random() > 0.5 ? '💌' : '✨'));

  return lines.join('\n');
}

function genXHSTitlesGentle(data) {
  var name = pick(data, 'studioName', '画室');
  var course = pick(data, 'courseName', '美术课');
  var age = pick(data, 'ageRange', '小朋友');
  var s = scenarioCtx(data);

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
  var name = pick(data, 'studioName', '画室');
  var course = pick(data, 'courseName', '美术课程');
  var age = pick(data, 'ageRange', '适龄');
  var s = scenarioCtx(data);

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
  var name = pick(data, 'studioName', '这家画室');
  var course = pick(data, 'courseName', '美术课');
  var age = pick(data, 'ageRange', '崽崽');
  var price = pick(data, 'price', '超值');
  var s = scenarioCtx(data);

  return [
    '🎨 绝了！' + name + '的' + course + '也太香了吧',
    '看看小可爱们画画有多认真 👀',
    '后悔没早点报！' + name + '的画画课真的可',
    '这个' + course + '直接冲！' + price,
    '闺蜜推荐的画室绝了，' + age + '学得停不下来',
    s.season + '给娃安排了' + course + '，真香！',
    '求求了，家长们都去看看' + name + '的试听课',
    '一节课就爱上 ' + name + '的' + course + ' 🎨',
    '家有' + age + '的看过来，这个画室真的不一样',
    '创造力 max 的崽崽们在画画 🎨',
  ];
}

function genXHSBodyGentle(data) {
  var s = scenarioCtx(data);
  var name = pick(data, 'studioName', '我们画室');
  var course = pick(data, 'courseName', '美术课');
  var age = pick(data, 'ageRange', '小朋友');
  var addr = pick(data, 'address', '');

  var lines = [];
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
  if (has(data, 'freeTrial')) lines.push('如果还在犹豫要不要让孩子学画画的家长，可以先去试听一节，看看孩子的反应再做决定。');
  if (addr) lines.push('');
  if (addr) lines.push('我们在 ' + addr + '，欢迎来玩。');
  lines.push('');
  lines.push(s.tag);

  return lines.join('\n');
}

function genXHSBodyProfessional(data) {
  var s = scenarioCtx(data);
  var name = pick(data, 'studioName', '本画室');
  var course = pick(data, 'courseName', '美术课程');
  var age = pick(data, 'ageRange', '适龄儿童');
  var price = pick(data, 'price', '');
  var addr = pick(data, 'address', '');

  var lines = [];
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
  var s = scenarioCtx(data);
  var name = pick(data, 'studioName', '这家画室');
  var course = pick(data, 'courseName', '美术课');
  var age = pick(data, 'ageRange', '小朋友');
  var price = pick(data, 'price', '');
  var addr = pick(data, 'address', '');
  var trial = has(data, 'freeTrial');

  var emojis = ['✨', '🎨', '🖌️', '💫', '🌟', '🧒', '🖼️'];
  var e = function() { return emojis[Math.floor(Math.random() * emojis.length)]; };

  var lines = [];
  lines.push('🎨 必须安利 ' + name + ' 的 ' + course + '！');
  lines.push('');
  lines.push('适合年龄：' + age);
  if (has(data, 'schedule')) lines.push('上课时间：' + pick(data, 'schedule', ''));
  if (has(data, 'highlights')) lines.push('亮点：' + pick(data, 'highlights', ''));
  lines.push('');
  lines.push('老师太会教了！');
  lines.push('不是让孩子照着画');
  lines.push('而是引导崽崽们自己去观察、去想象');
  lines.push('每节课的作品都不一样');
  lines.push('能看出来孩子真的有在思考 ' + e());
  lines.push('');
  if (price) lines.push('价格：' + price + '！');
  if (trial) lines.push('支持免费试听！先体验再决定');
  if (addr) lines.push('地址：' + addr);
  lines.push('');
  lines.push('好的画室值得被更多家长看到 ' + e());
  lines.push('');
  lines.push(s.tag + ' #画室推荐 #儿童美育');

  return lines.join('\n');
}

function genParentNoticeGentle(data) {
  var name = pick(data, 'studioName', '画室');
  var course = pick(data, 'courseName', '美术课');
  var age = pick(data, 'ageRange', '小朋友');
  var price = pick(data, 'price', '');
  var addr = pick(data, 'address', '');
  var trial = has(data, 'freeTrial');

  var lines = [];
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
  var name = pick(data, 'studioName', '画室');
  var course = pick(data, 'courseName', '美术课程');
  var age = pick(data, 'ageRange', '适龄学员');
  var s = scenarioCtx(data);
  var price = pick(data, 'price', '');
  var addr = pick(data, 'address', '');

  var lines = [];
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
  var name = pick(data, 'studioName', '画室');
  var course = pick(data, 'courseName', '美术课');
  var age = pick(data, 'ageRange', '小可爱们');
  var s = scenarioCtx(data);
  var price = pick(data, 'price', '');
  var addr = pick(data, 'address', '');
  var trial = has(data, 'freeTrial');

  var lines = [];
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

function genPosterSlogansGentle(data) {
  var name = pick(data, 'studioName', '画室');
  var s = scenarioCtx(data);

  return [
    '在' + name + '，每一笔都是成长的印记',
    s.hook,
    '给孩子一支画笔，他会还你一个世界',
    '好的教育，是陪孩子一起发现美',
    '不设限，不比较，每一个孩子都是独一无二的艺术家',
  ];
}

function genPosterSlogansProfessional(data) {
  var name = pick(data, 'studioName', '画室');
  var course = pick(data, 'courseName', '美术课程');
  var s = scenarioCtx(data);

  return [
    name + ' · 专注少儿美术教育',
    s.season + course + '｜火热招生中',
    '小班教学 · 专业师资 · 系统课程',
    '从这里起步，看见艺术的可能',
    '为每一个热爱画画的孩子，提供最好的成长土壤',
  ];
}

function genPosterSlogansXHS(data) {
  var name = pick(data, 'studioName', '画室');
  var course = pick(data, 'courseName', '美术课');
  var s = scenarioCtx(data);

  return [
    '这个' + s.season + '，一起画画吧！',
    name + '｜让天赋被看见',
    '画得开心，学得认真',
    '不试试怎么知道孩子有多棒？',
    '好画室，自己会说话',
  ];
}

function genWorkShowGentle(data) {
  var name = pick(data, 'studioName', '我们画室');
  var course = pick(data, 'courseName', '美术课');
  var age = pick(data, 'ageRange', '小朋友');

  var lines = [];
  lines.push('这是' + name + '小可爱们最近的作品 🎨');
  lines.push('');
  lines.push('年龄：' + age);
  if (has(data, 'courseType')) lines.push('课程：' + pick(data, 'courseType', ''));
  lines.push('');
  lines.push('同一节课，同一个主题，每个崽崽画出来的都不一样。有的色彩大胆，有的线条细腻，有的构图出人意料——这就是我们最珍惜的东西：每个孩子自己的表达。');
  lines.push('');
  lines.push('每节课结束，孩子们都把作品带回家。从第一幅到第十幅，你能清楚看到他们的成长轨迹。那种变化，比任何语言都有说服力。');
  lines.push('');
  if (has(data, 'contact')) lines.push('想了解课程的家长，欢迎联系我们：' + pick(data, 'contact', ''));

  return lines.join('\n');
}

function genWorkShowProfessional(data) {
  var name = pick(data, 'studioName', '本画室');
  var course = pick(data, 'courseName', '美术课程');
  var age = pick(data, 'ageRange', '学员');

  var lines = [];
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
  var name = pick(data, 'studioName', '画室');
  var course = pick(data, 'courseName', '美术课');
  var age = pick(data, 'ageRange', '小朋友');
  var emojis = ['🎨', '🖼️', '✨', '👏', '💫', '🌟'];
  var e = function() { return emojis[Math.floor(Math.random() * emojis.length)]; };

  var lines = [];
  lines.push('🎨 小可爱们的作品又来啦！' + e());
  lines.push('');
  lines.push(age + ' 的崽崽们，' + course + (has(data, 'courseType') ? '（' + pick(data, 'courseType', '') + '）' : ''));
  lines.push('');
  lines.push('每次看作品都觉得好惊喜');
  lines.push('同样主题每个孩子都不一样');
  lines.push('完全不是流水线出来的东西');
  lines.push('');
  lines.push('有些崽崽刚来连笔都不敢下');
  lines.push('现在能独立完成一幅完整作品');
  lines.push('这种进步真的看得到！');
  lines.push('');
  if (has(data, 'freeTrial')) lines.push('想让孩子也来试试？约免费试听课～');
  if (has(data, 'contact')) lines.push('私信我了解更多：' + pick(data, 'contact', ''));
  lines.push('');
  lines.push('#少儿美术 #画画 #学员作品 #' + pick(data, 'courseType', '儿童画'));

  return lines.join('\n');
}


// ==============================
// 三、模板引擎 — 作品转文案（V2 新增：4 种输出 × 3 种风格）
// ==============================

/* -------- 1. 家长私聊反馈 -------- */
function genParentFeedbackGentle(data) {
  var age = pick(data, 'childAge', '小朋友');
  var theme = pick(data, 'artworkTheme', '这幅作品');
  var highlights = pick(data, 'artworkHighlights', '');
  var comments = pick(data, 'teacherComments', '');

  var lines = [];
  lines.push('家长您好～今天' + age + '的' + theme + '完成得特别好！');
  lines.push('');
  if (highlights) lines.push('亮点：' + highlights);
  if (comments) lines.push('老师点评：' + comments);
  lines.push('');
  lines.push('能看得出来' + age + '今天特别投入，画面里有自己的想法。继续保持这样的状态，进步会越来越大～');

  return lines.join('\n');
}

function genParentFeedbackProfessional(data) {
  var age = pick(data, 'childAge', '学员');
  var theme = pick(data, 'artworkTheme', '本次作品');
  var highlights = pick(data, 'artworkHighlights', '');
  var comments = pick(data, 'teacherComments', '');

  var lines = [];
  lines.push('【课堂反馈】' + age + ' · ' + theme);
  lines.push('');
  if (highlights) lines.push('作品亮点：' + highlights);
  if (comments) lines.push('教师点评：' + comments);
  lines.push('');
  lines.push('本节课教学目标已达成，孩子在以下方面表现突出，建议家长多给予鼓励。');

  return lines.join('\n');
}

function genParentFeedbackXHS(data) {
  var age = pick(data, 'childAge', '宝贝');
  var theme = pick(data, 'artworkTheme', '作品');
  var highlights = pick(data, 'artworkHighlights', '');
  var comments = pick(data, 'teacherComments', '');

  var lines = [];
  lines.push(age + '今天的' + theme + '太让我惊喜了！');
  lines.push('');
  if (highlights) lines.push('' + highlights);
  if (comments) lines.push('' + comments);
  lines.push('');
  lines.push('进步不是一点点，坚持下去未来可期 ' + (Math.random() > 0.5 ? '✨' : '💪'));

  return lines.join('\n');
}

/* -------- 2. 朋友圈作品展示 -------- */
function genArtworkMomentsGentle(data) {
  var age = pick(data, 'childAge', '小可爱');
  var courseType = pick(data, 'artworkCourseType', '美术课');
  var theme = pick(data, 'artworkTheme', '作品');
  var highlights = pick(data, 'artworkHighlights', '');
  var hasCTA = has(data, 'artworkHasCTA');
  var name = pick(data, 'studioName', '画室');

  var lines = [];
  lines.push('🎨 ' + age + '的作品「' + theme + '」');
  lines.push('');
  if (highlights) lines.push(highlights);
  lines.push('看崽崽们专注画画的样子，真的觉得这份工作太有意义了！');
  if (hasCTA && name) lines.push('');
  if (hasCTA && name) lines.push('—— ' + name);

  return lines.join('\n');
}

function genArtworkMomentsProfessional(data) {
  var age = pick(data, 'childAge', '学员');
  var courseType = pick(data, 'artworkCourseType', '美术');
  var theme = pick(data, 'artworkTheme', '作品');
  var highlights = pick(data, 'artworkHighlights', '');
  var hasCTA = has(data, 'artworkHasCTA');
  var name = pick(data, 'studioName', '本画室');

  var lines = [];
  lines.push('【学员作品】' + age + ' | ' + courseType + ' | ' + theme);
  lines.push('');
  if (highlights) lines.push(highlights);
  lines.push('');
  lines.push('每节课我们都会记录孩子的创作过程，定期向家长反馈学习进度。');
  if (hasCTA) lines.push('欢迎预约试听课，让孩子也来体验专业的美术教育。');

  return lines.join('\n');
}

function genArtworkMomentsXHS(data) {
  var age = pick(data, 'childAge', '崽崽');
  var courseType = pick(data, 'artworkCourseType', '画画');
  var theme = pick(data, 'artworkTheme', '作品');
  var highlights = pick(data, 'artworkHighlights', '');
  var hasCTA = has(data, 'artworkHasCTA');

  var lines = [];
  lines.push('🎨 ' + age + '的' + courseType + '作品「' + theme + '」来啦！');
  lines.push('');
  if (highlights) lines.push(highlights);
  lines.push('色彩感也太好了吧！');
  if (hasCTA) lines.push('想让孩子也来体验？私信约试听～');

  return lines.join('\n');
}

/* -------- 3. 小红书案例文案 -------- */
function genArtworkXHSGentle(data) {
  var age = pick(data, 'childAge', '小朋友');
  var courseType = pick(data, 'artworkCourseType', '美术课');
  var theme = pick(data, 'artworkTheme', '作品');
  var highlights = pick(data, 'artworkHighlights', '');
  var comments = pick(data, 'teacherComments', '');
  var hasCTA = has(data, 'artworkHasCTA');

  var lines = [];
  lines.push('分享' + age + '的' + courseType + '作品「' + theme + '」');
  lines.push('');
  lines.push('这幅作品是孩子独立完成的。' + (highlights || ''));
  if (comments) lines.push('');
  if (comments) lines.push('老师说：' + comments);
  lines.push('');
  lines.push('学画画的意义不在于画得"像"，而在于孩子学会用自己的方式表达世界。');
  if (hasCTA) lines.push('');
  if (hasCTA) lines.push('如果你的孩子也喜欢画画，欢迎来免费试听一节～');
  lines.push('');
  lines.push('#少儿美术 #' + courseType + ' #学员作品 #画画');

  return lines.join('\n');
}

function genArtworkXHSProfessional(data) {
  var age = pick(data, 'childAge', '学员');
  var courseType = pick(data, 'artworkCourseType', '美术课程');
  var theme = pick(data, 'artworkTheme', '作品');
  var highlights = pick(data, 'artworkHighlights', '');
  var comments = pick(data, 'teacherComments', '');
  var hasCTA = has(data, 'artworkHasCTA');
  var name = pick(data, 'studioName', '本画室');

  var lines = [];
  lines.push(name + '｜学员作品案例分析');
  lines.push('');
  lines.push('作者年龄：' + age);
  lines.push('课程类型：' + courseType);
  lines.push('作品主题：' + theme);
  lines.push('');
  if (highlights) lines.push('作品亮点：' + highlights);
  if (comments) lines.push('教师评价：' + comments);
  lines.push('');
  lines.push('从这幅作品中可以看到，经过系统学习后，孩子在构图意识和色彩控制上有了明显进步。');
  if (hasCTA) lines.push('');
  if (hasCTA) lines.push('想了解课程体系的家长，欢迎预约线下面谈。');
  lines.push('');
  lines.push('#少儿美术教育 #' + courseType + ' #学员成长 #' + name);

  return lines.join('\n');
}

function genArtworkXHSXHS(data) {
  var age = pick(data, 'childAge', '小画家');
  var courseType = pick(data, 'artworkCourseType', '画画');
  var theme = pick(data, 'artworkTheme', '作品');
  var highlights = pick(data, 'artworkHighlights', '');
  var hasCTA = has(data, 'artworkHasCTA');
  var name = pick(data, 'studioName', '宝藏画室');

  var lines = [];
  lines.push('🎨 被' + age + '的作品惊艳到了！');
  lines.push('');
  lines.push('「' + theme + '」');
  lines.push(courseType + ' @ ' + name);
  if (highlights) lines.push(highlights);
  lines.push('');
  lines.push('这构图配色真的绝！');
  lines.push('完全不像这个年龄能画出来的');
  lines.push('');
  lines.push('好老师 + 崽崽的天赋 = 无限可能 ' + (Math.random() > 0.5 ? '✨' : '🎨'));
  if (hasCTA) lines.push('');
  if (hasCTA) lines.push('想知道孩子适不适合？来试一节就知道了～私信约课！');
  lines.push('');
  lines.push('#少儿美术 #' + courseType + ' #儿童画 #画室推荐');

  return lines.join('\n');
}

/* -------- 4. 招生引导短句 -------- */
function genArtworkCTAGentle(data) {
  var name = pick(data, 'studioName', '我们画室');
  return [
    '想让孩子也画出这样的作品？来' + name + '试一节吧～',
    '每个孩子都是天生的艺术家，我们只是帮他们打开那扇门。',
    '好的美育，不急不躁，慢慢来。欢迎来' + name + '看看。',
  ];
}

function genArtworkCTAProfessional(data) {
  var name = pick(data, 'studioName', '本画室');
  return [
    '想了解系统化的美术课程？欢迎预约' + name + '试听课。',
    '专业美术教育，从启蒙到进阶。' + name + '招生进行中。',
    '好的课程自己会说话。预约试听，感受专业教学。',
  ];
}

function genArtworkCTAXHS(data) {
  var name = pick(data, 'studioName', '画室');
  return [
    '试听课约起来！私信我帮你安排～',
    '好画室不等人，名额有限快来！',
    '想让孩子也这么厉害？第一步：私信我！',
  ];
}


// ==============================
// 四、模板调度
// ==============================

var TEMPLATES = {
  moments:       { gentle: genMomentsGentle,       professional: genMomentsProfessional,       xhs: genMomentsXHS },
  xhsTitles:     { gentle: genXHSTitlesGentle,     professional: genXHSTitlesProfessional,     xhs: genXHSTitlesXHS },
  xhsBody:       { gentle: genXHSBodyGentle,       professional: genXHSBodyProfessional,       xhs: genXHSBodyXHS },
  parentNotice:  { gentle: genParentNoticeGentle,  professional: genParentNoticeProfessional,  xhs: genParentNoticeXHS },
  posterSlogans: { gentle: genPosterSlogansGentle, professional: genPosterSlogansProfessional, xhs: genPosterSlogansXHS },
  workShow:      { gentle: genWorkShowGentle,      professional: genWorkShowProfessional,      xhs: genWorkShowXHS },
  // V2 新增
  parentFeedback:   { gentle: genParentFeedbackGentle,   professional: genParentFeedbackProfessional,   xhs: genParentFeedbackXHS },
  artworkMoments:   { gentle: genArtworkMomentsGentle,   professional: genArtworkMomentsProfessional,   xhs: genArtworkMomentsXHS },
  artworkXHS:       { gentle: genArtworkXHSGentle,       professional: genArtworkXHSProfessional,       xhs: genArtworkXHSXHS },
  artworkCTA:       { gentle: genArtworkCTAGentle,       professional: genArtworkCTAProfessional,       xhs: genArtworkCTAXHS },
};

var STYLE_LABELS = {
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
  var sk = styleKey(tone);
  var allStyles = ['gentle', 'professional', 'xhs'];
  return [sk].concat(allStyles.filter(function(s) { return s !== sk; }));
}

/* ---- 场景生成调度 ---- */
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

/* ---- 作品转文案调度 ---- */
function generateArtworkAll(data) {
  var tone = data.tone || '亲切';
  var styles = mapToneToStyles(tone);
  var results = {};

  results.parentFeedback = styles.map(function(s) {
    return { style: s, label: STYLE_LABELS[s], text: TEMPLATES.parentFeedback[s](data) };
  });

  results.artworkMoments = styles.map(function(s) {
    return { style: s, label: STYLE_LABELS[s], text: TEMPLATES.artworkMoments[s](data) };
  });

  results.artworkXHS = styles.map(function(s) {
    return { style: s, label: STYLE_LABELS[s], text: TEMPLATES.artworkXHS[s](data) };
  });

  results.artworkCTA = [];
  styles.forEach(function(s) {
    var ctas = TEMPLATES.artworkCTA[s](data);
    ctas.forEach(function(c) {
      results.artworkCTA.push({ style: s, label: STYLE_LABELS[s], text: c });
    });
  });

  return results;
}


// ==============================
// 五、存储管理（V1 保留 + V2 品牌档案）
// ==============================

var Storage = {
  /* -- 品牌档案 -- */
  getProfile: function() {
    try {
      var raw = localStorage.getItem('brand_profile');
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  },

  saveProfile: function(data) {
    try {
      localStorage.setItem('brand_profile', JSON.stringify(data));
      return true;
    } catch (e) { return false; }
  },

  /* -- 旧设置兼容 -- */
  getSettings: function() {
    try {
      var raw = localStorage.getItem('studio_settings');
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  },

  /* -- 历史记录 -- */
  getHistory: function() {
    try {
      var raw = localStorage.getItem('generation_history');
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  },

  saveHistory: function(items) {
    try {
      localStorage.setItem('generation_history', JSON.stringify(items));
    } catch (e) {}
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

  /* -- 线索占位计数 -- */
  getLeadsCount: function() {
    return LeadManager.getPendingCount();
  },
};


// ==============================
// 六、线索管理模块（基于 simple-contact 开源项目改编）
// ==============================

var LeadManager = {
  getLeads: function() {
    try {
      var raw = localStorage.getItem('studio_leads');
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  },

  saveLeads: function(leads) {
    try {
      localStorage.setItem('studio_leads', JSON.stringify(leads));
    } catch (e) {}
  },

  addLead: function(lead) {
    var leads = this.getLeads();
    lead.id = leads.length ? leads[leads.length - 1].id + 1 : 1;
    lead.createdAt = Date.now();
    leads.push(lead);
    this.saveLeads(leads);
    return leads;
  },

  updateLead: function(id, data) {
    var leads = this.getLeads();
    var idx = -1;
    for (var i = 0; i < leads.length; i++) {
      if (leads[i].id === id) { idx = i; break; }
    }
    if (idx >= 0) {
      leads[idx] = data;
      leads[idx].id = id;
      this.saveLeads(leads);
    }
    return leads;
  },

  deleteLead: function(id) {
    var leads = this.getLeads().filter(function(l) { return l.id !== id; });
    this.saveLeads(leads);
    return leads;
  },

  getById: function(id) {
    var leads = this.getLeads();
    for (var i = 0; i < leads.length; i++) {
      if (leads[i].id === id) return leads[i];
    }
    return null;
  },

  countByStatus: function(status) {
    if (!status) return this.getLeads().length;
    return this.getLeads().filter(function(l) { return l.status === status; }).length;
  },

  getPendingCount: function() {
    var leads = this.getLeads();
    return leads.filter(function(l) {
      return l.status !== '已报名' && l.status !== '暂不考虑';
    }).length;
  },
};


// ==============================
// 七、文案优化引擎（V1 保留）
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
    if (!t.match(/#\S+/)) t += '\n\n#少儿美术 #画画 #招生';
    return t;
  },

  _toWarm: function(text) {
    var t = text.trim();
    t = t.replace(/尊敬的各位家长[：:]?/g, '亲爱的家长朋友们～');
    t = t.replace(/报名/g, '加入我们');
    t = t.replace(/招生/g, '欢迎新朋友');
    t = t.replace(/通知/g, '分享');
    return t;
  },

  _toProfessional: function(text) {
    var t = text.trim();
    t = t.replace(/～/g, '');
    t = t.replace(/~/g, '');
    t = t.replace(/呀|啦|哦|嘛/g, '');
    if (!t.match(/^【/)) t = '【招生通知】\n' + t;
    return t;
  },

  _toShort: function(text) {
    var sentences = text.split(/[。！？\n]/).filter(function(s) { return s.trim().length > 0; });
    if (sentences.length <= 3) return text;
    var important = [];
    var keywords = ['招生', '课程', '优惠', '价格', '地址', '联系', '时间', '年龄', '试听', '报名'];
    sentences.forEach(function(s, i) {
      var score = 0;
      if (i === 0 || i === sentences.length - 1) score += 2;
      keywords.forEach(function(kw) { if (s.indexOf(kw) !== -1) score += 1; });
      if (score >= 1) important.push({ s: s, score: score, idx: i });
    });
    important.sort(function(a, b) { return b.score - a.score; });
    var kept = important.slice(0, Math.max(3, Math.ceil(sentences.length * 0.4)));
    kept.sort(function(a, b) { return a.idx - b.idx; });
    return kept.map(function(x) { return x.s.trim() + '。'; }).join('\n');
  },

  _toConversion: function(text) {
    var t = text.trim();
    var urgencyPhrases = ['名额有限，先到先得', '限时优惠，错过就没有了', '仅剩少量名额', '本周报名可享额外优惠'];
    var ctaPhrases = ['现在就联系老师预约吧！', '扫码立即报名', '私信我，帮你锁定名额', '别犹豫了，孩子的成长不等人'];
    t += '\n\n' + urgencyPhrases[Math.floor(Math.random() * urgencyPhrases.length)] + '！\n' + ctaPhrases[Math.floor(Math.random() * ctaPhrases.length)];
    return t;
  },

  /* V2 新增：去硬广感 */
  removeHardSell: function(text) {
    var t = text;
    t = t.replace(/限时优惠|名额有限|赶紧报名|马上行动|错过就没有了|最后\d+天|仅剩|手慢无/gi, '');
    t = t.replace(/！{2,}/g, '！');
    t = t.replace(/\n{3,}/g, '\n\n');
    t = t.replace(/扫码立即报名|立即扫码|马上扫码/gi, '想了解的话可以私信我');
    return t.trim();
  },

  /* 短版提取 */
  makeShortVersion: function(text) {
    var sentences = text.split(/[。！？\n]/).filter(function(s) { return s.trim().length > 0; });
    if (sentences.length <= 2) return text;
    var take = sentences[0].trim();
    var coreIdx = -1;
    var kw = ['课程', '亮点', '特色', '招生', '适合', '优惠', '试听', '年龄'];
    for (var i = 1; i < sentences.length; i++) {
      for (var j = 0; j < kw.length; j++) {
        if (sentences[i].indexOf(kw[j]) !== -1) { coreIdx = i; break; }
      }
      if (coreIdx > 0) break;
    }
    if (coreIdx > 0) take += '。' + sentences[coreIdx].trim();
    var last = sentences[sentences.length - 1].trim();
    if (last && last.length < 30 && coreIdx !== sentences.length - 1) take += '。' + last;
    return take + '。';
  },
};


// ==============================
// 八、UI 控制器（V2 重写）
// ==============================

var UI = {
  currentTab: 'dashboard',
  currentSubTab: 'gen-scene',
  currentHistoryFilter: 'all',

  init: function() {
    this.bindBottomTabs();
    this.bindSubTabs();
    this.bindGenerate();
    this.bindOptimize();
    this.bindArtworkGenerate();
    this.bindLeads();
    this.bindProfile();
    this.bindHistory();
    this.bindQuickActions();
    this.loadProfileIntoForms();
    this.renderDashboard();
    this.renderHistory();
  },

  /* ---- Toast ---- */
  _toastTimer: null,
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
        if (btn) { btn.textContent = '已复制'; setTimeout(function() { btn.textContent = btn._origText || '复制'; }, 1500); }
      }).catch(function() { self._fallbackCopy(text, btn); });
    } else {
      this._fallbackCopy(text, btn);
    }
  },

  _fallbackCopy: function(text, btn) {
    var self = this;
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try {
      document.execCommand('copy');
      self.showToast('已复制到剪贴板');
      if (btn) { btn.textContent = '已复制'; setTimeout(function() { btn.textContent = btn._origText || '复制'; }, 1500); }
    } catch (e) { self.showToast('复制失败，请手动复制'); }
    document.body.removeChild(ta);
  },

  _escapeHTML: function(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  },

  /* ---- Bottom Tab Switching ---- */
  bindBottomTabs: function() {
    var self = this;
    document.querySelectorAll('.tab-item').forEach(function(tab) {
      tab.addEventListener('click', function() {
        var name = this.dataset.tab;
        self.switchTab(name);
      });
    });
  },

  switchTab: function(name) {
    this.currentTab = name;
    var self = this;
    document.querySelectorAll('.tab-item').forEach(function(t) {
      t.classList.toggle('active', t.dataset.tab === name);
    });
    document.querySelectorAll('.page').forEach(function(p) {
      p.classList.toggle('active', p.id === 'page-' + name);
    });

    // 顶部导航栏更新
    var backBtn = document.getElementById('topBackBtn');
    var titleEl = document.getElementById('topTitle');
    var titles = { dashboard: '画室招生运营助手', generate: '文案工具', artwork: '作品转文案', leads: '线索管理', profile: '我的' };
    titleEl.textContent = titles[name] || '画室招生运营助手';

    if (name === 'dashboard') {
      backBtn.style.display = 'none';
    } else {
      backBtn.style.display = '';
      backBtn.onclick = function() { self.switchTab('dashboard'); };
    }

    if (name === 'dashboard') this.renderDashboard();
    if (name === 'leads') this.renderLeads();
    if (name === 'profile') { this.loadProfileIntoForm(); this.renderHistory(); }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  /* ---- Quick Actions ---- */
  bindQuickActions: function() {
    var self = this;
    document.querySelectorAll('.quick-btn[data-nav]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        self.switchTab(this.dataset.nav);
      });
    });
    document.querySelectorAll('[data-nav]').forEach(function(el) {
      if (el.classList.contains('quick-btn')) return;
      if (el.classList.contains('tab-item')) return;
      el.addEventListener('click', function() {
        self.switchTab(this.dataset.nav);
      });
    });
  },

  /* ---- Sub Tabs (inside 文案工具) ---- */
  bindSubTabs: function() {
    var self = this;
    document.querySelectorAll('.sub-tab').forEach(function(tab) {
      tab.addEventListener('click', function() {
        var name = this.dataset.subtab;
        self.switchSubTab(name);
      });
    });
  },

  switchSubTab: function(name) {
    this.currentSubTab = name;
    document.querySelectorAll('.sub-tab').forEach(function(t) {
      t.classList.toggle('active', t.dataset.subtab === name);
    });
    document.querySelectorAll('.sub-page').forEach(function(p) {
      p.classList.toggle('active', p.id === 'sub-' + name);
    });
  },

  /* ---- 线索管理 ---- */
  bindLeads: function() {
    var self = this;

    // 打开新增弹窗
    document.getElementById('btnAddLead').addEventListener('click', function() {
      document.getElementById('leadFormTitle').textContent = '新增线索';
      document.getElementById('leadId').value = '';
      document.getElementById('leadForm').reset();
      document.getElementById('leadFormModal').style.display = 'flex';
    });

    // 关闭弹窗
    document.getElementById('closeLeadModal').addEventListener('click', function() {
      document.getElementById('leadFormModal').style.display = 'none';
    });
    document.getElementById('leadFormModal').addEventListener('click', function(e) {
      if (e.target === this) this.style.display = 'none';
    });

    // 保存线索
    document.getElementById('leadForm').addEventListener('submit', function(e) {
      e.preventDefault();
      var id = document.getElementById('leadId').value;
      var data = {
        name: document.getElementById('leadName').value,
        childAge: document.getElementById('leadChildAge').value,
        source: document.getElementById('leadSource').value,
        course: document.getElementById('leadCourse').value,
        status: document.getElementById('leadStatus').value,
        nextFollowUp: document.getElementById('leadFollowUp').value,
        notes: document.getElementById('leadNotes').value,
      };

      if (!data.name.trim()) { self.showToast('请填写家长姓名'); return; }

      if (id) {
        data.id = parseInt(id);
        LeadManager.updateLead(parseInt(id), data);
      } else {
        LeadManager.addLead(data);
      }
      document.getElementById('leadFormModal').style.display = 'none';
      self.renderLeads();
      self.showToast('线索已保存');
    });

    // 关闭详情弹窗
    document.getElementById('closeDetailLeadModal').addEventListener('click', function() {
      document.getElementById('leadDetailModal').style.display = 'none';
    });
    document.getElementById('leadDetailModal').addEventListener('click', function(e) {
      if (e.target === this) this.style.display = 'none';
    });

    // 从详情编辑
    document.getElementById('btnEditFromDetail').addEventListener('click', function() {
      var id = parseInt(this._leadId);
      var lead = LeadManager.getById(id);
      if (lead) self.editLead(lead);
      document.getElementById('leadDetailModal').style.display = 'none';
    });

    // 从详情删除
    document.getElementById('btnDeleteFromDetail').addEventListener('click', function() {
      var id = parseInt(this._leadId);
      if (confirm('确定要删除这条线索吗？')) {
        LeadManager.deleteLead(id);
        document.getElementById('leadDetailModal').style.display = 'none';
        self.renderLeads();
        self.showToast('线索已删除');
      }
    });

    // 状态筛选
    document.querySelectorAll('[data-lead-filter]').forEach(function(chip) {
      chip.addEventListener('click', function() {
        document.querySelectorAll('[data-lead-filter]').forEach(function(c) { c.classList.remove('active'); });
        this.classList.add('active');
        self.renderLeads(this.dataset.leadFilter);
      });
    });
  },

  renderLeads: function(filter) {
    filter = filter || 'all';
    var leads = LeadManager.getLeads();
    if (filter !== 'all') {
      leads = leads.filter(function(l) { return l.status === filter; });
    }

    var container = document.getElementById('leadsList');
    if (leads.length === 0) {
      container.innerHTML = '<div class="history-empty">暂无咨询线索</div>';
      return;
    }

    var self = this;
    var html = '';
    leads.forEach(function(lead) {
      html += '<div class="lead-card">';
      html += '<div class="lead-card-header">';
      html += '<span class="lead-name">' + self._escapeHTML(lead.name) + '</span>';
      html += '<span class="lead-status status-' + lead.status + '">' + lead.status + '</span>';
      html += '</div>';
      html += '<div class="lead-meta">';
      if (lead.childAge) html += '<span>孩子：' + self._escapeHTML(lead.childAge) + '</span>';
      if (lead.course) html += '<span>咨询：' + self._escapeHTML(lead.course) + '</span>';
      if (lead.source) html += '<span>来源：' + lead.source + '</span>';
      html += '</div>';
      if (lead.nextFollowUp) {
        html += '<div class="lead-followup">下次跟进：' + lead.nextFollowUp + '</div>';
      }
      html += '<div class="lead-card-actions">';
      html += '<button class="btn btn-outline btn-xs" onclick="UI.viewLeadDetail(' + lead.id + ')">详情</button>';
      html += '<button class="btn btn-ghost btn-xs" onclick="UI.editLeadById(' + lead.id + ')">编辑</button>';
      html += '<button class="btn btn-ghost btn-xs" onclick="UI.deleteLeadById(' + lead.id + ')">删除</button>';
      html += '</div>';
      html += '</div>';
    });
    container.innerHTML = html;
  },

  editLead: function(lead) {
    document.getElementById('leadFormTitle').textContent = '编辑线索';
    document.getElementById('leadId').value = lead.id;
    document.getElementById('leadName').value = lead.name || '';
    document.getElementById('leadChildAge').value = lead.childAge || '';
    document.getElementById('leadSource').value = lead.source || '';
    document.getElementById('leadCourse').value = lead.course || '';
    document.getElementById('leadStatus').value = lead.status || '新咨询';
    document.getElementById('leadFollowUp').value = lead.nextFollowUp || '';
    document.getElementById('leadNotes').value = lead.notes || '';
    document.getElementById('leadFormModal').style.display = 'flex';
  },

  editLeadById: function(id) {
    var lead = LeadManager.getById(id);
    if (lead) UI.editLead(lead);
  },

  deleteLeadById: function(id) {
    if (confirm('确定要删除这条线索吗？')) {
      LeadManager.deleteLead(id);
      UI.renderLeads();
      UI.showToast('线索已删除');
    }
  },

  viewLeadDetail: function(id) {
    var lead = LeadManager.getById(id);
    if (!lead) return;
    document.getElementById('detailName').textContent = lead.name;
    document.getElementById('detailChildAge').textContent = lead.childAge || '-';
    document.getElementById('detailSource').textContent = lead.source || '-';
    document.getElementById('detailCourse').textContent = lead.course || '-';
    document.getElementById('detailStatus').textContent = lead.status;
    document.getElementById('detailFollowUp').textContent = lead.nextFollowUp || '-';
    document.getElementById('detailNotes').textContent = lead.notes || '-';
    document.getElementById('btnEditFromDetail')._leadId = id;
    document.getElementById('btnDeleteFromDetail')._leadId = id;
    document.getElementById('leadDetailModal').style.display = 'flex';
  },

  /* ---- Dashboard ---- */
  renderDashboard: function() {
    var history = Storage.getHistory();
    document.getElementById('statGenerated').textContent = history.length;
    document.getElementById('statLeads').textContent = Storage.getLeadsCount();

    // 今日推荐
    var tips = [
      { theme: '学员作品展示', platform: '朋友圈' },
      { theme: '发一条试听课邀请', platform: '小红书' },
      { theme: '分享一段教学日常', platform: '朋友圈' },
      { theme: '发一条课程介绍', platform: '家长群' },
      { theme: '分享学员进步故事', platform: '小红书' },
      { theme: '周末班招生提醒', platform: '朋友圈' },
      { theme: '老带新活动宣传', platform: '家长群' },
    ];
    var todayTip = tips[new Date().getDay() % tips.length];
    document.getElementById('todayTheme').textContent = '主题：' + todayTip.theme;
    document.getElementById('todayPlatform').textContent = '推荐平台：' + todayTip.platform;

    var btn = document.getElementById('btnTodayGenerate');
    var self = this;
    btn.onclick = function() {
      self.switchTab('generate');
      self.switchSubTab('gen-scene');
    };

    // 最近生成
    var recentList = document.getElementById('recentList');
    if (history.length === 0) {
      recentList.innerHTML = '<div class="recent-empty">还没有生成过文案，去试试吧</div>';
    } else {
      var html = '';
      history.slice(0, 3).forEach(function(item) {
        var typeLabel = item.type === 'artwork' ? '作品转文案' : '场景生成';
        html += '<div class="recent-item">';
        html += '<span class="recent-item-type">' + typeLabel + '</span>';
        html += '<span class="recent-item-text">' + self._escapeHTML(item.summary) + '</span>';
        html += '</div>';
      });
      recentList.innerHTML = html;
    }
  },

  /* ---- 文案工具：场景生成 ---- */
  bindGenerate: function() {
    var self = this;
    document.getElementById('btnGenerate').addEventListener('click', function() { self.doGenerate(); });
    document.getElementById('btnRegenerate').addEventListener('click', function() { self.doGenerate(); });
  },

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

  doGenerate: function() {
    var data = this.collectFormData();
    if (!data.scenario) { this.showToast('请先选择场景'); return; }
    if (!data.courseName.trim()) { this.showToast('请填写课程名称'); return; }

    var results = generateAll(data);
    this.renderContentCards('resultCards', results, 'scene');

    var summary = '';
    if (results.moments[0]) summary = results.moments[0].text.replace(/\n/g, ' ').substring(0, 80);
    Storage.addHistory({ time: Date.now(), type: 'scene', scenario: data.scenario, courseName: data.courseName, summary: summary, results: results });

    document.getElementById('resultEmpty').style.display = 'none';
    document.getElementById('resultContent').style.display = 'block';
    document.getElementById('resultContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  /* ---- Content Card Rendering ---- */
  renderContentCards: function(containerId, results, sourceType) {
    var self = this;
    var container = document.getElementById(containerId);
    var html = '';
    var cardTypes = [
      { key: 'moments', label: '朋友圈文案' },
      { key: 'xhsTitles', label: '小红书标题', isList: true },
      { key: 'xhsBody', label: '小红书正文' },
      { key: 'parentNotice', label: '家长群通知' },
      { key: 'posterSlogans', label: '招生海报短句', isList: true },
      { key: 'workShow', label: '学员作品展示文案' },
    ];

    // 作品转文案使用不同的卡片类型
    if (sourceType === 'artwork') {
      cardTypes.length = 0;
      cardTypes.push({ key: 'parentFeedback', label: '发给家长的私聊反馈' });
      cardTypes.push({ key: 'artworkMoments', label: '朋友圈作品展示文案' });
      cardTypes.push({ key: 'artworkXHS', label: '小红书作品案例文案' });
      cardTypes.push({ key: 'artworkCTA', label: '招生引导短句', isList: true });
    }

    cardTypes.forEach(function(ct) {
      var items = results[ct.key];
      if (!items || items.length === 0) return;

      html += '<div class="content-card" data-card-type="' + ct.key + '">';
      html += '<div class="card-label">' + ct.label + '</div>';

      if (ct.isList) {
        html += '<div class="card-body">';
        items.forEach(function(item, i) {
          html += '<div class="style-section">';
          html += '<span class="style-label">' + item.label + '</span> ';
          html += '<span class="style-text" style="display:inline;">' + self._escapeHTML(item.text) + '</span>';
          html += '</div>';
        });
        html += '</div>';
      } else {
        items.forEach(function(item) {
          html += '<div class="style-section">';
          html += '<div class="style-label">' + item.label + '</div>';
          html += '<div class="style-text card-text" data-full-text="' + self._escapeHTML(item.text).replace(/"/g, '&quot;') + '">' + self._escapeHTML(item.text) + '</div>';
          html += '</div>';
        });
      }

      // 操作按钮
      html += '<div class="card-actions">';
      html += '<button class="btn btn-copy btn-xs card-btn-copy-full" data-card-key="' + ct.key + '">复制全文</button>';
      if (!ct.isList) {
        html += '<button class="btn btn-ghost btn-xs card-btn-copy-short" data-card-key="' + ct.key + '">复制短版</button>';
        html += '<button class="btn btn-ghost btn-xs card-btn-tone" data-card-key="' + ct.key + '">换语气</button>';
        html += '<button class="btn btn-ghost btn-xs card-btn-moments" data-card-key="' + ct.key + '">更像朋友圈</button>';
        html += '<button class="btn btn-ghost btn-xs card-btn-xhs" data-card-key="' + ct.key + '">更像小红书</button>';
        html += '<button class="btn btn-ghost btn-xs card-btn-cta" data-card-key="' + ct.key + '">加招生引导</button>';
        html += '<button class="btn btn-ghost btn-xs card-btn-soft" data-card-key="' + ct.key + '">去硬广</button>';
      }
      html += '</div>';
      html += '</div>';
    });

    container.innerHTML = html;
    container._results = results;
    container._sourceType = sourceType;
    this.bindCardActions(container, results);
  },

  bindCardActions: function(container, results) {
    var self = this;

    // 复制全文
    container.querySelectorAll('.card-btn-copy-full').forEach(function(btn) {
      var key = btn.dataset.cardKey;
      btn._origText = '复制全文';
      btn.addEventListener('click', function() {
        var items = results[key];
        if (!items) return;
        var text = items.map(function(m) { return '【' + m.label + '】\n' + m.text; }).join('\n\n---\n\n');
        self.copyText(text, this);
      });
    });

    // 复制短版
    container.querySelectorAll('.card-btn-copy-short').forEach(function(btn) {
      var key = btn.dataset.cardKey;
      btn._origText = '复制短版';
      btn.addEventListener('click', function() {
        var items = results[key];
        if (!items || !items[0]) return;
        var short = Optimizer.makeShortVersion(items[0].text);
        self.copyText(short, this);
      });
    });

    // 换语气
    container.querySelectorAll('.card-btn-tone').forEach(function(btn) {
      var key = btn.dataset.cardKey;
      btn._origText = '换语气';
      btn.addEventListener('click', function() {
        var items = results[key];
        if (!items || items.length === 0) return;
        // 循环切换风格：当前第一 → 放到最后
        var first = items.shift();
        items.push(first);
        results[key] = items;
        // 更新显示
        var card = btn.closest('.content-card');
        var sections = card.querySelectorAll('.style-section');
        items.forEach(function(item, i) {
          if (sections[i]) {
            sections[i].querySelector('.style-label').textContent = item.label;
            var textEl = sections[i].querySelector('.style-text');
            if (textEl) textEl.textContent = item.text;
          }
        });
        self.showToast('已切换语气');
      });
    });

    // 更像朋友圈
    container.querySelectorAll('.card-btn-moments').forEach(function(btn) {
      var key = btn.dataset.cardKey;
      btn._origText = '更像朋友圈';
      btn.addEventListener('click', function() {
        var items = results[key];
        if (!items || !items[0]) return;
        var optimized = Optimizer._toMoments(items[0].text);
        var card = btn.closest('.content-card');
        var firstSection = card.querySelector('.style-section');
        if (firstSection) {
          var textEl = firstSection.querySelector('.style-text');
          if (textEl) { textEl.textContent = optimized; items[0].text = optimized; }
        }
        self.showToast('已调整为朋友圈风格');
      });
    });

    // 更像小红书
    container.querySelectorAll('.card-btn-xhs').forEach(function(btn) {
      var key = btn.dataset.cardKey;
      btn._origText = '更像小红书';
      btn.addEventListener('click', function() {
        var items = results[key];
        if (!items || !items[0]) return;
        var optimized = Optimizer._toXHS(items[0].text);
        var card = btn.closest('.content-card');
        var firstSection = card.querySelector('.style-section');
        if (firstSection) {
          var textEl = firstSection.querySelector('.style-text');
          if (textEl) { textEl.textContent = optimized; items[0].text = optimized; }
        }
        self.showToast('已调整为小红书风格');
      });
    });

    // 加招生引导
    container.querySelectorAll('.card-btn-cta').forEach(function(btn) {
      var key = btn.dataset.cardKey;
      btn._origText = '加招生引导';
      btn.addEventListener('click', function() {
        var items = results[key];
        if (!items || !items[0]) return;
        var optimized = Optimizer._toConversion(items[0].text);
        var card = btn.closest('.content-card');
        var firstSection = card.querySelector('.style-section');
        if (firstSection) {
          var textEl = firstSection.querySelector('.style-text');
          if (textEl) { textEl.textContent = optimized; items[0].text = optimized; }
        }
        self.showToast('已添加招生引导');
      });
    });

    // 去硬广
    container.querySelectorAll('.card-btn-soft').forEach(function(btn) {
      var key = btn.dataset.cardKey;
      btn._origText = '去硬广';
      btn.addEventListener('click', function() {
        var items = results[key];
        if (!items || !items[0]) return;
        var optimized = Optimizer.removeHardSell(items[0].text);
        var card = btn.closest('.content-card');
        var firstSection = card.querySelector('.style-section');
        if (firstSection) {
          var textEl = firstSection.querySelector('.style-text');
          if (textEl) { textEl.textContent = optimized; items[0].text = optimized; }
        }
        self.showToast('已去除硬广感');
      });
    });
  },

  /* ---- 文案工具：优化 ---- */
  bindOptimize: function() {
    var self = this;
    document.getElementById('btnOptimize').addEventListener('click', function() {
      var text = document.getElementById('originalText').value.trim();
      if (!text) { self.showToast('请先粘贴待优化的文案'); return; }
      var checked = document.querySelectorAll('#optimizeDirections input:checked');
      if (checked.length === 0) { self.showToast('请至少选择一个优化方向'); return; }
      var directions = [];
      checked.forEach(function(cb) { directions.push(cb.value); });
      var result = Optimizer.optimize(text, directions);

      var resultDiv = document.getElementById('optimizeResult');
      var textDiv = document.getElementById('optimizedText');
      resultDiv.style.display = 'block';
      textDiv.textContent = result;

      var copyBtn = resultDiv.querySelector('[data-copy-target]');
      copyBtn._origText = '复制';
      copyBtn.onclick = function() { self.copyText(result, copyBtn); };

      resultDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  },

  /* ---- 作品转文案 ---- */
  bindArtworkGenerate: function() {
    var self = this;
    document.getElementById('btnArtworkGenerate').addEventListener('click', function() { self.doArtworkGenerate(); });
    document.getElementById('btnArtworkRegenerate').addEventListener('click', function() { self.doArtworkGenerate(); });
  },

  collectArtworkData: function() {
    return {
      childAge: document.getElementById('childAge').value,
      artworkCourseType: document.getElementById('artworkCourseType').value,
      artworkTheme: document.getElementById('artworkTheme').value,
      artworkHighlights: document.getElementById('artworkHighlights').value,
      teacherComments: document.getElementById('teacherComments').value,
      artworkHasCTA: document.getElementById('artworkHasCTA').checked ? 'yes' : '',
      studioName: (Storage.getProfile().studioName || ''),
      tone: '亲切',
    };
  },

  doArtworkGenerate: function() {
    var data = this.collectArtworkData();
    if (!data.artworkTheme.trim()) { this.showToast('请填写作品主题'); return; }

    var results = generateArtworkAll(data);
    this.renderContentCards('artworkResultCards', results, 'artwork');

    var summary = '';
    if (results.parentFeedback && results.parentFeedback[0]) {
      summary = results.parentFeedback[0].text.replace(/\n/g, ' ').substring(0, 80);
    }
    Storage.addHistory({ time: Date.now(), type: 'artwork', courseName: data.artworkTheme, summary: summary, results: results });

    document.getElementById('artworkEmpty').style.display = 'none';
    document.getElementById('artworkResults').style.display = 'block';
    document.getElementById('artworkResults').scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  /* ---- 品牌档案 ---- */
  bindProfile: function() {
    var self = this;
    document.getElementById('btnSaveProfile').addEventListener('click', function() {
      var data = {
        studioName: document.getElementById('pfStudioName').value,
        contact: document.getElementById('pfContact').value,
        address: document.getElementById('pfAddress').value,
        mainCourses: document.getElementById('pfMainCourses').value,
        ageRange: document.getElementById('pfAgeRange').value,
        teachers: document.getElementById('pfTeachers').value,
        philosophy: document.getElementById('pfPhilosophy').value,
        features: document.getElementById('pfFeatures').value,
        advantages: document.getElementById('pfAdvantages').value,
        concerns: document.getElementById('pfConcerns').value,
        area: document.getElementById('pfArea').value,
        style: document.getElementById('pfStyle').value,
      };
      if (Storage.saveProfile(data)) {
        self.loadProfileIntoForms();
        document.getElementById('profileFeedback').textContent = '已保存';
        setTimeout(function() { document.getElementById('profileFeedback').textContent = ''; }, 2000);
      }
    });

    // 折叠/展开
    document.getElementById('profileSectionToggle').addEventListener('click', function() {
      var form = document.getElementById('profileForm');
      var icon = document.getElementById('profileToggleIcon');
      form.classList.toggle('collapsed');
      icon.innerHTML = form.classList.contains('collapsed') ? '&#9654;' : '&#9660;';
    });
  },

  loadProfileIntoForm: function() {
    var p = Storage.getProfile();
    if (!p.studioName && !p.contact) return; // 没保存过就跳过
    if (p.studioName) { document.getElementById('pfStudioName').value = p.studioName || ''; }
    if (p.contact)    { document.getElementById('pfContact').value = p.contact || ''; }
    if (p.address)    { document.getElementById('pfAddress').value = p.address || ''; }
    if (p.mainCourses){ document.getElementById('pfMainCourses').value = p.mainCourses || ''; }
    if (p.ageRange)   { document.getElementById('pfAgeRange').value = p.ageRange || ''; }
    if (p.teachers)   { document.getElementById('pfTeachers').value = p.teachers || ''; }
    if (p.philosophy) { document.getElementById('pfPhilosophy').value = p.philosophy || ''; }
    if (p.features)   { document.getElementById('pfFeatures').value = p.features || ''; }
    if (p.advantages) { document.getElementById('pfAdvantages').value = p.advantages || ''; }
    if (p.concerns)   { document.getElementById('pfConcerns').value = p.concerns || ''; }
    if (p.area)       { document.getElementById('pfArea').value = p.area || ''; }
    if (p.style)      { document.getElementById('pfStyle').value = p.style || ''; }
  },

  loadProfileIntoForms: function() {
    this.loadProfileIntoForm();
    var p = Storage.getProfile();
    // 自动回填到生成表单
    if (p.studioName && !document.getElementById('studioName').value) {
      document.getElementById('studioName').value = p.studioName;
    }
    if (p.contact && !document.getElementById('contact').value) {
      document.getElementById('contact').value = p.contact;
    }
    if (p.address && !document.getElementById('address').value) {
      document.getElementById('address').value = p.address;
    }
    if (p.ageRange && !document.getElementById('ageRange').value) {
      document.getElementById('ageRange').value = p.ageRange;
    }
  },

  /* ---- 历史记录 ---- */
  bindHistory: function() {
    var self = this;
    // 分类筛选
    document.querySelectorAll('.filter-chip').forEach(function(chip) {
      chip.addEventListener('click', function() {
        document.querySelectorAll('.filter-chip').forEach(function(c) { c.classList.remove('active'); });
        this.classList.add('active');
        self.currentHistoryFilter = this.dataset.filter;
        self.renderHistory();
      });
    });

    // 清空
    document.getElementById('btnClearHistory').addEventListener('click', function() {
      if (confirm('确定要清空所有历史记录吗？')) {
        Storage.clearHistory();
        self.renderHistory();
        self.showToast('历史记录已清空');
      }
    });
  },

  renderHistory: function() {
    var allItems = Storage.getHistory();
    var filter = this.currentHistoryFilter;
    var items = allItems;
    if (filter === 'scene') items = allItems.filter(function(i) { return i.type === 'scene'; });
    if (filter === 'artwork') items = allItems.filter(function(i) { return i.type === 'artwork'; });

    var container = document.getElementById('historyList');
    if (items.length === 0) {
      container.innerHTML = '<div class="history-empty">暂无历史记录</div>';
      return;
    }

    var self = this;
    var html = '';
    items.forEach(function(item, idx) {
      var d = new Date(item.time);
      var timeStr = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');

      var isArtwork = item.type === 'artwork';
      var typeClass = isArtwork ? 'type-artwork' : 'type-scene';
      var typeLabel = isArtwork ? '作品转文案' : '场景生成';

      html += '<div class="history-item">';
      html += '<div class="history-item-header">';
      html += '<span class="history-time">' + timeStr + '</span>';
      html += '<span class="history-type ' + typeClass + '">' + typeLabel + '</span>';
      html += '</div>';
      html += '<div class="history-course">' + self._escapeHTML(item.courseName || item.scenario || '未命名') + '</div>';
      html += '<div class="history-summary">' + self._escapeHTML(item.summary) + '</div>';
      html += '<div class="history-item-actions">';
      html += '<button class="btn btn-outline btn-xs" data-history-view="' + idx + '" data-filter="' + filter + '">查看详情</button>';
      html += '<button class="btn btn-copy btn-xs" data-history-copy="' + idx + '" data-filter="' + filter + '">复制第一条</button>';
      html += '</div>';
      html += '</div>';
    });

    container.innerHTML = html;

    container.querySelectorAll('[data-history-view]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var f = this.dataset.filter;
        var list = allItems;
        if (f === 'scene') list = allItems.filter(function(i) { return i.type === 'scene'; });
        if (f === 'artwork') list = allItems.filter(function(i) { return i.type === 'artwork'; });
        var record = list[parseInt(this.dataset.historyView)];
        if (record && record.results) self.showHistoryDetail(record);
      });
    });

    container.querySelectorAll('[data-history-copy]').forEach(function(btn) {
      btn._origText = '复制第一条';
      btn.addEventListener('click', function() {
        var f = this.dataset.filter;
        var list = allItems;
        if (f === 'scene') list = allItems.filter(function(i) { return i.type === 'scene'; });
        if (f === 'artwork') list = allItems.filter(function(i) { return i.type === 'artwork'; });
        var record = list[parseInt(this.dataset.historyCopy)];
        if (record && record.results) {
          var firstKey = Object.keys(record.results)[0];
          if (firstKey && record.results[firstKey][0]) {
            self.copyText(record.results[firstKey][0].text, this);
          }
        }
      });
    });
  },

  showHistoryDetail: function(record) {
    var self = this;
    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    var typeLabel = record.type === 'artwork' ? '作品转文案' : '场景生成';
    var html = '<div class="modal">';
    html += '<div class="modal-header">';
    html += '<h3 class="modal-title">' + self._escapeHTML(record.courseName || record.scenario || '') + ' · ' + typeLabel + '</h3>';
    html += '<button class="modal-close">&times;</button>';
    html += '</div>';

    var r = record.results;
    Object.keys(r).forEach(function(key) {
      var items = r[key];
      if (!items || items.length === 0) return;
      html += '<div class="content-card">';
      html += '<div class="card-label">' + key + '</div>';
      items.forEach(function(m) {
        if (typeof m === 'string') {
          html += '<div class="style-text">' + self._escapeHTML(m) + '</div>';
        } else {
          html += '<div class="style-section"><div class="style-label">' + m.label + '</div>';
          html += '<div class="style-text">' + self._escapeHTML(m.text) + '</div></div>';
        }
      });
      html += '<div class="card-actions"><button class="btn btn-copy btn-xs" data-modal-copy="' + key + '">复制</button></div>';
      html += '</div>';
    });
    html += '</div>';
    overlay.innerHTML = html;
    document.body.appendChild(overlay);

    overlay.querySelector('.modal-close').addEventListener('click', function() { document.body.removeChild(overlay); });
    overlay.addEventListener('click', function(e) { if (e.target === overlay) document.body.removeChild(overlay); });

    overlay.querySelectorAll('[data-modal-copy]').forEach(function(btn) {
      btn._origText = '复制';
      btn.addEventListener('click', function() {
        var k = this.dataset.modalCopy;
        var items = r[k];
        if (!items) return;
        var text = items.map(function(m) { return typeof m === 'string' ? m : ('【' + m.label + '】\n' + m.text); }).join('\n\n---\n\n');
        self.copyText(text, this);
      });
    });
  },
};


// ==============================
// 九、启动
// ==============================

document.addEventListener('DOMContentLoaded', function() {
  UI.init();
});
