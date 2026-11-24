// Plain-English content for the conditions added from the doctor's list (Nov 2026).
// Photos: /public/images/<slug>-1.jpg, -2.jpg, -3.jpg. Doctors should review the medical wording.
import type { Topic } from './topics';

type Pair = [string, string];
type In = {
  name: string;
  hook: Pair;
  intro: string;
  signs: [string, string, string, string];
  causes: [Pair, Pair, Pair, Pair];
  care: [Pair, Pair, Pair, Pair];
  band: [string, string, string];
  faqs: [Pair, Pair, Pair];
  alts: [string, string, string];
  causesHead?: Pair;
  careHead?: Pair;
};

const mk = (slug: string, o: In): Topic => ({
  prefix: slug,
  introKicker: `Understanding ${o.name}`,
  introPre: o.hook[0],
  introEm: o.hook[1],
  intro: o.intro,
  signs: [...o.signs],
  causesKicker: 'Common causes',
  causesPre: (o.causesHead ?? ['What often ', 'leads to it.'])[0],
  causesEm: (o.causesHead ?? ['What often ', 'leads to it.'])[1],
  causes: o.causes.map(([t, d]) => ({ t, d })),
  carePre: (o.careHead ?? ['A plan that fits ', 'you.'])[0],
  careEm: (o.careHead ?? ['A plan that fits ', 'you.'])[1],
  care: o.care.map(([t, d]) => ({ t, d })),
  bandKicker: 'Our approach',
  bandPre: o.band[0],
  bandEm: o.band[1],
  bandText: o.band[2],
  faqs: o.faqs.map(([q, a]) => ({ q, a })),
  alts: [...o.alts],
});

export const moreTopics: Record<string, Topic> = {
  'achilles-tendinitis': mk('achilles-tendinitis', {
    name: 'Achilles tendinitis',
    hook: ['Pain at the back of the ankle? ', 'Treat it early.'],
    intro: 'The Achilles is the thick tendon that joins your calf to your heel. When it gets sore and swollen, every step and every push-off can hurt. Early care helps it heal and helps keep it from tearing.',
    signs: ['Pain or stiffness above the heel, worst in the morning', 'Soreness that grows during or after activity', 'Swelling or a thick feeling in the tendon', 'Pain when you rise onto your toes'],
    causes: [['Too much, too soon', 'A sudden jump in running, jumping or training.'], ['Tight calf muscles', 'A tight calf pulls hard on the tendon with each step.'], ['Worn or stiff shoes', 'Poor support and hard heel counters add strain.'], ['Foot shape', 'Flat feet can make the tendon work harder.']],
    care: [['Careful exam', 'We check the tendon, your calf and how you walk or run.'], ['Imaging when needed', 'In-office X-ray or ultrasound can show the tendon and rule out a tear.'], ['Healing care', 'Rest from the painful activity, heel lifts, stretching, supports and MLS laser therapy.'], ['Safe return', 'A step-by-step plan for strength and activity. Surgery is rare and only after other care has failed.']],
    band: ['Calm the tendon. ', 'Keep moving.', 'We help you stay active while the tendon heals, with clear rules on what is safe.'],
    faqs: [['Should I stop running?', 'Often you can cut back instead of stopping. We tell you what amount and type of activity is safe.'], ['How long does it take to heal?', 'Mild cases settle in a few weeks. Long-standing cases can take a few months.'], ['Can it turn into a tear?', 'Yes, an angry tendon can tear. That is why early care matters.']],
    alts: ['Runner holding her sore Achilles tendon outdoors', 'Woman with pain at the back of her ankle', 'Close view of a sore Achilles tendon on a runner'],
  }),

  'achilles-tendon-rupture': mk('achilles-tendon-rupture', {
    name: 'Achilles tendon rupture',
    hook: ['A sudden pop at the heel? ', 'Get seen quickly.'],
    intro: 'A rupture is a full or partial tear of the Achilles tendon. It often happens in sports with sudden pushing off. Quick care gives the best chance of a strong recovery.',
    signs: ['A pop or snap at the back of the ankle', 'Sudden sharp pain, like a kick to the heel', 'Swelling and bruising above the heel', 'Trouble pushing off or standing on tiptoe'],
    causes: [['Sudden effort', 'Sprinting, jumping or a quick change of direction.'], ['Long-standing tendon pain', 'An irritated tendon is weaker and tears more easily.'], ['Age and activity', 'Active adults in their 30s to 50s are often affected.'], ['Some medicines', 'Certain antibiotics and steroid shots can raise the risk.']],
    care: [['Fast exam', 'We test the calf and check for a gap in the tendon.'], ['Imaging', 'Ultrasound or MRI shows how much of the tendon is torn.'], ['Treatment choice', 'Some tears heal in a boot or cast. Others do better with repair surgery. We explain both.'], ['Rehab', 'Guided strengthening helps you walk, then run, again with confidence.']],
    band: ['Heal strong. ', 'Step with confidence.', 'We plan your recovery around your job, your sport and your goals.'],
    faqs: [['Do I always need surgery?', 'No. Some people heal well without it. The best choice depends on the tear, your age and your activity.'], ['What should I do right away?', 'Stop activity, rest the leg, and call us the same day. Do not wait.'], ['When can I go back to sport?', 'Most people need several months. We give you a clear timeline.']],
    alts: ['Person holding the back of a painful ankle', 'Runner clutching her injured ankle on the road', 'Woman with sudden ankle and heel pain'],
    causesHead: ['Why it ', 'can happen.'],
  }),

  'posterior-tibial-tendon-dysfunction': mk('posterior-tibial-tendon-dysfunction', {
    name: 'posterior tibial tendon dysfunction',
    hook: ['A sore inner ankle and a falling arch? ', 'It may be this tendon.'],
    intro: 'The posterior tibial tendon runs along the inside of the ankle and holds up your arch. When it is weak or torn, the arch can slowly flatten and the ankle can hurt and swell. Early care can often stop the change.',
    signs: ['Pain and swelling on the inside of the ankle', 'An arch that looks lower than before', 'Heel that tilts outward, ankle that rolls in', 'Pain on the outside of the ankle in later stages'],
    causes: [['Overuse', 'Years of standing, walking or running on a tired tendon.'], ['Flat feet', 'A low arch puts more load on the tendon.'], ['Age and weight', 'Middle-aged adults and added body weight raise the risk.'], ['Injury or health issues', 'A twist, diabetes or high blood pressure can play a part.']],
    care: [['Detailed exam', 'We watch you stand, walk and rise on your toes.'], ['Imaging', 'X-rays show the arch. MRI or ultrasound can show the tendon.'], ['Support', 'Custom orthotics, braces or a boot take strain off the tendon.'], ['Advanced options', 'Laser therapy, therapy exercises and, in later stages, surgery to restore the arch.']],
    band: ['Hold the arch. ', 'Keep the ankle steady.', 'The earlier we start, the more likely simple care is enough.'],
    faqs: [['Is this the same as flat feet?', 'No. Many people have flat feet without pain. This is when the tendon is injured and the arch is falling.'], ['Will an insole fix it?', 'In early stages, custom supports and bracing often help a lot. Later stages may need more.'], ['Does it get worse?', 'It can. That is why we like to see it early.']],
    alts: ['Woman rubbing her inner ankle in pain', 'Person holding a painful ankle while seated', 'Close view of an ankle with inner pain'],
  }),

  'peroneal-tendinitis': mk('peroneal-tendinitis', {
    name: 'peroneal tendinitis',
    hook: ['Pain on the outside of the ankle? ', 'Check the peroneal tendons.'],
    intro: 'Two peroneal tendons run behind the outer ankle bone. They help keep your ankle steady. When they get irritated, the outside of the ankle and foot can ache and swell.',
    signs: ['Pain and swelling on the outside of the ankle', 'Pain that grows with activity and eases with rest', 'A feeling that the ankle is weak or unstable', 'Warmth or tenderness behind the outer ankle bone'],
    causes: [['Repeated sprains', 'Old ankle sprains leave the tendons strained.'], ['Overuse', 'Running on slopes or uneven ground and sudden training jumps.'], ['High arches', 'A high arch rolls weight to the outer foot.'], ['Poor shoes', 'Worn shoes and little support add stress.']],
    care: [['Careful exam', 'We check strength, motion and ankle stability.'], ['Imaging', 'Ultrasound or MRI can show swelling or a tear.'], ['Healing care', 'Rest, a brace, orthotics, therapy exercises and MLS laser therapy.'], ['Advanced care', 'Surgery is for tears or tendons that stay unstable after other care.']],
    band: ['Steady ankle. ', 'Strong stride.', 'We treat the tendon and the reason it got sore so it does not come back.'],
    faqs: [['Is this a sprain?', 'It can follow a sprain or happen with one. An exam tells them apart.'], ['Can I keep exercising?', 'Often yes with changes. We tell you which activities are safe.'], ['How long will it take?', 'Many people improve in 6 to 12 weeks with the right plan.']],
    alts: ['Runner holding the outside of his ankle', 'Man with pain on the outer ankle on a path', 'Athlete grabbing a sore ankle on the ground'],
  }),

  'bursitis-of-the-foot-and-heel': mk('bursitis-of-the-foot-and-heel', {
    name: 'bursitis of the foot and heel',
    hook: ['A sore, puffy spot near the heel? ', 'It may be a bursa.'],
    intro: 'A bursa is a small fluid pad that cushions bone, skin and tendon. When it gets irritated it swells and hurts. This often happens at the back or bottom of the heel and at joints of the foot.',
    signs: ['A tender, swollen spot near the heel or a joint', 'Pain with pressure from shoes', 'Redness or warmth over the area', 'Pain that grows when you stand or walk'],
    causes: [['Shoe pressure', 'Stiff or tight shoes rub the same spot all day.'], ['Overuse', 'Running, jumping or standing for long hours.'], ['Bone shape', 'A heel bump or bunion can pinch the bursa.'], ['Arthritis or gout', 'Joint disease can inflame nearby bursae.']],
    care: [['Exam and history', 'We find the exact spot and what is irritating it.'], ['Imaging', 'X-ray or ultrasound can check the bone and the fluid pad.'], ['Relief', 'Shoe changes, padding, ice, anti-inflammatory care and MLS laser therapy.'], ['More options', 'A targeted injection may help. Surgery is rare.']],
    band: ['Take the pressure off. ', 'Get back on your feet.', 'Small changes to shoes and padding often make a big difference.'],
    faqs: [['Is bursitis an infection?', 'Usually not. If the area is hot, very red and you have a fever, call us right away.'], ['Will it come back?', 'It can if the pressure stays the same. We help you fix the cause.'], ['Do I need a shot?', 'Not always. We start with simple care.']],
    alts: ['Close view of a sore, swollen heel', 'Woman holding her painful heel at home', 'Barefoot person touching a tender spot on the foot'],
  }),

  'haglunds-deformity': mk('haglunds-deformity', {
    name: "Haglund's deformity",
    hook: ['A bump on the back of your heel? ', 'Shoes may be rubbing it.'],
    intro: "Haglund's deformity is a bony bump at the back of the heel. It can rub against shoes and irritate the Achilles tendon and the fluid pad nearby. It is sometimes called a pump bump.",
    signs: ['A hard bump on the back of the heel', 'Redness, swelling or a blister from shoes', 'Pain where the Achilles meets the heel', 'Pain that is worse in stiff shoes'],
    causes: [['Heel shape', 'Some people are born with a high or prominent heel bone.'], ['Stiff shoes', 'Pumps and hard heel backs press on the bump.'], ['Tight Achilles', 'A tight tendon pushes the heel into the shoe.'], ['High arches', 'They tilt the heel in a way that adds pressure.']],
    care: [['Exam and X-ray', 'An X-ray shows the size and shape of the bump.'], ['Shoe changes', 'Soft-backed shoes, heel lifts and pads reduce rubbing.'], ['Healing care', 'Stretching, orthotics, ice and MLS laser therapy calm the area.'], ['Surgery', 'If pain stays, a small procedure can reshape the heel bone. We explain what to expect.']],
    band: ['Less rubbing. ', 'More comfort.', 'Most people feel better with shoe changes and simple care.'],
    faqs: [['Will the bump go away?', 'The bone stays, but pain often settles with good care.'], ['Do I have to give up my shoes?', 'Not always. Softer backs and pads help a lot.'], ['When is surgery needed?', 'Only when pain lasts despite months of other care.']],
    alts: ['Close view of the back of a heel with a bump', 'Woman holding a sore heel indoors', 'Painful heel at the back of the foot'],
  }),

  'high-arches': mk('high-arches', {
    name: 'high arches',
    hook: ['A very high arch? ', 'It can strain the whole foot.'],
    intro: 'A high arch (pes cavus) means the middle of your foot does not touch the ground much. More weight lands on the heel and ball of the foot, which can cause pain and an unstable ankle.',
    signs: ['Pain in the heel or ball of the foot', 'Frequent ankle sprains or a weak ankle', 'Calluses under the heel or ball of the foot', 'Toes that curl or look like claws'],
    causes: [['Family traits', 'High arches often run in families.'], ['Nerve or muscle conditions', 'Some conditions change how foot muscles work.'], ['Past injury', 'A past foot or ankle injury can change the arch.'], ['Tight muscles', 'Tight calves and foot muscles pull the arch up.']],
    care: [['Full exam', 'We look at your arch, ankle strength and how you walk.'], ['Imaging', 'X-rays show the bones and alignment.'], ['Support', 'Custom orthotics spread pressure. Better shoes and padding help too.'], ['More care', 'Stretching, bracing and, rarely, surgery for pain or an unstable ankle.']],
    band: ['Spread the load. ', 'Ease the pain.', 'Custom supports often give the quickest relief.'],
    faqs: [['Are high arches bad?', 'Not always. They matter when they cause pain or ankle problems.'], ['Can children have it?', 'Yes. A child with a very high arch should be checked.'], ['Do orthotics help?', 'Yes. They add cushion and spread pressure across the foot.']],
    alts: ['Close view of a high-arched foot', 'Orthopedic arch insoles beside shoes', 'Podiatrist reviewing a foot X-ray with a patient'],
  }),

  'tailors-bunion': mk('tailors-bunion', {
    name: "tailor's bunion",
    hook: ['A bump by the little toe? ', 'That is a bunionette.'],
    intro: "A tailor's bunion (bunionette) is a bump on the outside of the foot at the base of the little toe. Shoes can rub it and make it red and sore.",
    signs: ['A bump on the outer edge of the foot', 'Redness and swelling by the little toe', 'Pain when wearing tight or narrow shoes', 'A callus or corn on the bump'],
    causes: [['Foot shape', 'A wide forefoot or a bone that angles outward.'], ['Narrow shoes', 'Tight toe boxes push the little toe inward.'], ['Family traits', 'It often runs in families.'], ['Loose ligaments', 'Flexible feet can let the bone drift.']],
    care: [['Exam and X-ray', 'We measure the angle of the bone.'], ['Footwear', 'Wide-toe shoes, pads and spacers take pressure off.'], ['Comfort care', 'Padding, orthotics, ice and anti-inflammatory care.'], ['Surgery', 'If pain stays, a small procedure can realign the bone. We talk through options first.']],
    band: ['Room for your toes. ', 'Relief for the bump.', 'Most people feel better with the right shoes and padding.'],
    faqs: [['Is it the same as a bunion?', 'It is a similar problem on the other side of the foot, at the little toe.'], ['Can it go away?', 'The bone shape stays, but pain often goes with good care.'], ['Is surgery common?', 'No. It is for lasting pain that other care does not fix.']],
    alts: ['Red, sore bump at the little toe', 'Person holding the side of her foot in pain', 'Close view of a foot with an outer toe bump'],
  }),

  hammertoes: mk('hammertoes', {
    name: 'hammertoes',
    hook: ['A toe bent like a hammer? ', 'Treat it before it stiffens.'],
    intro: 'A hammertoe bends up at the middle joint. At first the toe can still be straightened. Over time it can become stiff, rub on shoes and form corns. Early care keeps more options open.',
    signs: ['A toe that bends up at the middle joint', 'Corns or calluses on top of the toe', 'Pain or redness from shoes', 'A toe that no longer straightens'],
    causes: [['Muscle imbalance', 'Tight tendons pull the toe into a bent shape.'], ['Tight shoes', 'Short or narrow shoes bend the toes.'], ['Bunions and foot shape', 'Other forefoot problems crowd the toes.'], ['Nerve or joint disease', 'Some conditions change how toes move.']],
    care: [['Exam', 'We check if the toe is still flexible or already stiff.'], ['Simple fixes', 'Roomy shoes, pads, toe sleeves and exercises.'], ['Supports', 'Custom orthotics can ease pressure and slow the change.'], ['Surgery', 'A short outpatient procedure can straighten a stiff or painful toe.']],
    band: ['Straighter toes. ', 'Softer steps.', 'We start gently and only suggest surgery when it will really help.'],
    faqs: [['Can exercises fix it?', 'They help a flexible toe. A stiff toe may need other care.'], ['Will it get worse?', 'It often does slowly, so early care matters.'], ['Is surgery painful?', 'It is done as an outpatient and we help you plan pain control.']],
    alts: ['Close view of a toe bent like a hammer', 'Foot with curled lesser toes', 'Person with toe deformity looking at her foot'],
  }),

  'claw-toes-and-mallet-toes': mk('claw-toes-and-mallet-toes', {
    name: 'claw toes and mallet toes',
    hook: ['Toes that curl or bend down? ', 'We can help.'],
    intro: 'A claw toe curls at the middle and end joints. A mallet toe bends down at the tip. Both can cause corns, sores and pain in shoes. Early care can keep the toes flexible.',
    signs: ['Toes that curl under or bend at the tip', 'Corns or sores on the tip or top of the toe', 'Pain or pressure in shoes', 'Pain in the ball of the foot'],
    causes: [['Muscle imbalance', 'Weak or tight foot muscles pull the toes out of line.'], ['Nerve conditions', 'Nerve damage, such as from diabetes, can weaken toe muscles.'], ['High arches', 'They often come with curled toes.'], ['Shoes and injury', 'Tight shoes or a toe injury can start the bend.']],
    care: [['Exam', 'We check flexibility, skin and any nerve problems.'], ['Comfort care', 'Roomy shoes, padding, toe crests and exercises.'], ['Skin care', 'We safely trim corns and protect the skin.'], ['Surgery', 'Stiff, painful toes may need a small procedure to straighten them.']],
    band: ['Uncurl the pain. ', 'Make room to move.', 'We look for the cause so the toes stop curling further.'],
    faqs: [['Is this the same as a hammertoe?', 'They are similar. The difference is which toe joints bend.'], ['Should I worry if I have diabetes?', 'Yes. Curled toes can cause sores, so please have them checked.'], ['Can shoes help?', 'Yes. Deep toe boxes take pressure off the toes.']],
    alts: ['Close view of curled lesser toes', 'Foot with a toe bent down at the tip', 'Hands holding a foot with toe deformity'],
  }),

  'hallux-rigidus': mk('hallux-rigidus', {
    name: 'hallux rigidus',
    hook: ['A stiff, sore big toe? ', 'It may be arthritis.'],
    intro: 'Hallux rigidus is arthritis in the big toe joint. The joint gets stiff and painful, and bending it becomes hard. It matters because you bend this toe with every step.',
    signs: ['Pain and stiffness in the big toe', 'Trouble bending the toe when you walk', 'A bump on top of the toe joint', 'Pain that is worse in cold or damp weather'],
    causes: [['Wear and tear', 'Years of use wear down the joint cartilage.'], ['Foot shape', 'A long big toe bone or a flat foot adds stress.'], ['Past injury', 'A stubbed or jammed toe can start arthritis.'], ['Family history', 'It often runs in families.']],
    care: [['Exam and X-ray', 'X-rays show how much of the joint is worn.'], ['Footwear', 'Stiff-soled shoes and rocker soles help the toe move less.'], ['Relief', 'Custom orthotics, anti-inflammatory care, joint injections and MLS laser therapy.'], ['Surgery', 'Options range from cleaning the joint to fusing or replacing it. We explain each.']],
    band: ['Less pain. ', 'More steps.', 'We start with simple care and keep surgery for when it is truly needed.'],
    faqs: [['Is it the same as a bunion?', 'No. A bunion is a shifted toe. This is a stiff, worn joint.'], ['Will it get worse?', 'It can slowly. Good care helps control pain.'], ['Can I still exercise?', 'Yes, often with low-impact choices and the right shoes.']],
    alts: ['Person holding a painful big toe joint', 'Foot with a red, swollen big toe joint', 'Close view of an aching big toe'],
  }),

  'turf-toe': mk('turf-toe', {
    name: 'turf toe',
    hook: ['A jammed big toe? ', 'It may be turf toe.'],
    intro: 'Turf toe is a sprain of the ligaments at the base of the big toe. It is common in sports on hard or artificial ground, when the toe bends up too far. Rest and good care help it heal.',
    signs: ['Pain and swelling at the base of the big toe', 'Pain when pushing off or bending the toe', 'Bruising under the toe', 'A toe that feels loose or weak'],
    causes: [['Hard bend of the toe', 'Pushing off while the toe is forced upward.'], ['Hard playing surfaces', 'Artificial turf and firm ground add stress.'], ['Flexible shoes', 'Soft, bendy shoes let the toe bend too far.'], ['Repeated strain', 'Football, soccer, dance and running add up.']],
    care: [['Exam', 'We test the toe joint for pain and looseness.'], ['Imaging', 'X-ray or MRI can show a bone injury or a bad tear.'], ['Protection', 'Rest, taping, a stiff insert or a walking boot.'], ['Return plan', 'Steps to get back to your sport. Rarely, a severe tear needs surgery.']],
    band: ['Protect the toe. ', 'Return with a plan.', 'Going back too fast can cause long-term stiffness, so we help you time it.'],
    faqs: [['How long until I can play?', 'Mild cases take a few weeks. Severe ones take months. We give you a timeline.'], ['Can I tape it?', 'Taping helps in some cases. We show you how.'], ['Does it need surgery?', 'Rarely, for severe tears or an unstable joint.']],
    alts: ['Athlete in cleats holding a sore foot', 'Player on the field gripping his foot', 'Soccer player with foot pain on the grass'],
  }),

  'plantar-plate-tears': mk('plantar-plate-tears', {
    name: 'plantar plate tears',
    hook: ['Ball-of-foot pain and a toe that drifts? ', 'Check the plantar plate.'],
    intro: 'The plantar plate is a tough pad under the base of each toe. It holds the toe in place. When it stretches or tears, the toe can lift, drift sideways and the ball of the foot can ache. This is most common at the second toe.',
    signs: ['Pain in the ball of the foot, like a pebble in the shoe', 'Swelling at the base of a toe', 'A toe that drifts or lifts off the ground', 'Pain that is worse when walking barefoot'],
    causes: [['Overload', 'Too much pressure on the ball of the foot over time.'], ['Long second toe or bunion', 'Foot shape adds strain on that joint.'], ['Tight calf', 'A tight calf pushes weight forward.'], ['Injury or steroid shots', 'A past injury or repeated shots in the area can weaken the plate.']],
    care: [['Exam', 'A simple test of the toe joint can show if the plate is loose.'], ['Imaging', 'Ultrasound or MRI shows the tear.'], ['Protection', 'Taping, a toe splint, orthotics and a stiff-soled shoe.'], ['Surgery', 'Tears that do not settle can be repaired with a small procedure.']],
    band: ['Hold the toe steady. ', 'Heal the joint.', 'Early care helps keep the toe straight and the pain down.'],
    faqs: [['Is it a neuroma?', 'The two feel alike. An exam helps us tell them apart.'], ['Will taping work?', 'In early cases, taping plus the right shoe often helps a lot.'], ['Can it heal on its own?', 'Small tears may, with protection. Others need more care.']],
    alts: ['Person holding the ball of her foot in pain', 'Foot with pain at the toe joints', 'Hands pressing a sore forefoot'],
  }),

  capsulitis: mk('capsulitis', {
    name: 'capsulitis of the toe joints',
    hook: ['Swelling at the base of a toe? ', 'It may be capsulitis.'],
    intro: 'Capsulitis is swelling and pain in the soft tissue around a toe joint, most often the second toe. It is often an early stage of a plantar plate problem. Early care can prevent a tear.',
    signs: ['Pain in the ball of the foot under one toe', 'Swelling at the base of the toe', 'A feeling of walking on a pebble or a bunched sock', 'A toe that starts to drift'],
    causes: [['Pressure on the ball of the foot', 'Too much load on one joint.'], ['Foot shape', 'A long second toe or a bunion.'], ['Tight calves', 'They push body weight forward.'], ['Shoes', 'High heels or thin soles add stress.']],
    care: [['Exam', 'We check each toe joint for swelling and looseness.'], ['Imaging', 'X-ray or ultrasound can rule out other causes.'], ['Relief', 'Padding, taping, orthotics, shoe changes and MLS laser therapy.'], ['Next steps', 'A targeted injection or surgery are rare and only after other care.']],
    band: ['Ease the joint. ', 'Stop it getting worse.', 'Catching capsulitis early often keeps it from becoming a tear.'],
    faqs: [['Is it serious?', 'It is common and treatable, but it can worsen if ignored.'], ['What shoes are best?', 'Cushioned shoes with a stiff sole and roomy toe box.'], ['How long does it last?', 'Many people improve in weeks to a few months with care.']],
    alts: ['Foot with a swollen toe joint', 'Person pinching a sore toe in pain', 'Close view of an aching toe joint'],
  }),

  sesamoiditis: mk('sesamoiditis', {
    name: 'sesamoiditis',
    hook: ['Pain under the big toe joint? ', 'Think sesamoids.'],
    intro: 'Sesamoids are two tiny bones under the big toe joint, inside a tendon. They absorb pressure when you push off. When they are inflamed or injured, the ball of the foot under the big toe hurts.',
    signs: ['Pain under the big toe joint', 'Pain that grows with pushing off or standing on tiptoe', 'Swelling or bruising there', 'Trouble bending the big toe'],
    causes: [['Repeated pressure', 'Running, dancing and sports that load the ball of the foot.'], ['High arches', 'They push more weight onto the big toe.'], ['High heels', 'They shift weight forward.'], ['Injury', 'A fall or hard landing can bruise or crack a sesamoid.']],
    care: [['Exam', 'We press and move the joint to find the painful spot.'], ['Imaging', 'X-ray, and sometimes MRI, to check for a break.'], ['Offloading', 'A padded insert, stiff-soled shoe or walking boot to take pressure off.'], ['Further care', 'Laser therapy and, rarely, surgery for a bone that will not heal.']],
    band: ['Off-load the joint. ', 'Let it heal.', 'The right pad and shoe can make a very quick difference.'],
    faqs: [['Is the bone broken?', 'Sometimes. An X-ray tells us.'], ['Do I have to stop sports?', 'Usually you cut back for a while, then return step by step.'], ['Will it come back?', 'It may if the pressure stays the same. We fix the cause.']],
    alts: ['Barefoot person pressing the ball of the foot', 'Foot with pain under the big toe', 'Person rubbing a sore forefoot'],
  }),

  metatarsalgia: mk('metatarsalgia', {
    name: 'metatarsalgia',
    hook: ['Pain in the ball of your foot? ', 'We can find out why.'],
    intro: 'Metatarsalgia is pain and soreness in the ball of the foot, under the long bones of the forefoot. It is a symptom with many causes, such as pressure, shoes or foot shape.',
    signs: ['Aching or burning in the ball of the foot', 'Pain that grows when you stand, walk or run', 'A feeling of a pebble in the shoe', 'Sore, thick skin under the forefoot'],
    causes: [['Too much pressure', 'High-impact sport, standing all day or extra weight.'], ['Shoes', 'High heels, thin soles and tight toe boxes.'], ['Foot shape', 'High arches, a long second toe or a bunion.'], ['Other foot problems', 'Hammertoes, tight calves or a neuroma can add to it.']],
    care: [['Find the cause', 'We examine your foot and watch you walk.'], ['Imaging', 'X-ray or ultrasound when needed.'], ['Pressure relief', 'Metatarsal pads, custom orthotics and better shoes.'], ['More care', 'Laser therapy, therapy exercises and, rarely, surgery.']],
    band: ['Cushion the forefoot. ', 'Walk easier.', 'Most people feel real relief with the right pad, insert and shoe.'],
    faqs: [['Is this a stress fracture?', 'It can feel similar. An exam and X-ray can tell.'], ['Do pads really help?', 'Yes. A well-placed pad moves pressure off the sore spot.'], ['Can I run?', 'Often, with changes. We help you plan.']],
    alts: ['Close view of the ball of a painful foot', 'Foot with a red pain area at the forefoot', 'Woman rubbing the ball of her foot'],
  }),

  'mortons-neuroma': mk('mortons-neuroma', {
    name: "Morton's neuroma",
    hook: ['Burning or tingling between your toes? ', 'It may be a pinched nerve.'],
    intro: "Morton's neuroma is a thickened nerve between the toes, usually the third and fourth. Pressure makes the nerve irritated, causing burning, tingling or a feeling like a pebble in the shoe.",
    signs: ['Burning or sharp pain in the ball of the foot', 'Tingling or numbness in the toes', 'A feeling of a pebble or a fold in the sock', 'Relief when you take off your shoes and rub the foot'],
    causes: [['Tight or narrow shoes', 'They squeeze the toes together.'], ['High heels', 'They push weight onto the ball of the foot.'], ['Foot shape', 'Flat feet or high arches change pressure.'], ['High-impact sports', 'Running and court sports add pounding.']],
    care: [['Exam', 'We press and squeeze the forefoot to find the nerve.'], ['Imaging', 'Ultrasound can show the thickened nerve.'], ['Relief', 'Wide shoes, pads and custom orthotics. Anti-inflammatory care and laser therapy can help.'], ['More options', 'A shot may calm the nerve. Surgery is for lasting pain.']],
    band: ['Give the nerve room. ', 'Feel the difference.', 'Wide shoes and the right pad help many people.'],
    faqs: [['Is it a tumor?', 'No. It is a thickened nerve, not a cancer.'], ['Will it go away?', 'Many people improve with care. Some need more.'], ['Can I wear heels?', 'Low, wide heels are better. We help you choose.']],
    alts: ['Man holding his foot in pain at home', 'Person sitting with burning forefoot pain', 'Foot with a red pain spot in the ball'],
  }),

  'corns-and-calluses': mk('corns-and-calluses', {
    name: 'corns and calluses',
    hook: ['Hard, thick skin on your feet? ', 'Treat the cause, not just the skin.'],
    intro: 'Corns and calluses are thick, hard skin that builds up where your foot rubs or is under pressure. A callus is wider and flatter. A corn is smaller and deep with a hard center that can hurt.',
    signs: ['Hard, thick, yellowish skin', 'A small, painful, hard spot, often on a toe', 'Pain when pressing or walking', 'Dry, flaky or cracked skin around the area'],
    causes: [['Ill-fitting shoes', 'Tight, loose or high-heeled shoes rub the skin.'], ['Toe shape', 'Hammertoes and bunions cause rubbing.'], ['Walking without socks', 'Friction builds thick skin.'], ['Foot structure', 'Uneven pressure under the ball of the foot or heel.']],
    care: [['Exam', 'We find the cause and check the skin for health problems.'], ['Safe trimming', 'We gently remove the thick skin in the office. Please do not cut it yourself.'], ['Padding and shoes', 'Pads, silicone sleeves, better shoes and orthotics.'], ['Fix the cause', 'In some cases a small procedure corrects a bone that keeps causing the corn.']],
    band: ['Smooth skin. ', 'Comfortable steps.', 'People with diabetes should always have corns and calluses checked by a professional.'],
    faqs: [['Can I use corn medicine?', 'Strong acid pads can harm the skin, especially with diabetes or poor blood flow. Please ask us first.'], ['Will it come back?', 'It may if the rubbing continues. We help stop it.'], ['Is a corn a wart?', 'No. They look similar. We can tell the difference.']],
    alts: ['Close view of a thick callus on a foot', 'Dry, hard skin on the sole', 'Woman treating a corn on her toe'],
  }),

  blisters: mk('blisters', {
    name: 'foot blisters',
    hook: ['A blister on your foot? ', 'Care for it the safe way.'],
    intro: 'A blister is a bubble of fluid that forms when the skin rubs again and again. It protects the skin underneath. Most heal on their own, but some need care to avoid infection.',
    signs: ['A raised bubble of clear fluid', 'Pain or burning when pressed', 'Redness around the area', 'A blister that bursts or fills with blood or pus'],
    causes: [['Friction', 'Shoes that rub, especially new or loose ones.'], ['Sweaty feet', 'Moist skin tears more easily.'], ['Long walks or runs', 'Hiking and races are common triggers.'], ['Socks that bunch', 'Thick seams and wet socks add rubbing.']],
    care: [['Leave it alone', 'Small blisters often heal best left covered and protected.'], ['Safe care', 'Cover with a soft pad. If it needs draining, let us do it cleanly.'], ['Prevent more', 'Better-fitting shoes, moisture-wicking socks and padding.'], ['Watch for infection', 'Call us if you see spreading redness, warmth, pus or fever.']],
    band: ['Heal clean. ', 'Prevent the next one.', 'People with diabetes or poor circulation should call us for any blister.'],
    faqs: [['Should I pop it?', 'Usually no. A closed blister protects the skin. If it is large or painful, we can help.'], ['How long to heal?', 'Many heal in one to two weeks.'], ['When is it urgent?', 'When there is pus, a red streak, or you have diabetes or poor feeling in the foot.']],
    alts: ['Hiker with a blister on the heel outdoors', 'Woman applying a bandage to her heel', 'Foot with a protective patch'],
  }),

  'dry-cracked-heels': mk('dry-cracked-heels', {
    name: 'dry, cracked heels',
    hook: ['Dry, cracked heels? ', 'They can do more than look rough.'],
    intro: 'Dry skin on the heel can split into painful cracks, called heel fissures. Deep cracks can bleed and let germs in. With the right care they heal, and they are easier to prevent.',
    signs: ['Dry, rough or flaky skin on the heels', 'Thick, yellow skin around the edge of the heel', 'Cracks or splits that sting or bleed', 'Pain when you stand or walk barefoot'],
    causes: [['Dry skin', 'Cold weather, dry air and long hot showers.'], ['Open-back shoes', 'Sandals and flip-flops let heels spread and dry.'], ['Standing for long hours', 'Pressure makes the heel pad widen and crack.'], ['Health conditions', 'Diabetes, thyroid problems and skin conditions such as eczema.']],
    care: [['Exam', 'We check the skin and look for health causes.'], ['Safe smoothing', 'We gently remove thick skin. Please avoid sharp blades at home.'], ['Moisture', 'Urea or other strong moisturizers, used daily, and soaking sparingly.'], ['Protection', 'Heel cups, closed shoes and soft socks. Deep cracks may need special care.']],
    band: ['Soft heels. ', 'Pain-free steps.', 'Daily care and the right shoes help prevent cracks from coming back.'],
    faqs: [['Which cream is best?', 'Creams with urea work well for thick heels. We recommend one for your skin.'], ['Can it get infected?', 'Yes. Call us if you see redness, swelling or pus, or if you have diabetes.'], ['Are open shoes bad?', 'They can dry the heels. Wear closed shoes when you can.']],
    alts: ['Close view of dry, cracked heel skin', 'Woman checking her dry heel', 'Foot with peeling skin on the heel'],
  }),

  'stress-fractures': mk('stress-fractures', {
    name: 'stress fractures',
    hook: ['Pain that grows with every run? ', 'It could be a tiny crack.'],
    intro: 'A stress fracture is a tiny crack in a bone caused by repeated force. It builds slowly in runners, dancers and active people. It does not always show on an early X-ray, so the exam matters.',
    signs: ['Pain that builds slowly during activity', 'Pain that eases with rest and returns with activity', 'Swelling or tenderness at one spot on the bone', 'Pain even at rest or at night in later stages'],
    causes: [['Too much, too soon', 'A quick jump in distance, speed or training.'], ['Hard surfaces', 'Running or jumping on concrete or track.'], ['Worn or wrong shoes', 'Poor cushion and support.'], ['Bone health', 'Low vitamin D, low bone density or poor nutrition.']],
    care: [['Careful exam', 'We ask about your training and press the bone to find the spot.'], ['Imaging', 'X-ray, and often MRI, to see the crack early.'], ['Rest from the load', 'A walking boot or crutches take pressure off so the bone can heal.'], ['Safe return', 'A step-by-step plan back to your sport. Some breaks need surgery to heal.']],
    band: ['Let the bone heal. ', 'Come back stronger.', 'Training through a stress fracture can turn it into a full break, so early care matters.'],
    faqs: [['Why is my X-ray normal?', 'Early stress fractures often do not show on X-ray. MRI can find them sooner.'], ['How long does it take?', 'Most take 6 to 8 weeks or more, depending on the bone.'], ['Can I keep exercising?', 'Low-impact options may be possible. We tell you which are safe.']],
    alts: ['Runner sitting on a track holding his foot', 'Athlete with foot pain beside running shoes', 'Man with a sore foot after training'],
  }),

  'osteoarthritis-of-the-foot-and-ankle': mk('osteoarthritis-of-the-foot-and-ankle', {
    name: 'osteoarthritis of the foot and ankle',
    hook: ['Stiff, aching joints? ', 'There is a lot we can do.'],
    intro: 'Osteoarthritis is the slow wearing of the smooth cartilage that cushions your joints. In the foot and ankle it causes pain, stiffness and swelling. Good care can keep you walking comfortably for years.',
    signs: ['Joint pain and stiffness, worst after rest', 'Swelling or a bony bump on the joint', 'Pain that grows with walking or standing', 'Less motion in the ankle or toes'],
    causes: [['Age and wear', 'Cartilage thins over time.'], ['Past injury', 'A broken bone or bad sprain can start arthritis years later.'], ['Foot shape', 'Flat feet and high arches load joints unevenly.'], ['Family history and weight', 'Both can raise the risk.']],
    care: [['Exam and X-ray', 'X-rays show which joints are affected and how much.'], ['Daily relief', 'Supportive shoes, orthotics, braces and low-impact exercise.'], ['Pain care', 'Anti-inflammatory care, joint injections and MLS laser therapy.'], ['Surgery', 'When other care is not enough, options include cleaning, fusing or replacing a joint.']],
    band: ['Keep the joints moving. ', 'Keep living fully.', 'We build a plan to ease pain first and protect your joints long term.'],
    faqs: [['Is arthritis only for older people?', 'No. Past injuries can cause it in younger adults too.'], ['Can it be cured?', 'It cannot be reversed, but pain can be well controlled.'], ['Will I need surgery?', 'Many people never do.']],
    alts: ['Doctor reviewing a foot X-ray at a desk', 'Foot and ankle bone model with highlighted joints', 'Woman holding her sore ankle'],
  }),

  'rheumatoid-arthritis-of-the-foot': mk('rheumatoid-arthritis-of-the-foot', {
    name: 'rheumatoid arthritis in the foot',
    hook: ['Swollen, painful joints in both feet? ', 'Early care protects them.'],
    intro: 'Rheumatoid arthritis is an autoimmune disease. The body attacks the lining of the joints. It often affects the toes and feet on both sides and can slowly change the shape of the foot. We work with your rheumatologist.',
    signs: ['Swollen, warm, tender joints in both feet', 'Morning stiffness that lasts more than half an hour', 'Pain across the ball of the foot', 'Changes in toe shape or a falling arch'],
    causes: [['Immune system', 'The body mistakenly attacks the joints.'], ['Family history', 'It can run in families.'], ['Smoking', 'It raises the risk and makes it more severe.'], ['Other factors', 'Age and sex can play a part. It is more common in women.']],
    care: [['Team care', 'We coordinate with your rheumatologist, who manages the disease itself.'], ['Foot exam and imaging', 'We check joints, skin and foot shape, with X-rays or ultrasound.'], ['Protection', 'Custom orthotics, extra-depth shoes and padding.'], ['Surgery', 'For severe deformity or damage, surgery can restore comfort and shape.']],
    band: ['Protect your joints. ', 'Stay on your feet.', 'The right shoes and supports can ease pain and slow the changes.'],
    faqs: [['Do you treat the disease itself?', 'Your rheumatologist leads that care. We care for how it affects your feet.'], ['Can shoes really help?', 'Yes. Roomy, cushioned shoes and orthotics reduce pain.'], ['Will my toes change shape?', 'They can, which is why early foot care is helpful.']],
    alts: ['Foot and hand bone models with highlighted joints', 'Foot with a red, painful joint', 'Person holding an inflamed ankle'],
  }),

  'peripheral-neuropathy': mk('peripheral-neuropathy', {
    name: 'peripheral neuropathy',
    hook: ['Numb, tingling or burning feet? ', 'Let us look for the cause.'],
    intro: 'Peripheral neuropathy is damage to the nerves outside the brain and spine. In the feet it can cause numbness, tingling, burning or weakness. It also makes injuries easy to miss, so foot care is important.',
    signs: ['Numbness, tingling or pins and needles', 'Burning or shooting pain, often at night', 'Loss of feeling for hot, cold or pain', 'Balance problems or weak foot muscles'],
    causes: [['Diabetes', 'High blood sugar over time damages nerves.'], ['Vitamin shortage', 'Low B12 and some other deficiencies.'], ['Medicines and alcohol', 'Some chemotherapy drugs and heavy alcohol use.'], ['Other illnesses', 'Kidney, thyroid and autoimmune conditions, or past nerve injury.']],
    care: [['Exam and testing', 'We test feeling, reflexes and circulation, and may order blood tests or nerve studies.'], ['Find the cause', 'We work with your primary doctor to treat what is behind it.'], ['Symptom relief', 'Medicines, laser therapy and supportive footwear can ease pain.'], ['Foot protection', 'Daily foot checks, proper shoes and skin care to prevent sores.']],
    band: ['Protect every step. ', 'Ease the burn.', 'Numb feet need regular check-ups so small problems stay small.'],
    faqs: [['Can neuropathy be reversed?', 'It depends on the cause. Treating the cause can stop it from getting worse and may help.'], ['Why check my feet daily?', 'Numb feet may not feel a cut or blister. Daily checks catch problems early.'], ['Is it only from diabetes?', 'No. There are many causes. We help find yours.']],
    alts: ['Person holding her bare foot with tingling pain', 'Hands rubbing a tired foot', 'Barefoot seated person massaging her toes'],
  }),

  'tarsal-tunnel-syndrome': mk('tarsal-tunnel-syndrome', {
    name: 'tarsal tunnel syndrome',
    hook: ['Burning or tingling near the inner ankle? ', 'A nerve may be pinched.'],
    intro: 'The tarsal tunnel is a narrow space on the inside of the ankle. A nerve runs through it. When the nerve is squeezed, you can feel burning, tingling or shooting pain in the ankle, heel and sole. It is like carpal tunnel, but in the foot.',
    signs: ['Burning, tingling or numbness in the sole or toes', 'Shooting or electric pain from the inner ankle', 'Pain that grows with standing or walking', 'Symptoms that worsen at night'],
    causes: [['Flat feet', 'A low arch can stretch and squeeze the nerve.'], ['Injury', 'A sprain or fracture can cause swelling in the tunnel.'], ['Growths', 'A cyst or enlarged vein can press on the nerve.'], ['Health problems', 'Arthritis and diabetes can swell tissues or irritate nerves.']],
    care: [['Exam', 'We tap along the nerve and check your foot shape.'], ['Testing', 'Nerve studies or MRI can show where the nerve is squeezed.'], ['Relief', 'Orthotics, supportive shoes, anti-inflammatory care and laser therapy.'], ['Surgery', 'If symptoms stay, a small release can open up the tunnel.']],
    band: ['Open the tunnel. ', 'Quiet the nerve.', 'Earlier care protects the nerve from lasting damage.'],
    faqs: [['Is it the same as plantar fasciitis?', 'They can feel alike. An exam and tests help tell them apart.'], ['Will it go away?', 'Many people improve with care.'], ['Do I need surgery?', 'Only when other care has not worked.']],
    alts: ['Person holding an aching inner ankle', 'Hand pressing a painful ankle', 'Bare foot with ankle pain highlighted'],
  }),

  'diabetic-foot-infections': mk('diabetic-foot-infections', {
    name: 'diabetic foot infections',
    hook: ['A small sore with diabetes? ', 'Do not wait.'],
    intro: 'When you have diabetes, small cuts and blisters can turn into serious infections fast, because feeling and blood flow are reduced. Early treatment protects the foot and can save the limb.',
    signs: ['Redness, warmth or swelling', 'Pus, drainage or a bad smell', 'A sore that is slow to heal', 'Fever, chills or a red streak up the leg'],
    causes: [['Reduced feeling', 'You may not feel a cut, blister or sore.'], ['Poor circulation', 'Less blood flow slows healing and fights germs less well.'], ['High blood sugar', 'It makes infections more likely and harder to heal.'], ['Pressure and skin breaks', 'Corns, cracks and ill-fitting shoes open the skin.']],
    care: [['Urgent exam', 'We check the sore, the blood flow and the feeling in the foot.'], ['Testing', 'We may take a sample or X-ray to see how deep it goes.'], ['Treatment', 'Careful wound cleaning, antibiotics and off-loading the pressure.'], ['Team care', 'We work with your diabetes, vascular and infection doctors.']],
    band: ['Act early. ', 'Protect the foot.', 'Call the same day for any new sore, redness or swelling.'],
    faqs: [['When is it an emergency?', 'Spreading redness, fever, a bad smell or a foot that turns dark. Go to the ER.'], ['Can I treat it at home?', 'Please do not. Diabetic foot sores need a professional.'], ['How can I prevent it?', 'Check your feet daily, wear good shoes and keep blood sugar in range.']],
    alts: ['Swollen foot with skin changes', 'Elderly feet resting on a mat', 'Clinician washing a patient’s foot'],
  }),

  'charcot-foot': mk('charcot-foot', {
    name: 'Charcot foot',
    hook: ['A warm, swollen foot that does not hurt much? ', 'Get it checked right away.'],
    intro: 'Charcot foot (neuroarthropathy) can happen when nerve damage, often from diabetes, makes the foot numb. Weak bones and joints can break down without much pain, and the foot can change shape. Early care can protect it.',
    signs: ['A foot that is warm, red and swollen', 'Little or no pain, even with damage', 'A change in foot shape, such as a dropped arch', 'Redness that does not settle with rest'],
    causes: [['Nerve damage', 'Numb feet do not warn you when something is wrong.'], ['Diabetes', 'It is the most common cause.'], ['Walking on an injured foot', 'Minor injuries go unnoticed and keep being stressed.'], ['Other nerve conditions', 'Alcohol-related and other nerve diseases can lead to it.']],
    care: [['Urgent exam', 'We compare the temperature of both feet and check for swelling.'], ['Imaging', 'X-ray and MRI show bone and joint damage.'], ['Total off-loading', 'A cast, boot or crutches take weight off while the bones heal, often for months.'], ['Long-term care', 'Custom shoes and braces protect the foot. Surgery is possible for severe deformity.']],
    band: ['Rest it early. ', 'Save the foot.', 'Acting in the early stage can prevent permanent deformity.'],
    faqs: [['Why is there no pain?', 'Nerve damage hides the pain, which is why swelling and warmth matter.'], ['How long does healing take?', 'It often takes several months of protected healing.'], ['Can I walk on it?', 'Not until we say it is safe.']],
    alts: ['Foot X-ray showing the bones of the foot', 'Swollen, deformed foot and ankle', 'Close view of an X-ray of the foot and ankle'],
  }),
};
