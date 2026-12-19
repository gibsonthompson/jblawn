export type SourceLink = { label: string; url: string }

export type DeepDive = {
  why: { label: string; title: string; intro: string; points: { title: string; text: string; sources: SourceLink[] }[] }
  photos: { src: string; alt: string; caption: string }[]
  diagram: { before: string; after: string; beforeTitle: string; beforeText: string; afterTitle: string; afterText: string }
  process: { label: string; title: string; intro: string; steps: { title: string; desc: string }[] }
  timing: { label: string; title: string; items: { when: string; why: string }[] }
}

export type ServiceData = {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  heroKeyword: string
  headline: string
  subheadline: string
  intro: string
  whatsIncluded: string[]
  howItWorks: { step: number; title: string; desc: string }[]
  pricingContext: string
  faqs: { q: string; a: string }[]
  beforeAfterPhoto?: { before: string; after: string; caption: string }
  // Optional long-form explainer (used by seasonal services like gutter cleaning)
  deepDive?: DeepDive
  relatedServices: string[]
  relatedAreas: string[]
}

export const SERVICES_DATA: Record<string, ServiceData> = {
  'lawn-mowing': {
    slug: 'lawn-mowing',
    title: 'Lawn Mowing & Maintenance',
    metaTitle: 'Lawn Mowing Service in the East Bay | Weekly & Bi-Weekly | JB Lawn Care',
    metaDescription: 'Professional lawn mowing and maintenance for residential and commercial properties across Oakland, Hayward, Fremont, and the East Bay. Weekly, bi-weekly, or one-time service. Call 341-260-0331.',
    heroKeyword: 'lawn mowing service East Bay',
    headline: 'Professional Lawn Mowing Across the East Bay',
    subheadline: 'Weekly, bi-weekly, or one-time mowing — your lawn stays sharp without you touching a mower.',
    intro: "A well-maintained lawn is the first thing people notice about a property. But between work, family, and everything else, keeping up with mowing every week is one of those tasks that's easy to let slide. That's where we come in. JB Lawn Care provides reliable, professional lawn mowing and maintenance services for homes and commercial properties across Oakland, Berkeley, Hayward, Fremont, and the entire East Bay. We show up on schedule, every time — so your property always looks its best without you having to think about it.",
    whatsIncluded: [
      'Full mowing of front and back yards',
      'Edging along driveways, walkways, and curbs',
      'String trimming around fences, trees, and obstacles',
      'Blowing of all clippings from hardscape surfaces',
      'Visual inspection for bare spots, pest damage, or drainage issues',
      'Consistent crew so your property gets the same attention every visit',
    ],
    howItWorks: [
      { step: 1, title: 'Get a Free Estimate', desc: 'Call us or book online. We\'ll assess your property size and give you a clear, flat-rate price with no hidden fees.' },
      { step: 2, title: 'Pick Your Schedule', desc: 'Choose weekly, bi-weekly, or one-time service. Most East Bay lawns do best with weekly mowing from March through October and bi-weekly the rest of the year.' },
      { step: 3, title: 'We Handle the Rest', desc: 'Our crew shows up on your scheduled day, does the work, and leaves your property looking clean. You don\'t even need to be home.' },
    ],
    pricingContext: 'Most residential lawns in the East Bay run between $40 and $85 per visit depending on lot size, terrain, and frequency. Bi-weekly and weekly plans get better rates than one-time cuts. We quote flat rates — the price we give you is the price you pay.',
    faqs: [
      { q: 'How often should I mow my lawn in the East Bay?', a: 'Most East Bay lawns need weekly mowing from March through October when growth is strongest. During the cooler months (November through February), bi-weekly is usually sufficient. We\'ll recommend the right schedule based on your grass type and property.' },
      { q: 'Do I need to be home when you mow?', a: 'No. As long as we have access to your yard (unlocked gate, no aggressive dogs), we\'ll take care of everything. Many of our clients are at work when we service their properties.' },
      { q: 'What if it rains on my mowing day?', a: 'We monitor weather closely. If conditions are too wet to mow properly, we\'ll reschedule within 24-48 hours and let you know in advance. We never mow in conditions that would damage your lawn.' },
    ],
    beforeAfterPhoto: { before: '/images/gallery/overgrown-backyard-before.jpg', after: '/images/gallery/overgrown-backyard-after.jpg', caption: 'Overgrown backyard restored to a clean, maintained lawn' },
    relatedServices: ['landscaping', 'bush-trimming', 'mulching'],
    relatedAreas: ['oakland', 'berkeley', 'hayward', 'fremont'],
  },

  'landscaping': {
    slug: 'landscaping',
    title: 'Landscaping & Sod Installation',
    metaTitle: 'Landscaping & Sod Installation in the East Bay | JB Lawn Care & Hauling',
    metaDescription: 'Full landscape transformations including sod installation, flower beds, hardscaping, and grading for East Bay homes. Serving Oakland to Fremont. Free estimates — call 341-260-0331.',
    heroKeyword: 'landscaping sod installation East Bay',
    headline: 'Landscaping & Sod Installation for East Bay Properties',
    subheadline: 'From bare dirt to a yard worth showing off — we design, build, and plant it right.',
    intro: "Whether you just bought a home with a neglected yard, you're prepping a property for sale, or you're finally ready to turn that patchy brown lawn into something green — JB Lawn Care handles complete landscape transformations across the East Bay. We do sod installation, flower bed design, edging, grading, drainage fixes, and everything in between. No job is too big or too small. We've turned bare lots into lush lawns and transformed overgrown properties into clean, modern outdoor spaces that homeowners are actually proud of.",
    whatsIncluded: [
      'Sod removal and new sod installation (measure, prep, lay, roll)',
      'Soil grading and leveling for proper drainage',
      'Flower bed design, planting, and edging',
      'Decorative rock and bark installation',
      'Retaining wall and border construction',
      'Irrigation assessment and basic repair',
      'Full debris removal and cleanup after every job',
    ],
    howItWorks: [
      { step: 1, title: 'On-Site Consultation', desc: 'We visit your property, discuss your vision, assess the soil and drainage, and measure the space. You\'ll get a detailed estimate within 24 hours.' },
      { step: 2, title: 'Design & Prep', desc: 'We plan the layout, source materials, and prep the site — removing old sod, grading soil, and fixing any drainage issues before anything new goes in.' },
      { step: 3, title: 'Install & Finish', desc: 'Our crew installs sod, plants, edging, and hardscape elements. We walk you through watering and maintenance so your new landscape thrives.' },
    ],
    pricingContext: 'Landscaping projects vary widely based on scope. Sod installation typically runs $1.50–$3.00 per square foot installed (including soil prep). A full front yard transformation for a typical East Bay home ranges from $2,000 to $6,000. We provide detailed line-item estimates so you know exactly what you\'re paying for.',
    faqs: [
      { q: 'How long does sod take to establish in the East Bay?', a: 'New sod typically roots within 2-3 weeks with proper watering. The East Bay\'s mild climate is ideal for sod installation nearly year-round, though spring and fall are the best seasons for fastest establishment.' },
      { q: 'Can you landscape a yard with poor drainage?', a: 'Yes. Drainage issues are one of the most common problems we fix during landscape projects. We grade the soil to direct water away from foundations and install French drains or catch basins when needed.' },
      { q: 'Do you remove old landscaping before installing new?', a: 'Absolutely. Full tear-out of old sod, dead plants, rocks, and debris is included in our landscaping projects. We start with a clean slate so the new installation looks right and lasts.' },
    ],
    beforeAfterPhoto: { before: '/images/gallery/front-yard-sod-before.jpg', after: '/images/gallery/front-yard-sod-after.jpg', caption: 'Complete front yard sod installation — bare dirt to lush lawn' },
    relatedServices: ['lawn-mowing', 'mulching', 'yard-cleanup'],
    relatedAreas: ['oakland', 'hayward', 'fremont', 'walnut-creek'],
  },

  'junk-hauling': {
    slug: 'junk-hauling',
    title: 'Junk Removal & Hauling',
    metaTitle: 'Junk Removal & Hauling in the East Bay | Same-Day Service | JB Lawn Care',
    metaDescription: 'Fast, affordable junk removal and hauling across Oakland, Berkeley, Hayward, and the East Bay. Furniture, appliances, debris, yard waste — we haul it all. Same-day service available. Call 341-260-0331.',
    heroKeyword: 'junk removal East Bay',
    headline: 'Fast, Affordable Junk Removal Across the East Bay',
    subheadline: 'Furniture, appliances, yard waste, construction debris — we load it, haul it, and dispose of it. Same day.',
    intro: "That pile of junk in your garage, backyard, or driveway isn't going to move itself. And renting a dumpster, loading it yourself, and dealing with permits and disposal fees costs more than most people realize — both in money and in lost weekends. JB Lawn Care & Hauling provides full-service junk removal across Oakland, Berkeley, Hayward, Fremont, and the entire East Bay. We show up with a crew and a truck, load everything, and haul it away. You point, we carry. Most jobs are done in under two hours, and we offer same-day service when you book before noon.",
    whatsIncluded: [
      'All labor — our crew loads everything, you don\'t lift a finger',
      'Truck and trailer for hauling (up to full loads)',
      'Responsible disposal, recycling, and donation when possible',
      'Furniture removal (couches, mattresses, desks, dressers, tables)',
      'Appliance removal (fridges, washers, dryers, water heaters)',
      'Construction debris (drywall, lumber, flooring, tile)',
      'Yard waste (branches, brush, dirt, old fencing)',
      'Hot tub and spa removal',
      'Garage, attic, and basement cleanouts',
      'Estate cleanouts and pre-sale property clearing',
    ],
    howItWorks: [
      { step: 1, title: 'Book Online or Call', desc: 'Tell us what you need hauled and we\'ll give you an estimate over the phone or in person. Same-day service available if you book before noon.' },
      { step: 2, title: 'We Show Up & Load', desc: 'Our crew arrives on time with a truck and trailer. We do all the heavy lifting — you just show us what goes.' },
      { step: 3, title: 'Haul & Dispose', desc: 'We haul everything to the appropriate facility. Items in good condition are donated. You get a clean space and your time back.' },
    ],
    pricingContext: 'Most junk removal jobs in the East Bay range from $150 to $500 depending on volume. A single piece of furniture starts around $75. A full truck load runs $350-$500. We always quote before we start — no surprises. In most cases, we\'re cheaper than renting a dumpster when you factor in rental fees, permits, disposal costs, and your own labor.',
    faqs: [
      { q: 'How much does junk removal cost in the East Bay?', a: 'Most jobs range from $150 to $500 depending on volume. Single items start around $75. Full truck loads (equivalent to about 8 pickup truck loads) run $350-$500. We provide a firm quote before starting — the price we give you is the price you pay.' },
      { q: 'Is junk removal cheaper than renting a dumpster?', a: 'Usually, yes. A dumpster rental in the East Bay runs $400-$600 for a week, plus you need a permit if it goes on the street ($100+), and you still have to load it yourself. Our crew handles everything — loading, hauling, and disposal — often for less than the dumpster alone.' },
      { q: 'Do you offer same-day junk removal?', a: 'Yes. We offer same-day junk hauling for most East Bay locations when you book before noon. Call 341-260-0331 to check availability for today.' },
      { q: 'What items can\'t you haul?', a: 'We can\'t haul hazardous materials (paint, chemicals, oil, asbestos), medical waste, or anything requiring special environmental permits. Everything else — furniture, appliances, electronics, construction debris, yard waste — we handle it all.' },
    ],
    beforeAfterPhoto: { before: '/images/gallery/garage-cleanout-before.jpg', after: '/images/gallery/garage-cleanout-after.jpg', caption: 'Full garage cleanout — junk pile to clean driveway in one afternoon' },
    relatedServices: ['yard-cleanup', 'trailer-rental', 'landscaping'],
    relatedAreas: ['oakland', 'berkeley', 'san-francisco', 'hayward', 'fremont'],
  },

  'yard-cleanup': {
    slug: 'yard-cleanup',
    title: 'Yard Cleanup & Debris Removal',
    metaTitle: 'Yard Cleanup & Debris Removal in the East Bay | JB Lawn Care & Hauling',
    metaDescription: 'Professional yard cleanup and debris removal for overgrown lots, storm damage, and pre-sale property prep. Serving Oakland, Hayward, Fremont, and the East Bay. Call 341-260-0331.',
    heroKeyword: 'yard cleanup service East Bay',
    headline: 'Yard Cleanup & Debris Removal for East Bay Properties',
    subheadline: 'Overgrown lot, storm damage, or years of neglect — we clear it all and haul it away.',
    intro: "Some yards just need more than a mowing. Maybe the property has been vacant for months and the weeds are waist-high. Maybe a storm brought down branches across the whole backyard. Maybe you're buying or selling a home and the outdoor space needs serious work before anyone can use it. JB Lawn Care provides full yard cleanup services across Oakland, Hayward, Fremont, Berkeley, and the East Bay. We clear brush, pull weeds, remove debris, cut back overgrowth, and haul everything away — leaving you with a clean, usable outdoor space.",
    whatsIncluded: [
      'Overgrown vegetation removal (weeds, brush, vines)',
      'Branch and fallen tree limb removal',
      'Leaf and organic debris clearing',
      'Fence line and property line clearing',
      'Side yard and alley cleanouts',
      'Storm damage cleanup',
      'Pre-sale and move-in/move-out property prep',
      'All debris hauled away — nothing left behind',
    ],
    howItWorks: [
      { step: 1, title: 'Assess the Property', desc: 'We visit or review photos to understand the scope. Overgrown lot? Storm damage? Moving prep? We\'ll quote based on what actually needs to happen.' },
      { step: 2, title: 'Clear & Clean', desc: 'Our crew clears all vegetation, debris, and junk. We cut, rake, bag, and load everything into our truck and trailer.' },
      { step: 3, title: 'Haul & Finish', desc: 'All debris is removed from the property. We leave the yard clean, accessible, and ready for whatever comes next — mowing, landscaping, or just enjoying the space.' },
    ],
    pricingContext: 'Yard cleanup jobs typically range from $200 to $800 depending on lot size and severity of overgrowth. Small side-yard clearing starts around $150. Full-property cleanouts with heavy brush removal and hauling can run $500-$1,200. We always provide a quote before starting.',
    faqs: [
      { q: 'How long does a yard cleanup take?', a: 'Most residential yard cleanups take 2-4 hours for a standard lot. Heavily overgrown properties or large lots may require a full day. We\'ll give you a time estimate along with your quote.' },
      { q: 'Can you clean up a yard before I sell my house?', a: 'Absolutely — pre-sale cleanups are one of our most common requests. A clean yard dramatically improves curb appeal and can directly impact your sale price. We can usually complete the work within a few days of your call.' },
      { q: 'Do you haul away the debris after cleanup?', a: 'Yes. Full debris removal is always included. We don\'t leave piles on your curb or in your driveway. Everything goes into our truck and trailer and gets disposed of properly.' },
    ],
    beforeAfterPhoto: { before: '/images/gallery/side-yard-before.jpg', after: '/images/gallery/side-yard-after.jpg', caption: 'Overgrown side yard cleared and cleaned' },
    relatedServices: ['junk-hauling', 'lawn-mowing', 'landscaping'],
    relatedAreas: ['oakland', 'hayward', 'richmond', 'san-leandro'],
  },

  'bush-trimming': {
    slug: 'bush-trimming',
    title: 'Bush & Hedge Trimming',
    metaTitle: 'Bush & Hedge Trimming Service in the East Bay | JB Lawn Care & Hauling',
    metaDescription: 'Professional bush and hedge trimming for East Bay homes and businesses. Crisp, clean lines that boost curb appeal. Serving Oakland to Fremont. Call 341-260-0331.',
    heroKeyword: 'hedge trimming service East Bay',
    headline: 'Bush & Hedge Trimming Across the East Bay',
    subheadline: 'Overgrown bushes drag down your whole property. We shape them up fast.',
    intro: "Overgrown hedges and unruly bushes make even a nice property look neglected. They block windows, crowd walkways, and kill curb appeal. JB Lawn Care provides professional bush and hedge trimming across Oakland, Berkeley, Hayward, Fremont, and the East Bay. We shape shrubs to clean, crisp lines — or take them out entirely if that's what the property needs. Most trimming jobs take just a couple of hours, and we haul away all the clippings so you're not left with piles of branches on your lawn.",
    whatsIncluded: [
      'Hedge shaping and height reduction',
      'Shrub and bush trimming to clean lines',
      'Dead wood and diseased branch removal',
      'Overgrown bush cutting and reshaping',
      'Foundation planting maintenance',
      'Complete clipping cleanup and haul-away',
    ],
    howItWorks: [
      { step: 1, title: 'Quick Assessment', desc: 'Tell us what needs trimming — send photos or we\'ll swing by. We quote flat rates based on the number and size of bushes.' },
      { step: 2, title: 'Trim & Shape', desc: 'Our crew trims everything to clean, even lines. We work with the natural shape of each plant while keeping things tight and intentional.' },
      { step: 3, title: 'Clean Up', desc: 'All clippings and debris are collected and hauled away. Your property looks finished, not like someone just trimmed bushes.' },
    ],
    pricingContext: 'Bush and hedge trimming typically runs $100 to $350 depending on the number and size of shrubs. A few small bushes start around $75. A full property with 10+ large hedges can run $250-$400. Clipping removal is always included.',
    faqs: [
      { q: 'How often should hedges be trimmed?', a: 'Most hedges in the East Bay need trimming 2-4 times per year. Fast-growing varieties like privet or pittosporum may need quarterly attention. We can set you up on a recurring schedule so they never get out of hand.' },
      { q: 'Can you remove bushes entirely?', a: 'Yes. If a bush is dead, diseased, or just in the way, we can cut it down and remove the stump. We can also clear overgrown foundation plantings and replace them with something cleaner.' },
      { q: 'Do you haul away the clippings?', a: 'Always. We never leave piles of branches or clippings behind. Everything gets loaded into our truck and disposed of properly.' },
    ],
    beforeAfterPhoto: { before: '/images/gallery/bush-removal-before.jpg', after: '/images/gallery/bush-removal-after.jpg', caption: 'Overgrown sidewalk bush removed and cleared' },
    relatedServices: ['lawn-mowing', 'mulching', 'yard-cleanup'],
    relatedAreas: ['oakland', 'berkeley', 'san-leandro', 'fremont'],
  },

  'mulching': {
    slug: 'mulching',
    title: 'Mulching & Bed Maintenance',
    metaTitle: 'Mulching & Flower Bed Maintenance in the East Bay | JB Lawn Care & Hauling',
    metaDescription: 'Fresh mulch, clean edges, and weed-free beds for East Bay homes. Protect your plants and boost curb appeal with professional mulching service. Call 341-260-0331.',
    heroKeyword: 'mulching service East Bay',
    headline: 'Mulching & Bed Maintenance for East Bay Properties',
    subheadline: 'Fresh mulch and clean edges make any yard look professionally maintained — instantly.',
    intro: "Mulching is one of the fastest, most affordable ways to make your entire property look polished. It suppresses weeds, retains moisture, regulates soil temperature, and gives garden beds that clean, finished look that ties everything together. JB Lawn Care provides mulching and bed maintenance services across Oakland, Hayward, Fremont, Berkeley, and the East Bay. We pull the weeds, define the edges, and lay fresh mulch — so your beds look sharp and your plants stay healthy year-round.",
    whatsIncluded: [
      'Weed removal from all beds and borders',
      'Bed edge defining and re-cutting',
      'Old mulch removal when necessary',
      'Fresh mulch delivery and installation (bark, wood chips, or rubber)',
      'Even spreading to proper depth (2-3 inches)',
      'Cleanup of all walkways and hardscape after installation',
    ],
    howItWorks: [
      { step: 1, title: 'Measure & Quote', desc: 'We measure your beds and calculate material needs. You pick your mulch type and we give you a flat-rate price including materials, delivery, and labor.' },
      { step: 2, title: 'Prep the Beds', desc: 'We pull weeds, remove old mulch if needed, and redefine edges with a clean, sharp cut line.' },
      { step: 3, title: 'Mulch & Finish', desc: 'Fresh mulch is spread evenly to the proper depth. All walkways and driveways are blown clean. Your beds look brand new.' },
    ],
    pricingContext: 'Mulching typically runs $150 to $400 for a standard residential property, depending on total bed area and mulch type. This includes materials, delivery, and installation. Bark mulch is the most popular option in the East Bay. We buy in bulk and pass the savings on.',
    faqs: [
      { q: 'How often should I mulch my flower beds?', a: 'Most beds benefit from fresh mulch once a year, typically in spring. If your mulch breaks down quickly or you have a lot of weed pressure, twice a year (spring and fall) keeps things looking clean.' },
      { q: 'What type of mulch is best for East Bay gardens?', a: 'Bark mulch and wood chips are the most popular and effective for East Bay properties. They retain moisture well in our dry summers and break down slowly. We can also do rubber mulch for low-maintenance areas.' },
      { q: 'Do you remove weeds before mulching?', a: 'Always. Laying mulch over existing weeds just creates problems. We pull all weeds and clear the beds before any new mulch goes down.' },
    ],
    beforeAfterPhoto: { before: '/images/gallery/front-mulch-before.jpg', after: '/images/gallery/front-mulch-after.jpg', caption: 'Bare dirt strip transformed with fresh mulch and plants' },
    relatedServices: ['landscaping', 'lawn-mowing', 'bush-trimming'],
    relatedAreas: ['oakland', 'walnut-creek', 'pleasanton', 'dublin'],
  },

  'trailer-rental': {
    slug: 'trailer-rental',
    title: '10-Yard Dump Trailer Rental',
    metaTitle: 'Dump Trailer Rental East Bay | 10-Yard | $550 Flat, 1 Ton Included | JB Lawn Care',
    metaDescription: 'Rent a 10-yard dump trailer in the East Bay for a flat $550. Drop-off, pickup, and 1 ton of disposal included. Hayward to Vallejo. Call 341-260-0331.',
    heroKeyword: 'dump trailer rental East Bay',
    headline: '10-Yard Dump Trailer Rental in the East Bay',
    subheadline: 'One flat $550 price. We drop it off, you fill it, we haul it away. 1 ton of disposal included.',
    intro: "Not every job needs a full junk removal crew. Sometimes you just need a trailer to load at your own pace: a garage cleanout over the weekend, a small demolition project, or clearing out a rental property between tenants. JB Lawn Care offers 10-yard dump trailer rentals across the East Bay, from Hayward to Vallejo and everywhere in between. Our heavy-duty trailer handles junk, yard debris, construction waste, old furniture, and more. It's one flat price of $550: we drop the trailer off, pick it up when you're done, and the first ton of disposal is included.",
    whatsIncluded: [
      'Heavy-duty 10-yard dump trailer (equivalent to about 4 pickup truck loads)',
      'Drop-off at your property on your schedule',
      'Keep it for up to 7 days',
      '1 ton of disposal fees included',
      'Pickup when you\'re done, just call us',
      'Serving Hayward, Oakland, Fremont, and north to Vallejo',
    ],
    howItWorks: [
      { step: 1, title: 'Reserve Your Trailer', desc: 'Call or book online to reserve a date. We\'ll confirm availability and schedule delivery to your property.' },
      { step: 2, title: 'Fill It Up', desc: 'Load the trailer at your own pace, for up to 7 days. The 10-yard capacity handles most residential cleanout projects in a single load.' },
      { step: 3, title: 'We Pick Up & Dispose', desc: 'Call us when you\'re done. We pick up the loaded trailer and handle all disposal, with the first ton of dump fees included.' },
    ],
    pricingContext: 'Trailer rental is one flat rate of $550. That covers drop-off, pickup, up to 7 days on your property, and 1 ton of disposal. Additional disposal beyond 1 ton is billed at cost, and we\'ll tell you up front if your load looks heavy (concrete, dirt and roofing add weight fast).',
    faqs: [
      { q: 'How much does it cost to rent your dump trailer?', a: 'A flat $550. That includes drop-off, pickup, up to 7 days, and 1 ton of disposal fees. Anything over 1 ton is billed at cost.' },
      { q: 'How big is a 10-yard dump trailer?', a: 'A 10-yard trailer holds roughly the equivalent of 4 full pickup truck loads. It\'s large enough for most garage cleanouts, small renovation debris, or yard waste from a standard residential lot.' },
      { q: 'What can I put in the dump trailer?', a: 'Household junk, furniture, appliances, construction debris (wood, drywall, concrete in small amounts), yard waste, old fencing, carpet, and general refuse. No hazardous materials, tires, or paint.' },
      { q: 'How far in advance do I need to book?', a: 'We recommend booking 2-3 days ahead, especially on weekends. Same-day or next-day delivery is sometimes available, call 341-260-0331 to check.' },
    ],
    beforeAfterPhoto: { before: '/images/gallery/backyard-junk-before.jpg', after: '/images/gallery/backyard-junk-after.jpg', caption: 'Backyard cleanout using our dump trailer, before and after' },
    relatedServices: ['junk-hauling', 'yard-cleanup', 'landscaping'],
    relatedAreas: ['hayward', 'oakland', 'fremont', 'richmond'],
  },

  'gutter-cleaning': {
    slug: 'gutter-cleaning',
    title: 'Gutter Cleaning',
    metaTitle: 'Gutter Cleaning in the East Bay | Before the Rainy Season | JB Lawn Care',
    metaDescription: 'East Bay gutter cleaning before the rain does damage. JB clears every gutter by hand, checks each downspout drains, and hauls the debris away. Free quotes. Call 341-260-0331.',
    heroKeyword: 'gutter cleaning East Bay',
    headline: 'Gutter Cleaning for East Bay Homes',
    subheadline: 'Clear gutters before the next storm. We clean them out by hand, check every downspout, and haul the mess away.',
    intro: "Clogged gutters don't look like much from the street, but when the rain comes the water has nowhere to go. It spills over the edge, soaks the ground along your foundation, stains siding, and rots fascia boards. East Bay gutters fill fast in the fall, when oaks, sycamores and other trees drop their leaves right before the rainy season starts. JB Lawn Care offers gutter cleaning across Oakland, Hayward, Fremont, Berkeley, Alameda, and the rest of the East Bay. We clear the gutters by hand, make sure the downspouts are draining, and take every bag of debris with us.",
    whatsIncluded: [
      'Leaves, needles, and debris cleared from all gutters by hand',
      'Downspouts checked to make sure water drains through',
      'Debris bagged and hauled away, nothing left on your roof or lawn',
      'A heads-up on anything we notice, like loose or sagging sections',
      'Easy to bundle with a fall yard cleanup or leaf removal',
    ],
    howItWorks: [
      { step: 1, title: 'Get a Free Quote', desc: "Call or book online and tell us about the house (how many stories, roughly how long the gutter runs are). A few photos help us give you a firm price." },
      { step: 2, title: 'We Clean It Out', desc: "Our crew clears every run of gutter by hand and checks that each downspout drains." },
      { step: 3, title: 'We Haul It Away', desc: "All the debris gets bagged and hauled off. We clean up the ground below so you're not left raking up what came out of the gutters." },
    ],
    pricingContext: "Gutter cleaning is priced by the size of the house, how many stories it has, and how full the gutters are. A single-story home with a light fall of leaves costs a lot less than a two-story home with gutters packed solid. We give you a flat price before we start, and it's easy to add gutter cleaning to a yard cleanup or leaf removal visit.",
    deepDive: {
      why: {
        label: 'Why It Matters',
        title: 'Why Gutters Need Cleaning Before the Rain',
        intro: "A gutter has one job: catch the water coming off your roof and send it down the downspout, away from the house. Once leaves and needles pack in, it can't do that job, and the water goes wherever it wants. Here's what that means for an East Bay home.",
        points: [
          {
            title: 'A Roof Sheds More Water Than You Think',
            text: "One inch of rain on a 1,000 square foot roof is about 620 gallons of water, according to Texas A&M AgriLife. A typical 1,500 square foot roof sends roughly 930 gallons into the gutters every inch of rain. When the gutters are clogged, that water pours over the edge and lands right along your foundation, siding, and walkways.",
            sources: [{ label: 'Texas A&M AgriLife', url: 'https://agrilifetoday.tamu.edu/?p=313689' }],
          },
          {
            title: 'One Storm Can Clog a Clean Gutter',
            text: "Alameda County Public Works tells homeowners to clean gutters and downspouts twice a year, and warns that a single wind or rainstorm can clog a system that was draining fine. That's why the fall cleaning matters most: it clears out the leaf drop right before the heaviest rain of the year.",
            sources: [{ label: 'Alameda County Public Works', url: 'https://www.acpwa.org/acpwa-assets/docs/prepare-for-winter-storms/How_to_Be_Winter_Storm_Ready_SIjs.pdf' }],
          },
          {
            title: 'Standing Water Breeds Mosquitoes',
            text: "Clogged gutters hold water for days after a storm. The Alameda County Mosquito Abatement District asks residents to keep gutters and downspouts clean, and has found invasive Aedes aegypti mosquitoes in the county. UC researchers note these mosquitoes can breed in as little water as a bottle cap holds.",
            sources: [
              { label: 'Alameda County Mosquito Abatement District', url: 'https://mosquitoes.specialdistrict.org/acmad-encourages-alameda-county-residents-to-avoid-invasive-aedes-aegypti-mosquitoes-by-preventing-them-at-home' },
              { label: 'ACMAD guidelines', url: 'https://bawsca.org/uploads/userfiles/files/Rain%20Barrels/ACMAD_Guidelines.pdf' },
              { label: 'UC ANR', url: 'https://ucanr.edu/node/116411' },
            ],
          },
          {
            title: 'Dry Leaves in a Gutter Are Fire Fuel',
            text: "In fire season, the same leaves become a hazard. UC's Fire Network calls gutter debris one of the greatest fire hazards on a building, because embers that land in it can light the roof edge. The City of Oakland lists gutters as one of the places wind-blown embers land, which matters most for homes in the Oakland and Berkeley hills.",
            sources: [
              { label: 'UC ANR Fire Network', url: 'https://ucanr.edu/program/uc-anr-fire-network/gutters' },
              { label: 'City of Oakland', url: 'https://www.oaklandca.gov/Public-Safety-Streets/Fire/Wildfire-District-Inspections/Home-Hardening' },
            ],
          },
        ],
      },
      photos: [
        { src: '/images/gutters/gutter-clogged-leaves.jpg', alt: 'A gutter packed with dry leaves and needles under a tree', caption: 'Leaves packed into a gutter. Rain sits on top instead of reaching the downspout.' },
        { src: '/images/gutters/gutter-dripping-rain.jpg', alt: 'A white gutter dripping water out of its open end', caption: 'When debris backs a gutter up, water leaks out the ends and seams instead of draining.' },
        { src: '/images/gutters/gutter-clear-downspout.jpg', alt: 'A clean gutter and white downspout on a house', caption: 'A clear gutter and downspout carry water down and away from the house.' },
      ],
      diagram: {
        before: '/images/gutters/gutter-clogged-diagram.jpg',
        after: '/images/gutters/gutter-clear-diagram.jpg',
        beforeTitle: 'Clogged Gutter',
        beforeText: 'Leaves block the downspout, so rain spills over the edge and pools against the foundation.',
        afterTitle: 'Clear Gutter',
        afterText: 'Water runs through the gutter, down the downspout, and out away from the house.',
      },
      process: {
        label: 'How We Do It',
        title: 'How JB Cleans Your Gutters',
        intro: 'The same steps on every house, so nothing gets missed and nothing gets left behind.',
        steps: [
          { title: 'Firm Quote First', desc: 'Tell us how many stories the house has and roughly how long the gutter runs are, or send a few photos. You get a flat price before any work starts.' },
          { title: 'Every Run Cleared By Hand', desc: 'The crew scoops the leaves, needles, and packed debris out of every section of gutter, not just the spots you can see from the yard.' },
          { title: 'Every Downspout Checked', desc: 'A clean gutter does nothing if the downspout is plugged, so we check that water actually drains through each one.' },
          { title: 'Problems Pointed Out', desc: "If we see a loose hanger, a sagging section, or a leaking seam while we're up there, we tell you so you can deal with it before the rain does." },
          { title: 'Debris Bagged And Hauled', desc: 'Everything that comes out of the gutters goes into bags and leaves on our truck. You are not left with a pile to get rid of.' },
          { title: 'Ground Cleaned Up', desc: "Anything that falls during the job gets picked up, so you're not raking gutter muck out of your flower beds afterward." },
        ],
      },
      timing: {
        label: 'When To Book',
        title: 'The Best Times to Clean Gutters in the East Bay',
        items: [
          { when: 'Fall, After The Leaves Drop', why: 'The most important cleaning of the year. It clears the leaf drop before the heavy winter storms arrive.' },
          { when: 'After A Big Winter Storm', why: 'Wind and rain can refill a clean gutter fast. A quick check after a big storm keeps the water moving.' },
          { when: 'Late Spring, Before Fire Season', why: 'Homes under oaks and pines need a second cleaning so dry needles are out of the gutters before summer.' },
        ],
      },
    },
    faqs: [
      { q: 'How often should gutters be cleaned in the East Bay?', a: 'Twice a year for most homes, which is what Alameda County Public Works recommends. The fall cleaning matters most because it clears the leaf drop right before the rainy season. Homes under big oaks, pines, or sycamores often need a check after major storms too, since one windy storm can fill a gutter again.' },
      { q: 'When is the best time to clean gutters in the Bay Area?', a: "Late fall, once most of the leaves have dropped and before the heaviest storms. In the East Bay that usually means late October through early December. If you missed that window, it's still worth doing in winter, because clogged gutters cause the most damage during the big storms of December through February." },
      { q: "What happens if I don't clean my gutters?", a: 'Water overflows the gutter instead of draining through the downspout. A 1,000 square foot roof sheds about 620 gallons per inch of rain, so that adds up fast. The water soaks the soil along your foundation, stains or rots siding and fascia, and in heavy storms can back up under the roof edge.' },
      { q: 'Can clogged gutters cause mosquitoes?', a: 'Yes. A clogged gutter holds standing water for days after a storm, and mosquitoes only need a small amount to breed. The Alameda County Mosquito Abatement District asks homeowners to keep gutters and downspouts clean, especially now that invasive Aedes aegypti mosquitoes have been found in the county.' },
      { q: 'Do gutter guards mean I never have to clean my gutters?', a: 'No. Guards keep out a lot of the big leaves, but UC fire experts note that screened gutters still need regular checks, because leaves still build up on top of the guard and along the roof edge. A guard cuts down how often you need a cleaning, but it does not end the need for one.' },
      { q: 'Is it safe to clean gutters myself?', a: "It can be, but ladders cause a lot of injuries. A CDC report estimated about 511,000 people in the U.S. were treated for ladder-related injuries in a single year. If your house is two stories, the ground is uneven, or you aren't comfortable working at the top of a ladder, hiring a crew is the safer call." },
      { q: 'How much does gutter cleaning cost?', a: "It depends on the size of the house, how many stories it has, and how packed the gutters are. A single-story home with a light leaf fall costs much less than a two-story home with gutters full of wet debris. JB gives you a flat price before starting, and it's often cheaper to bundle it with a yard cleanup." },
      { q: 'Do you haul away the debris?', a: 'Yes. Everything we pull out of the gutters is bagged and hauled away on our truck, and we pick up anything that falls to the ground during the job. You are not left with bags of wet leaves to fit into your green cart over the next few weeks.' },
    ],
    relatedServices: ['yard-cleanup', 'power-washing', 'junk-hauling'],
    relatedAreas: ['oakland', 'berkeley', 'alameda', 'hayward'],
  },

  'power-washing': {
    slug: 'power-washing',
    title: 'Power Washing',
    metaTitle: 'Power Washing in the East Bay | Driveways, Siding, Decks | JB Lawn Care',
    metaDescription: 'Professional power washing and soft washing for East Bay homes and businesses. Driveways, sidewalks, patios, decks, siding, fences, and roofs. Serving Oakland to Fremont. Call 341-260-0331.',
    heroKeyword: 'power washing East Bay',
    headline: 'Power Washing for East Bay Homes & Businesses',
    subheadline: 'Years of grime gone in an afternoon. Driveways, siding, decks, and more, cleaned right.',
    intro: "Dirt, algae, moss, and grime build up on every outdoor surface over time, and no amount of scrubbing by hand keeps up with it. A driveway that has gone gray, siding streaked with green, a deck that looks tired, a walkway slick with moss. JB Lawn Care provides professional power washing for homes and businesses across Oakland, Hayward, Fremont, Berkeley, and the entire East Bay. We clean hard surfaces with high-pressure washing and use gentler soft washing on siding, roofs, and anything that could be damaged by too much force. The result is a property that looks years newer, usually in a single visit.",
    whatsIncluded: [
      'Driveway, sidewalk, and walkway cleaning',
      'Patio, deck, and paver washing',
      'House siding and stucco (soft wash for delicate surfaces)',
      'Fence cleaning and restoration',
      'Roof soft washing to remove moss and algae',
      'Commercial storefronts, entryways, and parking areas',
      'Rust, oil, and stain treatment where possible',
      'Full cleanup, we leave the area rinsed and tidy',
    ],
    howItWorks: [
      { step: 1, title: 'Get a Free Estimate', desc: "Tell us what you need cleaned, or send a few photos. We'll assess the surfaces and give you a clear, flat-rate price with no hidden fees." },
      { step: 2, title: 'We Match the Method to the Surface', desc: "Hard surfaces like concrete and pavers get high-pressure washing. Delicate surfaces like siding and roofs get soft washing, lower pressure with the right cleaning solution, so nothing gets damaged." },
      { step: 3, title: 'We Clean & Rinse', desc: "Our crew does the work start to finish, then rinses everything down and cleans up. You come back to a property that looks like new." },
    ],
    pricingContext: "Power washing is priced by the surface and square footage, so a single driveway costs a lot less than a full house exterior plus driveway and deck. We quote flat rates after seeing the space (in person or by photo), and the price we give you is the price you pay, no hidden fees. Many customers bundle power washing with lawn care or a yard cleanup and we'll work it into one visit.",
    faqs: [
      { q: 'What can you power wash?', a: 'Just about any outdoor surface: driveways, sidewalks, walkways, patios, decks, pavers, house siding and stucco, fences, and roofs. We handle both residential properties and commercial spaces like storefronts, entryways, and parking areas.' },
      { q: 'Will power washing damage my siding or roof?', a: 'Not the way we do it. Siding, stucco, and roofs get soft washing instead of high pressure, lower pressure paired with a cleaning solution that lifts algae and grime without forcing water behind panels or stripping shingles. We match the method to the surface every time.' },
      { q: 'How often should I have my property power washed?', a: 'Most East Bay homes benefit from a wash once a year. Shaded or north-facing surfaces collect moss and algae faster in our damp winters and may need it more often. Driveways and high-traffic areas also show grime sooner than the rest of the house.' },
      { q: 'Do you do commercial power washing?', a: 'Yes. We clean storefronts, entryways, sidewalks, and parking areas for East Bay businesses. Regular washing keeps a commercial property looking cared for and removes the gum, oil, and grime that build up in high-traffic spots.' },
    ],
    relatedServices: ['yard-cleanup', 'junk-hauling', 'landscaping'],
    relatedAreas: ['oakland', 'hayward', 'fremont', 'san-leandro'],
  },
}

export const SERVICE_SLUGS = Object.keys(SERVICES_DATA)

// The matching option in the booking form, so a service page's Book button opens with it picked
export const BOOKING_NAMES: Record<string, string> = {
  'lawn-mowing': 'Lawn Mowing & Maintenance',
  'landscaping': 'Landscaping & Sod Installation',
  'junk-hauling': 'Junk Removal & Hauling',
  'yard-cleanup': 'Yard Cleanup & Debris',
  'bush-trimming': 'Bush & Hedge Trimming',
  'mulching': 'Mulching & Bed Care',
  'trailer-rental': 'Dump Trailer Rental',
  'power-washing': 'Power Washing',
  'gutter-cleaning': 'Gutter Cleaning',
}

export const SERVICE_NAMES: Record<string, string> = Object.fromEntries(
  Object.entries(SERVICES_DATA).map(([slug, data]) => [slug, data.title])
)