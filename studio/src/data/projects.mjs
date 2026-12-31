export const countries = {
  ae: 'United Arab Emirates',
  us: 'United States',
  tr: 'Turkey',
  au: 'Australia'
};

// This list drives the work index, individual pages and next-project navigation.
export const projects = [
  {
    slug: 'on-device-financial-intelligence',
    title: 'On-Device Financial Intelligence',
    category: 'Local AI / Mobile Applications',
    summary: 'An iOS accounting app with AI that runs on the device.',
    country: 'ae',
    art: 'finance.webp',
    alt: 'A mobile accounting interface with a mint financial graph and synthetic figures.',
    problem: 'How do you explain a financial figure without hiding the numbers behind it?',
    focus: 'Keep AI assistance close to the figures people need to check on a small screen.',
    consideration: 'Running AI locally is one privacy decision. Storage, access and data transfers also matter.',
    lens: 'Privacy'
  },
  {
    slug: 'voice-native-dashboard-interface',
    title: 'Voice-Native Dashboard Interface',
    category: 'Human–Computer Interaction / Intelligent Interfaces',
    summary: 'Voice control for a complex dashboard without a conventional dashboard API.',
    country: 'us',
    art: 'voice.webp',
    alt: 'A violet voice waveform crossing a series of abstract dashboard panels.',
    problem: 'Which chart does “compare this with last month” refer to?',
    focus: 'Connect a spoken request to the right part of a dashboard, even when several views could match.',
    consideration: 'The user needs to see how the interface interpreted the request and be able to correct it.',
    lens: 'Ambiguity'
  },
  {
    slug: 'intelligent-nursing-operations',
    title: 'Intelligent Nursing Operations',
    category: 'Healthcare Software / AI Agents',
    summary: 'A nursing management app with a dedicated AI agent for clinics.',
    country: 'us',
    art: 'nursing.webp',
    alt: 'A conceptual clinic schedule with color-coded shifts and an agent symbol.',
    problem: 'When the schedule changes, who needs to do what next?',
    focus: 'Bring AI assistance into the workflow nurses use to coordinate daily activities.',
    consideration: 'Staff need to see who owns each task and what still needs attention.',
    lens: 'Coordination'
  },
  {
    slug: 'agentic-development-environment',
    title: 'Agentic Development Environment',
    category: 'Developer Tools / Agent Engineering',
    summary: 'An integrated workspace for building AI agents that assist software developers.',
    country: 'us',
    art: 'agents.webp',
    alt: 'An abstract agent graph connected to structured panels in a developer workspace.',
    problem: 'How do you design an agent while keeping the coding task in view?',
    focus: 'Give developers a place to define an agent’s role in the software development process.',
    consideration: 'Developers need to see how an agent’s instructions relate to the task at hand.',
    lens: 'Developer experience'
  },
  {
    slug: 'intelligent-patient-intake',
    title: 'Intelligent Patient Intake',
    category: 'Healthcare Automation / Operational Intelligence',
    summary: 'Automated processing of incoming patient information for clinics.',
    country: 'us',
    art: 'intake.webp',
    alt: 'Information flowing from layered intake documents into structured rows.',
    problem: 'Which details are ready to use, and which need a second look?',
    focus: 'Organize incoming information into a structure clinic staff can use for the next administrative step.',
    consideration: 'The aim is to reduce manual sorting while keeping incomplete information visible for review.',
    lens: 'Intake workflow'
  },
  {
    slug: 'ai-assisted-dental-ct-analysis',
    title: 'AI-Assisted Dental CT Analysis',
    category: 'Medical Imaging / Applied AI',
    summary: 'A review tool designed to help clinicians spot potential signs of disease.',
    country: 'tr',
    art: 'dental.webp',
    alt: 'A synthetic dental volume with cross-sectional imaging guides.',
    problem: 'How can a reviewer find areas of concern across many CT slices?',
    focus: 'The system is designed to flag potential signs of disease for closer examination and help reviewers work faster.',
    consideration: 'The clinician reviews potential findings and remains responsible for diagnosis.',
    lens: 'Clinical oversight'
  },
  {
    slug: 'volleyball-video-analysis',
    title: 'Volleyball Video Analysis',
    category: 'Sports / Video Analysis',
    summary: 'Reviewing volleyball rallies, one touch at a time.',
    country: 'au',
    art: 'volleyball.webp',
    artPosition: '100% 24%',
    alt: 'A volleyball above the net with a gold arc tracing its flight.',
    problem: 'How did the hitter get past the block?',
    focus: 'Let reviewers move between a single touch and the full rally without losing their place.',
    consideration: 'A freeze frame shows the gap in the block. The seconds before the hit show how it opened.',
    lens: 'Timing'
  },
  {
    slug: '2d-images-to-solidworks-design-trees',
    title: '2D Images to SOLIDWORKS Design Trees',
    category: 'Mechanical Design / CAD',
    summary: 'Turning a flat image into a sequence of editable CAD features.',
    country: 'tr',
    art: 'solidworks.webp',
    alt: 'A 2D drawing of a bracket, a branching feature tree and a three-dimensional view of the part.',
    problem: 'Does that circle represent a hole or a raised feature?',
    focus: 'Translate the outlines in a 2D image into sketches and features in the SOLIDWORKS FeatureManager design tree.',
    consideration: 'A single view can leave depth ambiguous. A side view or a dimension can clarify how to model the part.',
    lens: 'Reading the drawing'
  },
  {
    slug: 'wordpress-automation-system',
    title: 'WordPress Automation System',
    category: 'Web Operations / Automation',
    summary: 'A system designed to reduce repetitive work in WordPress.',
    country: 'tr',
    art: 'wordpress.webp',
    alt: 'A stack of web pages connected to a WordPress emblem and two branching workflow steps.',
    problem: 'Which WordPress tasks are good candidates for automation?',
    focus: 'Start with repeated steps that have a clear trigger and a result you can verify.',
    consideration: 'If a connection drops after a page is saved, a retry should check for the change before applying it again.',
    lens: 'Handling interruptions'
  }
];
