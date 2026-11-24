export const conditionGroups = [
  'Heel & Arch',
  'Tendons & Ankle',
  'Big Toe & Toe Deformities',
  'Ball of Foot & Toe Joints',
  'Skin & Nails',
  'Fractures, Arthritis & Gout',
  'Nerve Conditions',
  'Diabetic Foot',
] as const;

export type Condition = {
  slug: string;
  title: string;
  group: (typeof conditionGroups)[number];
  summary: string;
};

// Source: the doctor's Conditions list (Nov 2026). Order = menu order.
export const conditions: Condition[] = [
  // Heel & Arch
  { slug: 'plantar-fasciitis', title: 'Plantar Fasciitis', group: 'Heel & Arch', summary: 'Irritation of the thick band under the foot. It causes heel and arch pain, often worst with the first steps in the morning.' },
  { slug: 'heel-spurs', title: 'Heel Spurs', group: 'Heel & Arch', summary: 'A small bony growth under the heel. It often goes with plantar fasciitis and can usually be treated without surgery.' },
  { slug: 'bursitis-of-the-foot-and-heel', title: 'Bursitis of the Foot and Heel', group: 'Heel & Arch', summary: 'A swollen, sore fluid sac near the heel or foot joints, often from pressure or overuse.' },
  { slug: 'haglunds-deformity', title: "Haglund's Deformity", group: 'Heel & Arch', summary: 'A bony bump at the back of the heel that rubs against shoes and irritates the Achilles tendon.' },
  { slug: 'flat-feet', title: 'Flat Feet', group: 'Heel & Arch', summary: 'When the arch is low or missing, feet and legs can tire and hurt. Supports and exercises often help, in adults and children.' },
  { slug: 'high-arches', title: 'High Arches', group: 'Heel & Arch', summary: 'A very high arch puts extra pressure on the heel and ball of the foot and can make the ankle unstable.' },

  // Tendons & Ankle
  { slug: 'achilles-tendinitis', title: 'Achilles Tendinitis', group: 'Tendons & Ankle', summary: 'Pain and stiffness in the thick tendon at the back of the ankle, common in runners and active people.' },
  { slug: 'achilles-tendon-rupture', title: 'Achilles Tendon Rupture', group: 'Tendons & Ankle', summary: 'A sudden tear of the Achilles tendon, often with a pop and trouble pushing off the foot. It needs quick care.' },
  { slug: 'posterior-tibial-tendon-dysfunction', title: 'Posterior Tibial Tendon Dysfunction', group: 'Tendons & Ankle', summary: 'A weak or sore tendon on the inner ankle that can lead to a flattened arch and ankle pain.' },
  { slug: 'peroneal-tendinitis', title: 'Peroneal Tendinitis', group: 'Tendons & Ankle', summary: 'Pain along the outside of the ankle and foot from irritated peroneal tendons.' },
  { slug: 'tendonitis-and-tears', title: 'Tendonitis & Tissue Tears', group: 'Tendons & Ankle', summary: 'Overuse or sudden injury can inflame or tear tendons and soft tissue around the foot and ankle.' },
  { slug: 'ankle-sprains', title: 'Ankle Sprains', group: 'Tendons & Ankle', summary: 'Stretched or torn ligaments from a twist or roll. Good early care helps prevent a weak, unstable ankle later.' },

  // Big Toe & Toe Deformities
  { slug: 'bunions', title: 'Bunions', group: 'Big Toe & Toe Deformities', summary: 'A bony bump at the base of the big toe that grows slowly over time. Early care can ease pain and slow the change.' },
  { slug: 'tailors-bunion', title: "Tailor's Bunion (Bunionette)", group: 'Big Toe & Toe Deformities', summary: 'A bump on the outside of the foot at the base of the little toe that rubs in shoes.' },
  { slug: 'hammertoes', title: 'Hammertoes', group: 'Big Toe & Toe Deformities', summary: 'A toe that bends up at the middle joint like a hammer. It can rub, form corns and hurt in shoes.' },
  { slug: 'claw-toes-and-mallet-toes', title: 'Claw Toes and Mallet Toes', group: 'Big Toe & Toe Deformities', summary: 'Toes that curl or bend down at the tip. Early care keeps them flexible and easier to treat.' },
  { slug: 'hallux-rigidus', title: 'Hallux Rigidus', group: 'Big Toe & Toe Deformities', summary: 'A stiff, painful big toe joint, often from arthritis, that makes walking and bending hard.' },

  // Ball of Foot & Toe Joints
  { slug: 'turf-toe', title: 'Turf Toe', group: 'Ball of Foot & Toe Joints', summary: 'A sprain of the big toe joint, common in sports played on hard or artificial ground.' },
  { slug: 'plantar-plate-tears', title: 'Plantar Plate Tears', group: 'Ball of Foot & Toe Joints', summary: 'A tear in the tissue under a toe joint that causes ball-of-foot pain and a toe that drifts.' },
  { slug: 'capsulitis', title: 'Capsulitis', group: 'Ball of Foot & Toe Joints', summary: 'Swelling of the tissue around a toe joint, often the second toe, with pain in the ball of the foot.' },
  { slug: 'sesamoiditis', title: 'Sesamoiditis', group: 'Ball of Foot & Toe Joints', summary: 'Sore, inflamed tiny bones under the big toe joint, common in runners and dancers.' },
  { slug: 'metatarsalgia', title: 'Metatarsalgia', group: 'Ball of Foot & Toe Joints', summary: 'Pain and bruise-like soreness in the ball of the foot, often from pressure or overuse.' },
  { slug: 'mortons-neuroma', title: "Morton's Neuroma", group: 'Ball of Foot & Toe Joints', summary: 'A pinched nerve between the toes that feels like burning, tingling or a pebble in the shoe.' },

  // Skin & Nails
  { slug: 'ingrown-toenails', title: 'Ingrown Toenails', group: 'Skin & Nails', summary: 'The edge of a nail grows into the skin, causing pain, redness and sometimes infection.' },
  { slug: 'toenail-fungus', title: 'Toenail Fungus (Onychomycosis)', group: 'Skin & Nails', summary: 'A common infection that makes nails thick, yellow and brittle.' },
  { slug: 'athletes-foot', title: "Athlete's Foot (Tinea Pedis)", group: 'Skin & Nails', summary: 'Itching, peeling and redness between the toes that can keep coming back.' },
  { slug: 'plantar-warts', title: 'Plantar Warts', group: 'Skin & Nails', summary: 'Warts on the bottom of the foot that can be painful when you walk.' },
  { slug: 'corns-and-calluses', title: 'Corns and Calluses', group: 'Skin & Nails', summary: 'Hard, thick skin from rubbing and pressure. Safe care removes the pain and the cause.' },
  { slug: 'blisters', title: 'Blisters', group: 'Skin & Nails', summary: 'Fluid-filled bubbles from friction. Proper care helps them heal and stops infection.' },
  { slug: 'dry-cracked-heels', title: 'Dry, Cracked Heels (Heel Fissures)', group: 'Skin & Nails', summary: 'Dry heels that split and can bleed or hurt. We treat the skin and the reason it cracks.' },

  // Fractures, Arthritis & Gout
  { slug: 'fractures', title: 'Foot and Ankle Fractures', group: 'Fractures, Arthritis & Gout', summary: 'Broken bones in the foot or ankle need careful care to heal in the right position.' },
  { slug: 'stress-fractures', title: 'Stress Fractures', group: 'Fractures, Arthritis & Gout', summary: 'Tiny cracks in a bone from repeated stress, common in runners and athletes.' },
  { slug: 'osteoarthritis-of-the-foot-and-ankle', title: 'Osteoarthritis of the Foot and Ankle', group: 'Fractures, Arthritis & Gout', summary: 'Wear of joint cartilage that causes stiffness, swelling and pain with movement.' },
  { slug: 'rheumatoid-arthritis-of-the-foot', title: 'Rheumatoid Arthritis of the Foot', group: 'Fractures, Arthritis & Gout', summary: 'An autoimmune joint disease that can swell and change the shape of the foot and toes.' },
  { slug: 'arthritis', title: 'Foot and Ankle Arthritis', group: 'Fractures, Arthritis & Gout', summary: 'Joint wear and inflammation that cause stiffness and pain in the foot and ankle.' },
  { slug: 'gout', title: 'Gout', group: 'Fractures, Arthritis & Gout', summary: 'A form of arthritis that causes sudden, severe joint pain, most often in the big toe.' },

  // Nerve Conditions
  { slug: 'peripheral-neuropathy', title: 'Peripheral Neuropathy', group: 'Nerve Conditions', summary: 'Damaged nerves in the feet can cause numbness, tingling, burning or weakness.' },
  { slug: 'diabetic-neuropathy', title: 'Diabetic Neuropathy', group: 'Nerve Conditions', summary: 'Nerve damage linked to diabetes. It can cause numbness, tingling or burning, and makes foot checks very important.' },
  { slug: 'tarsal-tunnel-syndrome', title: 'Tarsal Tunnel Syndrome', group: 'Nerve Conditions', summary: 'A pinched nerve at the inner ankle that causes burning, tingling or shooting pain in the foot.' },

  // Diabetic Foot
  { slug: 'foot-ulcers', title: 'Leg, Ankle and Foot Ulcers', group: 'Diabetic Foot', summary: 'Open sores that heal slowly need prompt, expert care, including diabetic wound care, to prevent infection.' },
  { slug: 'diabetic-foot-infections', title: 'Diabetic Foot Infections', group: 'Diabetic Foot', summary: 'Infections can grow fast when diabetes reduces feeling and blood flow. Early care protects the foot.' },
  { slug: 'charcot-foot', title: 'Charcot Foot (Charcot Neuroarthropathy)', group: 'Diabetic Foot', summary: 'Weak, numb bones and joints in the foot can break down and change shape without much pain.' },
];
