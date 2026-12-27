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

// Placeholders until your artwork is ready
export const gallery = ['Sketch', 'Full render', 'Animation', 'Sketch', 'Full render', 'Animation'];

export const commissions = [
  { type: 'Sketch', price: '~5-10USD' },
  { type: 'Full render', price: '~20-25USD' },
  { type: 'Short animation', price: '~40-65USD' },
];
export const options = ['Character', 'Background', 'Colour'];

export const faqs = [
  { q: 'How much does a commission cost?', a: 'It depends on the complexity of your request and the time it takes.',
    head: ['Type', 'Cost'],
    rows: [['Sketch', '~5–10 USD'], ['Full render', '~20–25 USD'], ['Short animation', '~40–65 USD']] },
  { q: 'How long does it take?', a: 'It depends heavily on complexity, but the usual estimates are:',
    head: ['Type', 'Time'],
    rows: [['Sketch', '~1 week'], ['Full render', '~1.5 weeks'], ['Short animation', '~1 month']] },
  { q: 'Can I ask for revisions?', a: 'Yes, as many as you like during the initial sketch stage. Once I say the full render has started, revisions are no longer possible.' },
  { q: 'How do I pay?', a: "I accept Visa, PayPal and local methods such as Touch 'n Go and DuitNow. Process starts after payment is received. Payment process is in Discord or Instagram by your preferred method" },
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
];
