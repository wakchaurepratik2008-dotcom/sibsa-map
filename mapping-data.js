// Reference data transcribed from Sanjivani University's MAP circular (18.07.2025),
// Table 5: Categorization of Student Development Activities (A to E).
//
// Each activity has EITHER:
//   levels: { college, zonal, state, national, international }  → points vary by how big the event was
//   flat: number                                                 → same points no matter the level
// "note" is a short plain-language clarification shown under the activity name.

window.MAPPING_CATEGORIES = [
  { letter: 'A', name: 'Technical Skills', blurb: 'Anything that builds your technical/professional skill — competitions, workshops, internships, courses, industry visits, language certificates.' },
  { letter: 'B', name: 'Sports & Cultural', blurb: 'Playing a sport or taking part in cultural events (dance, music, drama, fine arts, etc.) at any level.' },
  { letter: 'C', name: 'Community Outreach & Social Initiatives', blurb: 'Volunteering and social service — the longer you volunteer, the more points you earn.' },
  { letter: 'D', name: 'Innovation / IPR / Entrepreneurship', blurb: 'Building something new — patents, prototypes, start-ups, funded ideas, and social innovation.' },
  { letter: 'E', name: 'Leadership / Management', blurb: 'Being part of or leading a club, cell, or professional society.' },
];

window.MAPPING_ACTIVITIES = [
  { catLetter: 'A', activity: 'Paper Presentation', evidence: 'Certificate', levels: { college: 3, zonal: 6, state: 9, national: 12, international: 15 } },
  { catLetter: 'A', activity: 'Project Competition', evidence: 'Certificate', levels: { college: 3, zonal: 6, state: 9, national: 12, international: 15 } },
  { catLetter: 'A', activity: 'Hackathons / Ideathons', evidence: 'Certificate', levels: { college: 3, zonal: 6, state: 9, national: 12, international: 15 } },
  { catLetter: 'A', activity: 'Poster Competitions', evidence: 'Certificate', levels: { college: 3, zonal: 6, state: 9, national: 12, international: 15 } },
  { catLetter: 'A', activity: 'Competitive Programming — 5★ rating', evidence: 'Certificate', note: 'LeetCode / HackerRank / CodeChef', levels: { college: 3, zonal: 6, state: 9, national: 12, international: 15 } },
  { catLetter: 'A', activity: 'Workshop', evidence: 'Certificate', levels: { college: 3, zonal: 6, state: 9, national: 12, international: 15 } },
  { catLetter: 'A', activity: 'Industrial Training / Case Studies', evidence: 'Certificate', levels: { college: 3, zonal: 6, state: 9, national: 12, international: 15 } },
  { catLetter: 'A', activity: 'MOOC with Final Assessment', evidence: 'Certificate', note: 'e.g. SWAYAM', flat: 5 },
  { catLetter: 'A', activity: 'Internship / Professional Certification', evidence: 'Documentation / Authority letter / Certificate', flat: 5 },
  { catLetter: 'A', activity: 'Industrial / Exhibition Visit', evidence: 'Report', note: 'Must submit a visit report', flat: 5 },
  { catLetter: 'A', activity: 'Language Proficiency', evidence: 'Certificate', note: 'English EF SET C1+ / Japanese N5 / Korean TOPIK 1 / German A1 — 5 pts mandatory, up to 10 based on level, +3/+5 bonus for winners', flat: 5 },

  { catLetter: 'B', activity: 'Sports', evidence: 'Certificate', levels: { college: 3, zonal: 5, state: 8, national: 12, international: 15 } },
  { catLetter: 'B', activity: 'Cultural', evidence: 'Certificate', levels: { college: 3, zonal: 5, state: 8, national: 12, international: 15 } },

  { catLetter: 'C', activity: 'Community Service — Two Days', evidence: 'Certificate / Recognition / Appreciation letter', flat: 3 },
  { catLetter: 'C', activity: 'Community Service — Up to One Week', evidence: 'Certificate / Recognition / Appreciation letter', flat: 6 },
  { catLetter: 'C', activity: 'Community Service — One Month', evidence: 'Certificate / Recognition / Appreciation letter', flat: 9 },
  { catLetter: 'C', activity: 'Community Service — One Semester / Year', evidence: 'Certificate / Recognition / Appreciation letter', flat: 12 },

  { catLetter: 'D', activity: 'Entrepreneurship / IPR Workshop', evidence: 'Certificate / Legal proof', flat: 5 },
  { catLetter: 'D', activity: 'MSME Programme', evidence: 'Certificate / Legal proof', flat: 5 },
  { catLetter: 'D', activity: 'Award for a Product (State/National/International)', evidence: 'Certificate / Legal proof', flat: 10 },
  { catLetter: 'D', activity: 'Completed Prototype Development', evidence: 'Certificate / Legal proof', flat: 15 },
  { catLetter: 'D', activity: 'Filed a Patent', evidence: 'Certificate / Legal proof', flat: 5 },
  { catLetter: 'D', activity: 'Published Patent', evidence: 'Certificate / Legal proof', flat: 10 },
  { catLetter: 'D', activity: 'Patent Granted', evidence: 'Certificate / Legal proof', flat: 15 },
  { catLetter: 'D', activity: 'Legally Registered a Start-up', evidence: 'Certificate / Legal proof', flat: 10 },
  { catLetter: 'D', activity: 'Generated Significant Revenue / Profit', evidence: 'Certificate / Legal proof', flat: 15 },
  { catLetter: 'D', activity: 'Attracted External Funding (Investor)', evidence: 'Certificate / Legal proof', flat: 15 },
  { catLetter: 'D', activity: 'International Conference / Journal', evidence: 'Certificate / Legal proof', note: 'Scopus / UGC / related', flat: 10 },
  { catLetter: 'D', activity: 'Industry Adopted Your Innovation', evidence: 'Certificate / Legal proof', flat: 15 },
  { catLetter: 'D', activity: 'Grassroots / Social Innovation Value-Add', evidence: 'Certificate / Legal proof', flat: 10 },
  { catLetter: 'D', activity: 'Business Hackathon', evidence: 'Certificate / Legal proof', flat: 10 },
  { catLetter: 'D', activity: 'Social Enterprise Pilot', evidence: 'Certificate / Legal proof', flat: 10 },
  { catLetter: 'D', activity: 'High Customer Review for a Creative Product', evidence: 'Certificate / Legal proof', flat: 10 },
  { catLetter: 'D', activity: 'Social Innovation with Documented Impact', evidence: 'Certificate / Legal proof', flat: 10 },

  { catLetter: 'E', activity: 'Club / Cell / Association — Member or Volunteer', evidence: 'Certificate / Authority letter', note: 'Department level 3 pts · University level 6 pts', flat: 6 },
  { catLetter: 'E', activity: 'Club / Cell / Association — Coordinator', evidence: 'Certificate / Authority letter', note: 'Department level 5 pts · University level 10 pts', flat: 10 },
  { catLetter: 'E', activity: 'Professional Society Member', evidence: 'Certificate / Authority letter', note: 'e.g. IEEE, CSI', flat: 5 },
  { catLetter: 'E', activity: 'Special Initiative for the University', evidence: 'Certificate / Authority letter', flat: 5 },
];
