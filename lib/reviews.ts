// Single source of truth for JB's public reputation facts.
// Everything here is copied from the live Thumbtack profile (checked Dec 18, 2026).
// When Thumbtack changes, update this file and every page follows.

export const THUMBTACK_URL =
  'https://www.thumbtack.com/ca/hayward/junk-removal/jb-lawn-care-hauling-llc/service/566938117043748866'

export const PROFILE = {
  legalName: 'JB Lawn Care & Hauling LLC',
  owner: 'Jose Bejines',
  baseCity: 'Alameda',
  googleRating: 5.0,
  insured: true,
  rating: 4.9,
  reviewCount: 34,
  yearsInBusiness: 6,
  employees: 3,
  topPro: true,
  backgroundChecked: true,
  hours: '8am to 8pm, 7 days a week',
  payments: ['Apple Pay', 'Cash', 'Check', 'Credit card', 'PayPal', 'Stripe', 'Zelle'],
}

export type Review = {
  name: string
  date: string
  service: string
  text: string
}

// Real reviews from customers who hired JB on Thumbtack, word for word.
// Only reviews written about JB (not the old "Junk Line" Google imports).
export const REVIEWS: Review[] = [
  {
    name: 'Beth D.',
    date: 'Aug 19, 2026',
    service: 'Full Service Lawn Care',
    text: "JB and his crew (Jamil & Alberto) were excellent with our yard cleanup! We had an embarrassing amount of weeds, overgrown grass, and layers of leaves and pine needles surrounding our house. They were attentive, careful, fast, and efficient. Well worth the expense (which was commensurate with other bids, but a smidge on the higher side). True professionals, and we'll definitely contact them again for our next project.",
  },
  {
    name: 'Sohail A.',
    date: 'May 26, 2026',
    service: 'Full Service Lawn Care',
    text: "JB and his crew were amazing. We're so glad we trusted them with our lawn and junk haul. They were so quick but detailed. They did everything to make the lawn look clean and were incredibly polite the whole time. While others delayed their responses and were slow to give me a quote, JB was quick to come to our place for an evaluation and a quote. I will be going with him for any future projects!",
  },
  {
    name: 'Jordan G.',
    date: 'May 22, 2026',
    service: 'Full Service Lawn Care',
    text: 'JB Lawn care cleaned up my hillside lawn for the annual fire inspections we have in the hills. He was very thorough and made sure I was satisfied with the work. The price was reasonable but JB made sure that I got good value when he came back and trimmed a few trees a little more to my liking. He was very polite and professional. I would hire JB lawn care again.',
  },
  {
    name: 'Michele G.',
    date: 'Nov 15, 2026',
    service: 'Lawn Mowing and Trimming',
    text: 'The two person team listened to what we wanted and worked hard filling four yard waste bins and four contractor bags full of plant debris. They also mowed and edged two grass areas. Their bid was competitive. We will use them again.',
  },
  {
    name: 'Alva S.',
    date: 'Jul 10, 2026',
    service: 'Full Service Lawn Care',
    text: "JB Lawn Service is just amazing. These guys are super punctual; they showed up right on time every time and did a really professional job on my yard. What I loved most is how flexible and accommodating they were. They worked with my crazy schedule and even met me halfway on pricing without any hassle. Super friendly too, like dealing with actual good people instead of just another crew. Highly recommend!!! Look no further!! You won't be disappointed!! They've earned my business.",
  },
  {
    name: 'Leonard P.',
    date: 'Jun 22, 2026',
    service: 'Full Service Lawn Care',
    text: "They did EXCELLENT work on the MESS I had in my yard. I am thoroughly impressed and highly recommend their services. They actually took their time to do the job RIGHT and didn't RUSH! Real nice guys! Excellent Work! Thank you again so very much!",
  },
  {
    name: 'Pauline H.',
    date: 'Jun 29, 2026',
    service: 'Junk Removal',
    text: 'Absolutely loved working with JB and his team. Responsive, professional, and easily saved me a lot of grief as I tried to clear out my space. Would recommend his services.',
  },
  {
    name: 'Cecile H.',
    date: 'Nov 11, 2026',
    service: 'Tree Trimming and Removal',
    text: 'They did an excellent job with making my front and back yard look neat! They sent before and after pictures.',
  },
]

// Pick a stable review for a page (same page always shows the same review)
export function reviewFor(key: string): Review {
  let h = 0
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return REVIEWS[h % REVIEWS.length]
}
