/* Keep these public deployment settings separate from the artwork. */
window.AyuSettings = {
  version: '5.0.1',
  contentBase: 'https://ayu.thinkinggyro.com/',
  // A blank URL means a title has not been released here yet.
  town: { twoD: 'https://sqzqy.ayu.thinkinggyro.com/', felt: '' },
  games: [
    {id:'rally', title:['落日飞车','Sunset Rally'], url:'https://lrfc.ayu.thinkinggyro.com/',
     images:['rally-start.webp','rally-title.webp','rally-garage.webp'], duration:['7 天','7 days'],
     controls:['方向键 / WASD 驾驶 · 空格漂移','Arrow keys / WASD to drive · Space to drift']},
    {id:'squish', title:['捏捏乐','Squeeze & play'], url:'', images:[]}
  ],
  tools: [
    {id:'jelly', title:['果冻 Logo 生成器','Jelly logo maker'], label:['果冻 Logo','Jelly logo'], icon:0, file:'jelly.html', bridge:true},
    {id:'cover', title:['纯色封面生成器','Solid cover maker'], label:['纯色封面','Solid cover'], icon:1, file:'cover.html', bridge:true},
    {id:'stocks', title:['股票工具','Stock tool'], label:['股票工具','Stocks'], icon:2, file:'stocks.html', bridge:true, popups:true}
  ],
  messageURL: 'https://1559872509-52gklae2wn.ap-hongkong.tencentscf.com'
};
window.AyuRooms = {};
