// Japanese text. Links and prices come from site.ts, so change those there.
import {
  artist as en,
  categoryOrder,
  commissionPrices,
  type CategoryId,
  type Commission,
  type Faq,
  type Section,
} from './site';

export const artist = { ...en, intro: 'プロの2D・3Dイラストレーター、フレームバイフレームアニメーターです。' };

export const sections: Section[] = [
  { id: 'intro', label: 'はじめに' },
  { id: 'gallery', label: 'ギャラリー' },
  { id: 'commissions', label: 'ご依頼メニュー' },
  { id: 'faq', label: 'よくある質問' },
  { id: 'request', label: 'ご依頼方法' },
];

const commissionText: Record<CategoryId, { type: string; time: string }> = {
  sketch: { type: 'ラフ', time: '約1週間' },
  render: { type: '完成イラスト', time: '約1週間半' },
  animation: { type: '短編アニメーション', time: '約1か月' },
};

export const commissions: Commission[] = categoryOrder.map((id) => ({
  id,
  ...commissionPrices[id],
  ...commissionText[id],
}));

export const options: string[] = ['キャラクター', '背景', '着色'];

export const faqs: Faq[] = [
  {
    q: '料金はいくらですか？',
    a: 'ご依頼内容の複雑さと制作時間によって変わります。',
    head: ['種類', '個人利用', '商用利用'],
    rows: commissions.map((c) => [c.type, c.price, c.commercial]),
  },
  {
    q: '制作期間はどのくらいですか？',
    a: '内容の複雑さによって大きく変わりますが、目安は次のとおりです。',
    head: ['種類', '期間'],
    rows: commissions.map((c) => [c.type, c.time]),
  },
  {
    q: '修正はお願いできますか？',
    a: '最初のラフの段階では何度でも可能です。仕上げ作業の開始をお伝えした後は、修正をお受けできません。',
  },
  {
    q: '支払い方法を教えてください。',
    a: 'Visa、PayPal、またはTouch ’n Go、DuitNowなどの現地の決済方法に対応しています。制作はお支払いの確認後に開始します。お支払いは、DiscordまたはInstagramのご希望の方でご案内します。',
  },
  {
    q: '返金はできますか？',
    a: 'はい。ただし、仕上げ作業の開始前に限ります。返金をご希望の旨をお伝えいただければ、ご希望の支払い方法で対応します。',
  },
  {
    q: '依頼できる内容、できない内容は？',
    a: '迷う場合はお気軽にご相談ください。',
    lists: [
      {
        heading: '可',
        items: [
          'オリジナルキャラクター・VA',
          'ファンアート',
          '建物・建築物（実際の建築設計用は除く）',
          '背景・風景',
          'あらゆる動物',
          '下着など、ある程度の露出がある衣装（成人キャラクターのみ）',
        ],
      },
      {
        heading: '不可',
        items: [
          'NSFW（成人向け）コンテンツ',
          'あらゆるポルノ表現',
          'ヌード',
          'プロパガンダ',
          '復讐目的の作品',
          '18歳未満、または18歳未満に見える人物の露出・性的な表現',
        ],
      },
    ],
  },
  {
    q: '何語でやり取りできますか？',
    a: '英語、日本語、マレー語、インドネシア語に対応しています。その他の言語は翻訳ツールを使用します。聞き取りや翻訳が難しいため、ボイスメッセージはご遠慮ください。',
  },
  {
    q: '商用利用はできますか？',
    a: 'はい、追加料金で可能です。制作開始前に利用目的をお知らせください。小規模な利用は個人利用の2倍の料金で、大規模な利用は個別にお見積もりします。',
  },
  {
    q: '依頼した作品はSNSに掲載されますか？',
    a: 'SNSで紹介させていただく場合があります。掲載を希望されない場合はお知らせください。',
  },
  {
    q: 'どのようなファイルが納品されますか？',
    a: '修正期間中は、詐欺防止のため透かし入りの720pプレビューをお送りします。完成後、ラフと完成イラストはPNG（4Kと1080p）、短編アニメーションはMP4またはGIF（1080p）で納品します。いずれも制作過程のタイムラプスが付きます。',
  },
  {
    q: '完成できない場合はどうなりますか？',
    a: '先のことは分からないため、完成できなくなる可能性もあります。その場合は、どの段階でも全額返金します。',
  },
  {
    q: 'AIは使いますか？AI学習やNFTに利用できますか？',
    a: '作品制作にAIは使用せず、推奨もしていません。すべて手作業で制作しています。依頼作品をAI学習やNFTに利用することはできません。',
  },
  {
    q: '使用ソフトは何ですか？',
    a: '工程ごとに次のソフトを使っています。',
    head: ['工程', 'ソフト'],
    rows: [
      ['ラフ・仕上げ', 'Clip Studio Paint EX'],
      ['フレームバイフレームアニメーション', 'TVPaint Animation Pro'],
      ['建築物などの補助', 'Blender'],
      ['最終調整', 'After Effects 2027'],
    ],
  },
];
