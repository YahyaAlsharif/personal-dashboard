import kaustAcademyLogo from '../assets/education/kaust-academy-logo.jpg';
import uquLogo from '../assets/education/uqu-logo.png';
import type { Language } from '../context/language';

export type LocalizedLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type EducationItem = {
  title: string;
  organization: string;
  period: string;
  status?: string;
  logoSrc: string;
  logoAlt: string;
  description: string;
  points: string[];
};

export type ProjectFigure = {
  src: string;
  previewSrc?: string;
  thumbnailSrc?: string;
  alt: string;
  /** Intrinsic size, so the page does not jump while the image loads. */
  width: number;
  height: number;
  caption: string;
  isPhoto?: boolean;
};

export type BrandMark = {
  src: string;
  alt: string;
};

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  location?: string;
  focus?: string;
  brandMark?: BrandMark;
  points: string[];
  tags: string[];
  evidence?: ProjectFigure;
  links?: LocalizedLink[];
};

export type Project = {
  id?: string;
  name: string;
  status?: string;
  role?: string;
  description: string;
  points: string[];
  tags: string[];
  brandMark?: BrandMark;
  figures?: [ProjectFigure, ...ProjectFigure[]];
  links?: LocalizedLink[];
};

export type Certificate = {
  title: string;
  issuer: string;
  date?: string;
  note?: string;
  /** Rendered preview of the certificate; omitted when no copy is published. */
  image?: {
    src: string;
    thumbnailSrc: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type Post = {
  title: string;
  description: string;
  embedUrl: string;
  postUrl: string;
  iframeTitle: string;
};

export type ContactOption = {
  title: string;
  description: string;
  href: string;
  buttonText: string;
  external: boolean;
};

export type DashboardContent = {
  header: {
    brand: string;
    homeLabel: string;
    navigationLabel: string;
    skipToContent: string;
    languageLabel: string;
    nav: LocalizedLink[];
    menu: {
      open: string;
      close: string;
    };
    theme: {
      switchToLight: string;
      switchToDark: string;
    };
  };
  hero: {
    title: string;
    proof: string;
    intro: string;
    profileLocation: string;
    profileAlt: string;
    links: LocalizedLink[];
    view: {
      open: string;
      close: string;
    };
    video: {
      pause: string;
      play: string;
    };
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  skills: {
    title: string;
    groups: SkillGroup[];
  };
  experience: {
    title: string;
    lede: string;
    items: ExperienceItem[];
  };
  education: {
    title: string;
    items: EducationItem[];
    certificatesTitle: string;
    certificates: Certificate[];
    certificatePreview: {
      open: string;
      closeButton: string;
      closeAriaLabel: string;
    };
  };
  projects: {
    title: string;
    lede: string;
    roleLabel: string;
    detailsLabel: string;
    items: Project[];
  };
  cv: {
    title: string;
    cardText: string;
    viewButton: string;
    downloadButton: string;
    closeButton: string;
    closeAriaLabel: string;
    modalTitle: string;
    fileName: string;
    href: string;
  };
  posts: {
    title: string;
    viewButton: string;
    previousButton: string;
    nextButton: string;
    positionLabel: (current: number, total: number) => string;
    indexLabel: string;
    loading: string;
    unavailable: string;
    items: Post[];
  };
  contact: {
    title: string;
    lede: string;
    options: ContactOption[];
  };
  figureViewer: {
    open: string;
    closeButton: string;
    closeAriaLabel: string;
    thumbnails: string;
    previousThumbnails: string;
    nextThumbnails: string;
    previousImage: string;
    nextImage: string;
    imageControls: string;
  };
  /** The button that opens the points a phone leaves out. */
  morePoints: (count: number) => string;
  externalLinkLabel: string;
  backToTop: string;
  copyright: (year: number) => string;
};

const cvFileName = 'yahya_alsharif_cv.pdf';
const cvHref = `${import.meta.env.BASE_URL}cv/${cvFileName}`;
const esasHomeHref = `${import.meta.env.BASE_URL}projects/esas-home.webp`;
const esasSrsHref = `${import.meta.env.BASE_URL}projects/esas-srs.pdf`;
const onKithLogoHref = `${import.meta.env.BASE_URL}projects/onkith-logo.svg`;
const onKithChartHref = `${import.meta.env.BASE_URL}projects/onkith-ood-comparison.webp`;
const flappyChartHref = `${import.meta.env.BASE_URL}projects/flappy-evaluation.webp`;
const cellLeaderboardHref = `${import.meta.env.BASE_URL}projects/cell-segmentation-leaderboard.webp`;
const mawhubMarkHref = `${import.meta.env.BASE_URL}experience/mawhub-mark.svg`;
const makkahMunicipalityMarkHref = `${import.meta.env.BASE_URL}experience/makkah-municipality-emblem.svg`;
const worldSkillsBadgeHref = `${import.meta.env.BASE_URL}experience/worldskills-badge.webp`;
const worldSkillsPhotoHref = `${import.meta.env.BASE_URL}experience/worldskills-software-testing.webp`;
const onKithPosterHref = `${import.meta.env.BASE_URL}projects/onkith-poster.pdf`;
const onKithPosterPreview = `${import.meta.env.BASE_URL}projects/onkith-poster-preview.webp`;
const onKithChartThumbnail = `${import.meta.env.BASE_URL}projects/onkith-ood-comparison-thumb.webp`;

function galleryImage(slug: string, width: number, height: number, alt: string, caption: string): ProjectFigure {
  const href = `${import.meta.env.BASE_URL}projects/${slug}`;
  return { src: `${href}.webp`, thumbnailSrc: `${href}-thumb.webp`, width, height, alt, caption };
}

const certificateImage = (slug: string, alt: string, width: number, height: number) => ({
  src: `${import.meta.env.BASE_URL}certificates/${slug}.webp`,
  thumbnailSrc: `${import.meta.env.BASE_URL}certificates/${slug}-thumb.webp`,
  alt,
  width,
  height,
});

export const portraitSrc = `${import.meta.env.BASE_URL}yahya-alsharif.webp`;

const links = {
  cohort: 'https://cohort.mawhub.io/',
  linkedin: 'https://www.linkedin.com/in/yahya-alsharif-204103304',
  github: 'https://github.com/YahyaAlsharif',
  kaggle: 'https://www.kaggle.com/ghostylicious',
  personalDashboard: 'https://github.com/YahyaAlsharif/personal-dashboard',
  flappyBird: 'https://github.com/YahyaAlsharif/flappy_bird_challenge',
  edgeAiProject: 'https://github.com/YahyaAlsharif/edge_ai_project',
  onKith: 'https://onkith.online/',
  onKithLinkedIn: 'https://www.linkedin.com/company/onkith/',
  onKithRepository: 'https://github.com/YahyaAlsharif/OnKith',
  onKithEvaluation: 'https://github.com/YahyaAlsharif/OnKith_Public',
  tajweedRepository: 'https://github.com/YahyaAlsharif/kaust-tajweed-audio-classification',
  email: 'yahya.alsharif567@gmail.com',
  kaggleCellSegmentationRepository:
    'https://github.com/YahyaAlsharif/kaust-cell-instance-segmentation',
  kaggleCellSegmentation:
    'https://www.kaggle.com/code/ghostylicious/3rd-place-object-centric-convnext-unet-distance',
  kaggleInpaintingRepository: 'https://github.com/YahyaAlsharif/Kaggle_inpainting_comp',
  kaggleInpainting: 'https://www.kaggle.com/code/ghostylicious/mi-gan-inpainting-comp-03',
  postWorldSkills: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7511493575872823296',
  postMawhub: 'https://www.linkedin.com/feed/update/urn:li:share:7505719217787187200',
  postGraduation: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7502789692703272960',
  postSummerInternship: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7496956199477600256',
  postCellSegmentation: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7491964300434030592',
  postSummerSchool: 'https://www.linkedin.com/feed/update/urn:li:share:7479585722992226305',
  postEsas: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7470469804227932160',
  postKaust: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7439279422131589120',
  embedWorldSkills:
    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7511493575872823296?collapsed=1',
  embedMawhub:
    'https://www.linkedin.com/embed/feed/update/urn:li:share:7505719217787187200?collapsed=1',
  embedGraduation:
    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7502789692703272960?collapsed=1',
  embedSummerInternship:
    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7496956199477600256?collapsed=1',
  embedCellSegmentation:
    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7491964300434030592?collapsed=1',
  embedSummerSchool:
    'https://www.linkedin.com/embed/feed/update/urn:li:share:7479585722992226305?collapsed=1',
  embedEsas:
    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7470469804227932160?collapsed=1',
  embedKaust:
    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7439279422131589120?collapsed=1',
};

/** The other public profiles of the same person. */
export const profileLinks = [links.linkedin, links.github, links.kaggle];

export const localizedContent: Record<Language, DashboardContent> = {
  en: {
    header: {
      brand: 'Yahya Alsharif',
      homeLabel: 'Yahya Alsharif home',
      navigationLabel: 'Primary navigation',
      skipToContent: 'Skip to main content',
      languageLabel: 'Language',
      nav: [
        { label: 'Experience', href: '#experience' },
        { label: 'Projects', href: '#projects' },
        { label: 'Education', href: '#education' },
        { label: 'About', href: '#about' },
        { label: 'CV', href: '#cv' },
        { label: 'Contact', href: '#contact' },
      ],
      menu: {
        open: 'Open navigation menu',
        close: 'Close navigation menu',
      },
      theme: {
        switchToLight: 'Switch to light mode',
        switchToDark: 'Switch to dark mode',
      },
    },
    hero: {
      title: 'Hi, I’m Yahya Alsharif',
      proof: 'AI Engineer / Cohort Team Lead at MawHub',
      intro:
        'I build applied AI and software, from data, training and evaluation through edge deployment, testing and delivery. I represented Saudi Arabia in Software Testing at WorldSkills Shanghai 2026.',
      profileLocation: 'Makkah Region, Saudi Arabia',
      profileAlt: 'Professional headshot of Yahya Alsharif',
      links: [
        { label: 'View CV', href: '#cv' },
        { label: 'Experience', href: '#experience' },
        { label: 'GitHub', href: links.github, external: true },
        { label: 'LinkedIn', href: links.linkedin, external: true },
      ],
      view: {
        open: 'See the view',
        close: 'Back to the page',
      },
      video: {
        pause: 'Pause background video',
        play: 'Play background video',
      },
    },
    about: {
      title: 'About Me',
      paragraphs: [
        'I work where software engineering and applied AI meet. As an AI Engineer at MawHub and Team Lead for Cohort, I guide development and take AI-assisted and client-facing features from requirements through implementation and testing. Alongside that, I study Software Engineering at Umm Al-Qura University.',
        'On the AI side, I care about the whole path from data and label design through training and evaluation to quantisation and measurement on the hardware a model will actually run on. Testing is the other half of how I work: after four months of preparation, I represented Saudi Arabia in Software Testing at WorldSkills Shanghai 2026. I would rather report a measured result than a hopeful one.',
      ],
    },
    skills: {
      title: 'Skills and Tools',
      groups: [
        {
          title: 'AI and Machine Learning',
          skills: [
            'Python',
            'PyTorch',
            'Hugging Face Transformers',
            'ONNX Runtime',
            'INT8 quantisation',
            'Model evaluation',
          ],
        },
        {
          title: 'Agentic Engineering',
          skills: [
            'Agent skill design',
            'Multi-agent workflows',
            'Agent harnesses',
            'Claude Code',
            'Codex',
          ],
        },
        {
          title: 'Software Engineering',
          skills: [
            'TypeScript',
            'React',
            'Java',
            'Spring Boot',
            'FastAPI',
            'PostgreSQL',
            'REST APIs',
            'Docker',
            'Git and GitHub',
          ],
        },
        {
          title: 'Software Testing',
          skills: [
            'pytest',
            'Selenium',
            'Appium',
            'Postman',
            'JMeter',
            'API, web, mobile and performance testing',
          ],
        },
      ],
    },
    experience: {
      title: 'Experience',
      lede: 'AI engineering at MawHub, internships at Makkah Municipality and KAUST Academy, and competition in software testing and machine learning.',
      items: [
        {
          role: 'AI Engineer / Cohort Team Lead',
          organization: 'MawHub',
          period: 'Sep 2026 to Present',
          brandMark: { src: mawhubMarkHref, alt: 'MawHub logo' },
          points: [
            'Lead the Cohort team and coordinate development and review of product improvements.',
            'Work with product designers to bring approved public and client-facing experiences to the platform.',
            'Build tools that collect evidence of interns’ work and turn it into AI-assisted summaries for review.',
          ],
          tags: ['Team leadership', 'Applied AI', 'Product development'],
          links: [
            { label: 'Visit Cohort', href: links.cohort, external: true },
            { label: 'View the Cohort project', href: '#project-cohort' },
          ],
        },
        {
          role: 'Software Engineering Intern',
          organization: 'Makkah Municipality',
          period: 'Aug 2026 to Dec 2026',
          brandMark: { src: makkahMunicipalityMarkHref, alt: 'Makkah Municipality emblem' },
          focus: 'Design, development and validation of a digital UAT platform',
          points: [
            'Designed and built the initial interactive HTML prototype and contributed to the platform’s UI and UX design.',
            'Collaborated with the team on application development, integration and usability improvements.',
            'Explored AI-assisted test-case review through a separate prototype.',
            'Tested desktop and mobile workflows in Arabic and English, checking usability and localization.',
            'Helped stabilize Version 1 and submit it for stakeholder review and approval.',
          ],
          tags: ['Prototyping', 'Bilingual UX', 'Software testing'],
          links: [{ label: 'View the UAT project', href: '#project-makkah-uat' }],
        },
        {
          role: 'AI Intern',
          organization: 'KAUST Academy',
          period: 'Jun 2026 to Aug 2026',
          location: 'King Khalid University, Abha',
          focus: 'Privacy-model track of a six-person team project during an eight-week AI internship',
          brandMark: { src: kaustAcademyLogo, alt: 'KAUST Academy logo' },
          points: [
            'Owned the privacy-model track of a team project mentored by KAUST faculty and researchers: dataset and label design, training, evaluation methodology, failure analysis and model iteration for on-device PII detection.',
            "Applied the internship's Edge AI and inference-optimisation work hands-on, carrying a transformer model from PyTorch training through ONNX export and INT8 quantisation to benchmarking on Raspberry Pi hardware.",
          ],
          tags: ['PyTorch', 'Transformers', 'ONNX Runtime', 'INT8', 'Raspberry Pi', 'Edge AI'],
          links: [
            { label: 'Visit OnKith', href: links.onKith, external: true },
            { label: 'Project repository', href: links.onKithRepository, external: true },
            { label: 'Read the full project', href: '#project-onkith' },
          ],
        },
        {
          role: 'Software Testing Competitor',
          organization: 'WorldSkills Shanghai 2026',
          period: 'Sep 2026',
          location: 'Shanghai, China',
          focus: 'Represented Saudi Arabia in Software Testing at the international WorldSkills Competition',
          brandMark: {
            src: worldSkillsBadgeHref,
            alt: 'WorldSkills Shanghai 2026 Software Testing credential badge',
          },
          points: [
            "Selected as my college's candidate to train for the competition, then completed about four months of intensive preparation before representing Saudi Arabia in Shanghai.",
            'Tested unfamiliar systems against timed task specifications across API, web, mobile, performance and white-box testing.',
            'Worked with Postman and Newman for APIs, Selenium for the web, Appium for mobile, JMeter for performance and pytest for code-level tests.',
          ],
          tags: ['Postman', 'Newman', 'Selenium', 'Appium', 'JMeter', 'pytest'],
          links: [{ label: 'My post about Shanghai', href: links.postWorldSkills, external: true }],
          evidence: {
            src: worldSkillsPhotoHref,
            width: 1600,
            height: 758,
            alt: 'Group photo of Software Testing competitors and experts waving in front of the skill 11 Software Testing area at WorldSkills Shanghai 2026',
            caption: 'Software Testing competitors and experts at WorldSkills Shanghai 2026.',
            isPhoto: true,
          },
        },
        {
          role: 'Kaggle Competitor',
          organization: 'KAUST Academy',
          period: 'Jul 2026 to Aug 2026',
          focus: 'Third place in two of the Academy competitions',
          brandMark: { src: kaustAcademyLogo, alt: 'KAUST Academy logo' },
          points: [
            'Competed across image classification, image generation and inpainting, instance segmentation, natural language and audio tasks.',
            'Cell instance segmentation, third of 24 teams. A ConvNeXt-Tiny U-Net regressing a normalised distance map, decoded by marker-controlled watershed: 0.8144 instance F1 on a near-duplicate-aware grouped split and 0.5472 private instance F1.',
            'Image inpainting, third place. No test masks were supplied, so mask recovery, data selection and inpainting all had to work together: FID 12.02 across 8,000 reconstructed images.',
            'Tajweed audio classification, 17th of 71 teams: ConvNeXt-Tiny on spectrogram features with temporal context, 0.9608 private macro-F1.',
          ],
          tags: ['Computer vision', 'Instance segmentation', 'MI-GAN', 'PyTorch'],
          evidence: {
            src: cellLeaderboardHref,
            width: 1485,
            height: 681,
            alt: 'Final private Kaggle leaderboard for the cell instance segmentation challenge, with the KAUST Makkah team third at 0.5472',
            caption: 'Cell instance segmentation, final private leaderboard: third of 24 teams at 0.5472.',
          },
          links: [
            {
              label: 'Cell segmentation repository',
              href: links.kaggleCellSegmentationRepository,
              external: true,
            },
            {
              label: 'Cell segmentation Kaggle notebook',
              href: links.kaggleCellSegmentation,
              external: true,
            },
            { label: 'Inpainting repository', href: links.kaggleInpaintingRepository, external: true },
            { label: 'Inpainting Kaggle notebook', href: links.kaggleInpainting, external: true },
            { label: 'Tajweed audio repository', href: links.tajweedRepository, external: true },
          ],
        },
      ],
    },
    projects: {
      title: 'Projects',
      lede: 'The work behind the summary, with the detail a technical reader would want.',
      roleLabel: 'Role',
      detailsLabel: 'What I did, in detail',
      items: [
        {
          id: 'project-cohort',
          name: 'MawHub Cohort',
          status: 'MawHub product | In active development',
          role: 'Team Lead',
          brandMark: { src: mawhubMarkHref, alt: 'MawHub logo' },
          description:
            'Cohort helps companies discover and evaluate Saudi interns through evidence of their work, skills and progress. As Team Lead, I guide the platform’s development.',
          points: [
            'Lead development and implement approved page redesigns from our product designers.',
            'Automated collection of work evidence from GitHub, Plane and Figma.',
            'Developed an AI-assisted workflow with three specialized agents and a summarizer to turn work evidence into professional summaries.',
          ],
          tags: ['Talent discovery', 'Applied AI'],
          figures: [
            galleryImage('cohort-home', 1590, 1298, 'Public Cohort homepage with a Saudi internship headline and a week-by-week work visualization', 'Public Cohort homepage and the cohort’s weekly work visualization.'),
            galleryImage('cohort-talent', 1565, 1173, 'Public Cohort talent directory with track filters and intern cards', 'Public talent directory, with work summaries and track filters.'),
          ],
          links: [{ label: 'Visit Cohort', href: links.cohort, external: true }],
        },
        {
          id: 'project-makkah-uat',
          name: 'Makkah Digital User Acceptance Testing (UAT) Platform',
          brandMark: { src: makkahMunicipalityMarkHref, alt: 'Makkah Municipality emblem' },
          description:
            'A centralized platform that helps municipal teams organize user acceptance testing, so they can check that digital services meet users’ needs before release.',
          points: [
            'Built the initial interactive prototype and helped turn the team’s designs into a working bilingual platform.',
            'Contributed to implementation and integration, and validated workflows across desktop and mobile.',
            'Helped stabilize Version 1 for submission and separately explored AI-assisted test-case review.',
          ],
          tags: ['User acceptance testing', 'Bilingual UX'],
          figures: [
            galleryImage('makkah-uat-dashboard', 1560, 1000, 'UAT dashboard showing testing metrics and recent demonstration requests', 'Dashboard with testing metrics and recent requests.'),
            galleryImage('makkah-uat-request', 1560, 1000, 'Form for creating a user acceptance testing request', 'Request form for setting up a new round of testing.'),
            galleryImage('makkah-uat-execution', 1560, 1000, 'Execution page showing test cases and demonstration results', 'Test execution and example results.'),
            galleryImage('makkah-uat-issues', 1560, 1000, 'Issues and re-testing page showing demonstration defects', 'Issue tracking and re-testing.'),
            galleryImage('makkah-uat-report', 1560, 1000, 'UAT report for a fictional accepted request', 'Summary report for a completed demo request.'),
            galleryImage('makkah-uat-overview-ar', 1560, 1000, 'Arabic request overview in a right-to-left layout', 'Request overview in Arabic with a right-to-left layout.'),
          ],
        },
        {
          id: 'project-onkith',
          name: 'OnKith: Privacy-Preserving Edge AI',
          status: 'KAUST Academy team project | Benchmarked on Raspberry Pi 5',
          role: 'Privacy model, data, evaluation and deployment',
          description:
            'OnKith is a six-person KAUST Academy team project for privacy-preserving local voice processing: speech is transcribed and personal information is masked on the device, so private details never have to leave it. My track was the privacy model, from its data and evaluation design to the quantised artefact running on a Raspberry Pi 5.',
          points: [
            'Took the privacy model from a BiLSTM span baseline through TinyBERT-4 to DeBERTa-v3-xsmall, choosing the final backbone for out-of-distribution robustness rather than headline in-distribution F1.',
            'Redesigned the data and evaluation strategy after TinyBERT failed out of distribution: a 31-entity privacy ontology over a 284,619-row English corpus with 2,088,335 labelled spans, leakage-aware splits, hard negatives and a frozen out-of-distribution benchmark scored only once.',
            'On that frozen benchmark, moving to DeBERTa raised typed entity F1 from 0.46 to 0.62 and private-character recall from 0.32 to 0.84, and cut the hard-negative false-positive rate from 0.65 to 0.24.',
            'Released the model as a 78.5 MiB INT8 ONNX artefact after tracing an apparent quantisation collapse to a span-decoding defect. On a 4 GB Raspberry Pi 5 it reaches 0.945 typed F1 at 62 ms median masking latency, inside a voice pipeline that runs faster than real time on average (mean RTF 0.63).',
          ],
          tags: ['Privacy', 'PyTorch', 'TinyBERT', 'DeBERTa-v3', 'ONNX Runtime', 'INT8', 'Raspberry Pi 5'],
          brandMark: {
            src: onKithLogoHref,
            alt: 'OnKith logo',
          },
          figures: [
            {
              ...galleryImage('onkith-poster', 4200, 2971, 'Final KAUST Academy poster showing the OnKith voice pipeline and evaluation results', 'Final OnKith poster, KAUST Academy Summer Program 2026.'),
              previewSrc: onKithPosterPreview,
            },
            galleryImage('onkith-presentation', 1800, 1200, 'Yahya presenting the OnKith poster to visitors', 'Presenting OnKith at the KAUST Academy Summer Program.'),
            galleryImage('onkith-team', 1280, 960, 'The six OnKith team members standing in front of their poster', 'The OnKith team at the KAUST Academy poster exhibition.'),
            {
              src: onKithChartHref,
              thumbnailSrc: onKithChartThumbnail,
              width: 1600,
              height: 664,
              alt: 'Three bar charts comparing TinyBERT-4 INT8 and DeBERTa-v3-xsmall INT8 on out-of-distribution fixtures: typed entity F1, private character recall and hard-negative false-positive rate, each on the OOD dev set and the frozen OOD final set',
              caption:
                'Out-of-distribution behaviour on identical 360-case fixtures: DeBERTa-v3-xsmall (Model V2) against TinyBERT-4 (Model V1). The frozen final set was scored once.',
            },
          ],
          links: [
            { label: 'Visit OnKith', href: links.onKith, external: true },
            { label: 'Project repository', href: links.onKithRepository, external: true },
            { label: 'Model evaluation notebooks', href: links.onKithEvaluation, external: true },
            { label: 'OnKith on LinkedIn', href: links.onKithLinkedIn, external: true },
            { label: 'View presentation poster (PDF)', href: onKithPosterHref, external: true },
          ],
        },
        {
          id: 'project-esas',
          name: 'ESAS: Experience Saudi As a Saudi',
          status: 'Completed graduation project | Working prototype',
          role: 'Coordinator',
          description:
            'ESAS is a six-person graduation project for discovering authentic, locally curated Saudi tourism experiences: a three-role prototype for travellers, experience providers and administrators. I coordinated the team, owned the repository and much of the formal documentation, and contributed to both the backend and the frontend.',
          points: [
            'Coordinated the team from concept through requirements, design and demonstration, and owned the GitHub repository, merge reviews and integration.',
            'Wrote much of the Software Requirements Specification and the UML and BPMN design documentation for traveller, provider and administrator journeys.',
            'Implemented backend and frontend features for catalogue browsing, role-based access, booking, and the provider and admin dashboards, on Java 21 with Spring Boot, PostgreSQL, Flyway, Spring Security with JWT, REST APIs, Flutter and Docker.',
            'The prototype covers authentication and roles, catalogue filtering, experience details, cart and simulated checkout, bookings, wishlists, provider onboarding and submissions, admin approval and moderation, and an Arabic and English interface. Presented as a poster and live demo at INJAZ 2026.',
          ],
          tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Flyway', 'JWT', 'Flutter', 'Docker'],
          figures: [
            {
              src: esasHomeHref,
              width: 1600,
              height: 552,
              alt: 'ESAS homepage showing authentic Saudi tourism experiences and search controls',
              caption: 'Traveller-facing catalogue with keyword, city and category search.',
            },
          ],
          links: [{ label: 'View SRS (114 pages)', href: esasSrsHref, external: true }],
        },
        {
          name: 'Flappy Bird: Deep Reinforcement Learning',
          status: 'Independent project',
          description:
            'A Dueling Double DQN with prioritised experience replay that learns Flappy Bird from a 12-feature state vector, trained entirely on CPU, with an evaluation protocol designed so a single lucky episode cannot win.',
          points: [
            'Diagnosed instability in the first training run from its own evaluation history, where the mean score collapsed from 861 to 396 between consecutive checkpoints.',
            'Rebuilt the procedure with Polyak averaging and exploration decay scaled to the training budget instead of a fixed step count.',
            'Ranked checkpoints on worst-seed score before mean score, then confirmed on unseen seeds: best episode 5,120 pipes, five-seed holdout mean 400.',
          ],
          tags: ['Reinforcement learning', 'Deep Q-Network', 'PyTorch', 'Evaluation design'],
          figures: [
            {
              src: flappyChartHref,
              width: 1650,
              height: 600,
              alt: 'Line chart of minimum, mean and maximum greedy pipe score across scheduled training transitions, with the minimum staying low while the maximum climbs',
              caption:
                'Why checkpoints are ranked on the worst seed: the maximum swings wildly while the minimum barely moves.',
            },
          ],
          links: [{ label: 'View repository', href: links.flappyBird, external: true }],
        },
        {
          name: 'XIAO IMU Gesture Recognition: TinyML',
          status: 'KAUST Academy coursework project',
          description:
            'An end-to-end TinyML pipeline running on a Seeed XIAO nRF52840 Sense: capture labelled IMU gesture windows over serial, train a small 1D CNN, convert to TensorFlow Lite, and run inference on the microcontroller with nothing else in the loop.',
          points: [
            'Built two capture sketches: motion-triggered for active gestures and continuous for the idle class, which a threshold can never record.',
            'Trained a 1D CNN over 119-sample, six-axis windows at about 100 Hz with a stratified held-out split and balanced class weights.',
            'Deployed via TensorFlow Lite Micro in a 48 KB tensor arena, keeping normalisation byte-identical between training and firmware.',
          ],
          tags: ['TinyML', 'TensorFlow Lite Micro', 'Embedded C++', '1D CNN'],
          links: [{ label: 'View repository', href: links.edgeAiProject, external: true }],
        },
        {
          name: 'Personal Dashboard',
          status: 'This site',
          description:
            'A bilingual English and Arabic portfolio built with React, TypeScript, Vite and Tailwind CSS, deployed as a static site on GitHub Pages.',
          points: [
            'Frontend only, with structured content files so the profile, experience, projects and skills stay in one place.',
            'Both languages are rendered to plain HTML at build time, so search engines and link previews see the page without running it.',
          ],
          tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
          links: [{ label: 'View repository', href: links.personalDashboard, external: true }],
        },
      ],
    },
    education: {
      title: 'Education',
      items: [
        {
          title: 'BSc Software Engineering',
          organization: 'Umm Al-Qura University',
          period: 'Aug 2023 to Jun 2027 expected',
          status: 'GPA 3.89 / 4.00',
          logoSrc: uquLogo,
          logoAlt: 'Umm Al-Qura University logo',
          description:
            'A software engineering degree covering the full lifecycle: planning, design, implementation, testing, documentation and presentation.',
          points: [
            'Coursework in requirements engineering, architecture, testing, system analysis, algorithms, data structures and object-oriented programming.',
            'Graduation project ESAS, coordinated across a six-person team and presented at INJAZ 2026.',
          ],
        },
        {
          title: 'Artificial Intelligence Specialisation',
          organization: 'KAUST Academy',
          period: 'Nov 2025 to Jun 2026',
          status: 'Completed',
          logoSrc: kaustAcademyLogo,
          logoAlt: 'KAUST Academy logo',
          description:
            'A competitive multi-stage specialisation covering introductory and advanced artificial intelligence before qualification for the separate 2026 Summer Internship.',
          points: [
            'Selected among the top 100 students from more than 14,000 applicants and passed every stage to qualify for the internship.',
          ],
        },
      ],
      certificatesTitle: 'Certificates',
      certificates: [
        {
          title: 'Artificial Intelligence Specialization Summer Program',
          issuer: 'KAUST Academy',
          date: 'Jun to Aug 2026',
          note: '320 training hours at King Khalid University, Abha',
          image: certificateImage(
            'kaust-ai-summer-program',
            'KAUST Academy certificate for completing the Artificial Intelligence Specialization Summer Program, 320 training hours at King Khalid University, Abha, June 28 to August 20, 2026',
            1600,
            1132,
          ),
        },
        {
          title: 'Software Testing Competitor',
          issuer: 'WorldSkills Shanghai 2026',
          date: 'Sep 2026',
          note: 'Recognises participation and achievement as a Competitor',
          image: certificateImage(
            'worldskills-shanghai-2026-software-testing',
            'WorldSkills certificate recognising Yahya Alsharif for participation and achievement as a Competitor in Software Testing at WorldSkills Shanghai 2026',
            1132,
            1600,
          ),
        },
        {
          title: 'Advanced Artificial Intelligence',
          issuer: 'KAUST Academy',
          date: 'Feb 2026',
          note: 'Completed with distinction',
          image: certificateImage(
            'kaust-advanced-ai',
            'KAUST Academy certificate for completing the Advanced Artificial Intelligence course with distinction at Umm Al-Qura University, February 2026',
            1600,
            1132,
          ),
        },
        {
          title: 'Fundamentals of Deep Learning',
          issuer: 'NVIDIA',
          date: 'Nov 2025',
          image: certificateImage(
            'nvidia-fundamentals-of-deep-learning',
            'NVIDIA certificate of competency for Fundamentals of Deep Learning, issued November 29, 2025',
            1237,
            1600,
          ),
        },
        {
          title: 'Linear Algebra for Machine Learning and Data Science',
          issuer: 'DeepLearning.AI',
          date: 'Dec 2025',
          image: certificateImage(
            'deeplearningai-linear-algebra',
            'DeepLearning.AI course certificate for Linear Algebra for Machine Learning and Data Science, offered through Coursera, December 2025',
            1600,
            1237,
          ),
        },
        {
          title: 'Convolutional Neural Networks',
          issuer: 'DeepLearning.AI',
        },
      ],
      certificatePreview: {
        open: 'View certificate',
        closeButton: 'Close',
        closeAriaLabel: 'Close certificate preview',
      },
    },
    cv: {
      title: 'CV',
      cardText: 'One page, with the full record of experience, projects, education and skills.',
      viewButton: 'View CV',
      downloadButton: 'Download CV',
      closeButton: 'Close',
      closeAriaLabel: 'Close CV viewer',
      modalTitle: 'Yahya Alsharif CV',
      fileName: cvFileName,
      href: cvHref,
    },
    posts: {
      title: 'Milestones',
      viewButton: 'View on LinkedIn',
      previousButton: 'Previous post',
      nextButton: 'Next post',
      positionLabel: (current, total) => `Post ${current} of ${total}`,
      indexLabel: 'All milestones',
      loading: 'Loading the LinkedIn post…',
      unavailable: 'This LinkedIn post could not be shown here.',
      items: [
        {
          title: 'Representing Saudi Arabia at WorldSkills Shanghai 2026',
          description:
            'Competing in Software Testing at WorldSkills Shanghai 2026, working through challenging and sometimes unexpected testing tasks under pressure alongside competitors from around the world.',
          embedUrl: links.embedWorldSkills,
          postUrl: links.postWorldSkills,
          iframeTitle: 'LinkedIn post about competing in Software Testing at WorldSkills Shanghai 2026',
        },
        {
          title: 'Joining MawHub',
          description:
            'Joining MawHub, The Talent Hub, to apply what I have learned in AI and software engineering to a real-world product.',
          embedUrl: links.embedMawhub,
          postUrl: links.postMawhub,
          iframeTitle: 'LinkedIn post about joining MawHub',
        },
        {
          title: 'Completing the KAUST Academy AI Specialization',
          description:
            'Reflecting on the final eight-week summer program, presenting OnKith and my privacy-intelligence work at KAUST, and the people who made this journey possible.',
          embedUrl: links.embedGraduation,
          postUrl: links.postGraduation,
          iframeTitle: 'LinkedIn post about completing the KAUST Academy AI Specialization',
        },
        {
          title: 'Eight weeks at KAUST Academy',
          description:
            'Finishing the eight-week KAUST Academy AI Summer Internship, covering computer vision, NLP, generative models, reinforcement learning and Edge AI, alongside the OnKith privacy model and its Raspberry Pi 5 deployment.',
          embedUrl: links.embedSummerInternship,
          postUrl: links.postSummerInternship,
          iframeTitle: 'LinkedIn post about completing the KAUST Academy AI Summer Internship',
        },
        {
          title: 'Third place in cell instance segmentation',
          description:
            'Third place in the KAUST Academy cell instance segmentation challenge, and what training on crops centred on individual cells taught us about knowing when to stop tuning.',
          embedUrl: links.embedCellSegmentation,
          postUrl: links.postCellSegmentation,
          iframeTitle: 'LinkedIn post about third place in the cell instance segmentation challenge',
        },
        {
          title: 'KAUST Academy AI Summer School supporters and investors',
          description:
            'Meeting supporters and investors of the KAUST Academy AI Summer School 2026 and discussing AI education, careers and student projects.',
          embedUrl: links.embedSummerSchool,
          postUrl: links.postSummerSchool,
          iframeTitle:
            'LinkedIn post about meeting KAUST Academy AI Summer School supporters and investors',
        },
        {
          title: 'Graduation project: ESAS',
          description:
            'ESAS, my graduation project focused on authentic, locally curated tourism experiences in Saudi Arabia.',
          embedUrl: links.embedEsas,
          postUrl: links.postEsas,
          iframeTitle: 'LinkedIn post about the ESAS graduation project',
        },
        {
          title: 'KAUST Academy Stage 3 to Stage 4',
          description: 'Finishing KAUST Academy Stage 3 and being accepted into Stage 4.',
          embedUrl: links.embedKaust,
          postUrl: links.postKaust,
          iframeTitle: 'LinkedIn post about KAUST Academy Stage 3 and Stage 4',
        },
      ],
    },
    contact: {
      title: 'Contact',
      lede: 'For opportunities, collaboration, or a professional hello.',
      options: [
        {
          title: 'LinkedIn',
          description: 'Connect professionally and follow project updates.',
          href: links.linkedin,
          buttonText: 'Connect on LinkedIn',
          external: true,
        },
        {
          title: 'Email',
          description: 'Send a direct message about opportunities or questions.',
          href: `mailto:${links.email}`,
          buttonText: 'Send email',
          external: false,
        },
        {
          title: 'GitHub',
          description: 'Browse the public repositories behind these projects.',
          href: links.github,
          buttonText: 'View GitHub',
          external: true,
        },
      ],
    },
    figureViewer: {
      open: 'View larger',
      closeButton: 'Close',
      closeAriaLabel: 'Close enlarged figure',
      thumbnails: 'Image thumbnails',
      previousThumbnails: 'Previous thumbnails',
      nextThumbnails: 'Next thumbnails',
      previousImage: 'Previous image',
      nextImage: 'Next image',
      imageControls: 'Image viewer. Press plus or minus to zoom, 0 to reset, and the arrow keys to pan while zoomed in.',
    },
    morePoints: (count) => `${count} more`,
    externalLinkLabel: '(opens in a new tab)',
    backToTop: 'Back to top',
    copyright: (year) => `© ${year} Yahya Alsharif`,
  },
  ar: {
    header: {
      brand: 'يحيى الشريف',
      homeLabel: 'الصفحة الرئيسية ليحيى الشريف',
      navigationLabel: 'التنقل الرئيسي',
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      languageLabel: 'اللغة',
      nav: [
        { label: 'الخبرة', href: '#experience' },
        { label: 'المشاريع', href: '#projects' },
        { label: 'التعليم', href: '#education' },
        { label: 'نبذة عني', href: '#about' },
        { label: 'السيرة الذاتية', href: '#cv' },
        { label: 'التواصل', href: '#contact' },
      ],
      menu: {
        open: 'فتح قائمة التنقل',
        close: 'إغلاق قائمة التنقل',
      },
      theme: {
        switchToLight: 'التبديل إلى الوضع الفاتح',
        switchToDark: 'التبديل إلى الوضع الداكن',
      },
    },
    hero: {
      title: 'مرحبًا، أنا يحيى الشريف',
      proof: 'مهندس ذكاء اصطناعي / قائد فريق Cohort في MawHub',
      intro:
        'أبني حلولًا تطبيقية في الذكاء الاصطناعي والبرمجيات، من البيانات والتدريب والتقييم إلى النشر على الأجهزة الطرفية والاختبار والتسليم. ومثّلت المملكة العربية السعودية في اختبار البرمجيات في WorldSkills Shanghai 2026.',
      profileLocation: 'منطقة مكة المكرمة، المملكة العربية السعودية',
      profileAlt: 'صورة شخصية احترافية ليحيى الشريف',
      links: [
        { label: 'عرض السيرة الذاتية', href: '#cv' },
        { label: 'الخبرة', href: '#experience' },
        { label: 'GitHub', href: links.github, external: true },
        { label: 'لينكدإن', href: links.linkedin, external: true },
      ],
      view: {
        open: 'شاهد المنظر',
        close: 'العودة إلى الصفحة',
      },
      video: {
        pause: 'إيقاف فيديو الخلفية مؤقتًا',
        play: 'تشغيل فيديو الخلفية',
      },
    },
    about: {
      title: 'نبذة عني',
      paragraphs: [
        'أعمل حيث تلتقي هندسة البرمجيات بالذكاء الاصطناعي التطبيقي. بصفتي مهندس ذكاء اصطناعي في MawHub وقائد فريق Cohort، أقود تطوير المنصة وأعمل على ميزاتها المدعومة بالذكاء الاصطناعي والموجّهة للشركات، من تحديد المتطلبات إلى التنفيذ والاختبار. وإلى جانب ذلك أدرس هندسة البرمجيات في جامعة أم القرى.',
        'في جانب الذكاء الاصطناعي، يهمني المسار كاملًا: من تصميم البيانات والتسميات، مرورًا بالتدريب والتقييم، وصولًا إلى التكميم والقياس على الجهاز الذي سيعمل عليه النموذج فعلًا. والاختبار هو النصف الآخر من طريقة عملي: بعد أربعة أشهر من الاستعداد، مثّلت المملكة العربية السعودية في اختبار البرمجيات في WorldSkills Shanghai 2026. وأفضّل أن أعرض نتيجة مقيسة على نتيجة مأمولة.',
      ],
    },
    skills: {
      title: 'المهارات والأدوات',
      groups: [
        {
          title: 'الذكاء الاصطناعي وتعلم الآلة',
          skills: [
            'Python',
            'PyTorch',
            'Hugging Face Transformers',
            'ONNX Runtime',
            'تكميم INT8',
            'تقييم النماذج',
          ],
        },
        {
          title: 'هندسة الوكلاء الأذكياء',
          skills: [
            'تصميم مهارات الوكلاء',
            'سير عمل متعدد الوكلاء',
            'بيئات تشغيل الوكلاء',
            'Claude Code',
            'Codex',
          ],
        },
        {
          title: 'هندسة البرمجيات',
          skills: [
            'TypeScript',
            'React',
            'Java',
            'Spring Boot',
            'FastAPI',
            'PostgreSQL',
            'واجهات REST',
            'Docker',
            'Git',
            'GitHub',
          ],
        },
        {
          title: 'اختبار البرمجيات',
          skills: [
            'pytest',
            'Selenium',
            'Appium',
            'Postman',
            'JMeter',
            'اختبار واجهات API والويب والجوال والأداء',
          ],
        },
      ],
    },
    experience: {
      title: 'الخبرة',
      lede: 'هندسة الذكاء الاصطناعي في MawHub، وتدريب لدى أمانة العاصمة المقدسة وأكاديمية كاوست، ومنافسات في اختبار البرمجيات وتعلم الآلة.',
      items: [
        {
          role: 'مهندس ذكاء اصطناعي / قائد فريق Cohort',
          organization: 'MawHub',
          period: 'سبتمبر 2026 حتى الآن',
          brandMark: { src: mawhubMarkHref, alt: 'شعار MawHub' },
          points: [
            'أقود فريق Cohort وأنسّق تطوير تحسينات المنصة ومراجعتها.',
            'أتعاون مع مصممي المنتج لتنفيذ التصاميم المعتمدة للواجهات العامة وواجهات الشركات.',
            'أطوّر أدوات تجمع شواهد أعمال المتدربين وتلخّصها بمساعدة الذكاء الاصطناعي لتسهيل مراجعتها.',
          ],
          tags: ['قيادة الفريق', 'الذكاء الاصطناعي التطبيقي', 'تطوير المنتجات'],
          links: [
            { label: 'زيارة Cohort', href: links.cohort, external: true },
            { label: 'عرض مشروع Cohort', href: '#project-cohort' },
          ],
        },
        {
          role: 'متدرب هندسة برمجيات',
          organization: 'أمانة العاصمة المقدسة',
          period: 'أغسطس 2026 إلى ديسمبر 2026',
          brandMark: { src: makkahMunicipalityMarkHref, alt: 'شعار أمانة العاصمة المقدسة' },
          focus: 'تصميم وتطوير واختبار منصة رقمية لاختبار قبول المستخدم',
          points: [
            'صممت وطورت النموذج الأولي التفاعلي بلغة HTML، وأسهمت في تصميم واجهة المنصة وتجربة المستخدم.',
            'تعاونت مع الفريق في تطوير التطبيق وتكامل أجزائه وتحسين سهولة استخدامه.',
            'استكشفت إمكانية مراجعة حالات الاختبار بالذكاء الاصطناعي عبر نموذج أولي مستقل.',
            'اختبرت مسارات العمل على الحاسوب والجوال بالعربية والإنجليزية، وتحققت من سهولة الاستخدام وملاءمة الواجهات لكل لغة.',
            'أسهمت في تحسين استقرار الإصدار الأول وتقديمه لأصحاب المصلحة للمراجعة والاعتماد.',
          ],
          tags: ['النماذج الأولية', 'تجربة مستخدم ثنائية اللغة', 'اختبار البرمجيات'],
          links: [{ label: 'عرض مشروع اختبار قبول المستخدم', href: '#project-makkah-uat' }],
        },
        {
          role: 'متدرب ذكاء اصطناعي',
          organization: 'أكاديمية كاوست',
          period: 'يونيو 2026 إلى أغسطس 2026',
          location: 'جامعة الملك خالد، أبها',
          focus: 'مسار نموذج الخصوصية في مشروع فريق من ستة أعضاء خلال تدريب في الذكاء الاصطناعي لمدة ثمانية أسابيع',
          brandMark: { src: kaustAcademyLogo, alt: 'شعار أكاديمية كاوست' },
          points: [
            'توليت مسار نموذج الخصوصية في مشروع جماعي بإشراف أعضاء هيئة تدريس وباحثين من كاوست: تصميم البيانات والتسميات، والتدريب، ومنهجية التقييم، وتحليل الإخفاقات، وتطوير النموذج على مراحل لكشف المعلومات الشخصية على الجهاز.',
            'طبقت عمليًا ما تناوله التدريب في الذكاء الاصطناعي الطرفي وتحسين الاستدلال، فنقلت نموذج محولات من التدريب في PyTorch إلى التصدير بصيغة ONNX والتكميم إلى INT8، وصولًا إلى قياس أدائه على Raspberry Pi.',
          ],
          tags: ['PyTorch', 'Transformers', 'ONNX Runtime', 'INT8', 'Raspberry Pi', 'الذكاء الاصطناعي الطرفي'],
          links: [
            { label: 'زيارة OnKith', href: links.onKith, external: true },
            { label: 'مستودع المشروع', href: links.onKithRepository, external: true },
            { label: 'اقرأ تفاصيل المشروع', href: '#project-onkith' },
          ],
        },
        {
          role: 'متسابق في اختبار البرمجيات',
          organization: 'WorldSkills Shanghai 2026',
          period: 'سبتمبر 2026',
          location: 'شنغهاي، الصين',
          focus: 'مثّلت المملكة العربية السعودية في اختبار البرمجيات في مسابقة WorldSkills الدولية',
          brandMark: {
            src: worldSkillsBadgeHref,
            alt: 'شارة اعتماد WorldSkills Shanghai 2026 في اختبار البرمجيات',
          },
          points: [
            'اختارتني كليتي مرشحًا للتدرب على المسابقة، فأتممت نحو أربعة أشهر من الاستعداد المكثف قبل تمثيل المملكة العربية السعودية في شنغهاي.',
            'اختبرت أنظمة غير مألوفة وفق مواصفات مهام محددة بزمن، في اختبار واجهات API والويب والجوال والأداء واختبار الصندوق الأبيض.',
            'استخدمت Postman وNewman لواجهات API، وSelenium للويب، وAppium للجوال، وJMeter للأداء، وpytest لاختبارات الشيفرة.',
          ],
          tags: ['Postman', 'Newman', 'Selenium', 'Appium', 'JMeter', 'pytest'],
          links: [{ label: 'منشوري عن شنغهاي', href: links.postWorldSkills, external: true }],
          evidence: {
            src: worldSkillsPhotoHref,
            width: 1600,
            height: 758,
            alt: 'صورة جماعية لمتسابقي وخبراء اختبار البرمجيات يلوّحون أمام منطقة المهارة 11 لاختبار البرمجيات في WorldSkills Shanghai 2026',
            caption: 'متسابقو وخبراء اختبار البرمجيات في WorldSkills Shanghai 2026.',
            isPhoto: true,
          },
        },
        {
          role: 'متسابق في Kaggle',
          organization: 'أكاديمية كاوست',
          period: 'يوليو 2026 إلى أغسطس 2026',
          focus: 'المركز الثالث في مسابقتين من مسابقات الأكاديمية',
          brandMark: { src: kaustAcademyLogo, alt: 'شعار أكاديمية كاوست' },
          points: [
            'شاركت في مسابقات تشمل تصنيف الصور، وتوليد الصور وترميمها، وتجزئة الكائنات، ومعالجة اللغة الطبيعية، ومهام الصوت.',
            'تجزئة الخلايا: المركز الثالث بين 24 فريقًا. شبكة ConvNeXt-Tiny U-Net تتنبأ بخريطة مسافات مطبعة، ويجري فك ترميزها بمستجمعات محكومة بالعلامات: 0.8144 لمقياس F1 على تقسيم مجمّع يراعي التكرارات، و0.5472 على المجموعة الخاصة.',
            'ترميم الصور: المركز الثالث. لم تُقدَّم أقنعة الاختبار، لذلك كان على استعادة الأقنعة واختيار البيانات والترميم أن تعمل معًا: درجة FID بلغت 12.02 عبر 8,000 صورة أُعيد بناؤها.',
            'تصنيف تلاوات التجويد صوتيًا: المركز 17 بين 71 فريقًا، بنموذج ConvNeXt-Tiny على ميزات طيفية تراعي السياق الزمني، و0.9608 لمقياس macro-F1 على المجموعة الخاصة.',
          ],
          tags: ['الرؤية الحاسوبية', 'تجزئة الكائنات', 'MI-GAN', 'PyTorch'],
          evidence: {
            src: cellLeaderboardHref,
            width: 1485,
            height: 681,
            alt: 'لوحة النتائج الخاصة النهائية لمسابقة تجزئة الخلايا، ويظهر فيها فريق كاوست مكة في المركز الثالث بنتيجة 0.5472',
            caption: 'تجزئة الخلايا، لوحة النتائج الخاصة النهائية: المركز الثالث بين 24 فريقًا بنتيجة 0.5472.',
          },
          links: [
            {
              label: 'مستودع تجزئة الخلايا',
              href: links.kaggleCellSegmentationRepository,
              external: true,
            },
            {
              label: 'دفتر Kaggle لتجزئة الخلايا',
              href: links.kaggleCellSegmentation,
              external: true,
            },
            { label: 'مستودع ترميم الصور', href: links.kaggleInpaintingRepository, external: true },
            { label: 'دفتر Kaggle لترميم الصور', href: links.kaggleInpainting, external: true },
            { label: 'مستودع تصنيف صوت التجويد', href: links.tajweedRepository, external: true },
          ],
        },
      ],
    },
    projects: {
      title: 'المشاريع',
      lede: 'العمل الذي يقف خلف الملخص، بالتفصيل الذي يبحث عنه القارئ التقني.',
      roleLabel: 'الدور',
      detailsLabel: 'ما قمت به بالتفصيل',
      items: [
        {
          id: 'project-cohort',
          name: 'MawHub Cohort',
          status: 'منتج MawHub | قيد التطوير',
          role: 'قائد الفريق',
          brandMark: { src: mawhubMarkHref, alt: 'شعار MawHub' },
          description:
            'تساعد منصة Cohort الشركات على اكتشاف المتدربين السعوديين وتقييمهم من خلال شواهد على أعمالهم ومهاراتهم وتقدمهم المهني. بصفتي قائد الفريق، أتولّى قيادة تطوير المنصة.',
          points: [
            'أقود التطوير وأنفّذ التصاميم الجديدة المعتمدة التي أعدّها مصممو المنتج.',
            'أتمتُّ جمع شواهد العمل من GitHub وPlane وFigma.',
            'طوّرت سير عمل مدعومًا بالذكاء الاصطناعي بثلاثة وكلاء متخصصين وأداة تلخيص لتحويل شواهد العمل إلى ملخصات مهنية.',
          ],
          tags: ['اكتشاف المواهب', 'الذكاء الاصطناعي التطبيقي'],
          figures: [
            galleryImage('cohort-home', 1590, 1298, 'الصفحة العامة لمنصة Cohort تعرض عنوانًا عن المتدربين السعوديين ومخططًا لأعمالهم أسبوعًا بأسبوع', 'الصفحة العامة لمنصة Cohort ومخطط أعمال المتدربين أسبوعًا بأسبوع.'),
            galleryImage('cohort-talent', 1565, 1173, 'دليل المواهب العام في منصة Cohort يعرض بطاقات المتدربين وخيارات التصفية حسب التخصص', 'دليل المواهب العام وملخصات أعمال المتدربين والتصفية حسب التخصص.'),
          ],
          links: [{ label: 'زيارة Cohort', href: links.cohort, external: true }],
        },
        {
          id: 'project-makkah-uat',
          name: 'منصة مكة الرقمية لاختبار قبول المستخدم (UAT)',
          brandMark: { src: makkahMunicipalityMarkHref, alt: 'شعار أمانة العاصمة المقدسة' },
          description:
            'منصة مركزية تساعد فرق الأمانة على تنظيم اختبارات قبول المستخدم والتحقق من أن الخدمات الرقمية تلبي احتياجات المستخدمين قبل إطلاقها.',
          points: [
            'بنيت النموذج الأولي التفاعلي وأسهمت في تحويل تصاميم الفريق إلى منصة عاملة باللغتين العربية والإنجليزية.',
            'أسهمت في التنفيذ والتكامل وتحققت من مسارات العمل على الحاسوب والجوال.',
            'أسهمت في تحسين استقرار الإصدار الأول استعدادًا لتقديمه، واستكشفت بشكل مستقل استخدام الذكاء الاصطناعي لمراجعة حالات الاختبار.',
          ],
          tags: ['اختبار قبول المستخدم', 'تجربة مستخدم ثنائية اللغة'],
          figures: [
            galleryImage('makkah-uat-dashboard', 1560, 1000, 'لوحة تعرض مؤشرات الاختبار والطلبات التجريبية الحديثة', 'لوحة المتابعة ومؤشرات الاختبار والطلبات الحديثة.'),
            galleryImage('makkah-uat-request', 1560, 1000, 'نموذج إنشاء طلب جديد لاختبار قبول المستخدم', 'نموذج إعداد طلب لجولة اختبار جديدة.'),
            galleryImage('makkah-uat-execution', 1560, 1000, 'صفحة تنفيذ الاختبار وفيها حالات اختبار ونتائج تجريبية', 'تنفيذ الاختبار وعرض نتائج تجريبية.'),
            galleryImage('makkah-uat-issues', 1560, 1000, 'صفحة المشكلات وإعادة الاختبار وفيها بلاغات تجريبية', 'متابعة المشكلات وإعادة الاختبار.'),
            galleryImage('makkah-uat-report', 1560, 1000, 'تقرير اختبار قبول المستخدم لطلب تجريبي مقبول', 'تقرير موجز لطلب تجريبي مكتمل.'),
            galleryImage('makkah-uat-overview-ar', 1560, 1000, 'نظرة عامة على الطلب بالعربية مع واجهة من اليمين إلى اليسار', 'نظرة عامة على الطلب بواجهة عربية من اليمين إلى اليسار.'),
          ],
        },
        {
          id: 'project-onkith',
          name: 'OnKith: ذكاء اصطناعي طرفي يحفظ الخصوصية',
          status: 'مشروع جماعي في أكاديمية كاوست | جرى قياسه على Raspberry Pi 5',
          role: 'نموذج الخصوصية والبيانات والتقييم والنشر',
          description:
            'OnKith مشروع جماعي من ستة أعضاء في أكاديمية كاوست لمعالجة الصوت محليًا مع الحفاظ على الخصوصية: يُحوَّل الكلام إلى نص وتُخفى المعلومات الشخصية على الجهاز نفسه، فلا تحتاج التفاصيل الخاصة إلى مغادرته. كان مساري نموذج الخصوصية، من تصميم بياناته وتقييمه إلى النسخة المكممة التي تعمل على Raspberry Pi 5.',
          points: [
            'طورت نموذج الخصوصية من نموذج BiLSTM أساسي لكشف الامتدادات، مرورًا بـ TinyBERT-4، وصولًا إلى DeBERTa-v3-xsmall، واخترت البنية النهائية لمتانتها خارج التوزيع لا لأعلى درجة F1 داخله.',
            'أعدت تصميم استراتيجية البيانات والتقييم بعد إخفاق TinyBERT خارج التوزيع: تصنيف خصوصية من 31 كيانًا على مدونة إنجليزية من 284,619 صفًا و2,088,335 امتدادًا معنونًا، مع تقسيمات تمنع التسرب، وأمثلة سلبية صعبة، ومعيار ثابت خارج التوزيع لا يُقاس إلا مرة واحدة.',
            'على ذلك المعيار الثابت، رفع الانتقال إلى DeBERTa مقياس F1 للكيانات المصنفة من 0.46 إلى 0.62، واستدعاء المحارف الخاصة من 0.32 إلى 0.84، وخفض معدل الإيجابيات الكاذبة في الأمثلة السلبية الصعبة من 0.65 إلى 0.24.',
            'أصدرت النموذج بصيغة ONNX مكممة إلى INT8 بحجم 78.5 MiB بعد أن تتبعت انهيارًا ظاهريًا في التكميم إلى خلل في فك ترميز الامتدادات. وعلى Raspberry Pi 5 بذاكرة 4 GB بلغ 0.945 في F1 المصنف بوسيط زمن إخفاء 62 ms، ضمن مسار صوتي يعمل أسرع من الزمن الحقيقي في المتوسط (متوسط RTF يبلغ 0.63).',
          ],
          tags: ['الخصوصية', 'PyTorch', 'TinyBERT', 'DeBERTa-v3', 'ONNX Runtime', 'INT8', 'Raspberry Pi 5'],
          brandMark: {
            src: onKithLogoHref,
            alt: 'شعار OnKith',
          },
          figures: [
            {
              ...galleryImage('onkith-poster', 4200, 2971, 'ملصق OnKith النهائي لأكاديمية كاوست يعرض مسار معالجة الصوت ونتائج التقييم', 'ملصق OnKith النهائي في برنامج أكاديمية كاوست الصيفي 2026.'),
              previewSrc: onKithPosterPreview,
            },
            galleryImage('onkith-presentation', 1800, 1200, 'يحيى يشرح ملصق OnKith أمام الزوار', 'عرض مشروع OnKith في برنامج أكاديمية كاوست الصيفي.'),
            galleryImage('onkith-team', 1280, 960, 'أعضاء فريق OnKith الستة أمام ملصق المشروع', 'فريق OnKith في معرض ملصقات أكاديمية كاوست.'),
            {
              src: onKithChartHref,
              thumbnailSrc: onKithChartThumbnail,
              width: 1600,
              height: 664,
              alt: 'ثلاثة مخططات أعمدة تقارن بين TinyBERT-4 INT8 وDeBERTa-v3-xsmall INT8 على بيانات خارج التوزيع: F1 للكيانات المصنفة، واستدعاء المحارف الخاصة، ومعدل الإيجابيات الكاذبة في الأمثلة السلبية الصعبة، على مجموعة التطوير والمجموعة النهائية الثابتة',
              caption:
                'السلوك خارج التوزيع على 360 حالة متطابقة: DeBERTa-v3-xsmall (Model V2) مقابل TinyBERT-4 (Model V1). قيست المجموعة النهائية الثابتة مرة واحدة فقط.',
            },
          ],
          links: [
            { label: 'زيارة OnKith', href: links.onKith, external: true },
            { label: 'مستودع المشروع', href: links.onKithRepository, external: true },
            { label: 'دفاتر تقييم النموذج', href: links.onKithEvaluation, external: true },
            { label: 'OnKith على LinkedIn', href: links.onKithLinkedIn, external: true },
            { label: 'عرض ملصق المشروع (PDF)', href: onKithPosterHref, external: true },
          ],
        },
        {
          id: 'project-esas',
          name: 'ESAS: Experience Saudi As a Saudi',
          status: 'مشروع تخرج مكتمل | نموذج أولي عامل',
          role: 'منسق',
          description:
            'ESAS مشروع تخرج لفريق من ستة أعضاء لاكتشاف تجارب سياحية سعودية أصيلة ومنتقاة محليًا: نموذج أولي بثلاثة أدوار للمسافرين ومقدمي التجارب والمشرفين. نسقت الفريق، وتوليت المستودع وجزءًا كبيرًا من التوثيق الرسمي، وساهمت في الواجهتين الخلفية والأمامية.',
          points: [
            'نسقت الفريق من الفكرة إلى المتطلبات والتصميم والعرض، وتوليت مستودع GitHub ومراجعات الدمج والتكامل.',
            'كتبت جزءًا كبيرًا من وثيقة متطلبات البرمجيات ووثائق التصميم بـ UML وBPMN لرحلات المسافر ومقدم الخدمة والمشرف.',
            'نفذت ميزات في الواجهتين الخلفية والأمامية لتصفح الكتالوج، والصلاحيات حسب الدور، والحجز، ولوحات مقدم الخدمة والمشرف، باستخدام Java 21 مع Spring Boot وPostgreSQL وFlyway وSpring Security مع JWT وواجهات REST وFlutter وDocker.',
            'يشمل النموذج الأولي المصادقة والأدوار، وتصفية الكتالوج، وتفاصيل التجارب، والسلة والدفع المحاكى، والحجوزات، وقوائم الأمنيات، وتسجيل مقدمي الخدمة وتقديم تجاربهم، وموافقة المشرف والإشراف على المحتوى، وواجهة بالعربية والإنجليزية. وقُدّم ملصقًا وعرضًا مباشرًا في معرض INJAZ 2026.',
          ],
          tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Flyway', 'JWT', 'Flutter', 'Docker'],
          figures: [
            {
              src: esasHomeHref,
              width: 1600,
              height: 552,
              alt: 'الصفحة الرئيسية لمنصة ESAS تعرض تجارب سياحية سعودية أصيلة وخيارات البحث',
              caption: 'كتالوج موجه للمسافر مع بحث بالكلمة المفتاحية والمدينة والفئة.',
            },
          ],
          links: [
            { label: 'عرض وثيقة متطلبات البرمجيات (114 صفحة)', href: esasSrsHref, external: true },
          ],
        },
        {
          name: 'Flappy Bird: التعلم المعزز العميق',
          status: 'مشروع شخصي',
          description:
            'نموذج Dueling Double DQN مع Prioritized Experience Replay يتعلم Flappy Bird من متجه حالة من 12 ميزة، دُرّب بالكامل على CPU، مع بروتوكول تقييم مصمم بحيث لا تحسم حلقة محظوظة واحدة النتيجة.',
          points: [
            'شخّصت عدم الاستقرار في جولة التدريب الأولى من سجل تقييمها نفسه، إذ انخفض متوسط النقاط من 861 إلى 396 بين نقطتي تحقق متتاليتين.',
            'أعدت بناء الإجراء بمتوسط Polyak، ومواءمة اضمحلال الاستكشاف مع ميزانية التدريب بدل عدد خطوات ثابت.',
            'رتبت نقاط التحقق حسب أسوأ نتيجة عبر البذور قبل المتوسط، ثم تحققت على بذور غير مرئية: أفضل حلقة 5,120 أنبوبًا، ومتوسط خمس بذور محتجزة 400.',
          ],
          tags: ['التعلم المعزز', 'شبكات Q العميقة', 'PyTorch', 'تصميم التقييم'],
          figures: [
            {
              src: flappyChartHref,
              width: 1650,
              height: 600,
              alt: 'مخطط خطي لأدنى ومتوسط وأعلى نتيجة أنابيب عبر خطوات التدريب المجدولة، إذ يبقى الحد الأدنى منخفضًا بينما يرتفع الحد الأعلى',
              caption:
                'لماذا تُرتب نقاط التحقق حسب أسوأ بذرة: الحد الأعلى يتأرجح بشدة بينما الحد الأدنى بالكاد يتحرك.',
            },
          ],
          links: [{ label: 'عرض المستودع', href: links.flappyBird, external: true }],
        },
        {
          name: 'التعرف على الإيماءات باستخدام IMU على XIAO: TinyML',
          status: 'مشروع مقرر في أكاديمية كاوست',
          description:
            'مسار TinyML متكامل يعمل على Seeed XIAO nRF52840 Sense: يلتقط نوافذ إيماءات معنونة عبر المنفذ التسلسلي، ويدرب شبكة CNN أحادية الأبعاد صغيرة، ويحولها إلى TensorFlow Lite، ثم يشغّل الاستدلال على المتحكم الدقيق من دون أي جهاز آخر في الحلقة.',
          points: [
            'بنيت مخططين للالتقاط: أحدهما يُفعّل بالحركة للإيماءات النشطة، والآخر مستمر لفئة الخمول التي لا يمكن لأي عتبة تسجيلها.',
            'دربت شبكة CNN أحادية الأبعاد على نوافذ من 119 عينة وستة محاور بتردد يقارب 100 Hz، مع تقسيم محتجز طبقي وأوزان فئات متوازنة.',
            'نشرت النموذج عبر TensorFlow Lite Micro ضمن مساحة بسعة 48 KB، مع إبقاء التطبيع متطابقًا على مستوى البايت بين التدريب والبرمجيات الثابتة.',
          ],
          tags: ['TinyML', 'TensorFlow Lite Micro', 'Embedded C++', 'شبكة CNN أحادية الأبعاد'],
          links: [{ label: 'عرض المستودع', href: links.edgeAiProject, external: true }],
        },
        {
          name: 'اللوحة الشخصية',
          status: 'هذا الموقع',
          description:
            'ملف أعمال ثنائي اللغة بالعربية والإنجليزية، بُني باستخدام React وTypeScript وVite وTailwind CSS، ونُشر كموقع ثابت على GitHub Pages.',
          points: [
            'واجهة أمامية فقط، مع ملفات محتوى منظمة تجمع الملف الشخصي والخبرة والمشاريع والمهارات في مكان واحد.',
            'تُبنى اللغتان صفحات HTML كاملة قبل النشر، فتراها محركات البحث ومعاينات الروابط دون تشغيل الموقع.',
          ],
          tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
          links: [{ label: 'عرض المستودع', href: links.personalDashboard, external: true }],
        },
      ],
    },
    education: {
      title: 'التعليم',
      items: [
        {
          title: 'بكالوريوس هندسة البرمجيات',
          organization: 'جامعة أم القرى',
          period: 'أغسطس 2023 إلى يونيو 2027 المتوقع',
          status: 'المعدل 3.89 من 4.00',
          logoSrc: uquLogo,
          logoAlt: 'شعار جامعة أم القرى',
          description:
            'درجة في هندسة البرمجيات تغطي دورة الحياة كاملة: التخطيط والتصميم والتنفيذ والاختبار والتوثيق والعرض.',
          points: [
            'مقررات في هندسة المتطلبات، والمعمارية، والاختبار، وتحليل الأنظمة، والخوارزميات، وهياكل البيانات، والبرمجة كائنية التوجه.',
            'مشروع التخرج ESAS، نُسّق عبر فريق من ستة أعضاء وقُدّم في معرض INJAZ 2026.',
          ],
        },
        {
          title: 'تخصص الذكاء الاصطناعي',
          organization: 'أكاديمية كاوست',
          period: 'نوفمبر 2025 إلى يونيو 2026',
          status: 'مكتمل',
          logoSrc: kaustAcademyLogo,
          logoAlt: 'شعار أكاديمية كاوست',
          description:
            'تخصص تنافسي متعدد المراحل غطى المستويين التمهيدي والمتقدم في الذكاء الاصطناعي قبل التأهل للتدريب الصيفي المنفصل لعام 2026.',
          points: [
            'اختِرت ضمن أفضل 100 طالب من أكثر من 14,000 متقدم، واجتزت كل مراحل التخصص للتأهل إلى التدريب.',
          ],
        },
      ],
      certificatesTitle: 'الشهادات',
      certificates: [
        {
          title: 'برنامج تخصص الذكاء الاصطناعي الصيفي',
          issuer: 'أكاديمية كاوست',
          date: 'يونيو إلى أغسطس 2026',
          note: '320 ساعة تدريبية في جامعة الملك خالد، أبها',
          image: certificateImage(
            'kaust-ai-summer-program',
            'شهادة أكاديمية كاوست لإتمام برنامج تخصص الذكاء الاصطناعي الصيفي، 320 ساعة تدريبية في جامعة الملك خالد بأبها، من 28 يونيو إلى 20 أغسطس 2026',
            1600,
            1132,
          ),
        },
        {
          title: 'متسابق في اختبار البرمجيات',
          issuer: 'WorldSkills Shanghai 2026',
          date: 'سبتمبر 2026',
          note: 'تقديرًا للمشاركة والإنجاز بصفة متسابق',
          image: certificateImage(
            'worldskills-shanghai-2026-software-testing',
            'شهادة WorldSkills تقديرًا ليحيى الشريف على المشاركة والإنجاز بصفة متسابق في اختبار البرمجيات في WorldSkills Shanghai 2026',
            1132,
            1600,
          ),
        },
        {
          title: 'الذكاء الاصطناعي المتقدم',
          issuer: 'أكاديمية كاوست',
          date: 'فبراير 2026',
          note: 'أُتمّ بامتياز',
          image: certificateImage(
            'kaust-advanced-ai',
            'شهادة أكاديمية كاوست لإتمام مقرر الذكاء الاصطناعي المتقدم بامتياز في جامعة أم القرى، فبراير 2026',
            1600,
            1132,
          ),
        },
        {
          title: 'أساسيات التعلم العميق',
          issuer: 'NVIDIA',
          date: 'نوفمبر 2025',
          image: certificateImage(
            'nvidia-fundamentals-of-deep-learning',
            'شهادة كفاءة من NVIDIA في أساسيات التعلم العميق، صادرة في 29 نوفمبر 2025',
            1237,
            1600,
          ),
        },
        {
          title: 'الجبر الخطي لتعلم الآلة وعلم البيانات',
          issuer: 'DeepLearning.AI',
          date: 'ديسمبر 2025',
          image: certificateImage(
            'deeplearningai-linear-algebra',
            'شهادة مقرر من DeepLearning.AI في الجبر الخطي لتعلم الآلة وعلم البيانات عبر Coursera، ديسمبر 2025',
            1600,
            1237,
          ),
        },
        {
          title: 'الشبكات العصبية الالتفافية',
          issuer: 'DeepLearning.AI',
        },
      ],
      certificatePreview: {
        open: 'عرض الشهادة',
        closeButton: 'إغلاق',
        closeAriaLabel: 'إغلاق معاينة الشهادة',
      },
    },
    cv: {
      title: 'السيرة الذاتية',
      cardText: 'صفحة واحدة تضم السجل الكامل للخبرة والمشاريع والتعليم والمهارات.',
      viewButton: 'عرض السيرة الذاتية',
      downloadButton: 'تنزيل السيرة الذاتية',
      closeButton: 'إغلاق',
      closeAriaLabel: 'إغلاق عارض السيرة الذاتية',
      modalTitle: 'السيرة الذاتية ليحيى الشريف',
      fileName: cvFileName,
      href: cvHref,
    },
    posts: {
      title: 'محطات',
      viewButton: 'عرض على LinkedIn',
      previousButton: 'المنشور السابق',
      nextButton: 'المنشور التالي',
      positionLabel: (current, total) => `المنشور ${current} من ${total}`,
      indexLabel: 'جميع المحطات',
      loading: 'جارٍ تحميل منشور LinkedIn…',
      unavailable: 'تعذّر عرض منشور LinkedIn هنا.',
      items: [
        {
          title: 'تمثيل المملكة العربية السعودية في WorldSkills Shanghai 2026',
          description:
            'المنافسة في اختبار البرمجيات في WorldSkills Shanghai 2026، والعمل تحت الضغط على مهام اختبار صعبة وغير متوقعة أحيانًا إلى جانب متسابقين من حول العالم.',
          embedUrl: links.embedWorldSkills,
          postUrl: links.postWorldSkills,
          iframeTitle: 'منشور LinkedIn عن المنافسة في اختبار البرمجيات في WorldSkills Shanghai 2026',
        },
        {
          title: 'الانضمام إلى MawHub',
          description:
            'الانضمام إلى MawHub، The Talent Hub، لتطبيق ما تعلمته في الذكاء الاصطناعي وهندسة البرمجيات على منتج حقيقي.',
          embedUrl: links.embedMawhub,
          postUrl: links.postMawhub,
          iframeTitle: 'منشور LinkedIn عن الانضمام إلى MawHub',
        },
        {
          title: 'إتمام تخصص الذكاء الاصطناعي في أكاديمية كاوست',
          description:
            'تأملات في البرنامج الصيفي الختامي لمدة ثمانية أسابيع، وعرض OnKith وعملي في ذكاء الخصوصية في كاوست، والأشخاص الذين ساهموا في هذه الرحلة.',
          embedUrl: links.embedGraduation,
          postUrl: links.postGraduation,
          iframeTitle: 'منشور LinkedIn عن إتمام تخصص الذكاء الاصطناعي في أكاديمية كاوست',
        },
        {
          title: 'ثمانية أسابيع في أكاديمية كاوست',
          description:
            'إنهاء التدريب الصيفي في الذكاء الاصطناعي بأكاديمية كاوست على مدى ثمانية أسابيع، شملت الرؤية الحاسوبية ومعالجة اللغة والنماذج التوليدية والتعلم المعزز والذكاء الاصطناعي الطرفي، إلى جانب نموذج الخصوصية في OnKith ونشره على Raspberry Pi 5.',
          embedUrl: links.embedSummerInternship,
          postUrl: links.postSummerInternship,
          iframeTitle: 'منشور LinkedIn عن إنهاء التدريب الصيفي للذكاء الاصطناعي في أكاديمية كاوست',
        },
        {
          title: 'المركز الثالث في تجزئة الخلايا',
          description:
            'المركز الثالث في مسابقة تجزئة الخلايا بأكاديمية كاوست، وما علمنا إياه التدريب على قصاصات متمركزة حول الخلايا الفردية عن التوقف في الوقت المناسب عن الضبط.',
          embedUrl: links.embedCellSegmentation,
          postUrl: links.postCellSegmentation,
          iframeTitle: 'منشور LinkedIn عن المركز الثالث في مسابقة تجزئة الخلايا',
        },
        {
          title: 'داعمو ومستثمرو المدرسة الصيفية للذكاء الاصطناعي في أكاديمية كاوست',
          description:
            'لقاء داعمي ومستثمري المدرسة الصيفية للذكاء الاصطناعي 2026 ونقاش حول تعليم الذكاء الاصطناعي والمسارات المهنية ومشاريع الطلاب.',
          embedUrl: links.embedSummerSchool,
          postUrl: links.postSummerSchool,
          iframeTitle: 'منشور LinkedIn عن لقاء داعمي ومستثمري المدرسة الصيفية لأكاديمية كاوست',
        },
        {
          title: 'مشروع التخرج ESAS',
          description:
            'ESAS، مشروع تخرجي الذي يركز على تجارب سياحية سعودية أصيلة ومنتقاة محليًا.',
          embedUrl: links.embedEsas,
          postUrl: links.postEsas,
          iframeTitle: 'منشور LinkedIn عن مشروع التخرج ESAS',
        },
        {
          title: 'من المرحلة الثالثة إلى الرابعة في أكاديمية كاوست',
          description: 'إنهاء المرحلة الثالثة في أكاديمية كاوست والقبول في المرحلة الرابعة.',
          embedUrl: links.embedKaust,
          postUrl: links.postKaust,
          iframeTitle: 'منشور LinkedIn عن المرحلة الثالثة والرابعة في أكاديمية كاوست',
        },
      ],
    },
    contact: {
      title: 'التواصل',
      lede: 'للفرص، أو التعاون، أو التحية المهنية.',
      options: [
        {
          title: 'LinkedIn',
          description: 'تواصل معي مهنيًا وتابع تحديثات المشاريع.',
          href: links.linkedin,
          buttonText: 'التواصل عبر LinkedIn',
          external: true,
        },
        {
          title: 'Email',
          description: 'أرسل رسالة مباشرة حول الفرص أو الأسئلة.',
          href: `mailto:${links.email}`,
          buttonText: 'إرسال بريد إلكتروني',
          external: false,
        },
        {
          title: 'GitHub',
          description: 'تصفح المستودعات العامة خلف هذه المشاريع.',
          href: links.github,
          buttonText: 'عرض GitHub',
          external: true,
        },
      ],
    },
    figureViewer: {
      open: 'عرض بحجم أكبر',
      closeButton: 'إغلاق',
      closeAriaLabel: 'إغلاق الشكل المكبّر',
      thumbnails: 'الصور المصغرة',
      previousThumbnails: 'الصور المصغرة السابقة',
      nextThumbnails: 'الصور المصغرة التالية',
      previousImage: 'الصورة السابقة',
      nextImage: 'الصورة التالية',
      imageControls: 'عارض الصور. استخدم مفتاحي الجمع والطرح للتكبير والتصغير، ومفتاح الصفر لإعادة الضبط، ومفاتيح الأسهم للتحريك بعد التكبير.',
    },
    morePoints: () => 'المزيد',
    externalLinkLabel: '(يفتح في علامة تبويب جديدة)',
    backToTop: 'العودة إلى الأعلى',
    copyright: (year) => `© ${year} يحيى الشريف`,
  },
};
