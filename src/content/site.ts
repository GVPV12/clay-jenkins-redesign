// Every fact on the page comes from CONTENT.md (checked against clayjenkins.com
// on 2026-12-28). Reviews and case results are verbatim. Do not edit them here
// without editing CONTENT.md first.

export const firm = {
  name: "Clay Jenkins & Associates",
  phoneDisplay: "(972) 938-1234",
  phoneHref: "tel:+19729381234",
  // The live site says "Call 24/7 For a Free Consultation"; CONTENT.md's
  // "Call available 24/7" does not appear on it, so the site's wording wins.
  callLine: "Call 24/7 for a free consultation",
  address: ["516 W. Main Street", "Waxahachie, TX 75165"],
  founded: 1948,
  rating: "4.6",
  reviewCount: 54,
  spanish: "We can provide services in Spanish if needed.",
  copyright: "© Copyright 2026 Clay Jenkins & Associates",
  imageCredits: "All images are official. Some are sourced from Unsplash.",
  site: "https://www.clayjenkins.com",
} as const;

export const sentences = {
  twoLawyers:
    "Two lawyers are assigned to each case, along with a paralegal and appropriate support staff.",
  founding:
    "Established in 1948 in Waxahachie, Ellis County, Texas, we take personal injury cases all over the State of Texas.",
  formTitle: "Contact an injury lawyer today for a free consultation.",
  formIntro: "Fill out this form and we'll be in touch within 24 hours!",
  resultsNote:
    "These numbers represent the clients' portion of the settlement after all attorney expenses are paid.",
} as const;

export type Result = { figure: string; type: "Verdict" | "Settlement"; description: string };

export const results: Result[] = [
  {
    figure: "$9.5 million",
    type: "Verdict",
    description:
      "Obtained a verdict for a subcontractor as a result of an incident at a concrete plant.",
  },
  {
    figure: "$4.7 million",
    type: "Settlement",
    description:
      "A young woman gave birth to a severely brain-damaged child as a result of the negligence of her physicians and nurses.",
  },
  {
    figure: "$1.9 million",
    type: "Settlement",
    description: "A minor with head injuries from a trucking accident",
  },
  {
    figure: "$1.1 million",
    type: "Settlement",
    // Site typo "due the" corrected to "due to the", as CONTENT.md instructs.
    description:
      "A man lost his arm due to the negligence of a dentist and his staff in providing routine dental care.",
  },
  {
    figure: "$1 million",
    type: "Settlement",
    description: "Ankle injury resulting from trucking accident",
  },
  {
    figure: "$754 thousand",
    type: "Settlement",
    description: "Head injury from trucking accident",
  },
];

export type Review = { name: string; initials: string; text: string };

// Suggested order from CONTENT.md.
export const reviews: Review[] = [
  {
    name: "Carol Ketchersid",
    initials: "CK",
    text: "I have found everyone at Clay Jenkins & Associates to be nothing but professional. I never had a phone call or email that wasn't promptly answered. It has been a great experience dealing with this law firm [when I was] in a very difficult experience. The outcome has exceeded expectations thanks to Stephen Daniel and his staff.",
  },
  {
    name: "Drew",
    initials: "D",
    text: "A true professional and has been a blessing to me and my family. He has a clear understanding of the Law with the heart of a teacher. I'm very thankful for Stephen and would highly recommend him to anyone in need of his services.",
  },
  {
    name: "K.C",
    initials: "KC",
    text: "Texas' best. Very professional and knowledge of the law is unmatched. I was made to feel very comfortable and welcomed each and every visit to his office. I was able to ask as many questions as I needed to feel at ease with all aspects of my case. As well as being kept fully informed about every step of the proceedings in my case.",
  },
  {
    name: "Jackie",
    initials: "J",
    text: "Stephen was definitely on my side! Stephen was absolutely amazing! He kept me in the loop every step of the way and I truly felt like he was on my side! I will definitely recommend him to any friends/family that may need help. Thank you Stephen!",
  },
  {
    name: "Alfred Campoz",
    initials: "AC",
    text: "My experience with Clay Jenkins & Associates was amazing. They took the time to explain everything to me so that I would get the concept of the settlement. They are really good at keeping you updated on the case. I would recommend Clay Jenkins & Associates to everybody.",
  },
  {
    name: "Jason",
    initials: "J",
    text: "Most knowledgeable lawyer I have met. Knew the answers to my questions before I asked. Integrity and dedicated service to his clients was unbelievable.",
  },
  {
    name: "Alton LeBlanc",
    initials: "AL",
    text: "Stephen knows the law, and saves time and money due to his knowledge. Clay Jenkins & Associates- Are trustworthy and do what they can to help clients",
  },
  {
    name: "J. D",
    initials: "JD",
    text: "I was attacked by a dog. He understood it was important to me, and was able to get me the closure I felt I desired.",
  },
  {
    name: "L.G.",
    initials: "LG",
    text: "I would like to say that Clay Jenkins & Associates got my money fast and way more than I anticipated.",
  },
];

export const benefits = [
  "We provide a free confidential consultation.",
  "Your lawyer will answer all your questions.",
  "We will help you with the insurance claim process.",
  "We handle all the paperwork.",
  "You will not be charged unless you recover compensation.",
  "We can provide services in Spanish if needed.",
  "Our staff can assist you with finding appropriate medical care.",
  "Your lawyer provides legal advice and helps with every aspect of your case.",
] as const;

export const practiceAreas = [
  { name: "Wrongful Death", path: "/areas-we-serve/waxahachie-tx/wrongful-death-lawyer/" },
  { name: "Auto & Truck Accidents", path: "/areas-we-serve/waxahachie-tx/auto-accident-lawyer/" },
  { name: "Brain Injuries", path: "/areas-we-serve/waxahachie-tx/brain-injury-lawyer/" },
  { name: "Industrial & Construction", path: "/industrial-accidents/texas/waxahachie/" },
  {
    name: "Premises & Product Liability",
    path: "/areas-we-serve/waxahachie-tx/premises-liability-lawyer/",
  },
  {
    name: "Condemnation & Complex Litigation",
    path: "/areas-we-serve/waxahachie-tx/condemnation-complex-litigation-lawyer/",
  },
  { name: "Dog Bites", path: "/areas-we-serve/waxahachie-tx/dog-bites-lawyer/" },
  {
    name: "Home Gas Explosions",
    path: "/areas-we-serve/waxahachie-tx/residential-gas-explosions-lawyer/",
  },
] as const;

export const lawyers = [
  {
    name: "Clay Jenkins",
    href: "https://www.clayjenkins.com/lawyers/clay-jenkins/",
    photo: "/firm/clay-jenkins.webp",
  },
  {
    name: "Stephen Daniel",
    href: "https://www.clayjenkins.com/lawyers/stephen-daniel/",
    photo: "/firm/stephen-daniel.jpg",
  },
] as const;

export const seals = [
  { src: "/firm/avvo-rating.webp", alt: "Avvo Rating 10.0, Superb, Top Attorney, Personal Injury" },
  { src: "/firm/million-dollar-advocates-forum.webp", alt: "Million Dollar Advocates Forum seal" },
  {
    src: "/firm/voted-best-ellis-county.webp",
    alt: "Voted best attorneys, Ellis County newspaper survey",
  },
  { src: "/firm/top100.webp", alt: "The National Trial Lawyers Top 100 seal" },
] as const;

export const nav = [
  { label: "Practice Areas", href: "#practice-areas" },
  { label: "Results", href: "#results" },
  { label: "Our Lawyers", href: "#lawyers" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;
