// 联系方式只在这一处。信箱接口留空时，写信只是预览，不会真的寄出去。
export const CONTACT = {
  email: 'kayra.ayu001@gmail.com',
  links: [
    ['X', 'https://x.com/Kayra_1900'],
    [['小红书', 'Xiaohongshu'], 'https://xhslink.com/o/ATJCzf7nywZ'],
    [['抖音', 'Douyin'], 'https://v.douyin.com/iybzX3PJy3k/'],
  ],
  // 收信函数只认自己的域名和 GitHub 备用站；在别处（预览）留空，写信页会说明并给出邮箱
  messageURL: /^((ayu\.|www\.)?thinkinggyro\.com|kayrashuai1900-alt\.github\.io)$/.test(location.hostname) ? 'https://1559872509-52gklae2wn.ap-hongkong.tencentscf.com' : '',
  contentBase: 'https://ayu.thinkinggyro.com/',
  townFelt: 'https://sqzqy3d.ayu.thinkinggyro.com/',      // 毛毡版苏七镇的网址：等阿鱼给，拿到后填在引号里。空着的时候，桌上的小镇先打开 2D 版
  town2D: 'https://sqzqy.ayu.thinkinggyro.com/',
  rally: 'https://lrfc.ayu.thinkinggyro.com/',
  squish: 'https://au-kayraayu001.github.io/suqoi-squishy/',
};
