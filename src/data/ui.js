// Buttons, headings and short sentences for both languages
export default {
  en: {
    pageTitle: 'Art', menu: 'Menu', nav: 'Sections', high: 'Quality: High', lite: 'Quality: Lite',
    theme: 'Switch light or dark mode', openSide: 'Open sidebar', closeSide: 'Close sidebar',
    otherLang: 'ja', otherLabel: '日本語', otherHref: '/art/ja/',
    banner: 'Banner', requestButton: 'Request a commission',
    gallery: 'Gallery', commissions: 'Commissions', faq: 'FAQs', request: 'Request',
    categories: { Sketch: 'Sketch', 'Full render': 'Full Render', Animation: 'Animation' },
    optionsText: (o) => `Each type can be ordered with or without: ${o.join(', ').toLowerCase()}. Prices shown are for personal use.`,
    requestText: 'Send a message with the type you want, your options and any references.',
    instagram: 'Message on Instagram', copy: 'Copy', copied: 'Copied', copyFailed: 'Copy failed',
  },
  ja: {
    pageTitle: 'イラスト', menu: 'メニュー', nav: 'セクション', high: '画質：高', lite: '画質：軽量',
    theme: 'ライト・ダークを切り替える', openSide: 'サイドバーを開く', closeSide: 'サイドバーを閉じる',
    otherLang: 'en', otherLabel: 'English', otherHref: '/art/',
    banner: 'バナー', requestButton: '制作を依頼する',
    gallery: 'ギャラリー', commissions: 'ご依頼メニュー', faq: 'よくある質問', request: 'ご依頼方法',
    categories: { Sketch: 'ラフ', 'Full render': '完成イラスト', Animation: 'アニメーション' },
    optionsText: (o) => `どの種類も、${o.join('・')}の有無をお選びいただけます。表示価格は個人利用の場合です。`,
    requestText: 'ご希望の種類、オプション、参考資料を添えてメッセージをお送りください。',
    instagram: 'Instagramでメッセージを送る', copy: 'コピー', copied: 'コピーしました', copyFailed: 'コピーできませんでした',
  },
};
