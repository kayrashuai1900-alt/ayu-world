// 更新提示点了能去的地方。编辑页的下拉菜单和网站共用这一份；main.js 的 visit() 对每一个都要有走法（tools/news_test.js 会逐个走一遍）
// s: 走到一站   a: 屋里的一处   p: 直接打开一样东西   https:// 开头的是网址，在新窗口打开
export const TO = [
  ['走到一个地方', [['s:home', '屋里'], ['s:seat', '窗边'], ['s:yard', '门口'], ['s:dock', '码头'], ['s:town', '苏七镇的路口'], ['s:cinema', '露天电影院'], ['s:cross', '路口'], ['s:road', '路上']]],
  ['屋里的一处', [['a:desk', '工作台'], ['a:shelf', '书墙'], ['a:music', '唱片和电台'], ['a:film', '幕布前'], ['a:tv', '电视和游戏'], ['a:stove', '炉边'], ['a:table', '岛台'], ['a:made', '我做过的东西'], ['a:craft', '手工桌'], ['a:flower', '花房和画架'], ['a:loft', '阁楼客房']]],
  ['直接打开', [['p:model', '桌上的毛毡苏七镇'], ['p:ask', '和阿鱼说话'], ['p:films', '四季短片的片单'], ['p:now', '电脑上「最近在做的事」'], ['p:books', '书架上的书'], ['p:town', '苏七镇那一页'], ['p:notebook', '手记本：我的十年'], ['p:letter', '给阿鱼留一句话'], ['p:card', '一页名片']]],
];
export const KEYS = TO.flatMap(g => g[1].map(x => x[0]));
export const isUrl = s => /^https:\/\/[^\s]+\.[^\s]+/.test(s || '');
// 一条更新要写全了才算数：日期、中文、去处。英文没写就先用中文
export function tidy(x) {
  if (!x || typeof x !== 'object' || typeof x.id !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(x.date || '')) return null;
  const s = v => typeof v === 'string' ? v.trim().slice(0, 400) : '', zh = s(x.text?.[0]), en = s(x.text?.[1]); if (!zh && !en) return null;
  if (!KEYS.includes(x.to) && !isUrl(x.to)) return null;
  return { id: x.id.slice(0, 40), date: x.date, ver: s(x.ver).slice(0, 16), text: [zh || en, en || zh], to: x.to, way: ['dot', 'pop', 'quiet'].includes(x.way) ? x.way : 'dot' };
}
export const sortNews = l => l.map((x, i) => [x, i]).sort((a, b) => b[0].date.localeCompare(a[0].date) || a[1] - b[1]).map(x => x[0]);
