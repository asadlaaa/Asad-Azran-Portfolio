export type ProjectId = 'lrt' | 'luxury' | 'under-armour' | 'tabi';

export type Project = {
  id: ProjectId;
  title: string;
  role: string;
  intro: string;
  contribution: string[];
  note: string;
  links: { label: string; href: string }[];
};

export const projects: Record<ProjectId, Project> = {
  lrt: {
    id: 'lrt',
    title: 'If LRT Was a Person',
    role: 'Social Media Intern',
    intro: 'For ZALORA’s “If LRT Was a Person” series, we turned familiar Malaysian public transport references into characters for short social videos.',
    contribution: [
      'Helped develop the ideas and scripts with the team.',
      'Appeared in the videos and edited the vertical content.',
      'Worked with stakeholders to bring the series to ZALORA’s social channels.',
    ],
    note: 'The series was a chance to work on an idea from scripting through to the final edit, using references that a Malaysian audience would recognise.',
    links: [
      { label: 'Part one on TikTok', href: 'https://www.tiktok.com/@zaloramy/video/7399594250066742544' },
      { label: 'Part two on TikTok', href: 'https://www.tiktok.com/@zaloramy/video/7449354754104298760' },
    ],
  },
  luxury: {
    id: 'luxury',
    title: 'ZALORA Luxury Week',
    role: 'Co-director & Talent',
    intro: 'I worked with the production team on content for ZALORA Luxury Week 2024, helping co-direct the campaign and appearing on camera.',
    contribution: [
      'Co-directed the content alongside the production team.',
      'Appeared as talent in the campaign.',
      'Helped adapt the fashion campaign for a social audience.',
    ],
    note: 'This gave me more experience working with a production team and seeing a fashion campaign from both sides of the camera.',
    links: [
      { label: 'View the campaign on Instagram', href: 'https://www.instagram.com/p/C9w7DrpJZH2/' },
    ],
  },
  'under-armour': {
    id: 'under-armour',
    title: 'Under Armour',
    role: 'Channel Marketing Intern',
    intro: 'During my channel marketing internship, I supported product campaigns, local events, and retail communications for Under Armour Malaysia.',
    contribution: [],
    note: 'The internship gave me a better understanding of how campaign planning, product stories, athlete and influencer engagement, and retail activations fit together.',
    links: [
      { label: 'Under Armour Malaysia', href: 'https://www.instagram.com/underarmourmy/' },
      { label: 'Commit campaign', href: 'https://www.instagram.com/p/DciaUwGpTL6/' },
      { label: 'UA NEXT Combine', href: 'https://www.instagram.com/reel/Ddxv7I1h4VI/' },
    ],
  },
  tabi: {
    id: 'tabi',
    title: 'Tabi Talks',
    role: 'Co-founder & Co-host',
    intro: 'I co-founded Tabi Talks, a podcast about fashion, culture, and identity from a Malaysian perspective. Alongside co-hosting, I help shape the show’s creative direction, edit episodes, and create content for our social channels.',
    contribution: [
      'Co-hosting the podcast and interviewing guests.',
      'Developing the show’s image and creative direction.',
      'Editing, writing, and managing our social content.',
      'Connecting with people in the fashion industry.',
    ],
    note: '',
    links: [
      { label: 'Spotify', href: 'https://open.spotify.com/show/0FoDd7AvbUHWnBU0eHwyHi' },
      { label: 'Apple Podcasts', href: 'https://podcasts.apple.com/my/podcast/tabi-talks/id1724895547' },
      { label: 'YouTube', href: 'https://www.youtube.com/@TabiTalksPodcast' },
      { label: 'Instagram', href: 'https://www.instagram.com/tabitalkspod/' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@tabitalkspod' },
    ],
  },
};

export const uaCategories = [
  {
    id: 'campaigns',
    title: 'Campaigns & content',
    summary: 'I helped with campaign briefs, marketing plans, and product seeding.',
    details: [
      { label: 'Social briefs', text: 'Commit, UA FOX 3 AP, HB Racer 2, and HB Runner 2.' },
      { label: 'Marketing plans', text: 'Bouncy Tee, MVP Week Sale, running activations, and an MST golf event.' },
      { label: 'Product seeding', text: 'Support for athlete and influencer campaigns.' },
    ],
    images: [
      { src: 'ua-fox-one', alt: 'UA FOX 3 AP social campaign content', label: 'UA FOX 3 AP' },
      { src: 'ua-racer', alt: 'HB Racer 2 product campaign content', label: 'HB RACER 2' },
      { src: 'ua-bouncy-one', alt: 'The Bouncy Tee on Instagram', label: 'THE BOUNCY TEE' },
    ],
    sourceLink: { label: 'View the Commit campaign', href: projects['under-armour'].links[1].href },
  },
  {
    id: 'events',
    title: 'Events & activations',
    summary: 'I supported store openings, sporting events, and community activations.',
    details: [
      { label: 'Store opening', text: 'Gurney Plaza, Penang.' },
      { label: 'Sport & community', text: 'UA NEXT Combine 2026 and UA Velociti Distance × Run Clubs.' },
      { label: 'Promotions', text: 'MVP Week Sale.' },
    ],
    images: [
      { src: 'ua-combine-group', alt: 'The UA NEXT Combine 2026 group campaign photograph', label: 'UA NEXT COMBINE 2026' },
      { src: 'ua-opening-store', alt: 'The Under Armour Gurney Plaza store opening in Penang', label: 'GURNEY PLAZA, PENANG' },
      { src: 'ua-combine-athlete', alt: 'An athlete taking part in UA NEXT Combine', label: 'UA NEXT COMBINE 2026' },
    ],
    sourceLink: { label: 'View UA NEXT Combine', href: projects['under-armour'].links[2].href },
  },
  {
    id: 'retail',
    title: 'Retail marketing',
    summary: 'I helped send promotional visuals to shopping malls across Malaysia.',
    details: [
      { label: 'Materials', text: 'Social media key visuals.' },
      { label: 'Coverage', text: 'Shopping malls across Malaysia.' },
    ],
    images: [
      { src: 'ua-opening-community', alt: 'Under Armour’s retail space during the Gurney Plaza opening', label: 'GURNEY PLAZA STORE OPENING' },
      { src: 'ua-profile', alt: 'Under Armour Malaysia’s social media page', label: 'UNDER ARMOUR MALAYSIA' },
    ],
    sourceLink: { label: 'Under Armour Malaysia', href: projects['under-armour'].links[0].href },
  },
];

export const podcastEmbeds = [
  {
    name: 'Spotify',
    src: 'https://open.spotify.com/embed/show/0FoDd7AvbUHWnBU0eHwyHi?utm_source=generator&theme=0',
    height: 352,
    allow: 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture',
  },
  {
    name: 'Apple Podcasts',
    src: 'https://embed.podcasts.apple.com/my/podcast/tabi-talks/id1724895547?itsct=podcast_box_player&itscg=30200&ls=1&theme=dark',
    height: 450,
    allow: 'autoplay *; encrypted-media *; fullscreen *; clipboard-write',
  },
];

