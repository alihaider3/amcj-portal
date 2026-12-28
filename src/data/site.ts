/**
 * Central content source for the AMCJ portal.
 * Facts are drawn from the Stitch design package and amcj.edu.bd (public pages).
 * Always confirm admission, fee and recruitment details with the college office.
 */

export const site = {
  name: 'Army Medical College Jashore',
  shortName: 'AMCJ',
  motto: 'Towards Excellence',
  established: '10 January 2015',
  address: 'Army Medical College Jashore, Jashore Cantonment, Jashore 7403, Bangladesh',
  phones: ['+880 1769-558310', '+880 2477-762316'],
  email: 'info@amcj.edu.bd',
  intlEmail: 'international@amcj.edu.bd',
  hours: 'Sunday–Thursday, 08:00–14:30',
  website: 'https://amcj.edu.bd',
  facebook: 'https://www.facebook.com/Army-Medical-College-Jashore-AMCJ-104762041294972',
  youtube: 'https://www.youtube.com/@ArmyMedicalCollegeJashore-AMCJ',
};

export const pages = [
  { label: 'Home', href: '/', title: 'Home', desc: 'Towards excellence in medical education and clinical care at Army Medical College Jashore.', keywords: 'home start amcj army medical college jashore' },
  { label: 'About', href: '/about/', title: 'About AMCJ', desc: 'History, mission and vision, governance, campus infrastructure and contact desk.', keywords: 'about history mission vision governance campus contact' },
  { label: 'Academics', href: '/academics/', title: 'Academics', desc: 'MBBS curriculum roadmap, BUP question bank, e-library, JAMCJ and medical media.', keywords: 'mbbs syllabus curriculum e-library question bank jamcj medical media' },
  { label: 'Journal & Magazine', href: '/publications/', title: 'Journal, Magazine & Publications', desc: 'JAMCJ peer-reviewed journal, annual College Magazine, manuscript categories, author guidelines, submission steps and editorial desk.', keywords: 'journal magazine publications jamcj college magazine manuscript author guidelines editorial submission research' },
  { label: 'Notices', href: '/notices/', title: 'Notices & Foreign Student Desk', desc: 'Official circulars, prospectus, fee overview and online application inquiry.', keywords: 'notices circular admission foreign student desk apply prospectus merit list' },
  { label: 'Hospital', href: '/hospital/', title: 'Teaching Hospital', desc: '500-bedded Army Medical College Hospital Jashore (under construction), 11 departments, leadership and events.', keywords: 'hospital departments leadership events army medical college hospital' },
  { label: 'Student Life', href: '/student-life/', title: 'Student Life & Handbook', desc: 'Academic handbook, admission guide, international desk, research, library, labs and hostel.', keywords: 'student handbook rules calendar international research ierb library hostel' },
  { label: 'Media', href: '/media/', title: 'Media, Alumni & Careers', desc: 'Photo and video gallery, alumni association, recruitment and legal information.', keywords: 'media gallery video alumni careers recruitment privacy terms accessibility' },
  { label: 'Directory', href: '/directory/', title: 'All Pages Directory', desc: 'Searchable index of every page and section on the AMCJ portal.', keywords: 'directory sitemap all pages index search' },
];

export interface MegaLink {
  label: string;
  href: string;
  desc?: string;
}

export interface NavItem {
  label: string;
  href: string;
  mega?: { title: string; intro: string; links: MegaLink[] };
}

// Primary navigation mirrors the reference front-page design (5 clean links).
export const nav: NavItem[] = [
  { label: 'About', href: '/about/' },
  { label: 'MBBS Syllabus', href: '/academics/#curriculum' },
  { label: 'Notices', href: '/notices/' },
  { label: 'Hospital', href: '/hospital/#hospital' },
  { label: 'Events', href: '/hospital/#events' },
];

export const quickFacts = [
  { value: 2015, label: 'Established', note: '10 January, Jashore Cantonment', suffix: '' },
  { value: 500, label: 'Hospital beds', note: 'Army Medical College Hospital', suffix: '' },
  { value: 11, label: 'Departments', note: 'Pre-clinical to clinical', suffix: '' },
  { value: 10, label: 'MBBS batches', note: 'AMCJ-1 onwards', suffix: '+' },
];

export type NoticeCategory = 'Admission' | 'Academic' | 'Recruitment';

export interface Notice {
  id: string;
  title: string;
  category: NoticeCategory;
  date: string;
  dateLabel: string;
  code: string;
  excerpt: string;
  summary: string;
  body: string[];
  highlights: string[];
  keywords: string;
  downloadName: string;
}

export const notices: Notice[] = [
  {
    id: 'roadmap-2031',
    title: 'MBBS exam revised roadmap up to 2031',
    category: 'Academic',
    date: '2026-12-01',
    dateLabel: '2026',
    code: 'AMCJ/ACAD/2026/01',
    excerpt: 'Revised BUP professional examination roadmap for MBBS batches through 2031.',
    summary: 'The revised professional examination roadmap aligns Phase I–IV assessments with the BMDC 2026–2031 curriculum.',
    body: [
      'The academic section has issued the revised MBBS professional examination roadmap covering MBBS batches scheduled to sit professional examinations up to 2031. The roadmap follows the BMDC 2026–2031 curriculum and BUP examination regulations.',
      'Phase I covers the pre-clinical sciences, Phase II covers pharmacology and forensic medicine, Phase III covers pathology, microbiology and community medicine, and Phase IV covers the major clinical clerkships. Students should confirm individual examination dates through the Academic Section and their phase coordinator.',
      'Phase coordinators and department heads have been requested to brief students on formative assessments, item formats and clinical rotation requirements at the start of each phase.',
    ],
    highlights: [
      'Covers professional examinations through 2031',
      'Aligned with the BMDC 2026–2031 curriculum and BUP regulations',
      'Phase-wise schedules available from the Academic Section',
    ],
    keywords: 'mbbs exam revised roadmap 2031 academic bup curriculum schedule 2026',
    downloadName: 'amcj-notice-mbbs-exam-roadmap-2031.txt',
  },
  {
    id: 'recruitment-2026',
    title: 'Recruitment circular details (qualification, pay & grade)',
    category: 'Recruitment',
    date: '2026-10-14',
    dateLabel: '14 Oct 2026',
    code: 'AMCJ/REC/2026/04',
    excerpt: 'Faculty and hospital vacancies with eligibility, pay scale and grade details.',
    summary: 'AMCJ invites applications for faculty and hospital positions. Qualification, pay and grade are detailed in the official circular.',
    body: [
      'Army Medical College Jashore invites applications from eligible candidates for faculty and hospital positions, including Assistant Professor (Pharmacology & Pathology), Lecturer (Anatomy, Physiology & Biochemistry) and Registrar / Medical Officer in the 500-bedded teaching hospital.',
      'Eligibility, pay scale and grade are detailed in the official recruitment circular issued by the college administration. Candidates must hold the required postgraduate qualification and valid BMDC registration where applicable, and should follow the application instructions printed in the official circular.',
      'The portal publishes this summary for convenience only. It does not accept job applications online. Please obtain the official circular from the college administration or the notice board before applying.',
    ],
    highlights: [
      'Assistant Professor — Pharmacology & Pathology',
      'Lecturer — Anatomy, Physiology & Biochemistry',
      'Registrar / Medical Officer — 500-Bedded Hospital',
      'Applications are received as per the official circular only',
    ],
    keywords: 'recruitment job circular assistant professor lecturer registrar medical officer pay grade 14 october 2026',
    downloadName: 'amcj-notice-recruitment-oct-2026.txt',
  },
  {
    id: 'merit-3',
    title: 'Third merit list for MBBS admission (Session 2025–2026)',
    category: 'Admission',
    date: '2026-04-17',
    dateLabel: '17 Apr 2026',
    code: 'AMCJ/ADM/2026/03',
    excerpt: 'Third merit list for MBBS admission for the 2025–2026 session.',
    summary: 'The third merit list for MBBS admission (Session 2025–2026) has been published. Selected candidates should follow admission instructions from the college.',
    body: [
      'The third merit list for MBBS admission for the Session 2025–2026 has been published by Army Medical College Jashore. Candidates are advised to check their status through the Directorate General of Medical Education (DGME) and the college admission office.',
      'Selected candidates should report to the admission office with original academic transcripts, DGME admit card and other required documents for verification. Admission is subject to fulfilment of all DGME, BUP and BMDC requirements.',
      'This page is a demonstration portal. For the official merit list PDF and reporting deadlines, please refer to amcj.edu.bd or contact the admission office directly.',
    ],
    highlights: [
      'Session 2025–2026, third merit list',
      'Report with original documents for verification',
      'Verify official PDF and deadlines with the admission office',
    ],
    keywords: 'third merit list admission mbbs 2025 2026 dgme selected candidates',
    downloadName: 'amcj-notice-third-merit-list-2026.txt',
  },
  {
    id: 'merit-2',
    title: 'Second merit list for MBBS admission (Session 2025–2026)',
    category: 'Admission',
    date: '2026-03-15',
    dateLabel: '15 Mar 2026',
    code: 'AMCJ/ADM/2026/02',
    excerpt: 'Second merit list for MBBS admission for the 2025–2026 session.',
    summary: 'The second merit list for MBBS admission (Session 2025–2026) has been published.',
    body: [
      'Army Medical College Jashore published the second merit list for MBBS admission for the Session 2025–2026. Candidates should verify their status with DGME and the college admission office.',
      'Candidates selected from the waiting list or merit list must complete document verification and admission formalities within the timeline notified by the college. Original SSC/HSC transcripts, DGME admit card, medical fitness certificate and passport photographs are required.',
      'Please consult the official college website or admission office for the authoritative list and reporting schedule.',
    ],
    highlights: [
      'Session 2025–2026, second merit list',
      'Document verification required',
      'Follow official reporting schedule',
    ],
    keywords: 'second merit list admission mbbs 2025 2026 dgme',
    downloadName: 'amcj-notice-second-merit-list-2026.txt',
  },
  {
    id: 'documents-books',
    title: 'Required documents & 1st year MBBS book list',
    category: 'Academic',
    date: '2026-03-01',
    dateLabel: '01 Mar 2026',
    code: 'AMCJ/ADM/2026/01',
    excerpt: 'Checklist of documents to bring during admission and the recommended first-year book list.',
    summary: 'A combined guide to admission documents and recommended first-year MBBS textbooks.',
    body: [
      'Candidates admitted to the first year MBBS programme should bring original SSC/HSC (or equivalent) transcripts and certificates, DGME admit card, medical fitness certificate, passport-size photographs and the admission fee receipt as instructed by the admission office.',
      'The recommended first-year book list includes Snell’s Clinical Anatomy, Guyton & Hall Textbook of Medical Physiology, Harper’s Illustrated Biochemistry, a standard histology atlas and the BMDC curriculum guide. Students may also find the Phase I e-library resources useful for practical classes.',
      'The current document checklist is also available as a downloadable text file in the Student Life admission guide. Always confirm additions with the Academic Section at the time of admission.',
    ],
    highlights: [
      'SSC/HSC transcripts and certificates',
      'DGME admit card & medical fitness certificate',
      'Snell’s Anatomy, Guyton & Hall Physiology, Harper’s Biochemistry',
      'Interactive checklist available in the Student Life section',
    ],
    keywords: 'required documents 1st year mbbs book list admission transcripts medical fitness snell guyton harper',
    downloadName: 'amcj-notice-documents-and-booklist-2026.txt',
  },
  {
    id: 'foreign-quota',
    title: 'DGME foreign student quota & equivalence guidelines',
    category: 'Admission',
    date: '2026-02-18',
    dateLabel: '18 Feb 2026',
    code: 'AMCJ/INTL/2026/01',
    excerpt: 'Guidance for international applicants on DGME equivalence and the foreign student quota.',
    summary: 'International applicants should review DGME equivalence requirements and the foreign student quota process before applying.',
    body: [
      'International applicants seeking MBBS admission at Army Medical College Jashore should review the Directorate General of Medical Education (DGME) foreign student quota and equivalence guidelines. Applicants are normally expected to hold an equivalent of SSC and HSC (12 years of schooling) with strong science results.',
      'Applicants may apply directly through DGME equivalence or through the AMCJ Foreign Student Desk. The desk assists with preliminary eligibility review, document guidance and coordination with the college admission office; final admission remains subject to DGME and university approval.',
      'English proficiency, equivalency certificates and authenticated transcripts are commonly requested. Requirements can change by session, so please email international@amcj.edu.bd before sending documents.',
    ],
    highlights: [
      'For SAARC and non-SAARC international applicants',
      'DGME equivalence or AMCJ Foreign Student Desk pathway',
      'Submit a preliminary eligibility inquiry via the online desk',
    ],
    keywords: 'dgme foreign student quota equivalence guidelines international saarc non saarc admission english',
    downloadName: 'amcj-notice-foreign-quota-2026.txt',
  },
];

export interface Course {
  id: string;
  phase: string;
  name: string;
  hours: string;
  exam: string;
  desc: string;
  modules: string[];
  books: string[];
  icon: string;
}

export interface Phase {
  id: string;
  short: string;
  subtitle: string;
  duration: string;
  exam: string;
  desc: string;
  image: string;
  courseIds: string[];
}

export const phases: Phase[] = [
  {
    id: 'phase-1',
    short: 'Phase I',
    subtitle: 'Pre-clinical sciences',
    duration: '1.5 years',
    exam: '1st Professional',
    desc: 'A core foundation in human structure, organ function and cellular metabolism with cadaveric dissection, practical labs and digital anatomy media.',
    image: 'anatomy-lab',
    courseIds: ['anatomy', 'physiology', 'biochemistry'],
  },
  {
    id: 'phase-2',
    short: 'Phase II',
    subtitle: 'Pharmacology & forensic medicine',
    duration: '1 year',
    exam: '2nd Professional',
    desc: 'Rational therapeutics, toxicology, medical ethics and medico-legal case modules that bridge basic science and bedside practice.',
    image: 'skills-lab',
    courseIds: ['pharmacology', 'forensic'],
  },
  {
    id: 'phase-3',
    short: 'Phase III',
    subtitle: 'Pathology, microbiology & community medicine',
    duration: '1 year',
    exam: '3rd Professional',
    desc: 'Disease mechanisms, antimicrobial stewardship, diagnostic microbiology and field epidemiology rotations in the community.',
    image: 'seminar',
    courseIds: ['pathology', 'microbiology', 'community'],
  },
  {
    id: 'phase-4',
    short: 'Phase IV',
    subtitle: 'Medicine, surgery & gynae-obs',
    duration: '1.5 years',
    exam: 'Final Professional',
    desc: 'Full clinical clerkships across internal medicine, general and orthopaedic surgery, paediatrics, obstetrics and gynaecology in the teaching hospital.',
    image: 'classroom',
    courseIds: ['medicine', 'surgery', 'gynae'],
  },
];

export const courses: Course[] = [
  {
    id: 'anatomy',
    phase: 'phase-1',
    name: 'Anatomy & Histology',
    hours: '530 hours',
    exam: '1st Professional',
    desc: 'Gross human anatomy, cadaveric dissection, embryology, neuroanatomy and microscopic tissue histology.',
    modules: ['Gross anatomy & cadaveric dissection', 'Histology and microscopic tissue study', 'Embryology & neuroanatomy', 'Anatomy museum and slide practicals'],
    books: ['Snell’s Clinical Anatomy', 'Gray’s Anatomy for Students', 'Wheater’s Functional Histology'],
    icon: 'bone',
  },
  {
    id: 'physiology',
    phase: 'phase-1',
    name: 'Physiology',
    hours: '380 hours',
    exam: '1st Professional',
    desc: 'Cardiovascular, respiratory, renal, endocrine and neurophysiology with hematology practicals.',
    modules: ['Cardiovascular & respiratory physiology', 'Renal, fluid and acid-base physiology', 'Endocrine and neurophysiology', 'Hematology & clinical physiology practicals'],
    books: ['Guyton & Hall Textbook of Medical Physiology', 'Ganong’s Review of Medical Physiology', 'Practical Physiology manuals'],
    icon: 'pulse',
  },
  {
    id: 'biochemistry',
    phase: 'phase-1',
    name: 'Biochemistry',
    hours: '320 hours',
    exam: '1st Professional',
    desc: 'Cellular metabolism, acid-base balance, molecular genetics and clinical diagnostics laboratory.',
    modules: ['Enzymes, vitamins and cellular metabolism', 'Molecular biology & genetics', 'Clinical biochemistry & diagnostics', 'Metabolic pathways and integration'],
    books: ['Harper’s Illustrated Biochemistry', 'Lippincott’s Illustrated Reviews: Biochemistry', 'Practical Biochemistry manual'],
    icon: 'flask',
  },
  {
    id: 'pharmacology',
    phase: 'phase-2',
    name: 'Pharmacology & Therapeutics',
    hours: '200 hours',
    exam: '2nd Professional',
    desc: 'Pharmacokinetics, rational prescribing, antimicrobial stewardship and clinical drug trials.',
    modules: ['General pharmacology & pharmacokinetics', 'Systemic pharmacology', 'Antimicrobial stewardship', 'Rational prescribing & pharmacovigilance'],
    books: ['Katzung’s Basic & Clinical Pharmacology', 'Goodman & Gilman’s Manual of Pharmacology', 'BMDC National Formulary'],
    icon: 'pill',
  },
  {
    id: 'forensic',
    phase: 'phase-2',
    name: 'Forensic Medicine & Toxicology',
    hours: '190 hours',
    exam: '2nd Professional',
    desc: 'Medical jurisprudence, the BMDC code of ethics, post-mortem procedures and clinical toxicology.',
    modules: ['Medical jurisprudence & ethics', 'Medico-legal procedures', 'Clinical toxicology', 'Courtroom reporting & certificate writing'],
    books: ['Reddy’s Essentials of Forensic Medicine & Toxicology', 'The Essentials of Forensic Medicine and Toxicology', 'BMDC Code of Medical Ethics'],
    icon: 'scale',
  },
  {
    id: 'pathology',
    phase: 'phase-3',
    name: 'Pathology',
    hours: '240 hours',
    exam: '3rd Professional',
    desc: 'General and systemic pathology, histopathology slide atlas and clinical hematology.',
    modules: ['Cell injury, inflammation & repair', 'Systemic pathology', 'Histopathology & slide reading', 'Clinical hematology and transfusion medicine'],
    books: ['Robbins & Cotran Pathologic Basis of Disease', 'Robbins Basic Pathology', 'Practical Pathology manual'],
    icon: 'microscope',
  },
  {
    id: 'microbiology',
    phase: 'phase-3',
    name: 'Microbiology',
    hours: '190 hours',
    exam: '3rd Professional',
    desc: 'Bacteriology, virology, immunology, parasitology and hospital infection control.',
    modules: ['Bacteriology & culture techniques', 'Virology, mycology and parasitology', 'Immunology & serology', 'Infection prevention and antimicrobial stewardship'],
    books: ['Jawetz Medical Microbiology', 'Ananthanarayan & Paniker’s Textbook of Microbiology', 'Practical Microbiology manual'],
    icon: 'shield',
  },
  {
    id: 'community',
    phase: 'phase-3',
    name: 'Community Medicine',
    hours: '285 hours',
    exam: '3rd Professional',
    desc: 'Epidemiology, biostatistics, rural field training and preventive medicine.',
    modules: ['Epidemiology & biostatistics', 'Rural field site training (RFST)', 'Maternal & child health', 'Environmental & occupational health'],
    books: ['Park’s Textbook of Preventive & Social Medicine', 'Epidemiology by Gordis', 'Biostatistics for public health'],
    icon: 'globe',
  },
  {
    id: 'medicine',
    phase: 'phase-4',
    name: 'Medicine & Allied',
    hours: 'Clinical rotations',
    exam: 'Final Professional',
    desc: 'Internal medicine, paediatrics, psychiatry, dermatology and emergency clinical clerking.',
    modules: ['Internal medicine ward rotations', 'Paediatrics & neonatology exposure', 'Psychiatry & dermatology clinics', 'Emergency and ICU clerking'],
    books: ['Davidson’s Principles & Practice of Medicine', 'Harrison’s Principles of Internal Medicine', 'Nelson Textbook of Pediatrics'],
    icon: 'stethoscope',
  },
  {
    id: 'surgery',
    phase: 'phase-4',
    name: 'Surgery & Allied',
    hours: 'Clinical rotations',
    exam: 'Final Professional',
    desc: 'General surgery, orthopaedics, ophthalmology, ENT, anaesthesia and clinical skills.',
    modules: ['General surgery ward & OT', 'Orthopaedic surgery & trauma', 'Ophthalmology and ENT clinics', 'Anaesthesia and perioperative care'],
    books: ['Bailey & Love’s Short Practice of Surgery', 'Short Practice of Surgery clinical guide', 'Clinical Surgery made simple'],
    icon: 'scalpel',
  },
  {
    id: 'gynae',
    phase: 'phase-4',
    name: 'Gynae & Obstetrics',
    hours: 'Clinical rotations',
    exam: 'Final Professional',
    desc: 'Antenatal care, labour ward management, gynaecological surgery and neonatology.',
    modules: ['Antenatal & postnatal care', 'Labour ward management', 'Gynaecological surgery', 'Neonatology & family planning'],
    books: ['Williams Obstetrics', 'Dutta’s Textbook of Obstetrics', 'Jeffcoate’s Principles of Gynaecology'],
    icon: 'heart',
  },
];

export interface Paper {
  id: string;
  title: string;
  prof: string;
  profLabel: string;
  session: string;
  format: string;
  questions: string[];
  topics: string[];
}

export const papers: Paper[] = [
  {
    id: 'anat-2026',
    title: '1st Professional MBBS — Anatomy Paper I & II',
    prof: '1st-prof',
    profLabel: '1st Prof',
    session: 'May 2026',
    format: 'SAQ & MCQ',
    questions: [
      'Describe the boundaries and contents of the femoral triangle. Outline the clinical significance of its floor and roof.',
      'Trace the course of the facial nerve through the parotid gland. Explain the anatomical basis of Bell’s palsy.',
      'With a labelled diagram, describe the histology of the thyroid gland and correlate it with thyroid hormone synthesis.',
      'Short notes: (a) Inguinal canal (b) Portal venous system (c) Synovial joint classification.',
    ],
    topics: ['Gross anatomy', 'Neuroanatomy', 'Histology'],
  },
  {
    id: 'physio-2025',
    title: '1st Professional MBBS — Physiology & Biochemistry',
    prof: '1st-prof',
    profLabel: '1st Prof',
    session: 'Nov 2025',
    format: 'SAQ & OSPE',
    questions: [
      'Explain the cardiac cycle with reference to pressure-volume changes in the left ventricle.',
      'Describe the mechanism of urine concentration in the loop of Henle and the role of ADH.',
      'Outline the regulation of blood glucose in the fed and fasting states.',
      'OSPE station: interpret the given spirometry tracing and list two obstructive and two restrictive features.',
    ],
    topics: ['Cardiovascular', 'Renal', 'Metabolism'],
  },
  {
    id: 'pharm-2026',
    title: '2nd Professional MBBS — Pharmacology & Forensic Medicine',
    prof: '2nd-prof',
    profLabel: '2nd Prof',
    session: 'May 2026',
    format: 'Written & Viva',
    questions: [
      'Classify antihypertensive drugs. Discuss the mechanism, adverse effects and contraindications of ACE inhibitors.',
      'Describe the principles of rational antimicrobial prescribing and the role of antimicrobial stewardship.',
      'Define consent. Discuss the types of consent and the medico-legal importance of documentation.',
      'Short notes: (a) Organophosphate poisoning (b) Bioavailability (c) Dying declaration.',
    ],
    topics: ['Therapeutics', 'Toxicology', 'Medical ethics'],
  },
  {
    id: 'final-2026',
    title: 'Final Professional MBBS — Medicine, Surgery & Gynae-Obs',
    prof: 'final-prof',
    profLabel: 'Final Prof',
    session: 'May 2026',
    format: 'OSCE & Long Case',
    questions: [
      'Long case: A 52-year-old man presents with progressive exertional dyspnoea and bilateral ankle swelling. Approach the diagnosis and initial management.',
      'OSCE station: Counsel a woman with newly diagnosed gestational diabetes on diet, monitoring and follow-up.',
      'Short case: Examine the abdomen of a patient with a suspected incisional hernia and present your findings.',
      'Data interpretation: ABG showing pH 7.28, PaCO₂ 30 mmHg, HCO₃⁻ 14 mmol/L. Interpret and outline management priorities.',
    ],
    topics: ['Long case', 'OSCE', 'Clinical reasoning'],
  },
  {
    id: 'anat-2025',
    title: '1st Professional MBBS — Anatomy Paper I',
    prof: '1st-prof',
    profLabel: '1st Prof',
    session: 'May 2025',
    format: 'SAQ & MCQ',
    questions: [
      'Describe the origin, course and branches of the median nerve. Explain the signs of median nerve injury at the wrist.',
      'Discuss the development of the interatrial septum and the anatomical basis of atrial septal defects.',
      'Write short notes on: (a) Rotator cuff (b) Lymphatic drainage of the breast.',
    ],
    topics: ['Upper limb', 'Embryology', 'Regional anatomy'],
  },
  {
    id: 'micro-path-2024',
    title: '2nd Professional MBBS — Microbiology & Pathology',
    prof: '2nd-prof',
    profLabel: '2nd Prof',
    session: 'Nov 2024',
    format: 'Written & Practical',
    questions: [
      'Classify hypersensitivity reactions. Describe the pathogenesis of type I hypersensitivity with an example.',
      'Describe the laboratory diagnosis of pulmonary tuberculosis, including smear, culture and molecular methods.',
      'Define neoplasia. Discuss the hallmarks of cancer and routes of metastasis.',
      'OSPE: identify the organism on the provided Gram stain and outline its key virulence factors.',
    ],
    topics: ['Immunology', 'Bacteriology', 'Neoplasia'],
  },
  {
    id: 'med-2025',
    title: 'Final Professional MBBS — Medicine & Allied',
    prof: 'final-prof',
    profLabel: 'Final Prof',
    session: 'Nov 2025',
    format: 'Written & Clinical',
    questions: [
      'A 24-year-old woman presents with fever, malar rash and joint pain. Outline your differential diagnosis and investigations.',
      'Discuss the management of acute severe asthma in the emergency department.',
      'Describe the approach to a child with recurrent wheeze and identify red flags for urgent referral.',
      'Short notes: (a) Stroke thrombolysis window (b) Febrile neutropenia (c) Psychosomatic presentation.',
    ],
    topics: ['Internal medicine', 'Paediatrics', 'Emergency'],
  },
  {
    id: 'biochem-2019',
    title: '1st Professional MBBS — Biochemistry (archive set)',
    prof: '1st-prof',
    profLabel: '1st Prof',
    session: '2019 archive',
    format: 'SAQ & OSPE',
    questions: [
      'Describe the glycolysis pathway with its regulatory enzymes and energy yield.',
      'Explain the biochemical basis of phenylketonuria and its dietary management.',
      'Interpret the given liver function test report and suggest the likely pattern of injury.',
    ],
    topics: ['Metabolism', 'Inborn errors', 'Clinical enzymology'],
  },
];

export interface LibraryResource {
  id: string;
  title: string;
  type: string;
  audience: string;
  desc: string;
  inside: string[];
  access: string;
}

export const libraryResources: LibraryResource[] = [
  {
    id: 'anatomy-media',
    title: 'Anatomy dissection media series',
    type: 'Video',
    audience: 'Phase I',
    desc: 'Stepwise demonstrations of regional dissection with narration and revision checkpoints.',
    inside: ['Region-by-region dissection demonstrations', 'Labelled revision stills for self-testing', 'Correlation with Snell’s Clinical Anatomy chapters'],
    access: 'Streamed in the campus digital commons; preview clips are available in the Media section.',
  },
  {
    id: 'histology-atlas',
    title: 'Histology virtual slide atlas',
    type: 'Atlas',
    audience: 'Phase I & III',
    desc: 'A curated virtual slide collection covering core tissues and systemic histopathology.',
    inside: ['Normal histology of major organs', 'Systemic pathology slide sets', 'Guided reporting templates'],
    access: 'Available on laboratory workstations and through the Phase I/III practical coordinators.',
  },
  {
    id: 'ward-manual',
    title: 'Clinical skills & ward manual',
    type: 'Manual',
    audience: 'Phase III & IV',
    desc: 'A practical pocket guide to history taking, physical examination and ward procedures.',
    inside: ['Structured clerking formats', 'OSCE station checklists', 'Common ward procedures and safety notes'],
    access: 'Distributed to clinical-phase students; a summary is included in the Phase IV orientation.',
  },
  {
    id: 'community-guide',
    title: 'Community medicine field guide',
    type: 'Guide',
    audience: 'Phase III',
    desc: 'Fieldwork handbook for rural field site training, family visits and health education sessions.',
    inside: ['RFST rotation checklist', 'Epidemiology data collection templates', 'Health education planning sheet'],
    access: 'Issued by the Department of Community Medicine before field rotations.',
  },
  {
    id: 'question-archive',
    title: 'BUP revision archive',
    type: 'Archive',
    audience: 'All phases',
    desc: 'Curated revision prompts modelled on BUP professional examination formats.',
    inside: ['SAQ, OSPE and OSCE style prompts', 'Phase-wise revision planning sheet', 'Self-assessment marking notes'],
    access: 'Browse the question bank tab on this page.',
  },
  {
    id: 'jamcj-guidelines',
    title: 'JAMCJ author guidelines',
    type: 'Journal',
    audience: 'Faculty & students',
    desc: 'Scope, manuscript structure and submission checklist for the college journal.',
    inside: ['Manuscript categories and word limits', 'Ethics approval and consent checklist', 'Reference and figure style summary'],
    access: 'Read the summary in the JAMCJ tab and contact the editorial desk for submissions.',
  },
];

export const journals = [
  {
    id: 'jamcj-clinical',
    tag: 'Clinical research',
    title: 'Clinical research & case series',
    desc: 'Bedside observations, audit projects and case series from the teaching hospital.',
    focus: ['Internal medicine & allied specialties', 'Surgical and perioperative care', 'Maternal and newborn health'],
  },
  {
    id: 'jamcj-education',
    tag: 'Medical education',
    title: 'Medical education & assessment',
    desc: 'Curriculum innovation, OSCE design and feedback practices from the Medical Education Unit.',
    focus: ['Outcome-based curriculum', 'Assessment and item writing', 'Student mentoring and wellbeing'],
  },
  {
    id: 'jamcj-community',
    tag: 'Community & AMR',
    title: 'Community health & antimicrobial stewardship',
    desc: 'Field epidemiology, infection prevention and antimicrobial stewardship initiatives.',
    focus: ['Antimicrobial resistance surveillance', 'Rural field training insights', 'Public health communication'],
  },
];

export interface Department {
  id: string;
  name: string;
  group: string;
  icon: string;
  tagline: string;
  desc: string;
  services: string[];
  learning: string[];
  beds?: string;
}

export const departments: Department[] = [
  {
    id: 'anatomy',
    name: 'Anatomy',
    group: 'Pre-Clinical',
    icon: 'bone',
    tagline: 'Dissection hall & museum',
    desc: 'Gross anatomy, histology, embryology and neuroanatomy taught through cadaveric dissection and digital resources.',
    services: ['Cadaveric dissection hall', 'Anatomy museum', 'Histology & slide laboratory'],
    learning: ['Phase I dissection rotations', 'Slide-based practical examinations', 'Peer-led anatomy demonstrations'],
  },
  {
    id: 'physiology',
    name: 'Physiology',
    group: 'Pre-Clinical',
    icon: 'pulse',
    tagline: 'Hematology & clinical lab',
    desc: 'Organ-system function taught alongside practical laboratories in hematology and clinical physiology.',
    services: ['Hematology laboratory', 'Clinical physiology practicals', 'Cardiopulmonary demonstration lab'],
    learning: ['OSPE-style practical stations', 'Interpretation of tracings and reports', 'Small-group lab tutorials'],
  },
  {
    id: 'biochemistry',
    name: 'Biochemistry',
    group: 'Pre-Clinical',
    icon: 'flask',
    tagline: 'Molecular & metabolic lab',
    desc: 'Cellular metabolism, molecular genetics and clinical diagnostic biochemistry with a practical laboratory programme.',
    services: ['Metabolic & molecular lab', 'Clinical biochemistry bench', 'Tutorial rooms'],
    learning: ['Clinical report interpretation', 'Metabolic pathway case discussions', 'Laboratory safety and technique'],
  },
  {
    id: 'pathology',
    name: 'Pathology',
    group: 'Para-Clinical',
    icon: 'microscope',
    tagline: 'Histopathology & AMR unit',
    desc: 'General and systemic pathology with a histopathology slide atlas, clinical hematology and diagnostic exposure.',
    services: ['Histopathology laboratory', 'Slide archive & atlas', 'Clinical hematology bench'],
    learning: ['Slide reading sessions', 'Clinicopathological conferences', 'Reporting and specimen handling'],
  },
  {
    id: 'microbiology',
    name: 'Microbiology',
    group: 'Para-Clinical',
    icon: 'shield',
    tagline: 'Diagnostics & infection control',
    desc: 'Bacteriology, virology, immunology and parasitology with a focus on hospital infection prevention.',
    services: ['Culture & sensitivity laboratory', 'Serology bench', 'Infection prevention unit'],
    learning: ['Antimicrobial stewardship rounds', 'Diagnostic algorithm workshops', 'Outbreak investigation exercises'],
  },
  {
    id: 'pharmacology',
    name: 'Pharmacology',
    group: 'Para-Clinical',
    icon: 'pill',
    tagline: 'Therapeutics & toxicology',
    desc: 'Rational prescribing, pharmacokinetics, pharmacovigilance and therapeutic drug monitoring concepts.',
    services: ['Therapeutics tutorial rooms', 'Prescription audit exercises', 'Drug information corner'],
    learning: ['Prescription writing stations', 'Adverse drug reaction reporting', 'Antimicrobial stewardship projects'],
  },
  {
    id: 'forensic',
    name: 'Forensic Medicine',
    group: 'Para-Clinical',
    icon: 'scale',
    tagline: 'Medico-legal training',
    desc: 'Medical jurisprudence, ethics, clinical toxicology and medico-legal documentation.',
    services: ['Medico-legal teaching lab', 'Toxicology demonstration sets', 'Moot court sessions'],
    learning: ['Certificate writing practice', 'Medico-legal case discussions', 'Expert testimony role-play'],
  },
  {
    id: 'community',
    name: 'Community Medicine',
    group: 'Community',
    icon: 'globe',
    tagline: 'Public health & fieldwork',
    desc: 'Epidemiology, biostatistics, health promotion and rural field site training for preventive practice.',
    services: ['Rural field training site', 'Epidemiology & biostatistics desk', 'Health education unit'],
    learning: ['Household health surveys', 'Outbreak investigation simulation', 'Community health education projects'],
  },
  {
    id: 'medicine',
    name: 'Medicine & Allied',
    group: 'Clinical',
    icon: 'stethoscope',
    tagline: 'ICU, CCU & internal medicine',
    desc: 'Inpatient wards, ICU and CCU, outpatient clinics and allied specialties including paediatrics, psychiatry and dermatology.',
    services: ['180-bedded allied clinical beds', 'ICU & CCU', 'Outpatient clinics', 'Paediatrics, psychiatry & dermatology'],
    learning: ['Ward-based case clerking', 'Emergency and ICU rotations', 'Long-case and short-case practice'],
    beds: '180 beds',
  },
  {
    id: 'surgery',
    name: 'Surgery & Allied',
    group: 'Clinical',
    icon: 'scalpel',
    tagline: 'Modular OT, ortho & ENT',
    desc: 'General and orthopaedic surgery, ophthalmology, ENT and anaesthesia with modular operating theatres.',
    services: ['180-bedded allied surgical beds', 'Modular operating theatres', 'Orthopaedic & trauma unit', 'Ophthalmology & ENT clinics'],
    learning: ['Operation theatre exposure', 'Minor procedure skills', 'Surgical case presentation'],
    beds: '180 beds',
  },
  {
    id: 'gynae',
    name: 'Gynae & Obstetrics',
    group: 'Clinical',
    icon: 'heart',
    tagline: 'Labor suite & NICU',
    desc: 'Antenatal care, labor ward management, gynaecological surgery and newborn care in a dedicated 140-bedded unit.',
    services: ['140-bedded obstetrics & gynae beds', 'Labor suite', 'Neonatal intensive care unit (NICU)', 'Antenatal & postnatal clinics'],
    learning: ['Labor ward rotations', 'Antenatal clinic clerking', 'Newborn examination and resuscitation drills'],
    beds: '140 beds',
  },
];

export const leaders = [
  {
    id: 'leader-chairman',
    name: 'Maj Gen Abu Hena Mohammad Razi Hasan',
    role: 'Chairman',
    sub: 'GOC, 55 Inf Div & Area Commander, Jashore Area',
    creds: 'SUP, SPP, ndc, psc',
    image: 'chairman',
    quote: 'Army Medical College Jashore stands committed to nurturing compassionate, disciplined physicians who uphold the highest standards of medical ethics, clinical excellence and service to humanity.',
    message: [
      'Army Medical College Jashore was established to serve a clear purpose: educating doctors who combine clinical competence with integrity, discipline and compassion. Every academic and campus decision starts from that commitment.',
      'The college is owned by the Army Welfare Trust of Bangladesh Army and operates inside Jashore Cantonment under the supervision of Area Headquarters Jashore. This environment gives students a secure, structured setting for rigorous study and professional formation.',
      'As the teaching hospital expands and academic systems mature, our focus remains on the patient at the bedside and the student at the bedside — service to society and excellence in learning move together.',
    ],
  },
  {
    id: 'leader-ceo',
    name: 'Brig Gen Salahuddin Ahmed',
    role: 'Chief Executive Officer',
    sub: 'Army Medical College Jashore',
    creds: 'ndc, afwc, psc, MPhil (Retd)',
    image: 'ceo',
    quote: 'With continuous expansion of our digital laboratories, residential hostels and the 500-bedded teaching hospital, AMCJ provides an exemplary, secure campus environment for national and international cadets.',
    message: [
      'The campus at Jashore Cantonment brings together academic blocks, digital laboratories, a central library, two residential hostels and the 500-bedded teaching hospital on a dedicated 10.5-acre parcel.',
      'We continue to invest in contemporary learning spaces — from histology and clinical skill laboratories to quiet reading halls — so that students and faculty have the infrastructure their work deserves.',
      'For international applicants and families, our Foreign Student Desk offers a single point of contact for preliminary guidance on eligibility, documentation and campus life.',
    ],
  },
  {
    id: 'leader-principal',
    name: 'Brig Gen Md Asaduzzaman',
    role: 'Principal',
    sub: 'Army Medical College Jashore',
    creds: 'M Phil, MPH, DTM&H',
    image: 'principal',
    quote: 'Our faculty works closely with BUP and BMDC guidelines to ensure research integrity, bedside clinical competence and strong professional examination outcomes for every MBBS student.',
    message: [
      'The MBBS programme at AMCJ follows the BMDC curriculum and BUP assessment regulations across four phases, combining structured teaching with early clinical exposure in the teaching hospital.',
      'Our Medical Education Unit supports faculty development, question quality and OSCE practices, while the Institutional Ethical Review Board safeguards research integrity for faculty and student projects.',
      'Students are encouraged to use the academic handbook, question bank and e-library resources on this portal to plan their phase-wise learning and to seek guidance from their phase coordinators whenever needed.',
    ],
  },
];

export interface NewsEvent {
  id: string;
  title: string;
  date: string;
  dateLabel: string;
  category: string;
  image: string;
  excerpt: string;
  body: string[];
}

export const events: NewsEvent[] = [
  {
    id: 'amr-2026',
    title: 'World AMR Awareness Week 2026',
    date: '2026-11-19',
    dateLabel: '19 Nov 2026',
    category: 'Events',
    image: 'news-amr',
    excerpt: 'Rally and scientific seminar on antimicrobial stewardship hosted at the AMCJ auditorium.',
    body: [
      'Army Medical College Jashore observed World AMR Awareness Week 2026 with a campus rally and a scientific seminar focused on antimicrobial stewardship.',
      'Faculty members and students discussed rational antibiotic use, infection prevention practices and the role of future prescribers in slowing antimicrobial resistance.',
      'The programme connected the formal curriculum in pharmacology, microbiology and community medicine with ward-level stewardship practices in the teaching hospital.',
    ],
  },
  {
    id: 'internship-amcj-6',
    title: 'Internship Certificate Award: AMCJ-6',
    date: '2026-10-19',
    dateLabel: '19 Oct 2026',
    category: 'Ceremony',
    image: 'students',
    excerpt: 'Graduating doctors of the sixth batch recognised at Jashore Cantonment after their rotatory internship.',
    body: [
      'The sixth MBBS batch, AMCJ-6, was recognised at an internship certificate award ceremony held at Jashore Cantonment.',
      'The ceremony marked the completion of the one-year clinical rotatory internship across medicine, surgery, gynaecology and obstetrics, paediatrics and allied specialties.',
      'Faculty and administration wished the graduating doctors success as they move into careers in the armed forces medical services, government health services, postgraduate training and international practice.',
    ],
  },
  {
    id: 'coas-visit',
    title: 'Chief of Army Staff visits AMCJ',
    date: '2025-11-10',
    dateLabel: '10 Nov 2025',
    category: 'Campus News',
    image: 'news-coas',
    excerpt: 'Inspection of academic facilities, digital labs and progress on the 500-bedded hospital complex.',
    body: [
      'The Chief of Army Staff visited Army Medical College Jashore to inspect academic facilities, digital laboratories and the progress of the 500-bedded hospital complex.',
      'The visit included a briefing on the college’s academic programme, faculty development and the role of the teaching hospital in clinical training.',
      'The foundation stone of the hospital was inaugurated by the Chief of Army Staff, marking a major step in expanding bedside clinical training at AMCJ.',
    ],
  },
  {
    id: 'hospital-in-focus',
    title: '500-bedded hospital complex in focus',
    date: '2026-06-01',
    dateLabel: '2026',
    category: 'Campus News',
    image: 'news-hospital',
    excerpt: 'A look at the teaching hospital complex that anchors clinical training at AMCJ.',
    body: [
      'The 500-bedded Army Medical College Hospital Jashore is central to clinical training, providing inpatient wards, ICU and CCU, modular operating theatres, a labour suite and outpatient services.',
      'Clinical departments are planned across medicine and allied specialties (180 beds), surgery and allied specialties (180 beds) and gynaecology and obstetrics (140 beds).',
      'Whenever the hospital complex is fully operational, students will benefit from expanded bedside exposure alongside the existing clinical rotations.',
    ],
  },
  {
    id: 'foundation-stone',
    title: 'Foundation stone of the teaching hospital',
    date: '2024-06-01',
    dateLabel: 'Archive',
    category: 'Ceremony',
    image: 'news-foundation',
    excerpt: 'Remembering the ceremony that launched the 500-bedded teaching hospital project.',
    body: [
      'The foundation stone of the 500-bedded Army Medical College Hospital Jashore was inaugurated by the Chief of Army Staff.',
      'The project reflects the long-term commitment of Army Welfare Trust and Bangladesh Army to strengthen medical education and tertiary care in south-western Bangladesh.',
      'The hospital’s growth directly supports AMCJ’s model of early bedside exposure and supervised clinical clerkships.',
    ],
  },
  {
    id: 'victory-day',
    title: 'National Victory Day observed on campus',
    date: '2025-12-16',
    dateLabel: 'December 2025',
    category: 'Campus News',
    image: 'news-victory',
    excerpt: 'Faculty, students and staff gathered for the Victory Day programme at Jashore Cantonment.',
    body: [
      'Faculty, students and staff observed National Victory Day with a solemn programme at the Jashore Cantonment campus.',
      'The observance reflected the college’s commitment to discipline, service and the values of the Liberation War.',
      'Cultural and academic activities continued through the week, giving students an opportunity to reflect on national history and professional responsibility.',
    ],
  },
];

export const governance = {
  trustees: [
    { name: 'Chief of Army Staff', role: 'Chairman' },
    { name: 'Adjutant General', role: 'Member' },
    { name: 'Military Secretary', role: 'Member' },
    { name: 'Area Commander and GOC, 55 Infantry Division', role: 'Member' },
    { name: 'Vice Chancellor, Bangladesh University of Professionals', role: 'Member' },
    { name: 'Commandant, Armed Forces Medical College', role: 'Member' },
    { name: 'Managing Director, Army Welfare Trust', role: 'Member' },
    { name: 'Director, Medical Directorate', role: 'Member' },
    { name: 'Director, Department of Welfare and Rehabilitation', role: 'Member' },
    { name: 'Director, Education Division, Army Welfare Trust', role: 'Member Secretary' },
  ],
  governing: [
    { name: 'Area Commander and GOC, 55 Infantry Division', role: 'Chairman' },
    { name: 'Staff Commander, Staff HQ Jashore', role: 'Member' },
    { name: 'Commandant, CMH Jashore', role: 'Member' },
    { name: 'Colonel Administration, Area HQ Jashore', role: 'Member' },
    { name: 'Dean, Medical Studies, BUP', role: 'Member' },
    { name: 'Representative, Department of Welfare and Rehabilitation', role: 'Member' },
    { name: 'Representative, AWT (Education Division)', role: 'Member' },
    { name: 'Representative, Ministry of Health and Family Welfare', role: 'Member' },
    { name: 'Representative, Directorate of Health Education', role: 'Member' },
    { name: 'Principal, Jashore Medical College', role: 'Member' },
    { name: 'Principal, Army Medical College Jashore', role: 'Member' },
    { name: 'Teachers’ Representative, Army Medical College Jashore', role: 'Member' },
    { name: 'Chief Executive Officer, Army Medical College Jashore', role: 'Member Secretary' },
  ],
  council: [
    { name: 'Principal, Army Medical College Jashore', role: 'Chairman' },
    { name: 'Phase Coordinators (all phases)', role: 'Member' },
    { name: 'Head of Department, Anatomy', role: 'Member' },
    { name: 'Head of Department, Physiology', role: 'Member' },
    { name: 'Head of Department, Biochemistry', role: 'Member' },
    { name: 'Head of Department, Pharmacology', role: 'Member' },
    { name: 'Head of Department, Forensic Medicine', role: 'Member' },
    { name: 'Head of Department, Community Medicine', role: 'Member' },
    { name: 'Head of Department, Pathology', role: 'Member' },
    { name: 'Head of Department, Microbiology', role: 'Member' },
    { name: 'Head of Department, Medicine', role: 'Member' },
    { name: 'Head of Department, Surgery', role: 'Member' },
    { name: 'Head of Department, Gynaecology and Obstetrics', role: 'Member' },
    { name: 'Commandant / Deputy Commandant / Director, Teaching Hospital', role: 'Member' },
    { name: 'Deputy Director (Admin & Support)', role: 'Member' },
    { name: 'Vice Principal', role: 'Member Secretary' },
  ],
  offices: [
    { name: 'Principal’s Office', role: 'Academic leadership & institutional coordination' },
    { name: 'Academic & Examination Cell', role: 'Phase coordination, assessment and transcripts' },
    { name: 'Admissions & Foreign Student Desk', role: 'DGME admission guidance and international inquiries' },
    { name: 'Finance & Accounts', role: 'Fees, accounts and financial administration' },
    { name: 'Library & Digital Commons', role: 'Central library, e-library and question bank access' },
    { name: 'Hostel & Student Welfare', role: 'Residential administration and student support' },
    { name: 'Hospital Administration', role: 'Clinical services and teaching hospital coordination' },
    { name: 'IT & Media Cell', role: 'Campus network, website and media archive' },
  ],
};

export const admissionChecklist = [
  'SSC / equivalent transcript and certificate',
  'HSC / equivalent transcript and certificate',
  'DGME admit card and admit/merit documents',
  'Medical fitness certificate from an authorised physician',
  'Six recent passport-size photographs',
  'National ID / birth registration certificate',
  'Admission fee receipt as instructed by the admission office',
  'Migration / character certificate (if applicable)',
];

export const firstYearBooks = [
  { subject: 'Anatomy', book: 'Snell’s Clinical Anatomy', note: 'Pair with an atlas and the dissection manual.' },
  { subject: 'Physiology', book: 'Guyton & Hall Textbook of Medical Physiology', note: 'Use with the practical physiology guide.' },
  { subject: 'Biochemistry', book: 'Harper’s Illustrated Biochemistry', note: 'Supplement with Lippincott’s Illustrated Reviews.' },
  { subject: 'Histology', book: 'Wheater’s Functional Histology', note: 'Useful for slide-based practicals.' },
  { subject: 'Curriculum', book: 'BMDC MBBS Curriculum 2026–2031', note: 'Learning outcomes and assessment blueprint.' },
];

export const studentEssentials = [
  { name: 'White lab coat', note: 'Required for labs, dissection and clinical areas' },
  { name: 'Dissection kit', note: 'Standard instruments for Phase I practicals' },
  { name: 'Stethoscope', note: 'For clinical skills and ward rotations' },
  { name: 'Hostel bedding', note: 'For residents of the campus hostels' },
  { name: 'Student ID & lanyard', note: 'Campus access and library borrowing' },
  { name: 'Notebooks & stationery', note: 'For practical records and tutorials' },
];

export const galleries = [
  { id: 'g-campus', image: 'campus', title: 'AMCJ campus, Jashore Cantonment', category: 'Campus', caption: 'The academic block and campus green at Jashore Cantonment.' },
  { id: 'g-hospital', image: 'hospital-campus', title: 'Teaching hospital complex', category: 'Hospital', caption: 'The 500-bedded Army Medical College Hospital Jashore.' },
  { id: 'g-lab', image: 'anatomy-lab', title: 'Digital anatomy lab', category: 'Labs', caption: 'Digital dissection tables and small-group anatomy learning.' },
  { id: 'g-classroom', image: 'classroom', title: 'Lecture gallery', category: 'Campus', caption: 'Students in a large-group teaching session.' },
  { id: 'g-skills', image: 'skills-lab', title: 'Clinical skills lab', category: 'Labs', caption: 'Simulation and clinical skills practice before ward rotations.' },
  { id: 'g-auditorium', image: 'auditorium', title: 'Seminar & auditorium', category: 'Campus', caption: 'The 450-seat auditorium hosting academic sessions.' },
  { id: 'g-amr', image: 'news-amr', title: 'World AMR Awareness Week 2026', category: 'Events', caption: 'Students, faculty and clinicians at the AMR awareness rally.' },
  { id: 'g-students', image: 'students', title: 'MBBS students on campus', category: 'Student Life', caption: 'Students at a campus gathering.' },
  { id: 'g-community', image: 'community', title: 'Community outreach', category: 'Events', caption: 'Community health awareness programme.' },
  { id: 'g-cultural', image: 'cultural', title: 'Cultural programme', category: 'Student Life', caption: 'Performance at a campus cultural evening.' },
  { id: 'g-foundation', image: 'foundation', title: 'Foundation ceremony', category: 'Events', caption: 'Foundation stone ceremony of the teaching hospital.' },
  { id: 'g-coas', image: 'news-coas', title: 'Chief of Army Staff visit', category: 'Events', caption: 'Inspection of academic facilities and hospital progress.' },
  { id: 'g-seminar', image: 'seminar', title: 'Seminar session', category: 'Campus', caption: 'Guest lecture and scientific discussion.' },
  { id: 'g-victory', image: 'news-victory', title: 'Victory Day observance', category: 'Student Life', caption: 'Faculty, students and staff at the Victory Day programme.' },
];

export const videos = [
  {
    id: 'campus-reel',
    title: 'Campus aerial tour',
    tag: 'Campus reel',
    duration: '0:11',
    poster: 'campus',
    src: '/media/amcj-campus-reel.mp4',
    desc: 'A short look at the AMCJ campus and teaching hospital in Jashore Cantonment.',
  },
  {
    id: 'anatomy-lab',
    title: 'Inside the anatomy lab',
    tag: 'Labs',
    duration: '0:11',
    poster: 'anatomy-lab',
    src: '/media/amcj-anatomy-lab.mp4',
    desc: 'Digital dissection tables and small-group practical learning in the pre-clinical phase.',
  },
  {
    id: 'amr-seminar',
    title: 'AMR Awareness Week',
    tag: 'Seminar',
    duration: '0:11',
    poster: 'news-amr',
    src: '/media/amcj-amr-seminar.mp4',
    desc: 'Highlights from the antimicrobial stewardship rally and seminar.',
  },
];

export const careers = [
  {
    id: 'assistant-professor',
    title: 'Assistant Professor — Pharmacology & Pathology',
    dept: 'Faculty of Medicine',
    type: 'Full-time faculty',
    location: 'AMCJ Academic Block',
    status: 'Open',
    qualification: 'Postgraduate qualification (MD/MS/M.Phil or equivalent) in Pharmacology or Pathology, with valid BMDC registration.',
    responsibilities: [
      'Deliver structured small-group and lecture teaching across the relevant phase.',
      'Coordinate practicals, item writing and internal assessment.',
      'Supervise student research and contribute to departmental academic activities.',
    ],
    circular: 'recruitment-2026',
  },
  {
    id: 'lecturer',
    title: 'Lecturer — Anatomy, Physiology & Biochemistry',
    dept: 'Pre-clinical departments',
    type: 'Full-time faculty',
    location: 'AMCJ Academic Block',
    status: 'Open',
    qualification: 'MBBS with relevant postgraduate training or teaching experience as specified in the recruitment circular; valid BMDC registration.',
    responsibilities: [
      'Conduct dissection, physiology and biochemistry practicals.',
      'Support tutorial teaching, student mentoring and exam preparation.',
      'Participate in departmental planning and curriculum review.',
    ],
    circular: 'recruitment-2026',
  },
  {
    id: 'registrar-medical-officer',
    title: 'Registrar / Medical Officer — 500-Bedded Hospital',
    dept: 'Teaching Hospital',
    type: 'Full-time clinical',
    location: 'Army Medical College Hospital Jashore',
    status: 'Open',
    qualification: 'MBBS with valid BMDC registration. Relevant hospital experience is preferred as detailed in the recruitment circular.',
    responsibilities: [
      'Provide ward-based clinical care under departmental supervision.',
      'Support clinical teaching and bedside demonstrations for MBBS students.',
      'Maintain clinical documentation and participate in quality improvement.',
    ],
    circular: 'recruitment-2026',
  },
];

export const legal = {
  privacy: {
    title: 'Privacy policy',
    paragraphs: [
      'This portal is a static demonstration website for Army Medical College Jashore. It does not operate a server, database or analytics tracker, and the forms on this site do not transmit any information to the college or any third party.',
      'Information you type into the contact form, application inquiry or alumni registration form stays in your own browser. Drafts and references are stored using localStorage only so that you can resume where you left off. You can clear them at any time by clearing your browser storage.',
      'Theme preference and bookmark/checklist choices are also stored in localStorage. External links to amcj.edu.bd, Facebook and YouTube are governed by those platforms’ own privacy policies.',
    ],
  },
  terms: {
    title: 'Terms of use',
    paragraphs: [
      'The content on this portal is provided for general information about Army Medical College Jashore. Admission notices, fee schedules, recruitment circulars and academic regulations are subject to change and are governed by the official decisions of AMCJ, DGME, BUP and BMDC.',
      'The question bank and e-library entries are curated revision resources, not official examination papers or a substitute for prescribed textbooks and faculty guidance. Always verify deadlines, eligibility and fees with the college administration before acting on any information shown here.',
      'By using the site you agree not to rely on it as the sole source for any admission, employment or financial decision. Army Medical College Jashore and the portal authors accept no liability for decisions made solely on this demonstration content.',
    ],
  },
  accessibility: {
    title: 'Accessibility',
    paragraphs: [
      'The portal is built to be usable with a keyboard, screen readers and browser zoom. Navigation, filter chips, tabs, accordions, forms and dialogs expose semantic roles and accessible labels, and focus-visible outlines are preserved throughout.',
      'Motion is limited to subtle, GPU-composited transitions. When your device requests reduced motion, marquee notices, reveal effects, counters and ambient background motion are reduced or disabled automatically.',
      'Colour contrast is tuned for both light and dark themes, and text can be resized up to 200% without loss of core content. If you encounter an accessibility barrier, please contact info@amcj.edu.bd and we will work to address it.',
    ],
  },
};

// ---------------------------------------------------------------------------
// 58-entry institutional directory (Home, About and Notices are quick links).
// ---------------------------------------------------------------------------

export interface DirectoryEntry {
  title: string;
  href: string;
  desc: string;
  keywords?: string;
}

export interface DirectoryGroup {
  group: string;
  icon: string;
  entries: DirectoryEntry[];
}

export const directoryQuickLinks: DirectoryEntry[] = [
  { title: 'Home', href: '/', desc: 'Portal home, campus reel and latest updates.' },
  { title: 'About', href: '/about/', desc: 'History, mission, governance and contact.' },
  { title: 'Notices', href: '/notices/', desc: 'Official notice archive and application desk.' },
];

export const directoryGroups: DirectoryGroup[] = [
  {
    group: 'About',
    icon: 'building',
    entries: [
      { title: 'Contact', href: '/about/#contact', desc: 'Reach the AMCJ administration.', keywords: 'phone email address office hours' },
      { title: 'History', href: '/about/#history', desc: 'Established 10 January 2015 under Army Welfare Trust.', keywords: 'founded 2015 awt cantonment' },
      { title: 'Mission Vision', href: '/about/#mission-vision', desc: 'Compassionate physicians and a centre of excellence.', keywords: 'mission vision values' },
      { title: 'At A Glance', href: '/about/#at-a-glance', desc: 'Seats, affiliation, duration, hostels and campus facts.', keywords: 'facts seats 60 affiliation bup bmdc' },
      { title: 'Chairman Message', href: '/hospital/#leader-chairman', desc: 'Message from the Chairman, GOC 55 Infantry Division.', keywords: 'chairman goc leader' },
      { title: 'CEO Message', href: '/hospital/#leader-ceo', desc: 'Message from the Chief Executive Officer.', keywords: 'ceo chief executive leader' },
      { title: 'Principal Message', href: '/hospital/#leader-principal', desc: 'Message from the Principal of AMCJ.', keywords: 'principal leader academic' },
      { title: 'Board Of Trustees', href: '/about/#governance', desc: 'Composition of the Board of Trustees.', keywords: 'trustees governance' },
      { title: 'Governing Body', href: '/about/#governance', desc: 'Members of the Governing Body.', keywords: 'governing body governance' },
      { title: 'Administration', href: '/about/#governance', desc: 'College administration and leadership offices.', keywords: 'administration chairman ceo principal' },
      { title: 'Academic Council', href: '/about/#governance', desc: 'Academic Council composition and members.', keywords: 'academic council governance' },
      { title: 'Officers Staff', href: '/about/#governance', desc: 'Administrative cells and support offices.', keywords: 'officers staff offices' },
      { title: 'Land Information', href: '/about/#infrastructure', desc: '10.5-acre Jashore Cantonment campus parcel.', keywords: 'land campus 10.5 acre' },
      { title: 'Infrastructure', href: '/about/#infrastructure', desc: 'Academic blocks, auditorium, labs and security.', keywords: 'campus infrastructure auditorium labs' },
    ],
  },
  {
    group: 'Academics',
    icon: 'book-open',
    entries: [
      { title: 'Academic Approvals', href: '/student-life/#academics-handbook', desc: 'Ministry, BUP, BMDC and WDOMS/ECFMG recognition.', keywords: 'approval recognition bmdc bup' },
      { title: 'Student Information', href: '/student-life/#academics-handbook', desc: 'Student handbook and academic orientation.', keywords: 'student information handbook' },
      { title: 'Rules Regulations', href: '/student-life/#academics-handbook', desc: 'Attendance, dress code and campus conduct.', keywords: 'rules attendance 85 white coat' },
      { title: 'MBBS At A Glance', href: '/student-life/#academics-handbook', desc: 'Five-year programme structure and phases.', keywords: 'mbbs programme phases' },
      { title: 'MBBS Curriculum', href: '/academics/#curriculum', desc: 'Phase I–IV roadmap and eleven course outlines.', keywords: 'mbbs curriculum syllabus phase' },
      { title: 'Academic Calendar', href: '/student-life/#academics-handbook', desc: 'BUP 2026–2031 academic and examination calendar.', keywords: 'calendar exam roadmap schedule' },
      { title: 'Exam Roadmap', href: '/student-life/#academics-handbook', desc: 'Professional examinations across four phases.', keywords: 'exam professional roadmap' },
      { title: 'Medical Ethics', href: '/student-life/#academics-handbook', desc: 'Bioethics teaching and professional conduct.', keywords: 'ethics medical professionalism' },
      { title: 'Medical Education Unit', href: '/student-life/#academics-handbook', desc: 'Faculty development, OSCE training and assessment.', keywords: 'meu faculty development osce' },
    ],
  },
  {
    group: 'Admission',
    icon: 'door',
    entries: [
      { title: 'Admission', href: '/notices/#admissions', desc: 'MBBS admission overview and merit lists.', keywords: 'admission mbbs merit list' },
      { title: 'Prospectus', href: '/notices/#prospectus', desc: 'Prospectus overview, fee guidance and downloads.', keywords: 'prospectus fees package' },
      { title: 'Apply Online', href: '/notices/#apply', desc: 'Multi-step preliminary eligibility inquiry.', keywords: 'apply online application inquiry foreign desk' },
      { title: 'Admission Results', href: '/student-life/#admission-guide', desc: 'First, second and third merit list notices.', keywords: 'admission results merit list dgme' },
      { title: 'Required Documents', href: '/student-life/#admission-guide', desc: 'Interactive admission document checklist.', keywords: 'required documents checklist transcripts' },
      { title: 'First Year Books', href: '/student-life/#admission-guide', desc: 'Recommended textbooks for Phase I.', keywords: 'first year books snell guyton harper' },
      { title: 'Student Essentials', href: '/student-life/#admission-guide', desc: 'Lab coat, dissection kit, stethoscope and more.', keywords: 'student essentials lab coat dissection kit' },
      { title: 'Admission Help', href: '/student-life/#admission-guide', desc: 'Admission help desk contacts and guidance.', keywords: 'admission help desk contact' },
    ],
  },
  {
    group: 'International',
    icon: 'globe',
    entries: [
      { title: 'Foreign Students', href: '/notices/#admissions', desc: 'DGME foreign student quota and eligibility.', keywords: 'foreign students international dgme' },
      { title: 'Why AMCJ', href: '/student-life/#international-desk', desc: 'Reasons international students choose AMCJ.', keywords: 'why amcj international' },
      { title: 'Global Recognition', href: '/student-life/#international-desk', desc: 'Canadian and ECFMG approval, WDOMS listing.', keywords: 'global recognition eCFMG canadian wdoms usmle plab' },
      { title: 'Apply Directly', href: '/student-life/#international-desk', desc: 'Apply through DGME equivalence.', keywords: 'apply directly dgme' },
      { title: 'Apply Via AMCJ', href: '/student-life/#international-desk', desc: 'Apply via the AMCJ Foreign Student Desk.', keywords: 'apply via amcj foreign student desk' },
      { title: 'Foreign Fees', href: '/student-life/#international-desk', desc: 'Indicative tuition and hostel package.', keywords: 'foreign fees tuition hostel usd 42000' },
      { title: 'International Contact', href: '/student-life/#international-desk', desc: 'Email the international desk.', keywords: 'international contact email' },
    ],
  },
  {
    group: 'Research',
    icon: 'microscope',
    entries: [
      { title: 'Research', href: '/student-life/#research', desc: 'Research areas and student/faculty projects.', keywords: 'research projects' },
      { title: 'Publications', href: '/student-life/#research', desc: 'Publication support and JAMCJ contributions.', keywords: 'publications journals' },
      { title: 'IERB', href: '/student-life/#research', desc: 'Institutional Ethical Review Board clearance.', keywords: 'ierb ethics review board' },
      { title: 'Journal (JAMCJ)', href: '/publications/#jamcj', desc: 'JAMCJ focus areas, manuscript categories and author guidelines.', keywords: 'journal jamcj author guidelines manuscript research' },
      { title: 'College Magazine', href: '/publications/#magazine', desc: 'Annual literary, cultural and clinical chronicle.', keywords: 'college magazine annual literary cultural photography' },
      { title: 'Publications & Editorial Desk', href: '/publications/', desc: 'Dedicated journal and magazine page with submission steps and contributor guides.', keywords: 'publications journal magazine editorial desk submit guidelines' },
    ],
  },
  {
    group: 'Campus Life',
    icon: 'heart',
    entries: [
      { title: 'Library', href: '/student-life/#campus-life', desc: '12,000+ medical volumes and reading halls.', keywords: 'library reading hall' },
      { title: 'E Library', href: '/academics/#e-library', desc: 'Atlases, manuals, guides and digital resources.', keywords: 'e library digital resources atlas' },
      { title: 'Question Bank', href: '/academics/#question-bank', desc: 'Curated BUP-style revision archive.', keywords: 'question bank bup saq mcq osce' },
      { title: 'Laboratories', href: '/student-life/#campus-life', desc: 'Histology, physiology, pathology and skill labs.', keywords: 'laboratories labs skill' },
      { title: 'Departments', href: '/hospital/#departments', desc: 'Eleven academic and clinical departments.', keywords: 'departments pre-clinical para-clinical clinical' },
      { title: 'Teaching Hospital', href: '/hospital/#hospital', desc: '500-bedded Army Medical College Hospital Jashore (under construction).', keywords: 'hospital 500 beds icu ot' },
      { title: 'Hostel', href: '/student-life/#campus-life', desc: 'Separate male and female campus hostels.', keywords: 'hostel dormitory residential' },
    ],
  },
  {
    group: 'News and Media',
    icon: 'camera',
    entries: [
      { title: 'News Events', href: '/hospital/#events', desc: 'Campus news, ceremonies and events.', keywords: 'news events amr coas internship' },
      { title: 'Photo Gallery', href: '/media/#photo-gallery', desc: 'Filterable campus photo archive with lightbox.', keywords: 'photo gallery images' },
      { title: 'Video Gallery', href: '/media/#video-gallery', desc: 'Local campus, lab and seminar video reels.', keywords: 'video gallery reels campus tour' },
      { title: 'Alumni', href: '/media/#alumni', desc: 'AMCJ Alumni Association and registration.', keywords: 'alumni association graduates' },
      { title: 'Careers', href: '/media/#careers', desc: 'Faculty and hospital openings.', keywords: 'careers jobs recruitment vacancies' },
    ],
  },
  {
    group: 'Legal',
    icon: 'shield',
    entries: [
      { title: 'Privacy Policy', href: '/media/#legal', desc: 'How this portal handles data (it stays in your browser).', keywords: 'privacy policy data' },
      { title: 'Terms', href: '/media/#legal', desc: 'Terms of use and information accuracy.', keywords: 'terms conditions use' },
      { title: 'Accessibility', href: '/media/#legal', desc: 'Accessibility features and feedback contact.', keywords: 'accessibility keyboard reduced motion' },
    ],
  },
];

export const directoryEntries = directoryGroups.flatMap((g) => g.entries.map((e) => ({ ...e, group: g.group })));

// ---------------------------------------------------------------------------
// Global search index
// ---------------------------------------------------------------------------

export interface SearchEntry {
  title: string;
  category: string;
  url: string;
  description: string;
  keywords: string;
}

export const searchIndex: SearchEntry[] = [
  ...pages.map((p) => ({ title: p.title, category: 'Page', url: p.href, description: p.desc, keywords: p.keywords })),
  ...directoryEntries.map((e) => ({ title: e.title, category: `Directory · ${e.group}`, url: e.href, description: e.desc, keywords: `${e.title} ${e.keywords ?? ''}` })),
  ...notices.map((n) => ({ title: n.title, category: `Notice · ${n.category}`, url: `/notices/?notice=${n.id}`, description: n.summary, keywords: `${n.keywords} ${n.code} ${n.dateLabel}` })),
  ...courses.map((c) => ({ title: `${c.name} — ${c.exam}`, category: 'Course', url: '/academics/#curriculum', description: c.desc, keywords: `${c.name} ${c.hours} ${c.exam} mbbs curriculum ${c.modules.join(' ')}` })),
  ...departments.map((d) => ({ title: `${d.name} Department`, category: 'Department', url: '/hospital/#departments', description: d.desc, keywords: `${d.name} ${d.group} ${d.tagline} ${d.services.join(' ')}` })),
  ...leaders.map((l) => ({ title: `${l.role} — ${l.name}`, category: 'Leadership', url: `/hospital/#${l.id}`, description: l.sub, keywords: `${l.role} ${l.name} message leadership` })),
  ...events.map((e) => ({ title: e.title, category: `News · ${e.category}`, url: '/hospital/#events', description: e.excerpt, keywords: `${e.title} ${e.category} ${e.dateLabel}` })),
  ...papers.map((p) => ({ title: p.title, category: 'Question bank', url: '/academics/#question-bank', description: `${p.profLabel} · ${p.session} · ${p.format}`, keywords: `${p.title} ${p.profLabel} ${p.session} ${p.topics.join(' ')}` })),
  ...libraryResources.map((r) => ({ title: r.title, category: 'E-library', url: r.type === 'Journal' ? '/publications/#guidelines' : '/academics/#e-library', description: r.desc, keywords: `${r.title} ${r.type} ${r.audience}` })),
  ...journals.map((j) => ({ title: j.title, category: 'Journal · JAMCJ', url: '/publications/#jamcj', description: j.desc, keywords: `jamcj journal ${j.tag} ${j.focus.join(' ')}` })),
  ...careers.map((c) => ({ title: c.title, category: 'Career', url: '/media/#careers', description: `${c.dept} · ${c.status}`, keywords: `${c.title} ${c.dept} vacancy job recruitment` })),
  ...galleries.map((g) => ({ title: g.title, category: 'Photo gallery', url: '/media/#photo-gallery', description: g.caption, keywords: `${g.title} ${g.category} gallery photo` })),
];
