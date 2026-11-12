/** English articles (translated from posts.vi.ts). */
import type { PostText } from './posts';

const source = '<p class="source">Specifications from the official product pages on SIMI.vn.</p>';

export const postsEn: Record<string, PostText> = {
  'chon-may-hut-bui-khong-day': {
    category: 'Comparison',
    title: 'Which cordless vacuum should you buy: UNIQ Falcon Q5, Free A9 Pro or Free A7?',
    excerpt: 'UNIQ’s three cordless vacuums differ in suction, battery life, dust bin size and weight. A side-by-side comparison and which one suits which home.',
    summary: [
      '<strong>Large home, pets, maximum suction:</strong> Falcon Q5 – 350 W BLDC motor, 30 kPa, up to 60 minutes of battery, 1.44 kg.',
      '<strong>Balance of performance and cost:</strong> Free A9 Pro – 9,000–19,000 Pa, 18–45 minutes of battery, 1,000 ml dust bin.',
      '<strong>Small apartment, light daily cleaning:</strong> Free A7 – up to 14,000 Pa, 25–40 minutes of battery, 1.8 kg.',
    ],
    body: `
<h2>Quick comparison</h2>
<table>
<thead><tr><th></th><th>Falcon Q5</th><th>Free A9 Pro</th><th>Free A7</th></tr></thead>
<tbody>
<tr><th>Motor / power</th><td>BLDC 350 W</td><td>Brushless, 150 W</td><td>150 W</td></tr>
<tr><th>Suction</th><td>30 kPa</td><td>9,000–19,000 Pa</td><td>Up to 14,000 Pa</td></tr>
<tr><th>Run time</th><td>15–60 min</td><td>18–45 min</td><td>25–40 min</td></tr>
<tr><th>Battery</th><td>2,600 mAh, removable</td><td>2,000 mAh × 6 cells, removable</td><td>2,200 mAh × 6 cells, removable</td></tr>
<tr><th>Dust bin</th><td>0.6 L</td><td>1,000 ml</td><td>1,000 ml</td></tr>
<tr><th>Weight</th><td>1.44 kg</td><td>1.3 kg main body</td><td>1.8 kg complete</td></tr>
<tr><th>Noise</th><td>&lt; 60 dB</td><td>&lt; 68 dB</td><td>&lt; 78 dB</td></tr>
<tr><th>Filtration</th><td>Dual HEPA</td><td>Cyclonic 9+, dual HEPA</td><td>Cyclone 7+, dual HEPA</td></tr>
</tbody>
</table>
${source}

<h2>How much suction do you need?</h2>
<p>Suction, measured in pascals (Pa), tells you how hard a vacuum pulls dirt. Around 10,000–15,000 Pa is enough for tiles, wooden floors and everyday dust in an apartment. Rugs, mattresses, sofas and embedded pet hair need more, roughly 19,000 Pa and above. That makes the Free A7 a fit for light daily cleaning, while the Free A9 Pro and Falcon Q5 handle more kinds of surfaces.</p>

<h2>Falcon Q5: the strongest, lightest and longest-running</h2>
<p>Falcon Q5 uses a 350 W brushless BLDC motor for 30 kPa of suction, yet weighs only 1.44 kg. Its 2,600 mAh battery runs 55–60 minutes in ECO mode, about 25 minutes in MED and 15–17 minutes in MAX, enough for a multi-room home without recharging halfway. A green light on the floor head reveals fine dust and pet hair, and dual HEPA filters capture 99.95% of PM2.5. The trade-off: its 0.6 L dust bin is smaller than the other two.</p>

<h2>Free A9 Pro: big dust bin, plenty of tools</h2>
<p>Free A9 Pro offers two suction levels from 9,000 to 19,000 Pa. Its Active Cyclonic 9+ system separates coarse dust, hair and fine dust in one pass and compresses dust by up to 97.3%. The 1,000 ml bin needs emptying less often, and the Vortex Drive floor head has LED lights and swivels 180° under beds and between cabinets. The advanced set adds a sofa and mattress head.</p>

<h2>Free A7: light and compact for apartments</h2>
<p>The 2026 Free A7 offers up to 14,000 Pa of suction, weighs 1.8 kg and runs 25–40 minutes on its removable 2,200 mAh battery. It uses Active Cyclone 7+ with dual HEPA filters and a telescopic aluminium wand for cabinet tops and curtains. It is a sensible choice when you mostly vacuum floors and do quick daily clean-ups.</p>

<h2>Choose by your needs</h2>
<ul>
<li><strong>Under 60 m², mostly tiled floors:</strong> Free A7.</li>
<li><strong>60–120 m², with sofas, mattresses and curtains:</strong> Free A9 Pro.</li>
<li><strong>Multi-storey home, pets or rugs:</strong> Falcon Q5.</li>
</ul>
<p>All three use removable batteries, and spare batteries and filters are sold at SIMI.vn. UNIQ vacuum motors carry a 24-month warranty, the unit 12 months and the battery 6 months; the electronic warranty activates automatically on delivery.</p>
`,
    faq: [
      { q: 'Can a cordless vacuum replace a corded one?', a: 'With suction of around 19,000 Pa or more, like the Free A9 Pro and Falcon Q5, a cordless vacuum handles daily cleaning in apartments and townhouses, and is easier to use without a cord.' },
      { q: 'Can I replace the battery of a UNIQ vacuum?', a: 'Yes. Falcon Q5, Free A9 Pro and Free A7 all use removable batteries; replacements are sold at SIMI.vn.' },
      { q: 'How often should I clean the filter?', a: 'Empty the bin after each use and tap out the filter regularly; replace it when it wears out or suction drops.' },
    ],
  },
  'tam-nuoc-sonic-s3-hay-f4': {
    category: 'Buying guide',
    title: 'UNIQ Sonic S3 or Sonic F4: which water flosser to choose and how to use it',
    excerpt: 'Sonic S3 and Sonic F4 share a Japanese Mabuchi motor and IPX7 waterproofing, but differ in tank, pressure levels and battery. How to choose, and how to use a water flosser properly.',
    summary: [
      '<strong>Mostly at home, shared by the family:</strong> Sonic S3 – 300 ml tank, 5 pressure levels from 30–130 psi, 2,000 mAh battery lasting about 25 days.',
      '<strong>Often travelling:</strong> Sonic F4 – collapsible 180 ml tank, 3 modes, 4 pressure levels from 30–120 psi.',
      '<strong>How to use it:</strong> start at the lowest pressure, aim the tip at about 90° to the gum line and work along each gap between teeth.',
    ],
    body: `
<h2>How does a water flosser clean?</h2>
<p>A water flosser sends a fine, pulsing jet of water between teeth and along the gum line, flushing out food that a toothbrush struggles to reach. Both the Sonic S3 and Sonic F4 use a Japanese Mabuchi motor running at 1,400–1,800 pulses per minute, which pushes debris out while gently massaging the gums. A water flosser works alongside brushing; it does not replace it.</p>

<h2>Quick comparison</h2>
<table>
<thead><tr><th></th><th>Sonic S3</th><th>Sonic F4</th></tr></thead>
<tbody>
<tr><th>Tank</th><td>300 ml</td><td>180 ml, collapsible</td></tr>
<tr><th>Water pressure</th><td>30–130 psi</td><td>30–120 psi</td></tr>
<tr><th>Settings</th><td>5 pressure levels</td><td>3 modes, 4 pressure levels</td></tr>
<tr><th>Battery</th><td>2,000 mAh (about 25 days per charge)</td><td>1,100 mAh</td></tr>
<tr><th>Waterproof</th><td>IPX7</td><td>IPX7</td></tr>
<tr><th>Auto-off</th><td>Every 2 minutes</td><td>Every 2 minutes</td></tr>
<tr><th>Tip</th><td>Rotates 360°</td><td>Rotates 360°, spare-tip slot</td></tr>
</tbody>
</table>
${source}

<h2>Sonic S3: big tank, long battery, for the whole family</h2>
<p>The 300 ml tank is enough to clean the whole mouth without refilling. Five pressure levels let each person find the right setting, from sensitive gums to those who prefer a stronger jet. The 2,000 mAh battery lasts about 25 days per charge, so the flosser can simply live in the bathroom.</p>

<h2>Sonic F4: compact enough to carry</h2>
<p>The F4’s tank collapses when not in use and the body has a slot for a spare tip, so it slips easily into a bag for work, school or travel. It has 3 cleaning modes and 4 pressure levels from 30 to 120 psi.</p>

<h2>Using a water flosser correctly</h2>
<ol>
<li>Fill the tank with clean, lukewarm water; start at the lowest pressure the first time.</li>
<li>Lean over the sink, put the tip in your mouth and switch on only once it is inside, so water does not spray out.</li>
<li>Aim the jet at about 90° to the gum line and move along each gap between teeth, outer side first, then inner side.</li>
<li>The flosser stops after 2 minutes; empty the remaining water, remove and rinse the tank and let it dry.</li>
</ol>
<p>Thanks to the Gravity Ball intake, both models draw water steadily at any angle, and the filter inside the ball keeps hair and debris out of the motor.</p>
`,
    faq: [
      { q: 'Should people with braces use a water flosser?', a: 'Yes. A water flosser is especially useful with braces, implants or veneers because it cleans around brackets and between teeth where a brush struggles to reach.' },
      { q: 'Can I use it in the shower?', a: 'Yes. Both the Sonic S3 and Sonic F4 are IPX7 waterproof.' },
      { q: 'Can a water flosser replace brushing?', a: 'No. It cleans between teeth and along the gum line and should be used together with daily brushing.' },
    ],
  },
  've-sinh-nha-bang-hoi-nuoc-nong': {
    category: 'How-to',
    title: 'Cleaning your home with hot steam and the UNIQ Vortex X5: where to use it and what to watch',
    excerpt: 'Vortex X5 cleans with 2000 W, 4 bar steam and no chemicals. Which surfaces suit steam, which need a test first, and how to use it safely.',
    summary: [
      '<strong>Vortex X5 cleans with hot steam:</strong> 2000 W, 4 bar pressure, a 1.5 L tank for up to 35 minutes, no chemical cleaners.',
      '<strong>Best for:</strong> ceramic tiles, grout, hobs, sinks, glass, heat-resistant appliances, mattresses and sofas (with the right tool).',
      '<strong>Test first on a hidden spot:</strong> wooden floors, painted surfaces, heat-sensitive fabrics and plastics. Never point the nozzle at people or pets.',
    ],
    body: `
<h2>Why can hot steam clean without chemicals?</h2>
<p>High-temperature steam softens grease and stuck-on dirt, while pressure drives it into grooves a cloth cannot reach. With 2000 W of power and 4 bar of pressure, the Vortex X5 tackles kitchen grease, grout and bathroom build-up using only clean water. It suits homes with young children, pets or anyone sensitive to cleaning products.</p>

<h2>Key specifications</h2>
<table>
<thead><tr><th>Specification</th><th>Vortex X5</th></tr></thead>
<tbody>
<tr><th>Power</th><td>2000 W</td></tr>
<tr><th>Steam pressure</th><td>4 bar</td></tr>
<tr><th>Tank</th><td>1.5 L</td></tr>
<tr><th>Heat-up time</th><td>5–6 min</td></tr>
<tr><th>Max steam time</th><td>35 min</td></tr>
<tr><th>Cord</th><td>5 m</td></tr>
<tr><th>Accessories</th><td>15 included</td></tr>
</tbody>
</table>
${source}

<h2>Where to use the Vortex X5</h2>
<ul>
<li><strong>Kitchen:</strong> hobs, cooker hoods, sinks and greasy wall tiles.</li>
<li><strong>Bathroom:</strong> grout, glass screens, shower heads, toilets.</li>
<li><strong>Floors:</strong> ceramic tiles and stone; test wooden floors on a hidden corner first.</li>
<li><strong>Upholstery:</strong> sofas, mattresses and curtains, removing odours from food, mould and pets.</li>
<li><strong>Toys and cars:</strong> small gaps, seats and floor mats.</li>
</ul>

<h2>Where to be careful</h2>
<p>Hot steam can warp unsealed wood, lift weak paint and deform heat-sensitive plastics and fabrics. Always test a hidden area first, keep the nozzle moving and do not steam one spot for long. The steam is very hot: never aim it at people, pets, sockets or plugged-in appliances.</p>

<h2>Step by step</h2>
<ol>
<li>Fill the 1.5 L tank with clean water and fit the right accessory for the surface.</li>
<li>Plug in and wait 5–6 minutes for the unit to heat up.</li>
<li>Steam from top to bottom, then wipe with a microfibre cloth to collect the loosened dirt.</li>
<li>When finished, unplug, let the unit cool down before removing accessories and emptying the water.</li>
</ol>
`,
    faq: [
      { q: 'Does the Vortex X5 kill bacteria?', a: 'According to SIMI.vn, the hot steam of the Vortex X5 removes up to 99.99% of bacteria, viruses and mould without chemicals.' },
      { q: 'How long does one tank last?', a: 'The 1.5 L tank gives up to 35 minutes of continuous steam; heating up takes 5–6 minutes.' },
      { q: 'Can I use tap water?', a: 'You can use clean water; if your water is hard, filtered water helps limit scale in the boiler.' },
    ],
  },
  'chon-den-hoc-chong-can-cho-be': {
    category: 'Buying guide',
    title: 'Choosing a study lamp for your child: UNIQ Solar S9 Elite or Solar E7?',
    excerpt: 'Colour rendering, brightness, blue light and flicker are what to check when choosing a desk lamp. A comparison of two UNIQ lamps and how to place a lamp correctly.',
    summary: [
      '<strong>Fixed study desk, long hours of homework:</strong> Solar S9 Elite – AAA lighting grade, CRI ≥ 98, RG0 blue light, Pomodoro mode.',
      '<strong>A compact lamp that works during power cuts:</strong> Solar E7 – rechargeable, 1.5 hours (brightest) to 12 hours (Eco), 3 light colours, 900–1,700 lux.',
      '<strong>Keep in mind:</strong> a good lamp reduces eye strain but does not replace good posture and regular eye breaks.',
    ],
    body: `
<h2>Four things to check in a study lamp</h2>
<ul>
<li><strong>Colour rendering index (CRI):</strong> the closer to 100, the more colours look as in daylight and the less the eyes have to adjust.</li>
<li><strong>Flicker:</strong> high-frequency flicker is hard to see but tires the eyes. Check with your phone’s video mode: if no bands roll across the screen, the lamp is flicker-free.</li>
<li><strong>Blue light:</strong> RG0 is the safest blue-light class in photobiological risk grading.</li>
<li><strong>Brightness and coverage:</strong> the light should be sufficient and even across the desk, without glare or hand shadows when writing.</li>
</ul>

<h2>Quick comparison</h2>
<table>
<thead><tr><th></th><th>Solar S9 Elite</th><th>Solar E7</th></tr></thead>
<tbody>
<tr><th>Lighting grade</th><td>AAA</td><td>–</td></tr>
<tr><th>Colour rendering</th><td>CRI ≥ Ra98</td><td>CRI ≥ Ra88</td></tr>
<tr><th>Blue light</th><td>RG0</td><td>Filters up to 99% of harmful blue light</td></tr>
<tr><th>Colour temperature</th><td>3800 K</td><td>3000 K, 4800 K, 6000 K</td></tr>
<tr><th>Brightness</th><td>–</td><td>900–1,700 lux, stepless</td></tr>
<tr><th>Power</th><td>Mains, 14 W</td><td>Rechargeable: 1.5 h (brightest), 12 h (Eco)</td></tr>
<tr><th>Features</th><td>Pomodoro, 60-second delayed off, moonlight</td><td>4 joints, 360° head</td></tr>
</tbody>
</table>
<p class="source">Specifications from the official product pages on SIMI.vn. “–” means not published.</p>

<h2>Solar S9 Elite: for the main study corner</h2>
<p>S9 Elite meets the AAA lighting grade with a colour rendering index of CRI ≥ 98, close to natural light. The light is flicker-free with an RG0 blue-light rating. Its Pomodoro mode splits study time into focused sessions with short breaks, a good way to build the habit of resting the eyes.</p>

<h2>Solar E7: compact, rechargeable, adjustable colour</h2>
<p>E7 has 60 LEDs giving 900–1,700 lux, 3 light colours from warm to cool white and stepless dimming. Its battery keeps it working during power cuts, up to 12 hours in Eco mode. Four joints and a 360° head let you aim the light at the desk.</p>

<h2>Placing the lamp correctly</h2>
<ul>
<li>For a right-handed child, put the lamp on the left (and vice versa) so the hand does not shade the page.</li>
<li>Combine the desk lamp with ceiling light; avoid studying in a dark room lit by one lamp only.</li>
<li>Every 20–30 minutes, have your child look into the distance for a few minutes.</li>
</ul>
`,
    faq: [
      { q: 'Does a study lamp prevent short-sightedness completely?', a: 'No. An eye-care lamp reduces eye strain but cannot remove every cause of myopia; posture and regular eye breaks still matter.' },
      { q: 'Which light colour is best for studying?', a: 'Neutral or cool white helps concentration; warm light suits relaxing and evening reading. Solar E7 offers 3000 K, 4800 K and 6000 K.' },
      { q: 'How long does Solar E7 last during a power cut?', a: 'About 1.5 hours at full brightness and 12 hours in Eco mode.' },
    ],
  },
  'quat-doi-luu-la-gi': {
    category: 'Explainer',
    title: 'What is an air circulator, how is it different from a fan, and how to stay cool with one',
    excerpt: 'An air circulator throws air far and oscillates in several directions to cool the whole room. How it works, why a DC motor helps and where to place the UNIQ Flow C6 Pro.',
    summary: [
      '<strong>An air circulator</strong> produces a focused, long-throw airflow and oscillates in several directions so air moves around the whole room, instead of blowing in one direction like a regular fan.',
      '<strong>UNIQ Flow C6 Pro:</strong> 30 W brushless DC motor, 4-way auto oscillation, 12 speeds, nearly 7 m/s airflow, voice control.',
      '<strong>Tip:</strong> use it with air conditioning to spread cool air evenly, or on a low setting in the rainy season to limit damp.',
    ],
    body: `
<h2>How does an air circulator work?</h2>
<p>A regular fan blows a wide stream of air that spreads out quickly, so it only cools the area near it. An air circulator’s blades and grille shape the air into a focused stream that travels far, hits the walls and loops around the room. When it oscillates both left–right and up–down, the air in the room is mixed evenly and the temperature becomes more uniform.</p>

<h2>What the UNIQ Flow C6 Pro offers</h2>
<table>
<thead><tr><th>Specification</th><th>Flow C6 Pro</th></tr></thead>
<tbody>
<tr><th>Motor</th><td>Brushless DC, 30 W (similar airflow to a 50–60 W AC fan)</td></tr>
<tr><th>Air speed</th><td>6.54–6.96 m/s</td></tr>
<tr><th>Oscillation</th><td>Automatic 4-way: left–right, up–down</td></tr>
<tr><th>Speeds</th><td>12</td></tr>
<tr><th>Control</th><td>Voice, remote, touch</td></tr>
<tr><th>Extras</th><td>Timer up to 12 hours, LED display, essential-oil diffuser</td></tr>
<tr><th>Size</th><td>276 × 310 × 1100 mm</td></tr>
</tbody>
</table>
${source}

<h2>Why a DC motor is better</h2>
<p>A brushless DC motor turns electricity into motion more efficiently, so the Flow C6 Pro needs only 30 W for the airflow of a 50–60 W AC fan, and runs more quietly. A DC motor also allows finer speed control: 12 speeds from a gentle breeze for sleeping to strong airflow for quick cooling.</p>

<h2>Where to place it</h2>
<ul>
<li><strong>With air conditioning:</strong> place it opposite or below the AC on a medium speed so the cool air spreads evenly; you may be able to set the AC a little warmer.</li>
<li><strong>Without air conditioning:</strong> in the evening, place it near a window facing into the room to draw in cooler outside air.</li>
<li><strong>At night:</strong> choose a low speed, set the timer and oscillate up–down so the air does not blow straight at you.</li>
<li><strong>Rainy season:</strong> run it gently to keep air moving and limit damp and mould.</li>
</ul>
`,
    faq: [
      { q: 'Does an air circulator use a lot of electricity?', a: 'The Flow C6 Pro uses a 30 W DC motor that gives the airflow of a 50–60 W AC fan, so it uses less power than an AC fan with the same airflow.' },
      { q: 'How can I control the Flow C6 Pro?', a: 'Three ways: voice, remote and the touch panel on the fan; it also has an off-timer of up to 12 hours.' },
      { q: 'What is the difference between Flow C6 and Flow C6 Pro?', a: 'According to the specifications on SIMI.vn, the C6 uses a 25 W motor and the C6 Pro a 30 W motor.' },
    ],
  },
  'bao-hanh-va-cham-soc-may-uniq': {
    category: 'Warranty',
    title: 'Warranty and care for UNIQ appliances: activation, coverage and tips to make them last',
    excerpt: 'How long each part is covered, how the electronic warranty activates itself, the claim process, and what to do to keep your vacuum, water flosser and desk lamp in good shape.',
    summary: [
      '<strong>The electronic warranty activates automatically</strong> when the courier confirms delivery; look it up at baohanh.simi.vn or in the SIMI app.',
      '<strong>Coverage:</strong> vacuum motors 24 months, appliances with electronics and included accessories 12 months, batteries and separately bought accessories 6 months.',
      '<strong>Replacement:</strong> free one-for-one exchange for manufacturing defects within the first 15 days.',
    ],
    body: `
<h2>Warranty periods</h2>
<table>
<thead><tr><th>Part</th><th>Period</th></tr></thead>
<tbody>
<tr><th>Vacuum motor</th><td>24 months</td></tr>
<tr><th>Appliances with electronics and included accessories</th><td>12 months</td></tr>
<tr><th>Batteries and separately bought accessories</th><td>6 months</td></tr>
</tbody>
</table>
<p class="source">According to the warranty policy at baohanh.simi.vn. Products without electronics (such as the mop or dryer balls) are not covered by the free warranty.</p>

<h2>Activating and checking your warranty</h2>
<p>UNIQ products have an electronic warranty: the system activates it automatically and it runs from the day you receive the product, once the courier confirms delivery. You can look up, activate and follow your warranty records at baohanh.simi.vn, in the SIMI app or by asking the Simi NowFa assistant.</p>

<h2>The claim process</h2>
<ol>
<li><strong>Submit a request:</strong> when the product has a fault, create a warranty request; the system explains how to send it to the service centre if needed.</li>
<li><strong>Inspection:</strong> a technician finds the cause. If the repair is not covered, you are told the cause and the cost before any work is done.</li>
<li><strong>Repair:</strong> repair, part replacement or product exchange, depending on the policy for each product line.</li>
<li><strong>Completion:</strong> you get the result within 5 working days of receipt (not counting shipping and waiting for parts).</li>
</ol>

<h2>What the free warranty does not cover</h2>
<ul>
<li>Products past their warranty period, or repaired outside an authorised service centre.</li>
<li>Faults caused by incorrect use or installation, or by the user.</li>
<li>Damage from water, liquids or dirt; cracks or dents from external impact.</li>
<li>Damage from natural disasters, fire, insects or animals.</li>
</ul>

<h2>Tips to make your appliances last</h2>
<ul>
<li><strong>Vacuums (Falcon Q5, Free A9 Pro, Free A7):</strong> empty the bin after each use, tap out the filter regularly and replace it when suction weakens. Replacement filters and batteries are sold at SIMI.vn.</li>
<li><strong>Water flossers (Sonic S3, Sonic F4):</strong> empty the remaining water after use, rinse the tank and let it dry; do not leave water standing in the tank.</li>
<li><strong>Steam cleaner (Vortex X5):</strong> let it cool completely before removing accessories and empty the water after each use.</li>
<li><strong>Window vacuum (Glint G3):</strong> do not fill above the MAX line, and clean the squeegee and tank after each use.</li>
</ul>
`,
    faq: [
      { q: 'Do I need to keep a paper warranty card?', a: 'No. The electronic warranty activates on delivery; look it up by phone number or order code at baohanh.simi.vn or in the SIMI app.' },
      { q: 'How long is a vacuum battery covered?', a: 'Batteries and separately bought accessories are covered for 6 months; vacuum motors for 24 months.' },
      { q: 'How long does a warranty repair take?', a: 'SIMIGO replies with the result within 5 working days of receiving the product, not counting shipping and waiting for parts.' },
    ],
  },
};
