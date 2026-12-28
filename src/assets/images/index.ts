import anatomyLab from './anatomy-lab.webp';
import auditorium from './auditorium.webp';
import campus from './campus.webp';
import ceo from './ceo.webp';
import chairman from './chairman.webp';
import classroom from './classroom.webp';
import community from './community.webp';
import cultural from './cultural.webp';
import foundation from './foundation.webp';
import heroCampus from './hero-campus.webp';
import hospitalCampus from './hospital-campus.webp';
import newsAmr from './news-amr.webp';
import newsCoas from './news-coas.webp';
import newsFoundation from './news-foundation.webp';
import newsGroundbreaking from './news-groundbreaking.webp';
import newsHospital from './news-hospital.webp';
import newsVictory from './news-victory.webp';
import principal from './principal.webp';
import seminar from './seminar.webp';
import skillsLab from './skills-lab.webp';
import students from './students.webp';

export const images = {
  'anatomy-lab': anatomyLab,
  auditorium,
  campus,
  ceo,
  chairman,
  classroom,
  community,
  cultural,
  foundation,
  'hero-campus': heroCampus,
  'hospital-campus': hospitalCampus,
  'news-amr': newsAmr,
  'news-coas': newsCoas,
  'news-foundation': newsFoundation,
  'news-groundbreaking': newsGroundbreaking,
  'news-hospital': newsHospital,
  'news-victory': newsVictory,
  principal,
  seminar,
  'skills-lab': skillsLab,
  students,
} as const;

export type ImageKey = keyof typeof images;
