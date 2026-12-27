// Edit your text and links here. You rarely need to touch the other files.
export const artist = {
  name: 'eme./えめ.',
  intro: 'Professional 2D/3D Illustrative Artist and Frame-by-Frame Animator.',
  instagram: 'https://www.instagram.com/eme.was.here',
  discord: 'eme.was.here',
};

export const sections = [
  { id: 'intro', label: 'Intro' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'commissions', label: 'Commissions' },
  { id: 'faq', label: 'FAQs' },
  { id: 'request', label: 'Request' },
];

// Gallery placeholders until your artwork is ready
export const gallery = ['Sketch', 'Full render', 'Animation', 'Sketch', 'Full render', 'Animation'];

// Prices and times are used by both the Commissions list and the FAQs
export const commissions = [
  { type: 'Sketch', price: '~5–10 USD', commercial: '~10–20 USD', time: '~1 week' },
  { type: 'Full render', price: '~20–25 USD', commercial: '~40–50 USD', time: '~1.5 weeks' },
  { type: 'Short animation', price: '~40–65 USD', commercial: '~80–130 USD', time: '~1 month' },
];
export const options = ['Character', 'Background', 'Colour'];

export const faqs = [
  { q: 'How much does a commission cost?', a: 'It depends on the complexity of your request and the time it takes.',
    head: ['Type', 'Personal', 'Commercial'],
    rows: commissions.map((c) => [c.type, c.price, c.commercial]) },
  { q: 'How long does it take?', a: 'It depends heavily on complexity, but the usual estimates are:',
    head: ['Type', 'Time'],
    rows: commissions.map((c) => [c.type, c.time]) },
  { q: 'Can I ask for revisions?', a: 'Yes, as many as you like during the initial sketch stage. Once I say the full render has started, revisions are no longer possible.' },
  { q: 'How do I pay?', a: "I accept Visa, PayPal and local methods such as Touch 'n Go and DuitNow. Work starts once payment is received. Payment is arranged on Discord or Instagram, whichever you prefer." },
  { q: 'Can I get a refund?', a: 'Yes, but only before the full render starts. Just tell me you want a refund, and we’ll arrange it through your preferred payment method.' },
  { q: 'What is and isn’t allowed?', a: 'Ask me if you’re unsure.',
    head: ['Allowed', 'Not allowed'],
    rows: [
      ['Original characters / VA', 'NSFW content'],
      ['Fan art', 'Pornography of any kind'],
      ['Buildings and architecture (not for actual building planning)', 'Nudity'],
      ['Backgrounds and scenery', 'Propaganda'],
      ['Animals of any kind', 'Revenge art'],
      ['Slightly revealing clothing, such as bras and panties, to an extent (adult characters only)', 'Revealing or suggestive art of anyone who is or looks under 18'],
    ] },
  { q: 'Which languages can we chat in?', a: 'I’m fluent in English, Japanese, Malay and Indonesian. For any other language, I’ll use a translator. Please don’t send voice messages, as they can be hard to understand and translate.' },
  { q: 'Can I use the artwork commercially?', a: 'Yes, for an added fee. Please tell me about your intended use before we start. Small-scale use costs double the personal price, and larger uses are quoted individually.' },
  { q: 'Will you post my commission?', a: 'I may share it on social media, but you can ask me not to.' },
  { q: 'What files will I receive?', a: 'During revisions, you’ll get 720p previews with my watermark, as a precaution against scams. When finished, sketches and full renders are delivered as PNG in 4K and 1080p, and short animations as MP4 or GIF in 1080p. All include a timelapse of the process.' },
  { q: 'What happens if you can’t finish it?', a: 'I can’t predict the future, so there’s a chance I may be unable to finish. If that happens, you’ll get a full refund, at any stage of the process.' },
  { q: 'Do you use AI, and can I use my commission for AI training or NFTs?', a: 'I don’t use or endorse AI for artwork. All my art is human-made. Commissioned work may not be used for AI training or NFTs.' },
  { q: 'What software do you use?', a: 'Here’s what I use at each stage:',
    head: ['Stage', 'Software'],
    rows: [
      ['Sketches and rendering', 'Clip Studio Paint EX'],
      ['Frame-by-frame animation', 'TVPaint Animation Pro'],
      ['Extras, such as architecture', 'Blender'],
      ['Final polishing', 'After Effects 2027'],
    ] },
];
