/**
 * Leadership & Office Staff Data
 * Source: Medical Trust of the Seventh-day Adventists (ABOUT US.docx and Ownership & Management.docx)
 */

export const TRUST_DETAILS = {
  name: "The Medical Trust of the Seventh-day Adventists",
  publicBrand: "Adventist Health India",
  registrationNo: "Registration No. 515 of 1999",
  trustType: "Public Charitable Trust",
  parentBody: "General Conference of Seventh-day Adventists, Southern Asia Division",
  governance: "Board of Trustees / Management",
  foundedDivisionYear: "1863 (Global SDA Church) / 1866 (Battle Creek Medical Work)",
  trustRegYear: "1999",
  administrativeOffice: {
    title: "Administrative Office",
    entity: "Southern Asia Division of Seventh-day Adventists",
    address: "Jeevan Jyothi Campus, HCF, Hosur – 635110, Tamil Nadu, India",
    phone: "+91-04344-263800 / 263801",
    extensions: "Ext. 861, 865"
  },
  registeredOffice: {
    title: "Registered Office",
    entity: "The Medical Trust of the Seventh-day Adventists",
    address: "AA148, 3rd Avenue, Annanagar, Chennai – 600 040, Tamil Nadu, India",
    phone: "+91-04344-263800"
  }
};

export const LEADERSHIP_TEAM = [
  {
    id: "john-victor-chinta",
    name: "John Victor Chinta",
    role: "Chairman",
    organization: "The Medical Trust of the Seventh-day Adventists",
    image: "/images/leader-john-victor.jpeg",
    bio: "Guiding the strategic vision and spiritual mission of Adventist healthcare across the Southern Asia Division.",
    category: "Officer"
  },
  {
    id: "alamgir-khan",
    name: "Alamgir Khan",
    role: "Secretary",
    organization: "The Medical Trust of the Seventh-day Adventists",
    image: "/images/leader-alamgir-khan.jpeg",
    bio: "Overseeing institutional administration, secretarial affairs, and coordinating operations across all Trust hospitals.",
    category: "Officer"
  },
  {
    id: "edward-prasad-pilli",
    name: "Edward Prasad Pilli",
    role: "Treasurer",
    organization: "The Medical Trust of the Seventh-day Adventists",
    image: "/images/leader-edward-prasad.jpeg",
    bio: "Managing financial stewardship, fiscal governance, resource allocation, and accountability for trust institutions.",
    category: "Officer"
  },
  {
    id: "sonia-ann-khan",
    name: "Sonia Ann Khan",
    role: "Office Administrative Assistant",
    organization: "The Medical Trust of the Seventh-day Adventists",
    image: "/images/staff-sonia-khan.jpeg",
    bio: "Coordinating central executive communications, institutional documentation, and office administrative liaison.",
    category: "Office Staff"
  },
  {
    id: "ravindra-babu-g",
    name: "Ravindra Babu G",
    role: "Chief Accountant",
    organization: "The Medical Trust of the Seventh-day Adventists",
    image: null, // Note: No photo provided in source documents
    bio: "Heading institutional accounting, audits, regulatory filings, and financial records for the Medical Trust.",
    category: "Office Staff"
  }
];

export const BOARD_OF_TRUSTEES = [
  {
    id: "trustee-seat-1",
    role: "Board Trustee",
    constituency: "Southern Asia Division of SDA",
    name: null,
    focus: "Policy & Ecclesiastical Oversight",
    image: null
  },
  {
    id: "trustee-seat-2",
    role: "Board Trustee",
    constituency: "Health Ministries Leadership",
    name: null,
    focus: "Clinical Mission & Standards",
    image: null
  },
  {
    id: "trustee-seat-3",
    role: "Board Trustee",
    constituency: "Financial & Legal Governance",
    name: null,
    focus: "Charitable Trust Stewardship",
    image: null
  },
  {
    id: "trustee-seat-4",
    role: "Board Trustee",
    constituency: "Institutional & Nursing Education",
    name: null,
    focus: "Hospital & Academic Coordination",
    image: null
  }
];

export const CORE_VALUES = [
  {
    id: "spirit-of-jesus",
    title: "Spirit of Jesus",
    description: "We serve humanity by the example of Jesus who was a compassionate healer without discrimination.",
    badge: "Compassionate Healing",
    iconName: "Heart"
  },
  {
    id: "commitment",
    title: "Commitment",
    description: "We dedicate our talents and skills for the betterment of the society.",
    badge: "Social Impact",
    iconName: "Award"
  },
  {
    id: "integrity",
    title: "Integrity",
    description: "We will make all our actions transparent and with integrity.",
    badge: "Transparency",
    iconName: "ShieldCheck"
  },
  {
    id: "quality",
    title: "Quality",
    description: "We will maintain and set highest standards of quality.",
    badge: "Clinical Excellence",
    iconName: "CheckCircle2"
  },
  {
    id: "ethical",
    title: "Ethical",
    description: "We shall maintain a professional environment adhering to our ethics.",
    badge: "Professional Standards",
    iconName: "Scale"
  }
];

export const MEDICAL_DIRECTORS = [
  {
    id: "md-aizawl",
    hospitalId: "aizawl-adventist-hospital",
    hospitalName: "Aizawl Adventist Hospital",
    city: "Aizawl, Mizoram",
    directorName: "Dr. Eileen Lalrinpuii",
    roleLabel: "Medical Director",
    additionalLeaders: [],
    businessManager: "Mr. K Lalthiangahima (Business Manager)",
    nursingLead: "Mrs. Vanlalthuami (Nursing Supervisor) • Mrs. Lalruatkimi Pautu (General Supervisor)",
    image: null
  },
  {
    id: "md-bangalore",
    hospitalId: "sda-medical-centre-bangalore",
    hospitalName: "Seventh Day Adventist Medical Centre",
    city: "Bengaluru, Karnataka",
    directorName: "Dr. Rajkumar Ch",
    roleLabel: "Medical Director",
    additionalLeaders: [],
    businessManager: "Mr. Saji Varghese (Business Manager)",
    nursingLead: "Mrs. Mary Grace (Nursing Superintendent) • Mrs. Susheela Grace (Deputy Superintendent)",
    image: null
  },
  {
    id: "md-hapur",
    hospitalId: "mattison-memorial-hospital-hapur",
    hospitalName: "Mattison Memorial Hospital",
    city: "Hapur, Uttar Pradesh",
    directorName: "Dr. Jacob Prabhakar",
    roleLabel: "Additional Medical Director",
    additionalLeaders: [
      { name: "Dr. Cliford John", role: "Chief Medical Officer (CMO)" }
    ],
    businessManager: "Mr. Sudhakar Avirala (Business Manager)",
    nursingLead: null,
    image: null
  },
  {
    id: "md-pune",
    hospitalId: "pune-adventist-hospital",
    hospitalName: "Pune Adventist Hospital",
    city: "Pune, Maharashtra",
    directorName: "Pr. Vijay Sathe",
    roleLabel: "Administrator",
    additionalLeaders: [
      { name: "Dr. Rahul Willian", role: "Chief Medical Officer (CMO)" }
    ],
    businessManager: "Mr. Karal Raj R (Business Manager)",
    nursingLead: "Sr. Shantilata Mishal (Nursing Superintendent) • Reena Charan Stanley",
    image: null
  },
  {
    id: "md-jalandhar",
    hospitalId: "ruby-nelson-memorial-hospital-jalandhar",
    hospitalName: "Ruby Nelson Memorial Hospital",
    city: "Jalandhar, Punjab",
    directorName: "Dr. Jacob Prabhakar C",
    roleLabel: "Medical Director",
    additionalLeaders: [],
    businessManager: "Mr. S Raja Samuel (Business Manager)",
    nursingLead: null,
    image: null
  },
  {
    id: "md-ottapalam",
    hospitalId: "sda-hospital-ottapalam",
    hospitalName: "Seventh Day Adventist Hospital",
    city: "Ottapalam, Kerala",
    directorName: "Dr. Abraham Mathew",
    roleLabel: "Medical Director",
    additionalLeaders: [],
    businessManager: "Mr. Alexander Thangaraj (Business Manager)",
    nursingLead: "Sr. Manikutty Shaji (Nursing Superintendent) • Mrs. Sheeba George (Assistant Nursing Superintendent)",
    image: null
  },
  {
    id: "md-shimla",
    hospitalId: "simla-sanitarium-hospital-shimla",
    hospitalName: "Simla Sanitarium & Hospital",
    city: "Shimla, Himachal Pradesh",
    directorName: "Dr. Jacob Prabhakar",
    roleLabel: "Additional Medical Director",
    additionalLeaders: [
      { name: "Dr. Sam Gnanaraj", role: "Chief Medical Officer (CMO)" }
    ],
    businessManager: null,
    nursingLead: null,
    image: null
  },
  {
    id: "md-thanjavur",
    hospitalId: "sda-hospital-thanjavur",
    hospitalName: "Seventh Day Adventist Hospital",
    city: "Thanjavur, Tamil Nadu",
    directorName: null,
    roleLabel: "Medical Director",
    additionalLeaders: [],
    businessManager: null,
    nursingLead: null,
    image: null
  },
  {
    id: "md-jengjal",
    hospitalId: "amh-jengjal-garo-hills",
    hospitalName: "Adventist Mission Hospital",
    city: "Jengjal, Meghalaya",
    directorName: "Dr. Paul P Francis",
    roleLabel: "Medical Director (Honorary)",
    additionalLeaders: [],
    businessManager: "Mr. Dickhy A Marak (Assistant Business Manager)",
    nursingLead: "Sophia P (Nursing Incharge)",
    image: null
  },
  {
    id: "md-falakata",
    hospitalId: "gate-adventist-mission-hospital-falakata",
    hospitalName: "GATE Adventist Mission Hospital",
    city: "Falakata, West Bengal",
    directorName: "Mr. Jinsung Bae",
    roleLabel: "Administrator",
    additionalLeaders: [],
    businessManager: "Sayan Biswas (Accountant)",
    nursingLead: null,
    image: null
  }
];
