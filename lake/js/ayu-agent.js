// 和屋里的阿鱼（AI）说话。只管对话，不管长相；界面由网站自己画。
// 用法见同一个文件夹里的「接口说明.md」。
const L = {
  zh: {
    notice: '我是阿鱼的 AI。这段对话阿鱼会看到，不想给看，点这里关掉。', off: '已经关掉，这段对话不会给阿鱼看。', offLate: '已经关掉，后面的不会给阿鱼看。前面的已经转过去了。',
    by: '回答由第三方 AI 模型生成，可能会说错。', care: '这一段不会转给阿鱼。',
    person: '我们聊了好多呀，要不歇会儿？我去倒杯水，晚点我们再继续～', day: '很开心今天跟你聊这么多。有点困了，我先休息啦，明天再来找我。还有想说的，可以直接给阿鱼本人写信，会看到的哟。', busy: '今天家里陆续来了好多客人呀，我说不动啦，明天再来找我吧。急的话，可以直接给阿鱼写邮件哦。', topic: '这个我不太聊诶，换个话题好不好？',
    long: '我们聊了好久啦，重新开一段吧。', down: '我刚刚走神了，你再说一遍好吗？', off503: '我现在不在，你可以先给阿鱼写信。',
  },
  en: {
    notice: "I'm Ayu's AI. Ayu can read this conversation. If you'd rather keep it private, turn that off here.", off: "Turned off. Ayu won't see this conversation.", offLate: "Turned off. Ayu won't see anything from here on. The earlier part was already passed on.",
    by: 'Replies are written by a third-party AI model and can be wrong.', care: "This conversation won't be passed on to Ayu.",
    person: "We've talked so much! Shall we take a little break? I'll go pour some water, and we can pick this up later.", day: "I really enjoyed talking with you today. I'm getting sleepy, so I'll rest now. Come find me tomorrow. If there's more to say, write to Ayu directly. Ayu will see it.", busy: "So many guests have dropped by today, I'm all talked out. Come find me tomorrow. If it's urgent, you can email Ayu directly.", topic: "I'd rather not go into that one. Shall we talk about something else?",
    long: "We've talked for a long time. Let's start a fresh conversation.", down: 'Sorry, I drifted off. Could you say that again?', off503: "I'm not around right now. You can write to Ayu instead.",
  },
};
const MAX_TEXT = 600, MAX_MESSAGES = 78, IDLE = 5 * 60 * 1000;

export function createAyuAgent({ url, lang = 'zh', share: open0 = true, fetch: f = (...a) => fetch(...a) }) {
  const base = String(url || '').replace(/\/+$/, ''), S = L[/^zh/i.test(lang) ? 'zh' : 'en'], t0 = Date.now();
  let messages = [], share = !!open0, turn = null, caring = false, busy = false, sent = 0, idle = 0;
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  let id = newId();
  const post = async (path, body) => {
    try { const r = await f(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); return await r.json(); } catch { return { ok: false, reason: 'down' }; }
  };
  const plain = l => l.map(({ role, text }) => ({ role, text }));
  const sorry = r => ({ ok: false, reason: r || 'down', showMail: r === 'day' || r === 'busy' || r === 'off', text: r === 'off' ? S.off503 : S[r] || S.down });

  async function send(text) {
    text = String(text || '').trim().slice(0, MAX_TEXT);
    if (!text || busy) return { ok: false, reason: 'wait', text: '' };
    if (!base) return sorry('off');
    if (messages.length >= MAX_MESSAGES) return sorry('long');
    busy = true;
    const mine = turn = { priv: !share };                           // 给不给看，按问的那一刻算；等回复时关掉也算不给看，等回复时再打开不算数
    const next = plain([...messages, { role: 'guest', text }]);
    const r = await post('/ayu/chat', { messages: next, lang });
    busy = false; turn = null;
    if (!r.ok || typeof r.reply !== 'string') return sorry(r.reason);
    messages = [...messages, { role: 'guest', text, priv: mine.priv }, { role: 'ayu', text: r.reply, priv: mine.priv }];
    if (r.care) caring = true;
    clearTimeout(idle); idle = setTimeout(flush, IDLE);
    return { ok: true, text: r.reply, care: !!r.care, offerPage: !!r.offerPage && !caring };
  }

  // 转给阿鱼：离开对话、关页面、五分钟没说话时各试一次；没有新话就不重复寄
  function flush() {
    clearTimeout(idle);
    const open = plain(messages.filter(m => !m.priv));
    if (!base || caring || open.length <= sent) return false;
    const body = JSON.stringify({ id, messages: open, share: true, lang }), to = base + '/ayu/transcript';
    const beacon = typeof navigator !== 'undefined' && navigator.sendBeacon && navigator.sendBeacon(to, new Blob([body], { type: 'text/plain' }));
    if (!beacon) f(to, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body }).catch(() => {}); // 太长时 sendBeacon 会拒收
    sent = open.length;
    return true;
  }
  if (typeof addEventListener === 'function') addEventListener('pagehide', flush);
  if (base) setTimeout(() => post('/ayu/hello', {}), 4000); // 让后台看看昨天的汇总寄了没有，不影响客人

  return {
    words: { notice: S.notice, by: S.by, care: S.care },
    get messages() { return plain(messages); },
    get share() { return share && !caring; },
    send,
    setShare(on) { // 关掉时，还没转过去的都算不给看；再打开，只给看之后说的
      share = !!on; if (!share && turn) turn.priv = true; if (!share) messages.filter(m => !m.priv).slice(sent).forEach(m => { m.priv = true; });
      return caring ? S.care : share ? S.notice : sent ? S.offLate : S.off; },
    // 整理成一页：先给客人看和改，客人点了寄才寄
    async makePage() { if (caring || !messages.length) return sorry('down'); const r = await post('/ayu/page', { messages: plain(messages), lang }); return r.ok ? { ok: true, page: r.page } : sorry(r.reason); },
    async sendPage(page, contact = '') { const r = await post('/', { message: '【小屋里整理的一页】\n' + page, contact, lang, website: '', elapsed: Date.now() - t0 }); return r.ok ? { ok: true } : sorry(r.reason); },
    leave() { return flush(); },
    reset() { flush(); messages = []; sent = 0; caring = false; id = newId(); },
  };
}
