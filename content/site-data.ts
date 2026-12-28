export const image = (id: string, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rmesociety.com";
export const brand = {
  name: "RME Society",
  fullName: "Ram Manohar Educational & Samudai Bal Vikas Society",
  tagline: "Community-led change since 1998",
  email: "rmesociety2015@gmail.com",
  phone: "+918376962965",
  phoneDisplay: "+91 83769 62965",
  address: "Basti Vikas Kendra, BIW Colony, NTPC Gate No. 1, Badarpur, New Delhi 110044",
  locality: "Badarpur, New Delhi 110044",
};

type ProgramProfileDetail = {
  period: string;
  title: string;
  copy: string;
  image?: { src: string; alt: string };
};

type Program = {
  slug: string;
  category: string;
  title: string;
  description: string;
  image: string;
  href: string;
  focusPoints: string[];
  profileDetails: ProgramProfileDetail[];
};

export const programs: Program[] = [
  {
    slug: "jal-jeevan-mission-awareness",
    category: "Jal Jeevan Mission Awareness",
    title: "Jal Jeevan Mission Awareness",
    description: "Since 2021, RME has supported village planning, training and monitoring with the Jal Jeevan Mission in 600 Gram Panchayats across Baghpat and Bijnor.",
    image: "/images/programs/jal-jeevan-program.png",
    href: "/programs/jal-jeevan-mission-awareness",
    focusPoints: ["80 Gram Panchayats in Baghpat", "520 Gram Panchayats in Bijnor", "Water planning and testing", "Village committee training"],
    profileDetails: [
      {
        period: "2022–23 · Baghpat",
        title: "Mapping local water sources",
        copy: "Residents mapped water sources, joined women’s meetings and took part in a Catch the Rain event at Khekra block office on 22 September 2022. RME reports that the maps gave residents and field teams a shared record.",
      },
      {
        period: "2023–24 · Baghpat",
        title: "Building village committee skills",
        copy: "Village Water and Sanitation Committees trained on accounts, monthly charges and complaint handling. The profile reports stronger record-keeping and household contributions of ₹50 toward capital expenditure.",
      },
      {
        period: "2024–26 · Baghpat and Bijnor",
        title: "Water testing and school hygiene",
        copy: "Field Test Kits were demonstrated, local users oriented, households visited and school handwashing sessions held. Women practised monitoring the quality of local water.",
        image: {
          src: "/images/profile/jal-jeevan-team.jpg",
          alt: "RME team meeting beside a Jal Jeevan Mission banner",
        },
      },
      {
        period: "2025–26 · Baghpat and Bijnor",
        title: "Village outreach",
        copy: "Activities included drinking-water safety week, an Atal Sankalp event at Nethla, a sanitation campaign at Katha and participatory appraisal training in Bijnor.",
        image: {
          src: "/images/profile/jal-jeevan-village.jpg",
          alt: "Group photograph from Jal Jeevan Mission field activities",
        },
      },
    ],
  },
  {
    slug: "nukkad-natak",
    category: "Nukkad Natak",
    title: "Nukkad Natak",
    description: "Using street theatre to share important community messages.",
    image: "/images/programs/nukkad-natak.png",
    href: "/programs/nukkad-natak",
    focusPoints: ["Street theatre", "Community messages", "Cultural expression"],
    profileDetails: [],
  },
  {
    slug: "library",
    category: "Library",
    title: "Library",
    description: "RME has operated community libraries in Badarpur and Sangam Vihar with the Department of Art & Culture, Government of Delhi.",
    image: "/images/programs/library.png",
    href: "/programs/library",
    focusPoints: ["Badarpur and Sangam Vihar", "Community access to books", "Department of Art & Culture partnership"],
    profileDetails: [
      {
        period: "2018 onward · Delhi",
        title: "Neighbourhood libraries",
        copy: "The profile describes community libraries in Badarpur and Sangam Vihar, operated with the Department of Art & Culture, Government of Delhi.",
      },
    ],
  },
  {
    slug: "computer-training",
    category: "Computer Training",
    title: "Computer Training",
    description: "Hands-on computer classes in Badarpur helped local learners build practical digital skills, with an eight-computer teaching facility at BIW Colony.",
    image: "/images/programs/computer-training.png",
    href: "/programs/computer-training",
    focusPoints: ["Badarpur, New Delhi", "Eight-computer teaching facility", "Digital skills"],
    profileDetails: [
      {
        period: "2022–24 · Badarpur",
        title: "A local place to learn computers",
        copy: "Computer classes ran at the BIW Colony centre in space provided by the Delhi Urban Shelter Improvement Board. The profile records a teaching facility equipped with eight computers.",
        image: {
          src: "/images/profile/computer-class.jpg",
          alt: "A computer class in progress at the BIW Colony centre",
        },
      },
      {
        period: "Training photographs · Badarpur",
        title: "Learning by doing",
        copy: "RME’s profile shows learners practising computer skills as part of the centre’s training activities.",
        image: {
          src: "/images/profile/computer-learning.jpg",
          alt: "Learners writing and working at computers",
        },
      },
    ],
  },
  {
    slug: "sdmc-csd",
    category: "SDMC(CSD)",
    title: "SDMC(CSD)",
    description: "Vocational training in Badarpur connected women with sewing machines and practical cutting-and-tailoring instruction through a municipal partnership.",
    image: "/images/programs/sdmc-csd.png",
    href: "/programs/sdmc-csd",
    focusPoints: ["Cutting and tailoring", "Women’s skills", "South Delhi Municipal Corporation partnership"],
    profileDetails: [
      {
        period: "2016–17 · Badarpur",
        title: "Cutting and tailoring",
        copy: "The profile records vocational classes with the South Delhi Municipal Corporation, which funded sewing machines and training to support women’s independent earning.",
        image: {
          src: "/images/profile/tailoring-class.jpg",
          alt: "Women sewing at machines in BIW Colony, Badarpur",
        },
      },
      {
        period: "Training photographs · Badarpur",
        title: "Practice with purpose",
        copy: "Participants practised cutting and tailoring as part of the vocational training programme.",
        image: {
          src: "/images/profile/tailoring-practice.jpg",
          alt: "Trainees practising cutting on newspaper",
        },
      },
    ],
  },
  {
    slug: "aadabi-kidmat",
    category: "Aadabi Kidmat",
    title: "Aadabi Kidmat",
    description: "Minority awareness activities and Urdu-language seminars brought community information and cultural expression together in Delhi.",
    image: "/images/programs/aadabi-kidmat.png",
    href: "/programs/aadabi-kidmat",
    focusPoints: ["Urdu-language seminars", "Minority awareness", "Delhi-based public partnerships"],
    profileDetails: [
      {
        period: "2017–19 · Delhi",
        title: "Minority awareness and Urdu seminars",
        copy: "RME organised awareness camps and language events with the Delhi Minority Commission and the National Council for Promotion of Urdu Language.",
      },
    ],
  },
  {
    slug: "awareness",
    category: "Awareness",
    title: "Awareness",
    description: "Community health, road safety and water-awareness sessions brought practical information to village residents and people on the move.",
    image: "/images/programs/awareness.png",
    href: "/programs/awareness",
    focusPoints: ["Health awareness in Baghpat and Bijnor", "Road safety advocacy", "Truck-driver eye screening"],
    profileDetails: [
      {
        period: "2020–21 · Badaun",
        title: "Road safety advocacy",
        copy: "A one-day awareness programme at Manikapur, Musajhag reported 300 participants and was supported by the Ministry of Road Transport & Highways.",
      },
      {
        period: "23–28 May 2022 · Bulandshahr",
        title: "Eye screening for truck drivers",
        copy: "An eye camp at a bus stop on NH-334 brought screening to truck drivers along their route, with support from the Ministry of Road Transport & Highways.",
      },
      {
        period: "2022–26 · Baghpat and Bijnor",
        title: "Village health awareness",
        copy: "Sessions covered infection prevention and, in Dodhra Gram Panchayat, diarrhoea and its symptoms. Other recorded activities include water-safety outreach and school handwashing.",
      },
      {
        period: "2022–26 · Uttar Pradesh",
        title: "Environment Day outreach",
        copy: "Field supervisors organised planting and sapling distribution in villages, most recently on 5 June 2025.",
      },
      {
        period: "2022–26 · Uttar Pradesh",
        title: "Independence Day and civic participation",
        copy: "Residents and Gram Panchayat representatives joined flag-hoisting events, including at Surajpur Mhenwa on 15 August 2025.",
      },
    ],
  },
  {
    slug: "nai-roshani",
    category: "Nai Roshani",
    title: "Nai Roshani",
    description: "Six-day leadership camps in East and South-East Delhi covered rights, public schemes, health, girls’ education and digital and financial literacy.",
    image: "/images/programs/nai-roshani.png",
    href: "/programs/nai-roshani",
    focusPoints: ["Leadership and rights", "Public schemes and health", "Digital and financial literacy"],
    profileDetails: [
      {
        period: "2016–18 · East and South-East Delhi",
        title: "Leadership camps for women",
        copy: "In 2017–18, the profile records 12 batches of 25 women and ₹600 stipends transferred to 300 beneficiaries. Six-day camps covered leadership, rights, public schemes, health, girls’ education, and digital and financial literacy.",
        image: {
          src: "/images/profile/nai-roshni-camp.jpg",
          alt: "Participants at a Nai Roshni leadership development training camp",
        },
      },
      {
        period: "Community enterprise",
        title: "Skills and self-help group enterprise",
        copy: "The profile also documents purses and bags made by women in a self-help group.",
        image: {
          src: "/images/profile/self-help-bags.jpg",
          alt: "Handmade bags made by self-help group women",
        },
      },
      {
        period: "March 2023, 2024, 2025 and 2026 · Baghpat and Khekra",
        title: "International Women’s Day meetings",
        copy: "RME held village meetings and quizzes. The profile notes that the 2024 event was linked with Swachh Sujal Shakti Samman.",
      },
    ],
  },
];

export const navGroups = [
  {
    label: "About Us",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Journey", href: "/about/our-journey" },
      { label: "Our Team", href: "/about/our-team" },
      { label: "Our Approach", href: "/about/our-approach" },
      { label: "Impact & Achievements", href: "/about/impact-achievements" },
      { label: "Governance", href: "/about/governance" },
    ],
  },
  {
    label: "Programs",
    links: programs.map((program) => ({ label: program.title, href: program.href })),
  },
  {
    label: "Contact Us",
    links: [
      { label: "Work with us", href: "/work-with-us" },
      { label: "Contact", href: "/contact" },
      { label: "Volunteer with us", href: "/become-volunteer" },
    ],
  },
];

export const campaigns = [
  {
    title: "A brighter start to learning",
    category: "Education",
    description: "Books, safe classrooms and caring mentors help children build the future they imagine.",
    image: image("photo-1509062522246-3755977927d7"),
    raised: 18450,
    goal: 25000,
    href: "/cause-details",
  },
  {
    title: "Good food, close to home",
    category: "Food security",
    description: "Local gardens and family food hubs make nourishing meals easier to find every day.",
    image: image("photo-1547592180-85f173990554"),
    raised: 12900,
    goal: 18000,
    href: "/cause-details",
  },
  {
    title: "Care that reaches everyone",
    category: "Community health",
    description: "Mobile clinics bring friendly, essential health services to neighbors who need them.",
    image: image("photo-1576091160399-112ba8d25d1d"),
    raised: 21750,
    goal: 30000,
    href: "/cause-details",
  },
];

export const events = [
  {
    date: { month: "JUN", day: "14" },
    title: "Neighbors' Table: A community lunch",
    place: "Riverside Community Hall",
    image: image("photo-1511795409834-ef04bbd61622"),
    href: "/events-details",
  },
  {
    date: { month: "JUL", day: "06" },
    title: "Little Green Steps garden day",
    place: "RME Society Learning Garden",
    image: image("photo-1416879595882-3373a0480b5b"),
    href: "/events-details",
  },
  {
    date: { month: "AUG", day: "21" },
    title: "Stories that bring us together",
    place: "Eastside Library",
    image: image("photo-1511632765486-a01980e01a18"),
    href: "/events-details",
  },
];

export const stories = [
  {
    category: "Community",
    title: "A garden grows more than vegetables",
    date: "May 18, 2026",
    image: image("photo-1466692476868-aef1dfb1e735"),
    href: "/blog-details",
  },
  {
    category: "Education",
    title: "The small library with a big welcome",
    date: "May 02, 2026",
    image: image("photo-1507842217343-583bb7270b66"),
    href: "/blog-details",
  },
  {
    category: "People",
    title: "Meet the neighbors making change happen",
    date: "April 21, 2026",
    image: image("photo-1529156069898-49953e39b3ac"),
    href: "/blog-details",
  },
];

export const team = [
  { name: "Amara Lewis", role: "Community Partnerships", image: image("photo-1580489944761-15a19d654956", 700) },
  { name: "David Chen", role: "Learning Programs", image: image("photo-1500648767791-00dcc994a43e", 700) },
  { name: "Sofia Martin", role: "Volunteer Coordinator", image: image("photo-1534528741775-53994a69daeb", 700) },
  { name: "Noah Williams", role: "Health Initiatives", image: image("photo-1506794778202-cad84cf45f1d", 700) },
];

export const faqs = [
  {
    question: `How does ${brand.name} decide where donations go?`,
    answer:
      "We work with neighborhood partners to identify urgent priorities. You can support a specific campaign or make an unrestricted gift that helps us respond where it is most needed.",
  },
  {
    question: "Can I volunteer if I only have a little time?",
    answer:
      "Absolutely. Our opportunities range from one-off event support to regular mentoring and garden sessions. We will help find a role that fits your availability.",
  },
  {
    question: "How can my organization partner with you?",
    answer:
      "Tell us about your community and what you hope to achieve through the contact form. Our partnerships team will get in touch to explore a practical next step.",
  },
  {
    question: "Will I receive an update after making a gift?",
    answer:
      "Yes. Our team shares regular campaign updates and an annual community impact summary with supporters.",
  },
];

export const siteRoutes = [
  { path: "/", title: "Home" },
  { path: "/about", title: "About" },
  { path: "/about/our-journey", title: "Our Journey" },
  { path: "/about/our-team", title: "Our Team" },
  { path: "/about/our-approach", title: "Our Approach" },
  { path: "/about/impact-achievements", title: "Impact & Achievements" },
  { path: "/about/governance", title: "Governance" },
  { path: "/our-causes", title: "Campaigns" },
  { path: "/cause-details", title: "Campaign story" },
  { path: "/donate-us", title: "Donate" },
  { path: "/become-volunteer", title: "Volunteer" },
  { path: "/events", title: "Events" },
  { path: "/gallery", title: "Gallery" },
  { path: "/events-details", title: "Event details" },
  { path: "/blog", title: "Stories" },
  { path: "/blog-grid", title: "Stories grid" },
  { path: "/blog-details", title: "Story details" },
  { path: "/contact", title: "Contact" },
  { path: "/work-with-us", title: "Work with us" },
  { path: "/faq", title: "Questions" },
  { path: "/our-team", title: "Our team" },
  { path: "/team-details", title: "Team profile" },
  { path: "/shop", title: "Community shop" },
  { path: "/product-details", title: "Product details" },
  { path: "/cart", title: "Basket" },
  { path: "/checkout", title: "Checkout" },
  { path: "/terms-conditions", title: "Terms" },
  { path: "/privacy-policy", title: "Privacy" },
  ...programs.map((program) => ({ path: program.href, title: program.title })),
  ...Array.from({ length: 8 }, (_, i) => ({ path: `/home-${i + 2}`, title: `Home ${i + 2}` })),
];
