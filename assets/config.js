/* Keep these public deployment settings separate from the artwork. */
window.AyuSettings = {
  version: '5.6.3',
  cinema: { mobileURL: '' }, // Optional HTTPS page. {episode} is a 1-based index.
  discussion: '', // Set only after installing the same-origin discussion service.
  contentBase: 'https://ayu.thinkinggyro.com/',
  // A blank URL means a title has not been released here yet.
  town: { twoD: 'https://sqzqy.ayu.thinkinggyro.com/', felt: '' },
  games: [
    {id:'rally', title:['落日飞车','Sunset Rally'], url:'https://lrfc.ayu.thinkinggyro.com/',
     images:['rally-start.webp','rally-title.webp','rally-garage.webp'], duration:['7 天','7 days'],
     controls:['方向键 / WASD 驾驶 · 空格漂移','Arrow keys / WASD to drive · Space to drift']},
    {id:'squish', title:['捏捏乐','Squeeze & play'], url:'https://au-kayraayu001.github.io/suqoi-squishy/', images:[]}
  ],
  tools: [
    {id:'stocks', fullURL:'', title:['股票雷达小工具','Stock radar'], label:['股票雷达小工具','Stocks'], icon:2, file:'stocks.html', bridge:true, popups:true},
    {id:'jelly', title:['果冻 logo 绘制器','Jelly logo maker'], label:['果冻 logo 绘制器','Jelly logo'], icon:0, file:'jelly.html', bridge:true},
    {id:'cover', title:['纯色封面生成器','Solid cover maker'], label:['纯色封面生成器','Solid cover'], icon:1, file:'cover.html', bridge:true}
  ],
  messageURL: ''
};
window.AyuRooms = {};
