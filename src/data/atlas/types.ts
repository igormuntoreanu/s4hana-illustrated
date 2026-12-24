export type Lesson = {
  id: string;
  title: string;
  area: string;
  lead: string;
  detail: string[];
  system: string[];
  fiori?: string;
  appId?: string;
  tcode?: string;
  ecc?: string;
  note?: string;
};

export type Chapter = {
  id: string;
  number: string;
  name: string;
  kicker: string;
  blurb: string;
  modules: string;
  tone: string;
  lessons: Lesson[];
};

export type Walk = {
  id: string;
  name: string;
  summary: string;
  steps: { chapterId: string; text: string }[];
};

export type ModuleMapRow = {
  ecc: string;
  livesIn: string;
  chapterId: string;
  note: string;
};
