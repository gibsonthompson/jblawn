// Gutter cleaning is seasonal: the homepage pitch follows the time of year
export function gutterSeason(month: number) {
  if (month >= 8 && month <= 10) return { pill: 'Leaf season: book gutter cleaning before the storms', eyebrow: 'Leaf Season Is Here', title: 'Get Your Gutters Cleaned Before The First Big Storm' }
  if (month === 11 || month <= 2) return { pill: 'Rainy season: gutter cleaning now booking', eyebrow: 'Rainy Season Is Here', title: 'Clogged Gutters Do Their Damage In The Storms' }
  if (month <= 4) return { pill: 'Spring gutter cleaning before fire season', eyebrow: 'Before Fire Season', title: 'Clear The Dry Leaves Out Of Your Gutters' }
  return { pill: 'Book your fall gutter cleaning early', eyebrow: 'Plan Ahead For Fall', title: 'Get On The Schedule Before Leaf Season' }
}
