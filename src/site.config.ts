/**
 * 全站唯一配置入口：改这里即可一次性更新站名、简介、作者与各平台主页链接。
 */
export const SITE = {
  // 临时占位名，定好品牌名后改这一行
  name: '演示笔记',
  enName: 'SlideNote',
  tagline: '把演讲、PPT 与 AI 演示的真实问题讲透',
  description:
    '一个持续沉淀演讲演示与 AI 做 PPT 实战内容的个人总站。集中收纳高频痛点解答、底层原理、工具选型避坑、改稿前后案例与可复用提示词。',
  author: '主理人（待替换你的昵称）',
  url: 'https://slidenote-ds9.pages.dev',
  locale: 'zh-CN',
  // 你的公域平台入口（定好后填真实链接，留空会自动隐藏）
  socials: [
    { label: '抖音', handle: '待填账号名', href: '' },
    { label: '小红书', handle: '待填账号名', href: '' },
    { label: '微信公众号', handle: '待填公众号名', href: '' },
  ],
  // 分类定义（首页只展示当前有文章的分类，绝不出现空壳频道）
  categories: [
    { id: 'qa', label: '高频问答', desc: '大家卡得最死的真实问题与直给解法' },
    { id: 'principle', label: '原理与方法', desc: '把审美、叙事与信息层级讲透' },
    { id: 'tools', label: '工具与避坑', desc: '路线选型、费用真相与实操排雷' },
    { id: 'cases', label: '案例与灵感', desc: '真实改稿前后对照与交互演示样张' },
  ] as const,
};

export type CategoryId = (typeof SITE.categories)[number]['id'];

export function getCategoryLabel(id: string): string {
  return SITE.categories.find((c) => c.id === id)?.label ?? id;
}
