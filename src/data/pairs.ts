// Condition pages and service pages that cover the same topic. Each links to the other.
const pairs = [
  { condition: 'bunions', service: 'bunions', name: 'bunions' },
  { condition: 'gout', service: 'gout', name: 'gout' },
  { condition: 'plantar-fasciitis', service: 'plantar-fasciitis', name: 'plantar fasciitis' },
  { condition: 'plantar-warts', service: 'plantar-warts', name: 'plantar warts' },
  { condition: 'arthritis', service: 'arthritis', name: 'arthritis' },
  { condition: 'fractures', service: 'fractures', name: 'fractures' },
  { condition: 'athletes-foot', service: 'athletes-foot', name: "athlete's foot" },
  { condition: 'toenail-fungus', service: 'toenail-fungus', name: 'toenail fungus' },
  { condition: 'ingrown-toenails', service: 'ingrown-toenail', name: 'ingrown toenails' },
  { condition: 'diabetic-neuropathy', service: 'neuropathy', name: 'diabetic neuropathy' },
  { condition: 'peripheral-neuropathy', service: 'neuropathy', name: 'peripheral neuropathy' },
  { condition: 'tendonitis-and-tears', service: 'tendonitis', name: 'tendonitis and tears' },
  { condition: 'foot-ulcers', service: 'wound-care', name: 'foot ulcers' },
  { condition: 'heel-spurs', service: 'heel-pain', name: 'heel spurs' },
  { condition: 'ankle-sprains', service: 'sports-injuries', name: 'ankle sprains' },
];

/** On a condition page: links to the service that treats it. */
export function serviceLinksFor(conditionSlug: string) {
  return pairs
    .filter((p) => p.condition === conditionSlug)
    .map((p) => ({ href: `/services/${p.service}/`, label: `How we treat ${p.name}` }));
}

/** On a service page: links to the condition pages about the same topic. */
export function conditionLinksFor(serviceSlug: string) {
  return pairs
    .filter((p) => p.service === serviceSlug)
    .map((p) => ({ href: `/conditions/${p.condition}/`, label: `About ${p.name}: symptoms and causes` }));
}
