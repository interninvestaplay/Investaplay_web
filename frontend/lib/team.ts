import { list, safeUrl, textFields, type Content } from '@/lib/content';
import { isMediaUrl } from '@/lib/api';

type Background = { section: string; title: string; detail: string };
const background: Record<string, Background[]> = {
  'rajesh-chaudhary': [
    { section: 'Education', title: 'IMT Business School', detail: '2019–2021' },
    {
      section: 'Certifications',
      title: 'Social Media Management · Fundamentals of Social Media Advertising',
      detail: 'Facebook · March and April 2021',
    },
  ],
  'najmul-ansari': [
    {
      section: 'Education',
      title: 'B.Tech in Information Technology',
      detail: 'Noida Institute of Engineering & Technology · 2020–2024',
    },
    {
      section: 'Academic project',
      title: 'Underwater object classification',
      detail:
        'Compared machine learning algorithms to distinguish mines from rocks using sonar data · February 2023',
    },
  ],
  'manish-pandey': [
    { section: 'Education', title: 'KIET Group of Institutions', detail: '2024–2026' },
    {
      section: 'Certification',
      title: 'Salesforce Certified Agentforce Specialist',
      detail: 'Salesforce · December 2025',
    },
    {
      section: 'Training',
      title: 'Cloud Computing',
      detail: 'IBMCEP · Virtual internship program · July 2025',
    },
  ],
};

const coreTeam = [
  {
    focus: ['Studio leadership', 'Entrepreneurship'],
    name: 'Rajesh Chaudhary',
    slug: 'rajesh-chaudhary',
    bio: 'Rajesh leads Investaplay as CEO and has founded two ventures.',
    linkedin: 'https://www.linkedin.com/in/rajeshchaudhary12/',
    role: 'CEO & Founder',
    photo: '/team/rajesh.webp',
    position: '50% 50%',
  },
  {
    focus: ['Software engineering', 'Technical leadership'],
    name: 'Rohit Kumar',
    slug: 'rohit-kumar',
    bio: 'Rohit leads software development at Investaplay, guiding how the team builds and maintains its applications.',
    linkedin: 'https://www.linkedin.com/in/rohit-kumar-51749b175/',
    role: 'Lead Software Developer',
    photo: '/team/rohit.webp',
    position: '50% 45%',
  },
  {
    focus: ['Unity', 'Game development'],
    name: 'Vishal Yadav',
    slug: 'vishal-yadav',
    bio: 'Vishal works on game development in Unity, bringing gameplay mechanics and player interactions to life.',
    linkedin: 'https://www.linkedin.com/in/vishal-yadav-050b39188/',
    role: 'Senior Unity Developer',
    photo: '/team/vishal.webp',
    position: '50% 10%',
  },
  {
    focus: ['Interface design', 'Development'],
    name: 'Najmul Ansari',
    slug: 'najmul-ansari',
    bio: 'Najmul Hoda Ansari works across design and development at Investaplay, turning interface designs into working interactions.',
    linkedin: 'https://www.linkedin.com/in/niet-najmul071/',
    role: 'Developer & Designer',
    photo: '/team/najmul.webp',
    position: '50% 42%',
  },
  {
    focus: ['Software engineering', 'Application development'],
    name: 'Manish Pandey',
    slug: 'manish-pandey',
    bio: 'Manish develops software at Investaplay, building application features and refining how they work.',
    linkedin: 'https://www.linkedin.com/in/manish-pandey-22b200250/',
    role: 'Software Developer',
    photo: '/team/manish.webp',
    position: '50% 25%',
  },
];

export function teamProfiles(items: Content[] = list('TEAM')) {
  const byName = new Map(items.map((item) => [item.title.trim().toLowerCase(), item]));
  const profiles = coreTeam.map((profile) => {
    const key = profile.name.toLowerCase();
    const member = byName.get(key);
    byName.delete(key);
    return { ...profile, member };
  });
  for (const member of byName.values()) {
    profiles.push({
      focus: [] as string[],
      slug: member.slug,
      bio: '',
      name: member.title,
      role: '',
      photo: '',
      position: '',
      linkedin: '',
      member,
    });
  }
  return profiles.map(
    ({ role, photo, position, linkedin: profileLinkedIn, member, ...profile }) => {
      const fields = textFields(member?.fields ?? null);
      const uploaded = isMediaUrl(fields.image || '');
      const src = uploaded ? fields.image : photo;
      const linkedin =
        safeUrl(fields.linkedin, ['linkedin.com', 'www.linkedin.com']) || profileLinkedIn;
      return {
        ...profile,
        background: background[profile.slug] ?? [],
        member,
        fields,
        src,
        linkedin,
        position: uploaded ? undefined : position,
        alt: (uploaded && fields.imageAlt) || profile.name,
        role: fields.role || member?.category || role,
      };
    },
  );
}
