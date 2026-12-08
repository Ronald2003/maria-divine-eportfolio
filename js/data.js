export const PROFILE = {
  fullName: 'Maria Divine Raro Asis',
  firstName: 'Maria',
  brandName: 'Maria Divine',
  initials: 'MA',
  courseSection: 'BTLED · Third Year',
  avatar: 'assets/profile-cutout.webp',
  shortIntro:
    'I am Maria Divine Raro Asis, a third-year college student, a dreamer, and a leader at heart.',
  disclaimer:
    'Disclaimer: I do not own some of the images and videos used in this e-portfolio. All rights and credits belong to their respective owners. No copyright infringement is intended. This work was created solely for educational purposes and is not intended for commercial use or profit',
  authorBio:
    'I am Maria Divine Raro Asis, a third-year college student, a dreamer, and a leader at heart. Halfway through my college journey, I have learned that true leadership is forged in resilience. I have faced many challenges, but they have only made me stronger and shaped who I am today. Now I stand firm, determined, and unshaken ready to do whatever it takes to make my dreams come true and inspire others to rise with me.',
};

export const COURSE = {
  tabTitle: 'About the Course',
  title: 'Technology for Teaching and Learning 1',
  paragraphs: [
    'Technology for Teaching and Learning 1 (TTL 1) introduces pre-service teachers to the foundational principles, frameworks, and practical applications of Information and Communication Technology (ICT) in education.',
    'Through hands-on activities, digital content creation, and critical reflection, the course equips future educators to integrate technology meaningfully, creatively, and ethically into learner-centered classrooms.',
  ],
  metadata: [
    { icon: 'assets/icons/book-open.svg', text: 'Course Code: PCK2' },
    { icon: 'assets/icons/graduation-cap.svg', text: 'Instructor: Aldrin Jake Asis, MAEd' },
    { icon: 'assets/icons/calendar-blank.svg', text: '1st Semester / 2026' },
  ],
};

export const ACTIVITIES = [
  {
    id: '01',
    title: 'Experiential Learning Survey',
    subtitle: 'AI Awareness & Classroom Integration Survey',
    date: '',
    mediaLabel: '2 Photos',
    description:
      'Conducting an online survey among practicing teachers to assess their awareness, familiarity, and integration of artificial intelligence in classroom instruction.',
    media: {
      type: 'gallery',
      items: [
        {
          src: 'assets/activities/act-01-survey/survey-1.jpg',
          alt: 'Maria Divine Raro Asis holding a laptop displaying the AI survey title alongside classmates and their instructor in the classroom',
        },
        {
          src: 'assets/activities/act-01-survey/survey-2.jpg',
          alt: 'Group photo after conducting the Experiential Learning Survey in the classroom',
        },
      ],
    },
  },
  {
    id: '02',
    title: 'Teachable Machine',
    subtitle: 'No-Code Image Classification Model',
    date: '',
    mediaLabel: '3 Screenshots',
    description:
      'Exploring machine learning concepts by training a simple, no-code AI model using Google’s Teachable Machine.',
    media: {
      type: 'gallery',
      items: [
        {
          src: 'assets/activities/act-02-teachable-machine/tm-1.jpg',
          alt: 'Google Teachable Machine classifying a flower bouquet at 100 percent confidence',
        },
        {
          src: 'assets/activities/act-02-teachable-machine/tm-2.jpg',
          alt: 'Teachable Machine preview showing mixed confidence between Teddy Bear and Bouquet classes',
        },
        {
          src: 'assets/activities/act-02-teachable-machine/tm-3.jpg',
          alt: 'Google Teachable Machine classifying a teddy bear plush at 100 percent confidence',
        },
      ],
    },
  },
  {
    id: '03',
    title: 'Lesson Plan (LP)',
    subtitle: 'Grade 9 Crop Production 4As Lesson Plan',
    date: '',
    mediaLabel: '3 Pages · PDF',
    description:
      'Designing a customized lesson plan on a chosen topic while applying structured prompt engineering techniques taught by our instructor to refine the output.',
    media: {
      type: 'pdf',
      pdfUrl: 'assets/activities/act-03-lp/lesson-plan.pdf',
      pages: [
        {
          src: 'assets/activities/act-03-lp/pages/page-1.webp',
          alt: 'Lesson Plan in Agricultural Crop Production Page 1 — Objectives, Subject Matter, and Preliminary Activities',
        },
        {
          src: 'assets/activities/act-03-lp/pages/page-2.webp',
          alt: 'Lesson Plan in Agricultural Crop Production Page 2 — Analysis, Abstraction, and Application',
        },
        {
          src: 'assets/activities/act-03-lp/pages/page-3.webp',
          alt: 'Lesson Plan in Agricultural Crop Production Page 3 — Assessment, Rubric, and Assignment',
        },
      ],
    },
  },
  {
    id: '04',
    title: 'Image',
    subtitle: 'Real Photo to AI-Generated Visual',
    date: '',
    mediaLabel: '3 Images',
    description:
      'Transforming an actual photograph into an AI-generated visual by writing targeted descriptive prompts.',
    media: {
      type: 'gallery',
      contain: true,
      items: [
        {
          src: 'assets/activities/act-04-image/image-1.jpg',
          alt: 'Studio Ghibli-inspired AI illustration generated from the group photograph',
        },
        {
          src: 'assets/activities/act-04-image/image-2.jpg',
          alt: 'Original evening group photograph of Maria Divine Raro Asis with friends',
        },
        {
          src: 'assets/activities/act-04-image/image-3.jpg',
          alt: 'Prompt engineering input requesting a Studio Ghibli art transformation',
        },
      ],
    },
  },
  {
    id: '05',
    title: 'PowerPoint (PPT)',
    subtitle: 'Crop Production: From Seed to Table',
    date: '',
    mediaLabel: '10 Slides',
    description:
      'Creating a structured slide deck using AI tools by inputting complete core ideas, key points, and required visual elements.',
    media: {
      type: 'slides',
      pdfUrl: 'assets/activities/act-05-ppt/presentation.pdf',
      slides: [
        { src: 'assets/activities/act-05-ppt/slides/slide-1.webp', alt: 'Slide 1 — Title: Crop Production: From Seed to Table' },
        { src: 'assets/activities/act-05-ppt/slides/slide-2.webp', alt: 'Slide 2 — Crop Production Overview' },
        { src: 'assets/activities/act-05-ppt/slides/slide-3.webp', alt: 'Slide 3 — Phase 1: Land Preparation' },
        { src: 'assets/activities/act-05-ppt/slides/slide-4.webp', alt: 'Slide 4 — Phase 2: Seed Selection & Testing' },
        { src: 'assets/activities/act-05-ppt/slides/slide-5.webp', alt: 'Slide 5 — Phase 3: Planting Methods' },
        { src: 'assets/activities/act-05-ppt/slides/slide-6.webp', alt: 'Slide 6 — Phase 4: Crop Maintenance' },
        { src: 'assets/activities/act-05-ppt/slides/slide-7.webp', alt: 'Slide 7 — Phase 5: Harvesting & Post-Harvest' },
        { src: 'assets/activities/act-05-ppt/slides/slide-8.webp', alt: 'Slide 8 — Sustainable Practices' },
        { src: 'assets/activities/act-05-ppt/slides/slide-9.webp', alt: 'Slide 9 — Key Takeaways' },
        { src: 'assets/activities/act-05-ppt/slides/slide-10.webp', alt: 'Slide 10 — Closing Slide' },
      ],
    },
  },
  {
    id: '06',
    title: 'AI Generated Application',
    subtitle: 'AgriCrop 9 Studio — Interactive Web App',
    date: '',
    mediaLabel: 'Live Web App',
    description:
      'Designing and deploying an AI-generated interactive educational web application (AgriCrop 9 Studio) for agricultural crop production.',
    media: {
      type: 'link',
      tag: 'Interactive AI Studio App',
      linkTitle: 'AgriCrop 9 Studio',
      url: 'https://agricrop-9-studio.ai.studio',
      buttonLabel: 'Open Live Web App',
    },
  },
  {
    id: '07',
    title: 'Oral Recitation',
    subtitle: 'Live Classroom Critical Thinking Q&A',
    date: '',
    mediaLabel: '2 Photos',
    description:
      'Participating in a live classroom oral recitation testing our retention, critical thinking, and ability to articulate concepts under pressure.',
    media: {
      type: 'gallery',
      items: [
        {
          src: 'assets/activities/act-07-oral-recitation/oral-1.jpg',
          alt: 'Maria Divine standing before the classroom smart display awaiting the oral recitation prompt',
        },
        {
          src: 'assets/activities/act-07-oral-recitation/oral-2.jpg',
          alt: 'Maria Divine answering a timed digital literacy question during the oral recitation',
        },
      ],
    },
  },
  {
    id: '08',
    title: 'Certificate',
    subtitle: 'Arden University — Mindset for Success',
    date: '',
    mediaLabel: '2 Certificates',
    description:
      'Completing a self-paced online module via Arden University’s platform, featuring interactive reflections, peer comment sections, and self-assessment exercises.',
    media: {
      type: 'gallery',
      contain: true,
      items: [
        {
          src: 'assets/activities/act-08-certificate/cert-1.jpg',
          alt: 'Certificate of Achievement — Maria Divine R. Asis, Mindset for Success: Thriving as a Distance Learner Student (Arden University)',
        },
        {
          src: 'assets/activities/act-08-certificate/cert-2.jpg',
          alt: 'Arden University Course Transcript — Learning Outcomes and Syllabus for Maria Divine R. Asis',
        },
      ],
    },
  },
  {
    id: '09',
    title: 'World Café',
    subtitle: 'Collaborative Station Rotation Discussion',
    date: 'Nov. 10, 2026',
    mediaLabel: '2 Photos',
    description:
      'A collaborative classroom rotation divided into five groups, where two "hosts" stayed behind to explain their assigned topic while the remaining members rotated to gather insights from other stations.',
    media: {
      type: 'gallery',
      items: [
        {
          src: 'assets/activities/act-09-world-cafe/world-cafe-1.jpg',
          alt: 'Students engaged in a small-circle station discussion during the World Café activity',
        },
        {
          src: 'assets/activities/act-09-world-cafe/world-cafe-2.jpg',
          alt: 'Maria Divine Raro Asis seated with classmates at a World Café rotation table by the classroom windows',
        },
      ],
    },
  },
  {
    id: '10',
    title: 'Unit 6 · Innovative Technologies',
    subtitle: 'Innovative Technologies for Teaching, Learning, and Assessment',
    date: 'Nov. 5, 2026',
    mediaLabel: '2 Screenshots',
    description:
      'Answering guided comprehension questions and writing a personal reflection on emerging technologies used in instruction and student assessment.',
    media: {
      type: 'gallery',
      contain: true,
      items: [
        {
          src: 'assets/activities/act-10-unit-6/unit-6-1.jpg',
          alt: 'Unit 6 module reflection writing a performance-based assessment pilot plan',
        },
        {
          src: 'assets/activities/act-10-unit-6/unit-6-2.jpg',
          alt: 'Unit 6 Innovative Technologies for Teaching, Learning, and Assessment overview screen showing 5 of 5 done',
        },
      ],
    },
  },
  {
    id: '11',
    title: 'Unit 7 · Social, Ethical & Legal Responsibilities',
    subtitle: 'Social, Ethical, and Legal Responsibilities in Technology Use',
    date: '',
    mediaLabel: '2 Screenshots',
    description:
      'Completing guided questions and a reflection focused on digital citizenship, copyright, data privacy, and ethical conduct online.',
    media: {
      type: 'gallery',
      contain: true,
      items: [
        {
          src: 'assets/activities/act-11-unit-7/unit-7-1.jpg',
          alt: 'Unit 7 Social, Ethical, and Legal Responsibilities in Technology Use module overview showing 6 of 6 done',
        },
        {
          src: 'assets/activities/act-11-unit-7/unit-7-2.jpg',
          alt: 'Unit 7 digital citizenship commitment pledge on screen-time discipline and online responsibility',
        },
      ],
    },
  },
  {
    id: '12',
    title: 'Advocacy Campaign',
    subtitle: 'Safe Spaces Act (RA 11313) Video Campaign',
    date: 'Dec. 1 – 4, 2026',
    mediaLabel: '1 Video',
    description:
      'Producing a three-scene video advocacy campaign illustrating the meaning, real-life scenarios, and legal scope of the Safe Spaces Act (Republic Act No. 11313).',
    media: {
      type: 'drive-video',
      tag: 'Google Drive Video',
      driveId: '1zw_T5OujpVodEV7Hmhx8Zed7K5UBurVb',
      driveUrl: 'https://drive.google.com/file/d/1zw_T5OujpVodEV7Hmhx8Zed7K5UBurVb/view?usp=sharing',
    },
  },
  {
    id: '13',
    title: 'Deal or No Deal',
    subtitle: 'Week-Talk Game-Style Classroom Review',
    date: 'Nov. 17 & 19, 2026',
    mediaLabel: '4 Photos',
    description:
      'A fun but thrilling game-style recitation where students pick numbered cases with questions inside.',
    media: {
      type: 'gallery',
      items: [
        {
          src: 'assets/activities/act-13-deal-or-no-deal/deal-1.jpg',
          alt: 'Classmates giving a thumbs-up around the conference table beside the Week-Talk Deal or No Deal screen',
        },
        {
          src: 'assets/activities/act-13-deal-or-no-deal/deal-2.jpg',
          alt: 'Maria Divine Raro Asis and instructor standing beside the Week-Talk Deal or No Deal display',
        },
        {
          src: 'assets/activities/act-13-deal-or-no-deal/deal-3.jpg',
          alt: 'Week-Talk Deal or No Deal game interface displayed on the classroom smart screen',
        },
        {
          src: 'assets/activities/act-13-deal-or-no-deal/deal-4.jpg',
          alt: 'Full class group photo after the Deal or No Deal review session',
        },
      ],
    },
  },
];

export const REFLECTION = {
  title: 'Overall Reflection',
  paragraphs: [
    'Looking back at the thirteen activities we completed transformed my understanding of what it means to teach in a technology-driven world. Beginning with the Experiential Learning Survey among practicing teachers, I saw firsthand the growing gap between traditional instruction and emerging digital tools. Exploring AI platforms such as training a model in Teachable Machine, crafting precise prompts for lesson plans and image generation, and building AI-assisted PowerPoint presentations and apps shifted my perspective from being a passive consumer of technology to an intentional creator. I learned that while artificial intelligence can drastically improve efficiency and creativity in lesson preparation, it still relies heavily on a teacher’s pedagogical judgment, clear instructions, and careful curation to truly serve student learning.',
    'Beyond technical skills, this semester emphasized resilience, active collaboration, and ethical responsibility. Completing the Arden University online certificate on Mindset for Success strengthened my self-discipline as a distance learner, while interactive classroom experiences like the World Café, the nerve-wracking Oral Recitation, and the fun but thrilling Deal or No Deal finale taught me how peer dialogue and creative assessment strategies build confidence and reduce classroom anxiety. Furthermore, our discussions on innovative assessment technologies, digital ethics, and our video advocacy campaign on the Safe Spaces Act reminded me that modern educators must protect student privacy, uphold academic integrity, and actively foster safe, inclusive environments both online and offline. Altogether, these experiences equipped me with the practical tools, adaptability, and sense of accountability I will carry forward into my future classroom.',
  ],
};

export const SNAPSHOTS = [
  {
    src: 'assets/photos/photo-3.jpg',
    alt: 'Maria Divine Raro Asis smiling on a grassy coastal hilltop overlooking the sea',
  },
  {
    src: 'assets/photos/photo-1.jpg',
    alt: 'Sweeping green coastal hills and ocean horizon under overcast skies',
  },
  {
    src: 'assets/photos/photo-4.jpg',
    alt: 'Lush green rice paddies and forested hills in the countryside',
  },
  {
    src: 'assets/photos/photo-5.jpg',
    alt: 'Maria Divine and BTLED classmates gathered at the BTLED booth',
  },
  {
    src: 'assets/photos/photo-6.jpg',
    alt: 'Maria Divine serving as an usherette with fellow students at COED Recognition Rites 2026',
  },
  {
    src: 'assets/photos/photo-2.jpg',
    alt: 'Maria Divine with friends in evening attire at a formal campus celebration',
  },
  {
    src: 'assets/activities/act-01-survey/survey-1.jpg',
    alt: 'Maria Divine holding the laptop for the AI Experiential Learning Survey with her group',
  },
  {
    src: 'assets/activities/act-09-world-cafe/world-cafe-2.jpg',
    alt: 'Maria Divine and classmates participating in the World Café classroom rotation',
  },
  {
    src: 'assets/activities/act-13-deal-or-no-deal/deal-2.jpg',
    alt: 'Maria Divine beside the Week-Talk Deal or No Deal display with her instructor',
    focusRight: true,
  },
  {
    src: 'assets/activities/act-13-deal-or-no-deal/deal-1.jpg',
    alt: 'Class group photo beside the Week-Talk Deal or No Deal screen',
  },
  {
    src: 'assets/activities/act-07-oral-recitation/oral-2.jpg',
    alt: 'Maria Divine responding to a prompt during the classroom Oral Recitation',
  },
];
