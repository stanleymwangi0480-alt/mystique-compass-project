/**
 * MYSTIQUE COMPASS — Western Sign Codex
 * Classified Western zodiac knowledge, cross-referenced with Chinese sign
 * correspondences, anatomy/power points, Venus placements and numerology overrides.
 */

export type WesternCategoryId =
  | 'archetype'
  | 'anatomy'
  | 'temperament'
  | 'bonds'
  | 'fortune'
  | 'family'
  | 'correspondences'
  | 'esoterica';

export interface WesternCategoryMeta {
  id: WesternCategoryId;
  label: string;
  short: string;
  accent: string;
}

export const WESTERN_CATEGORIES: WesternCategoryMeta[] = [
  { id: 'archetype', label: 'Core Archetype & Codes', short: 'Archetype', accent: '#d4af37' },
  { id: 'anatomy', label: 'Anatomy & Power Point', short: 'Anatomy', accent: '#e08f7a' },
  { id: 'temperament', label: 'Mentality & Speech', short: 'Mentality', accent: '#9b8ec4' },
  { id: 'bonds', label: 'Love, Desire & Fidelity', short: 'Bonds', accent: '#de78a0' },
  { id: 'fortune', label: 'Wealth, Status & Work', short: 'Fortune', accent: '#68c268' },
  { id: 'family', label: 'Home & Motherhood', short: 'Family', accent: '#5ab6c4' },
  { id: 'correspondences', label: 'Cross-System Rules', short: 'Cross-System', accent: '#8ea8e0' },
  { id: 'esoterica', label: 'Esoteric & Era Lore', short: 'Esoterica', accent: '#c4a0f0' },
];

export const WESTERN_CATEGORY_MAP: Record<WesternCategoryId, WesternCategoryMeta> =
  WESTERN_CATEGORIES.reduce((acc, c) => ({ ...acc, [c.id]: c }), {} as Record<WesternCategoryId, WesternCategoryMeta>);

export interface WesternCodexEntry {
  id: string;
  category: WesternCategoryId;
  title: string;
  text: string;
  tags?: string[];
}

export type WesternSignName =
  | 'Aries' | 'Taurus' | 'Gemini' | 'Cancer' | 'Leo' | 'Virgo'
  | 'Libra' | 'Scorpio' | 'Sagittarius' | 'Capricorn' | 'Aquarius' | 'Pisces';

export interface WesternSignCodex {
  name: WesternSignName;
  glyph: string;
  rank: number;
  dates: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  ruling: string;
  letterCode?: string;
  powerPoint: string;
  chineseParallel: string;
  archetype: string;
  keywords: string[];
  rankNote?: string;
  entries: WesternCodexEntry[];
}

const ELEMENT_ACCENT: Record<WesternSignCodex['element'], string> = {
  Fire: '#e88a5a',
  Earth: '#68c268',
  Air: '#8ea8e0',
  Water: '#5ab6c4',
};

export const westernElementAccent = (element: WesternSignCodex['element']) => ELEMENT_ACCENT[element];

const e = (
  sign: string,
  category: WesternCategoryId,
  title: string,
  text: string,
  tags?: string[],
): WesternCodexEntry => ({
  id: `${sign.toLowerCase()}-${category}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  category,
  title,
  text,
  tags,
});

export const WESTERN_SIGN_CODEX: Record<WesternSignName, WesternSignCodex> = {
  // ─────────────────────────────── 1. ARIES ───────────────────────────────
  Aries: {
    name: 'Aries',
    glyph: '♈',
    rank: 1,
    dates: 'Mar 21 – Apr 19',
    element: 'Fire',
    ruling: 'God of War',
    letterCode: 'A · 1st letter / 1st sign',
    powerPoint: 'Face · Teeth & smile',
    chineseParallel: 'Rat (settling exception)',
    archetype: 'The primordial starter — pure beginning energy, war-fire and the spotlight.',
    keywords: ['Starter', 'Alpha', 'Face', 'Blunt wit', 'Spotlight'],
    rankNote: '#1 Resource-focused sign',
    entries: [
      e('Aries', 'archetype', 'First Sign, First Letter, Fire of War',
        `• **Position & letter code:** Aries holds the **1st position** of the Western zodiac and corresponds to **"A"**, the 1st letter of the alphabet — the seed code of initiation.\n• **Element:** A **Fire sign**, aligned in frequency with **Leo**, but expressed as ignition rather than rulership.\n• **Ruling archetype:** Governed by the **God of War** — combative, direct, assertive and never pacifist.\n• **Pure beginning energy:** Aries embodies the raw impulse to begin. It initiates, confronts and claims territory before any consensus exists.`,
        ['1st sign', 'A', 'Fire', 'God of War']),
      e('Aries', 'anatomy', 'The Face — Opal Features & The Smile',
        `• **Rules the face:** The face is Aries' anatomical throne and primary energy point.\n• **Striking features:** Aries individuals — particularly women, but often men as well — tend toward **strikingly beautiful, "opal" faces and an attractive smile**, even when the body build is otherwise plain.\n• **Best physical asset:** **Good teeth and a great smile** are the signature physical currency of the sign.\n• **Marks & shifts:** A facial scar or a visible shift in facial energy may appear at some point in life.\n• **Stature:** Aries women trend toward the **taller side** of the Western zodiac, in direct contrast to shorter Taurus.`,
        ['Face', 'Smile', 'Taller']),
      e('Aries', 'temperament', 'Mental Gymnastics & The Punchy One-Liner',
        `• **Sharp, quick mind:** Aries excels at **mental gymnastics** — rapid pattern recognition and instant counter-moves.\n• **Quick tongue:** A gift for **short, punchy one-liners** that land with precision.\n• **Verbal dressing-down:** Aries women in particular know exactly how to use a sharp remark to shame and put someone in their place when crossed.\n• **Spotlight hunger:** Aries women crave being the center of attention, desire fame, and want to be recognized as stars.`,
        ['One-liners', 'Wit', 'Fame']),
      e('Aries', 'fortune', 'The Starting Pitcher — Great Starters, Poor Finishers',
        `• **Natural originators:** Aries excel at **starting companies, ventures and projects** — the "starting pitcher" of the zodiac.\n• **The ninth-inning problem:** Pure beginning energy struggles to play through to completion; sustained follow-through is not the native strength.\n• **The finisher pair:** Signs such as **Capricorn** step in to replace the starter and carry the work to its conclusion.\n• **Resource drive:** Ranked the **#1 resource-focused female sign**, alongside Capricorn and Libra in the top tier — expecting bosses or partners who provide pampering and substantial backing.`,
        ['Starter', 'Capricorn finisher', '#1']),
      e('Aries', 'bonds', 'Alpha Energy & The Financial Fall Test',
        `• **Masculine / alpha female current:** Aries women carry dominant, assertive "alpha" energy and learn early to leverage facial beauty in dealing with men.\n• **Direct demand:** Resources are pursued openly and without coyness — "about their bag," with high standards for a provider.\n• **"Gone like the wind":** If a partner's fortune collapses, an Aries woman exits immediately. A **Capricorn** woman, by contrast, may remain if there is clear drive and potential to rebuild.\n• **The Rat exception:** An Aries woman will settle for a less successful man when deep love draws her to someone born in the **Year of the Rat** — a partner suited to caring for and raising children.\n• **War-fire in conflict:** Not a pacifist sign; friction can escalate into physical aggression.`,
        ['Alpha', 'Rat exception', 'Financial fall']),
      e('Aries', 'family', 'Demanding Mothers & Nannies Over Nurturing',
        `• **Strict and demanding:** Aries mothers set high expectations and enforce them firmly.\n• **Autonomy over domesticity:** Unlike **Taurus** mothers who stay home to nurture, Aries mothers want to pursue their own lives and will **hire nannies** rather than be anchored to full-time caregiving.\n• **Divorce leverage:** In high-conflict separations, children may be used as a power-play lever against the former partner.`,
        ['Nannies', 'Strict', 'Taurus contrast']),
      e('Aries', 'correspondences', 'Cusps, Day Codes & Sign Pairings',
        `• **April 20 — Cusp of Power:** The **Aries/Taurus cusp** fuses war-fire with Ox-force; it is known for explosive anger potential and intense drive.\n• **April 7 Aries:** Combines Aries independence with a **7 Day** (analytical pattern recognition) and a **4 Life Path** (discipline and hard work).\n• **Fire alignment:** Shares the Fire current with **Leo** and **Sagittarius**, but expresses it as initiation.\n• **Finishers:** **Capricorn** is the natural complement that converts Aries starts into completed structures.\n• **Chinese Rat link:** The Rat year is the singular settling exception in Aries relationship lore.`,
        ['April 20', 'April 7', 'Cusp of Power']),
      e('Aries', 'esoterica', 'The A Code & War Archetype',
        `• The **A = 1 = Aries** correspondence is a foundational example of letter-number oscillation across systems.\n• The **God of War** rulership explains both the courage to initiate and the confrontation that follows: Aries does not avoid conflict, it opens it.\n• As the first sign, Aries carries the burden and privilege of **beginning without precedent**.`,
        ['A = 1', 'War']),
    ],
  },

  // ─────────────────────────────── 2. TAURUS ──────────────────────────────
  Taurus: {
    name: 'Taurus',
    glyph: '♉',
    rank: 2,
    dates: 'Apr 20 – May 20',
    element: 'Earth',
    ruling: 'Earth · Nuclear Family Axis',
    powerPoint: 'Neck & Throat / Voice',
    chineseParallel: 'Ox (exact parallel)',
    archetype: 'The slow, sure builder — routine, tangible security and possession.',
    keywords: ['Steady', 'Possessive', 'Viking build', 'Neck', 'Banking'],
    rankNote: 'Pre-Aquarius top-2 wealth sign',
    entries: [
      e('Taurus', 'archetype', 'The Exact Chinese Ox Parallel',
        `• **Direct correspondence:** Taurus is the Western sign that **repeats the Chinese Ox** almost point for point — slow and sure, routine-bound, risk-averse, possessive, jealous and domineering.\n• **Temperament delta:** The **Chinese Ox carries significantly hotter anger** than the standard Taurus.\n• **Earth element:** Aligned with the **traditional nuclear family**, stability, and grounded physical assets.\n• **Pace:** Moves **very slowly, but very surely** — never rushes a decision or a process.`,
        ['Ox', 'Earth', 'Slow & sure']),
      e('Taurus', 'anatomy', 'The Neck Power Point, Viking Build & Voice',
        `• **Power point — the neck:** The neck is Taurus' principal energy center. Men frequently carry **extremely broad, thick necks**; women have notably defined, strong necks.\n• **Connection technique:** A **neck massage** is the most effective physical route to relax a Taurus and establish trust.\n• **Voice & song:** Taurus rules the **throat and voice** (a correspondence also noted with the Dog), giving Taurus women a natural gift for **singing**.\n• **Build:** A **chunky, broad "Viking" physique** — powerful muscle under a layer of fat rather than a dried-out leanness, giving immense physical strength.\n• **Weight capacity:** Like the Ox, Taurus can carry extra weight without losing core power or stamina.\n• **Stature:** Taurus women rank among the **shorter signs** of the zodiac, especially beside taller Aries women.`,
        ['Neck', 'Voice', 'Viking build', 'Shorter']),
      e('Taurus', 'temperament', 'Conservative, Routine-Bound & Unshakeable',
        `• **Extreme risk aversion:** Conservative by nature; **never puts all eggs in one basket** and avoids unnecessary risk.\n• **Routine as armor:** Thrives on consistency, repetition and predictable structure.\n• **Slow burn pressure:** Aggression rarely flashes suddenly; it accumulates through possession and felt threat.`,
        ['Risk-averse', 'Routine']),
      e('Taurus', 'bonds', 'Possession, Jealousy & The Property Mindset',
        `• **Absolute possession:** Highly dominating, jealous and possessive — a partner is regarded as **property**.\n• **Aggression signature:** Where Aries strikes in a sudden rage, Taurus aggression rises from the conviction of **ownership** and can smother through controlling closeness.\n• **Devotion to the tangible:** Affection is expressed through stability, provision and physical presence rather than spectacle.`,
        ['Possessive', 'Jealous', 'Ownership']),
      e('Taurus', 'fortune', 'Tangible Security & The Banking Temperament',
        `• **Security above flash:** No taste for volatile or flashy status assets; wants a **large house, a solid bank account and physical investments**.\n• **Natural financial vocation:** Conservative money handling makes Taurus a natural fit for **banking, asset management and traditional finance**.\n• **Pre-Aquarius wealth rank:** Alongside **Capricorn**, Taurus was ranked among the **richest signs** before the Age of Aquarius (with Scorpio third).`,
        ['Banking', 'Assets', 'Pre-Aquarius #1/#2']),
      e('Taurus', 'family', 'Top-Tier Nurturing Mothers',
        `• **Home and family centered:** Taurus women orient their lives around the household and its continuity.\n• **Stay-at-home nurture:** In direct contrast to Aries, Taurus mothers prefer to **personally raise their children** rather than delegate to nannies.\n• **Top-six ranking:** Ranked among the **six best mother signs** for discipline, protection and devotion to home stability.`,
        ['Nurturing', 'Top 6', 'Home']),
      e('Taurus', 'correspondences', 'The Aries/Taurus Cusp & Throat Link',
        `• **April 20 — Cusp of Power:** Aries fire/war fused with Taurus/Ox brute force produces volatile, explosive anger and formidable drive.\n• **Ox mirror:** Shared stubbornness, routine, slow method and possessiveness; the Ox runs hotter.\n• **Throat correspondence:** The Taurus voice-center is also echoed in the Dog's vocal symbolism.\n• **Motherhood contrast:** Taurus (nurture at home) versus Aries (autonomy and hired care).`,
        ['April 20', 'Ox', 'Cusp of Power']),
      e('Taurus', 'esoterica', 'Earth as the Nuclear Family Code',
        `• Taurus encodes the **Earth principle of accumulation**: what is built slowly, held physically and protected fiercely endures.\n• Its serpent/bull force is neither agile nor theatrical; it is **weight, patience and ownership**.`,
        ['Earth', 'Stability']),
    ],
  },

  // ─────────────────────────────── 3. GEMINI ──────────────────────────────
  Gemini: {
    name: 'Gemini',
    glyph: '♊',
    rank: 3,
    dates: 'May 21 – Jun 20',
    element: 'Air',
    ruling: 'Number 3 · Communication',
    letterCode: '3rd sign / 3 / C',
    powerPoint: 'Arms & Throwing Power',
    chineseParallel: 'Twin-current of Virgo (human signs)',
    archetype: 'The dual-voiced trickster — wit, words, charm and split nature.',
    keywords: ['Communication', 'Wit', 'Split', 'Arms', 'Wingman'],
    rankNote: 'Top-3 cheating sign',
    entries: [
      e('Gemini', 'archetype', 'The 3rd Sign — Proof of Number Supremacy',
        `• **Position:** Gemini is the **3rd sign** of the Western zodiac, aligned with the **number 3**, the frequency of communication.\n• **Letter code:** The word **Communication** begins with **C**, the 3rd letter of the alphabet — cited as a formulaic demonstration that **numerology supersedes astrology**.\n• **Human "people sign":** Gemini and **Virgo** are the only two signs represented by human figures, and are regarded as mutual **twins** of the zodiac.\n• **Duality:** Split personalities, two distinct modes of being, and arestless, twinned rhythm.\n• **Physical scale:** Gemini is physically **slightly larger** than Virgo.`,
        ['3rd sign', 'C = 3', 'Twins']),
      e('Gemini', 'anatomy', 'The Arms — Muscles, Tattoos & Throwing Power',
        `• **Power point — the arms:** The arms are Gemini's anatomical signature and romantic sensitivity zone.\n• **Gemini women:** Naturally carry **more muscular, defined and toned arms** than women of any other sign, and frequently ink them with **arm tattoos**.\n• **Gemini men:** Legendary **throwing power and arm strength** — the sign of the hard-throwing pitcher and the deep-bomb quarterback.\n• **Connection technique:** Finding a natural reason to **touch a Gemini woman's arms** is the most direct physical route to connection.`,
        ['Arms', 'Throwing', 'Touch']),
      e('Gemini', 'temperament', 'Witty, Chatty & Questioned Intellect',
        `• **Cheerful and witty:** Naturally fun, quick and socially electric.\n• **Love of their own voice:** Geminis enjoy talking constantly and are rarely shy about holding the floor.\n• **Intellect vs. ego:** Although mainstream astrology casts Gemini as exceptionally smart, the codex questions the actual IQ, noting they are **not as clever as they believe themselves to be** — confidence outruns depth.\n• **Twin irritation:** Paired with Virgo as the two signs most likely to grate on the nerves, though Gemini brings the lighter surface charm.`,
        ['Wit', 'Voice', 'IQ']),
      e('Gemini', 'bonds', '"Geminine" — The Skilled Liar & Top-3 Cheater',
        `• **The Geminine code:** The term "Geminine" names the **exceptionally skilled, devilish liar** — smooth, plausible and quick with a cover story.\n• **Fidelity rank:** Placed among the **top three cheating signs**, with some rankings placing it #1.\n• **Marriage warning:** Entering a Gemini union without clear boundaries courts repeated deception; the pattern is well marked.\n• **Social magnetism:** Despite the dishonesty, Geminis remain **very fun company and excellent wingmen** — energizing, playful and game for anything.\n• **Split bond life:** The dual nature produces dramatic contrasts between devoted warmth and sudden detachment.`,
        ['Geminine', 'Top 3 cheaters', 'Wingman']),
      e('Gemini', 'fortune', 'May vs. June — Chemistry Over Gold',
        `• **May Geminis (5th month):** Slightly eccentric; May Gemini women are **not extreme resource-seekers** — they value physical chemistry and bedroom performance above a large bank balance.\n• **June Geminis (6th month / 6 energy):** Perform somewhat better overall and show more **motherly, nurturing traits**.\n• **Money posture:** Pleasure, stimulation and freedom outrank accumulation.`,
        ['May Gemini', 'June Gemini', '6 energy']),
      e('Gemini', 'family', '50/50 Motherhood',
        `• **Split rating:** Gemini motherhood rates **50/50** — radiant and attentive on good days, unreliable or outright neglectful on bad ones.\n• **Party current:** A tendency to **over-party** undermines consistent parenting and daily routine.\n• **June improvement:** The 6th-month current adds a noticeably more maternal, steadying layer.`,
        ['50/50', 'Dual nature']),
      e('Gemini', 'correspondences', 'The Numerology Proof & The Human Twins',
        `• **3 · 3rd · C:** The chain **3rd sign → number 3 → Communication (C)** is the signature demonstration that numeric law underlies astrological symbol.\n• **Gemini ↔ Virgo:** Mutual twins, the only two **human/people signs** of the twelve, physically and temperamentally paired.\n• **Athletic code:** The arm-strength signature surfaces most vividly in throwing sports.`,
        ['3 = C', 'Virgo twins', 'Numerology']),
      e('Gemini', 'esoterica', 'The Two-Faced Messenger',
        `• Gemini's dual figure encodes the **capacity to hold two opposing truths at once** — the source of both its conversational brilliance and its reputed duplicity.\n• Its power lives in the hand, the arm and the spoken word: **what is thrown and what is said**.`,
        ['Duality', 'Word']),
    ],
  },

  // ─────────────────────────────── 4. CANCER ──────────────────────────────
  Cancer: {
    name: 'Cancer',
    glyph: '♋',
    rank: 4,
    dates: 'Jun 21 – Jul 22',
    element: 'Water',
    ruling: 'Moon · 28-Day Lunar Cycle',
    powerPoint: 'Chest / Breast Area',
    chineseParallel: 'Soft Water triad (with Pisces)',
    archetype: 'The devoted romantic — soft, lunar, needy and fiercely loyal when close.',
    keywords: ['Romantic', 'Loyal', 'Needy', 'Lunar', 'Chest'],
    rankNote: 'Marry for love, not gold (unless 8/28)',
    entries: [
      e('Cancer', 'archetype', 'The Soft Water Sign — "Soft as a Napkin"',
        `• **Position:** The **4th sign** of the Western zodiac and a **Water sign** alongside Scorpio and Pisces.\n• **Softness contrast:** Within the water triad, **Scorpio is the heavy enforcer**, while Cancer and Pisces are **"soft as a napkin"** and soft-spoken.\n• **Emotional fabric:** Extremely emotional, sensitive and fragile, with chronic **self-doubt and second-guessing**.\n• **True romantic:** Candy, flowers, long walks and traditional gestures are not a performance — they are the native language of love.`,
        ['4th sign', 'Water', 'Soft', 'Romantic']),
      e('Cancer', 'anatomy', 'The Chest Power Point & Voluptuous Build',
        `• **Power point — the chest / breast area:** Cancer's primary sensitivity and energy zone.\n• **Natural endowment:** Cancer women tend to be **voluptuous and well-endowed** in the chest, rarely needing augmentation.\n• **Water softness:** The physical presence matches the sign's soft, yielding current rather than an athletic hardness.`,
        ['Chest', 'Voluptuous']),
      e('Cancer', 'temperament', 'Lunar Volatility & The 28-Day Spike',
        `• **Moon-ruled tides:** As a Water sign, Cancer is strongly affected by **lunar cycles**; the **full moon** brings heightened intensity and erratic emotion across the water signs.\n• **28-day rhythm:** Mood and emotional sensitivity crest roughly **once every 28 days**.\n• **Constant re-evaluation:** Second-guessing and self-doubt keep the inner weather perpetually in motion.`,
        ['Full moon', '28 days', 'Mood']),
      e('Cancer', 'bonds', 'Marry for Love — And The Emotional Neglect Trigger',
        `• **Love before money:** Unlike Aries, Libra or Capricorn, Cancer generally **marries for love rather than resources**; a Cancer woman in love will stay even when a partner is broke.\n• **Top loyalty marker:** **Venus in Cancer** (like Venus in Capricorn) is the **#1 indicator of absolute marital loyalty** in a woman — once genuinely in love, outside opinion cannot shake her.\n• **24/7 presence requirement:** Exceptionally needy, wanting constant togetherness and uninterrupted emotional availability.\n• **The absence trap:** Careers that keep a partner away for long stretches (long-haul travel, military service, extended assignments) are read as **"emotional neglect"**.\n• **Neglect exception:** Left alone too long, even the loyal Cancer can stray; **physical presence is the condition that keeps the bond intact**.\n• **Numerology override:** Born on the **8th, 17th or 28th** (8 / 28 vibration) can override the sign and introduce resource-driven tendencies.`,
        ['Venus in Cancer', 'Loyalty', 'Neglect', '8/28']),
      e('Cancer', 'fortune', 'Love Over the Ledger — The Non-Resource Exception',
        `• **Not a resource-focused sign:** Cancer sits outside the wealth-driven group (Aries, Libra, Capricorn, Scorpio) — partnership is chosen for feeling, not for provision.\n• **Broke-proof devotion:** A Cancer woman in love will remain with a partner who has no money, where an Aries would already be gone.\n• **Support-first economy:** Cancer gives emotional and domestic value rather than chasing status, position or acquisitions.\n• **The override:** Only the **8 / 17 / 28** birth dates convert this temperament toward resource-driven ambition — otherwise the love-first current holds.\n• **Trade-off:** Because security is emotional rather than financial, financial instability registers as **stress**, not as a deal-breaker.`,
        ['Not resource-driven', 'Marry for love', '8/28']),
      e('Cancer', 'family', 'Nurturing Potential vs. Inner Instability',
        `• **Natural nurture:** Cancer has the innate potential to be a **very good, protective mother**.\n• **The pitfall:** Many Cancer mothers have not yet brought their **own emotions and life structure** into order; self-doubt and frailty can erode consistency.\n• **Grounding requirement:** Stability of the mother's inner world determines the quality of the care she gives.`,
        ['Nurture', 'Grounding']),
      e('Cancer', 'correspondences', 'The Cancer 11 Combination & Water Triad',
        `• **Cancer + 11 Life Path ("Watch Out"):** Master Number 11 amplifies lunar volatility into an **explosive, moody** combination — emotionally demanding at its worst, even when physically attractive.\n• **Water hierarchy:** Scorpio = enforcer; Cancer and Pisces = soft, receptive poles.\n• **Venus in Cancer / Capricorn:** Paired as the two premier marital-loyalty placements.\n• **8 / 28 override:** A clear case of **numerology overtaking sun-sign** temperament.`,
        ['Cancer 11', 'Venus', '8/28']),
      e('Cancer', 'esoterica', 'The Lunar 28-Day Code',
        `• Cancer's emotional calendar is **lunar rather than solar**, rising and falling on a 28-day wave.\n• Its symbol's shell encodes the paradox of the sign: **water-soft inside, armored outside** — the tender who protects by withdrawing.`,
        ['Lunar', 'Shell']),
    ],
  },

  // ─────────────────────────────── 5. LEO ─────────────────────────────────
  Leo: {
    name: 'Leo',
    glyph: '♌',
    rank: 5,
    dates: 'Jul 23 – Aug 22',
    element: 'Fire',
    ruling: 'Sun · The Lion Archetype',
    powerPoint: 'Lower Back',
    chineseParallel: 'Fire / Spotlight (aligned with Aries)',
    archetype: 'The radiant sovereign — colossal ego, magnetic sensuality and the party.',
    keywords: ['Ego', 'Spotlight', 'Humor', 'Sensual', 'Lower back'],
    rankNote: '2/3 of men unfaithful without Venus in Cancer',
    entries: [
      e('Leo', 'archetype', 'The 5th Sign & The Lion Kingdom',
        `• **Position:** The **5th sign** of the Western zodiac — the sign of pleasure, display and romantic self-expression.\n• **The lion analogy:** In the animal kingdom the lioness hunts and raises the cubs while the lion's role is to **fight and mate** — a mythic mirror of Leo's dramatic, non-domestic masculinity.\n• **Ego scale:** The **biggest egomaniacs** in astrology; the self is a stage that must be lit.\n• **Social gravity:** Life of the party, funny, arrogant and enormously fun — arguably the sign most people would choose to spend an evening with.\n• **Comedy edge:** Superior sense of humor to Aries, another spotlight-seeking Fire sign.`,
        ['5th sign', 'Ego', 'Life of the party']),
      e('Leo', 'anatomy', 'The Lower Back Power Point',
        `• **Power point — the lower back:** Leo's primary physical sensitivity and energy zone.\n• **Presence:** The sign's Fire is carried in posture, theatrical bearing and warm, commanding physicality.`,
        ['Lower back']),
      e('Leo', 'temperament', 'Theatrical Warmth & Sovereign Pride',
        `• **Natural performer:** Warm, generous, humorous and impossible to overlook.\n• **Ego tolerance:** The massive ego is widely indulged because it comes packaged with charm, laughter and physical magnetism.\n• **Pride over subtlety:** Leo would rather be admired loudly than appreciated quietly.`,
        ['Theater', 'Pride', 'Humor']),
      e('Leo', 'bonds', 'Magnetic Potency, Venus Rules & The Fame Test',
        `• **Signature intimate potency:** Leo's 5th-sign current is expressed as **exceptional sensual magnetism** — a "magic stick" quality that can hold a partner even when resources are thin.\n• **Male fidelity:** Roughly **two-thirds of Leo men are unfaithful**.\n• **The Venus in Cancer exception:** **Venus in Cancer** is the placement that makes a Leo man more inclined toward fidelity.\n• **Unfaithful placements:** **Venus in Leo** or **Venus in Virgo** indicate unfaithfulness.\n• **The wealth-and-fame test:** A Leo woman with money or celebrity status has effectively **0% fidelity**; very high relational turnover follows fame, while a Leo woman without wealth or renown may remain faithful.\n• **Later-life pattern:** Rather than settling into grandmother roles, prominent older Leo women often keep seeking attention and much younger companions.`,
        ['Venus in Cancer', 'Venus in Leo/Virgo', 'Fame']),
      e('Leo', 'fortune', 'Spotlight as Currency',
        `• **Prestige economics:** Leo converts visibility, charisma and performance into access — the sign's wealth tends to arrive through fame and patronage rather than quiet accumulation.\n• **Provider independence:** A broke Leo man can still attract and keep partners through sheer magnetic presence.`,
        ['Fame', 'Charisma']),
      e('Leo', 'family', 'The "Best Friend" Parenting Trap',
        `• **Capable but flawed:** Leo women can be good mothers, but stumble over one central error — trying to be **both mother and best friend** at once.\n• **Authority erosion:** Peer-style parenting rarely produces solid boundaries or lasting results; the child needs a sovereign, not a co-conspirator.`,
        ['Best friend trap', 'Boundaries']),
      e('Leo', 'correspondences', 'The Cleopatra Name Code & Venus Exceptions',
        `• **Name code "Cleopatra":** The name literally contains **"Leo"** — an esoteric emblem of a powerful Leo woman who uses beauty and allure to captivate rulers.\n• **Venus in Cancer:** The singular saving fidelity placement for Leo men.\n• **Venus in Leo / Virgo:** Marked as unfaithful configurations.\n• **Fire alignment:** Shares the Fire element with Aries and Sagittarius; Aries ignites, Leo radiates, Sagittarius proclaims.`,
        ['Cleopatra', 'Venus', 'Fire']),
      e('Leo', 'esoterica', 'The Name-Containment Code',
        `• Esoteric name analysis looks for **hidden sign-words inside titles of power** — "Leo" inside "Cleopatra" being the canonical example.\n• The 5th sign's mandate is **creative self-expression without apology**; its shadow is a ego that cannot share the room.`,
        ['Name code', 'Sovereignty']),
    ],
  },

  // ─────────────────────────────── 6. VIRGO ───────────────────────────────
  Virgo: {
    name: 'Virgo',
    glyph: '♍',
    rank: 6,
    dates: 'Aug 23 – Sep 22',
    element: 'Earth',
    ruling: 'The Human Twin · Critical Discernment',
    powerPoint: 'Stomach & Abdomen',
    chineseParallel: 'Gemini (mutual human twin)',
    archetype: 'The relentless critic — pessimism, precision, discipline and flat abs.',
    keywords: ['Pessimist', 'Nagging', 'Stomach', 'Tomboy', 'Disciplinarian'],
    rankNote: 'Bottom-6 resource-focused sign',
    entries: [
      e('Virgo', 'archetype', 'The Eternal Half-Empty Glass',
        `• **Position:** The **6th sign** of the Western zodiac and one of the only two **human/people signs** (with Gemini).\n• **Core frequency:** Fundamentally **annoyed and annoying** — perpetually irritated by surroundings and guaranteed to locate a flaw in any situation.\n• **Severe pessimism:** The ultimate **"cup half full"** reading of life: nitpicking, complaining, never satisfied.\n• **Relentless nagging:** Virgo women are characterized as relentless critics regardless of age; **the critique applies equally to Virgo men**.\n• **Aesthetic:** Tomboy leanings rather than hyper-feminine glamour.\n• **Intelligence:** Virgo women tend to be **slightly above average in intelligence**.`,
        ['6th sign', 'Pessimism', 'Tomboy']),
      e('Virgo', 'anatomy', 'The Stomach — Two Body Types & Belly Massage',
        `• **Rules the stomach and abdomen:** Virgo's anatomical center and erogenous sensitivity zone.\n• **Two characteristic builds:** Either a **prominent stomach** or **flat-out, ripped six-pack abs** — the abdominal zone expresses the sign's energy in one direction or the other.\n• **The "plain Jane with shredded abs" signature:** An otherwise unassuming appearance paired with remarkably defined abdominal muscles.\n• **Connection technique:** Virgos love **belly/stomach massage**, the most direct physical channel to relaxation.`,
        ['Stomach', 'Six-pack', 'Massage']),
      e('Virgo', 'temperament', 'Fault-Finding as a Way of Seeing',
        `• **Analytical irritation:** Perception is built to detect error, disorder and inefficiency.\n• **Uncompromising standards:** Nothing is quite good enough, which fuels both competence and friction.\n• **Tolerance threshold:** Continuous 24/7 criticism is the sign's most relational corrosive; the pressure can push partners past their limits.`,
        ['Critique', 'Standards', 'Nagging']),
      e('Virgo', 'bonds', 'Prudish Current, Low Resource Drive',
        `• **Views on intimacy:** Naturally tends to see sex as **somewhat distasteful** and leans **prude**, similar to Capricorn — though the trait has softened in modern times.\n• **Not a finesse sign:** **Bottom six** when ranked for resource-seeking; Virgo is not money-obsessed.\n• **Love language:** Practical service, order and exacting attention rather than grand seduction.`,
        ['Prude', 'Bottom 6', 'Practical']),
      e('Virgo', 'fortune', 'Precision, Industry & Modest Ambition',
        `• **Work current:** Detail, system maintenance and disciplined execution are native strengths.\n• **Financial posture:** Security through competence and thrift, not through charm or high-stakes maneuvering.`,
        ['Precision', 'Industry']),
      e('Virgo', 'family', '100% Disciplinarians',
        `• **Strict and harsh:** Virgo mothers are **uncompromising disciplinarians** who enforce tight household order.\n• **Total structure:** Rules, routines and standards govern the home; leniency is not the native setting.`,
        ['Discipline', 'Order']),
      e('Virgo', 'correspondences', 'The Gemini ↔ Virgo Twin Axis',
        `• **Mutual twins:** Virgo and Gemini call each other "twin" — the **only two human signs** in the zodiac.\n• **Size contrast:** Gemini is physically slightly larger; Virgo is leaner and more compact.\n• **Prudishness parallel:** Shares Capricorn's reserved attitude toward physical display.\n• **Equal-opportunity critique:** The temperament description applies identically to Virgo men and women.`,
        ['Gemini', 'Human signs', 'Capricorn']),
      e('Virgo', 'esoterica', 'The Discerning Human Figure',
        `• As the second human sign, Virgo represents **discernment rather than communication** — the mind that separates wheat from chaff.\n• Its stomach center ties emotion, digestion and critique together: what cannot be processed is rejected.`,
        ['Discernment', 'Human sign']),
    ],
  },

  // ─────────────────────────────── 7. LIBRA ───────────────────────────────
  Libra: {
    name: 'Libra',
    glyph: '♎',
    rank: 7,
    dates: 'Sep 23 – Oct 22',
    element: 'Air',
    ruling: 'The Scales · Marduk',
    powerPoint: 'Butt / Glutes',
    chineseParallel: 'Goat (the muse role)',
    archetype: 'The scaled charm — elegance, judgment, the muse and hidden negotiation.',
    keywords: ['Scales', 'Muse', 'Charm', 'Goat parallel', 'Glutes'],
    rankNote: 'Top-tier resource-focused sign',
    entries: [
      e('Libra', 'archetype', 'The Only Non-Animal, Non-Human Sign',
        `• **Position:** The **7th sign** of the Western zodiac, represented by **the Scales** — the only sign that is neither animal nor human.\n• **Element of judgment:** Balance, aesthetics, charm and the weighing of outcomes.\n• **Marduk origin:** Esoterically, the original planet of Libra was **Marduk**, destroyed into the **asteroid belt around Saturn**.\n• **The warning:** *"Beware, Libra. You are being judged."* — the scale vibration returns upon the holder.\n• **Fear of solitude:** Libras despise being alone and require continuous human company.`,
        ['7th sign', 'Scales', 'Marduk', 'Judgment']),
      e('Libra', 'anatomy', 'The Glutes Power Point',
        `• **Power point — butt / glutes:** Libra's primary physical center, erogenous zone and touch sensitivity.\n• **Physical frequency:** Unlike more guarded signs, Libra responds readily and positively to confident, playful physical contact in this zone.`,
        ['Glutes', 'Touch']),
      e('Libra', 'temperament', 'Surface Agreement & Hidden Maneuver',
        `• **Opposite of Aries in conflict:** Where Aries confronts face-to-face, Libra **nods along** — "yes, yes, of course, honey" — and then proceeds to lie and maneuver behind the scenes.\n• **Conflict avoidance as strategy:** Harmony is performed on the surface while the real negotiation happens out of sight.\n• **Company dependency:** A **full roster of romantic partners** is common, driven by intolerance of being alone.`,
        ['Passive-aggressive', 'Roster', 'Charm']),
      e('Libra', 'bonds', 'The Muse Role & The Wide Roster',
        `• **Top-tier resource focus:** Ranked with **Aries, Capricorn and Scorpio** among the leading resource-focused female signs.\n• **The Goat parallel:** Where Aries demands openly, Libra plays the **"muse"** — identical to the **Chinese Goat** — using elegance, beauty and charm to finesse wealth and access from powerful patrons.\n• **Intimate reputation:** Sensual and pleasure-centered; **virginity is rare to the point of exception**, and a long history of partners is the norm.\n• **Roster dynamic:** Constant companionship and multiple concurrent bonds make exclusivity difficult.\n• **Male Libras:** Also carry marked relational and behavioral turbulence.`,
        ['Goat muse', 'Finesse', 'Roster']),
      e('Libra', 'fortune', 'Finesse Over Force',
        `• **Patronage current:** Resources flow through relationships, taste and social proximity to power rather than brute assertion.\n• **Aesthetic capital:** Beauty, diplomacy and presentation are the instruments of advancement.`,
        ['Muse', 'Patronage', 'Top tier']),
      e('Libra', 'family', 'Companionship as the Domestic Ideal',
        `• **Against solitude:** The home is valued chiefly as a stage for company and connection; an empty house is the true Libra privation.\n• **Social household:** Partnership and companionship outrank solitary domesticity.`,
        ['Companionship']),
      e('Libra', 'correspondences', 'The Chinese Goat Muse & Aries Opposition',
        `• **Libra ↔ Goat:** The clearest Chinese/Western behavioral mirror in the resource-and-muse dimension — charm and refined finesse instead of frontal demand.\n• **Libra ↔ Aries:** Exact inversion in conflict style: **direct confrontation vs. agreeable surface + behind-the-back maneuver**; **aggressive demand vs. muse finesse**.\n• **Marduk ↔ Saturn:** The destroyed planetary link ties Libra's scales to Saturnian judgment.\n• **Top-tier resource group:** Aries, Capricorn, Scorpio, Libra.`,
        ['Goat', 'Aries', 'Marduk']),
      e('Libra', 'esoterica', 'The Scale & The Asteroid Belt',
        `• The Scales make Libra the sign of **judgment, equilibrium and consequence** — the warning to beware judgment is intrinsic to the symbol.\n• The Marduk-to-asteroid-belt code casts Libra as a sign of **a former wholeness now fragmented into many small pieces** — echoed in its many-partner pattern.`,
        ['Marduk', 'Judgment', 'Scales']),
    ],
  },

  // ─────────────────────────────── 8. SCORPIO ─────────────────────────────
  Scorpio: {
    name: 'Scorpio',
    glyph: '♏',
    rank: 8,
    dates: 'Oct 23 – Nov 21',
    element: 'Water',
    ruling: 'The Enforcer of Water',
    powerPoint: 'Groin / Private Center',
    chineseParallel: 'Water intensity (vs. soft Cancer & Pisces)',
    archetype: 'The silent enforcer — quiet power, extremes, pride and physical command.',
    keywords: ['Enforcer', 'Silent', 'Gym', 'Eye contact', 'Capricorn rule'],
    rankNote: '#3 resource-focused · Pre-Aquarius #3 richest',
    entries: [
      e('Scorpio', 'archetype', 'The Enforcer of the Water Signs',
        `• **Position:** The **8th sign** of the Western zodiac and a **Water sign** alongside Cancer and Pisces.\n• **The contrast:** Cancer and Pisces are soft and soft-spoken; **Scorpio is anything but soft** — labelled the **"enforcer"** of the water triad.\n• **Presence:** Strong, silent, mysterious; does not play games and carries **intense quiet power**.\n• **Extreme duality:** Lives in yin-yang extremes — **"saving lives or taking lives"** — all-or-nothing commitment and conviction.`,
        ['8th sign', 'Enforcer', 'Duality']),
      e('Scorpio', 'anatomy', 'The Gym Sign & The Private Power Point',
        `• **The bodybuilding sign:** Scorpio women are more visible in **gyms and strength training** than almost any other sign, prioritizing fitness and strong physiques.\n• **Power point — the groin / private center:** The sign's primary energy, sensitivity and erogenous zone.\n• **Dress code:** Generally **proud and modest**, favoring mystery over display; ultra-revealing dress is the marked exception of a sign that has slipped into lewdness.`,
        ['Gym', 'Bodybuilding', 'Modesty']),
      e('Scorpio', 'temperament', 'Penetrating Silence & Complete Commitment',
        `• **No games:** Direct in intensity even when silent — the force is felt rather than announced.\n• **Aura of mystery:** Deliberately preserves depth and privacy.\n• **All-or-nothing:** Extremes of devotion, control, creation and destruction rather than moderate middle ground.`,
        ['Silent power', 'Mystery', 'Extremes']),
      e('Scorpio', 'bonds', 'Dominance, Younger Partners & The Eye-Contact Hack',
        `• **Dominating current:** Scorpio women naturally take command in relationships and tend to **date younger partners** whom they can physically and mentally lead.\n• **The matrix hack — eye contact:** To attract, hold or influence a Scorpio, **look them dead in the eyes and dominate with the gaze**; vision is the sign's entry point.\n• **Intimacy as central:** Sex is a major, central component of life for Scorpio.\n• **Pride in restraint:** Scorpio women inherently value a **low number of partners** and take pride in selectivity (barring the extreme lewd exception).\n• **The one exception:** Only **Capricorn** can dominate a Scorpio — see Cross-System Rules.`,
        ['Eye contact', 'Dominance', 'Pride']),
      e('Scorpio', 'fortune', '#3 Resource Focus & Pre-Aquarius #3 Wealth',
        `• **Resource rank:** The **#3 resource-focused female sign**, behind **#1 Aries** and **#2 Capricorn**.\n• **Historic wealth rank:** Before the Age of Aquarius, Scorpio was the **3rd richest sign** behind Taurus and Capricorn.\n• **Era shift:** Aquarius now holds the #1 financial position, but Scorpio remains a historically powerful wealth current.`,
        ['#3 Gold', '#3 Richest', 'Pre-Aquarius']),
      e('Scorpio', 'family', 'Command in the Private Sphere',
        `• **Private hierarchy:** The dominance pattern that defines Scorpio partnerships extends into household control and fierce protection of the inner circle.\n• **Loyalty through intensity:** Bonds are deep, possessive and non-casual.`,
        ['Control', 'Private circle']),
      e('Scorpio', 'correspondences', 'The Absolute Capricorn Law & Water Hierarchy',
        `• **The unbreakable rule:** **Only ONE sign can dominate a Scorpio — Capricorn.** Because the **Sea-Goat floats above the rising water tides**, a Scorpio can never dominate a Capricorn. This law is declared absolute and unchanging.\n• **Water triad hierarchy:** Scorpio is the enforcer; Cancer and Pisces are the soft currents.\n• **Influence channel:** The eyes — matched to the sign's piercing, penetrating gaze.\n• **Wealth era map:** Taurus #1, Capricorn #2, Scorpio #3 before Aquarius took the top slot.`,
        ['Capricorn dominates', 'Water triad', 'Eyes']),
      e('Scorpio', 'esoterica', 'Life, Death & Yin-Yang Power',
        `• The 8th sign carries the **life/death polarity** — healing and destruction as two faces of the same force.\n• Scorpio's mystery is not concealment out of weakness, but **concentrated power held in silence**.`,
        ['Yin-yang', 'Enforcer']),
    ],
  },

  // ─────────────────────────────── 9. SAGITTARIUS ─────────────────────────
  Sagittarius: {
    name: 'Sagittarius',
    glyph: '♐',
    rank: 9,
    dates: 'Nov 22 – Dec 21',
    element: 'Fire',
    ruling: 'The Sage · Foreign Lands',
    powerPoint: 'Thighs & Legs',
    chineseParallel: 'Tiger (closest Western equivalent)',
    archetype: 'The blunt sage — raw truth, foreign horizons and the best legs.',
    keywords: ['Tiger parallel', 'Blunt truth', 'Sage', 'Thighs', 'Tall'],
    rankNote: 'Not resource-focused (unless 8/17/26)',
    entries: [
      e('Sagittarius', 'archetype', 'The Western Equivalent of the Tiger',
        `• **Position:** The **9th sign** of the Western zodiac.\n• **Chinese parallel:** **Sagittarius is the closest Western equivalent to the Chinese Tiger** — in both **body style and way of thinking**: bold, direct, independent, physically commanding.\n• **Raw truth-tellers:** Extreme **bluntness with zero tact**; if you cannot handle the unfiltered truth, do not ask a Sagittarius for an opinion.\n• **Uncompromising opinion:** They say exactly what they think to your face, immediately, without sugarcoating — not because they wish to wound, but because they **do not lie**.`,
        ['9th sign', 'Tiger', 'Blunt']),
      e('Sagittarius', 'anatomy', 'Thighs, Legs & The Best Overall Body',
        `• **Rules the thigh and leg area:** The sign's power point and physical signature.\n• **Muscular thighs:** Sagittarius women naturally carry **big, muscular thighs** and often use a crossed-leg sweep to display them.\n• **Stature:** Sagittarius women are usually **very tall**.\n• **Best overall body rank:** Widely ranked as having the **best overall physique** in astrology, because the legs are the first thing the eye reads.`,
        ['Thighs', 'Tall', 'Leg sweep']),
      e('Sagittarius', 'temperament', 'Zero Tact & Resistance to Command',
        `• **Truth over diplomacy:** Honesty is non-negotiable; social polish is optional.\n• **Anti-authority:** Extremely difficult in careers where superiors constantly issue orders (military hierarchy is the classic mismatch) — **being ordered around does not sit well with Sagittarius energy**.\n• **Freedom current:** Movement, horizon and autonomy are non-negotiable nutrients.`,
        ['Anti-authority', 'Candor', 'Freedom']),
      e('Sagittarius', 'bonds', 'Devoted, Then Suddenly Gone — The Venus Split',
        `• **Not a resource-focused sign:** Unlike Aries, Capricorn or Scorpio, Sagittarius is **explicitly not a gold-digger sign**.\n• **Numerology override:** Born on the **8th, 17th or 26th** and numerology overtakes the sign, introducing resource-driven tendencies.\n• **Venus in Sagittarius:** Deeply devoted, loving, "ride-or-die" — **until one morning they simply wake up and love you no more**, just like that.\n• **Venus in Capricorn (1/3 rule):** About **one-third of Sagittarians** carry Venus in Capricorn, making them markedly more loyal and faithful in marriage.`,
        ['Venus in Sagittarius', 'Venus in Capricorn', '8/17/26']),
      e('Sagittarius', 'fortune', 'Horizon Over Accumulation',
        `• **Wealth posture:** Freedom and experience outweigh acquisition; no strategic resource-finesse in the native signature.\n• **Career fit:** Independent, traveling, advisory and cross-border pursuits suit the Sage better than chain-of-command institutions.`,
        ['Independence', 'Foreign lands']),
      e('Sagittarius', 'family', 'Devotion Without Confinement',
        `• **Bond style:** Capable of fierce devotion, especially with Venus in Capricorn, but requires room to roam.\n• **Domestic tension:** Static routine and constant supervision erode commitment faster than distance does.`,
        ['Devotion', 'Autonomy']),
      e('Sagittarius', 'correspondences', 'The "Sage" Code & Numerology Override',
        `• **To be a "Sage" is to be in a foreign land** — the name-code linking Sagittarius with migration, immigrants and life abroad.\n• **Tiger mirror:** Shared physical bearing, bluntness and independent strike-first instinct.\n• **8 / 17 / 26 override:** A crisp demonstration of **day-number numerology overriding the sun sign**.\n• **1/3 Venus in Capricorn:** Loyalty in roughly one-third of Sagittarians is explained by the adjacent Venus placement.`,
        ['Sage', 'Tiger', '8/17/26']),
      e('Sagittarius', 'esoterica', 'The Foreign-Land Name Code',
        `• The wordplay **"Sage" = "in a foreign land"** encodes the 9th-sign themes of distance, philosophy and the outsider's vantage point.\n• Its centaur-archer energy aims past the immediate room toward the horizon — truth fired straight, without regard for social cover.`,
        ['Sage', 'Horizon']),
    ],
  },

  // ─────────────────────────────── 10. CAPRICORN ──────────────────────────
  Capricorn: {
    name: 'Capricorn',
    glyph: '♑',
    rank: 10,
    dates: 'Dec 22 – Jan 19',
    element: 'Earth',
    ruling: 'Saturn · The Sea Goat',
    powerPoint: 'Knees',
    chineseParallel: 'Sea Goat (rides Aquarius tides)',
    archetype: 'The structural mind — intelligence, empire, the only Scorpio-dominator.',
    keywords: ['Sea Goat', 'Saturn', 'Intelligence', 'Knees', '1/3 Venus'],
    rankNote: '#2 resource-focused · Pre-Aquarius #1/#2 richest',
    entries: [
      e('Capricorn', 'archetype', 'The Sea Goat & The Two-Year Bridge',
        `• **Position:** The **10th sign** of the Western zodiac.\n• **Unique calendar code:** The **only sign that takes place between two calendar years** — it closes the old year and opens the new one.\n• **The Sea Goat:** Because of this bridge position, Capricorn is the **Sea Goat**, equally at home on the mountain and in the tide.\n• **Intellect:** Exceptionally intelligent, sharp and business-minded — **"if you don't like intelligent people, Capricorn is not for you."**\n• **Occult aptitude:** A highly favorable placement for mastering **numerology, astrology and structural system analysis**.`,
        ['10th sign', 'Sea Goat', 'Saturn']),
      e('Capricorn', 'anatomy', 'The Knees & The Saturn Prayer Code',
        `• **Power point — the knees:** The sign's energy zone, physical sensitivity and erogenous spot, ruled by **Saturn**.\n• **Awkward access:** Unlike touching a Gemini's arms or massaging a Taurus' neck, seductive contact through the knees is **difficult and awkward**.\n• **The prayer code:** When people drop to their knees to pray in traditional religions, esoterically **they are giving energy to Saturn**.\n• **Saturnian law:** Saturn — linked with the **black cube** — is a heavily karmic planet that **always comes to collect its toll**.`,
        ['Knees', 'Saturn', 'Prayer code']),
      e('Capricorn', 'temperament', 'Structural Intelligence & Long-Game Patience',
        `• **Systems reader:** Sees the underlying architecture of organizations, numbers and power.\n• **Business current:** Strategic, unsentimental and comfortable with long horizons.\n• **Appearance exception:** Generally **not ranked among the most glamorous** women superficially — **unless born on the 5th or 14th, or carrying strong 5-energy** in the chart, which unlocks a markedly more magnetic, luminous presentation.\n• **Substance over surface:** Intelligence, business acumen and loyalty outweigh conventional glamour.`,
        ['Systems', '5-energy', 'Business']),
      e('Capricorn', 'bonds', 'Top Loyalty, The 1/3 Venus Rule & Virginity Code',
        `• **Premier loyalty:** Capricorn women are among the most loyal in the zodiac; **Venus in Capricorn** (with Venus in Cancer) is the **#1 indicator of absolute marital loyalty**.\n• **The 1/3 Venus rule:** Venus occupies three adjacent positions relative to Capricorn:\n  • **1/3 Venus in Capricorn** — extremely loyal and faithful in marriage.\n  • **1/3 Venus in Sagittarius** — devoted and loving until a sudden, inexplicable fall out of love.\n  • **1/3 Venus in Aquarius** — unfaithful and culturally prone to cheating.\n• **Virginity rank:** Highest rate of virgin women among Western signs; cultural environment strongly modulates the expression (a Capricorn in a conservative society is far more guarded than one in a permissive one).`,
        ['1/3 Venus', 'Loyalty', 'Virginity']),
      e('Capricorn', 'fortune', 'The Financial Fall Test & Floating With Aquarius',
        `• **Pre-Aquarius wealth leader:** With **Taurus**, Capricorn was ranked among the **richest signs** (Scorpio third).\n• **Floating with the tide:** Now that **Aquarius** holds the #1 financial position, the **Sea Goat swims and floats alongside Aquarius at the top** as sea levels rise.\n• **#2 resource-focused rank:** Behind **#1 Aries**.\n• **The financial fall test:** If a man loses everything, an **Aries** woman is *"gone like the wind"*; a **Capricorn** woman **may stay** if he shows the drive and potential to rebuild the fortune.`,
        ['#2 Gold', 'Floats', 'Financial fall']),
      e('Capricorn', 'family', 'Loyalty as the Domestic Foundation',
        `• **Household as structure:** Stability, provision and loyalty define the Capricorn home.\n• **Cultural filter:** The sign's relational conservatism is strongly shaped by the society around it.`,
        ['Structure', 'Loyalty']),
      e('Capricorn', 'correspondences', 'The Only Scorpio-Dominator & Venus Distribution',
        `• **The unbreakable dominance law:** Capricorn is the **ONLY sign that can dominate a Scorpio** — the Sea Goat floats above the water tides, so Scorpio can never dominate Capricorn. This law *"will never, ever, ever change."*\n• **1/3 Venus distribution:** Capricorn / Sagittarius / Aquarius form one continuous fidelity spectrum.\n• **Aries contrast:** The **Aries vs. Capricorn financial-fall test** is the defining difference between #1 and #2.\n• **Aquarius rising-tides code:** Sea Goat and Water Bearer rise together in the current era.\n• **5-energy exception:** 5th, 14th or strong 5-energy alters the appearance signature.`,
        ['Scorpio rule', '1/3 Venus', 'Aries']),
      e('Capricorn', 'esoterica', 'Saturn, The Black Cube & The Year-Bridge',
        `• Spanning two calendar years makes Capricorn the **threshold sign** — the keeper of endings and beginnings.\n• **Saturn + black cube + kneeling** form a single karmic complex: structure, time, obligation and the energy exchanged in prayer.\n• As Sea Goat, Capricorn is the sign that **does not drown when the Age of Aquarius floods the old order**.`,
        ['Threshold', 'Black cube', 'Sea Goat']),
    ],
  },

  // ─────────────────────────────── 11. AQUARIUS ───────────────────────────
  Aquarius: {
    name: 'Aquarius',
    glyph: '♒',
    rank: 11,
    dates: 'Jan 20 – Feb 18',
    element: 'Air',
    ruling: 'The Water Bearer · The 11 Code',
    powerPoint: 'Calves & Vertical Jump',
    chineseParallel: 'Rising-tide ally of the Sea Goat',
    archetype: 'The born rebel — era-defining wealth, outsider attraction and cosmic change.',
    keywords: ['11', 'Rebel', '#1 Richest', 'Calves', 'Venus in Aquarius'],
    rankNote: '#1 richest sign of the Aquarian era',
    entries: [
      e('Aquarius', 'archetype', 'The 11th Sign & The Age of Aquarius',
        `• **Position:** The **11th sign** of the Western zodiac.\n• **Origin code:** The **Age of Aquarius began on September 11, 2001 (9/11/2001)**, when the Twin Towers — forming a giant **11** — came down.\n• **Cosmic edge:** Because the current era is Aquarian, Aquarians hold a decisive advantage over every other sign for **the next few hundred years**.\n• **The Water Bearer:** Symbolically pours out the waters — esoterically pointing to **rising global water levels**.\n• **Born rebels:** Automatically rebel against whatever **system, religion or social order** they are born into — Christian, Muslim or secular alike. Rebellion is structural, not ideological.`,
        ['11th sign', '9/11/2001', 'Rebel']),
      e('Aquarius', 'anatomy', 'The Calves & Vertical Jump Power',
        `• **Power point — the calf muscles:** Aquarius' identifying physical feature and energy center.\n• **The tell:** An otherwise ordinary or "plain Jane" woman with **naturally huge, defined calves** is almost always an Aquarius.\n• **Jump current:** The greatest **vertical leapers** in basketball history are Aquarians, drawing explosive lift from the calf energy of the sign.`,
        ['Calves', 'Vertical jump']),
      e('Aquarius', 'temperament', 'Contrarian Mind & Boredom Threshold',
        `• **System resistor:** Questions every inherited rule; never comfortable inside unexamined orthodoxy.\n• **Movement requirement:** Bored quickly; needs constant motion, novelty and intellectual stimulation.\n• **Esoteric appetite:** Naturally gravitates toward **numerology, astrology and structural matrix awareness** — the knowledge current of the new era.`,
        ['Rebel', 'Boredom', 'Esoteric']),
      e('Aquarius', 'bonds', 'Venus in Aquarius & Outsider Attraction',
        `• **Long-term love struggle:** Financial and intellectual edge notwithstanding, Aquarians struggle to sustain long-term partnership because they **get bored easily and require constant movement**.\n• **Venus in Aquarius — the unfaithful placement:** Explicitly marked as unfaithful; Venus here is said to be **meant to cheat** and will eventually leave.\n• **The 1/3 Capricorn link:** Roughly **one-third of Capricorns have Venus in Aquarius**, accounting for the portion of Capricorns who cheat despite the sign's loyal reputation.\n• **Cross-cultural / outsider attraction:** Aquarius is the sign most drawn beyond its own familiar tribe and social circle; the **modern surge in cross-cultural relationships** is read as a living signature of the Age of Aquarius.`,
        ['Venus in Aquarius', 'Boredom', 'Outsider']),
      e('Aquarius', 'fortune', '#1 Richest Sign of the Era',
        `• **Post-2001 wealth crown:** Before 2001 the wealth hierarchy was **Taurus #1, Capricorn #2, Scorpio #3**. Since the Age of Aquarius arrived, **Aquarius has taken over as the #1 richest sign**.\n• **Billionaire & athletic current:** Both the richest figures and the highest-earning athletes are repeatedly cited as Aquarian.\n• **Matrix favor:** The prevailing era actively favors Aquarian energy at the top of wealth and influence.`,
        ['#1 Richest', 'Post-2001', 'Era']),
      e('Aquarius', 'family', 'Unbound by Conventional domesticity',
        `• **Anti-dogma home:** Traditional family scripts and inherited domestic roles sit lightly on the Aquarian.\n• **Chosen circle:** Community, movement and like-minded alliance often take the place of conventional lineage structure.`,
        ['Chosen circle', 'Anti-dogma']),
      e('Aquarius', 'correspondences', 'Rising Tides, The 1/3 Rule & The Era Shift',
        `• **Aquarius ↔ Capricorn:** As the **Water Bearer** pours, sea levels rise and the **Sea Goat** floats alongside Aquarius at the summit of wealth.\n• **1/3 Venus in Aquarius:** Directly explains infidelity inside Capricorn.\n• **Age of Pisces → Age of Aquarius:** The transition on **9/11/2001** moves humanity from **religious dogma** into **esoteric knowledge, numerology and astrology** — subjects once mocked, now broadly accepted.\n• **Rebellion code:** The 11 rebels against whichever 11-era structure it inherits.`,
        ['Capricorn', '1/3 Venus', 'Era shift']),
      e('Aquarius', 'esoterica', 'The 11 Code & The End of Dogma',
        `• **11 / 9-11-2001 / Twin Towers:** The number **11** is the era's founding glyph — dual pillars, rupture and a new frequency.\n• The Water Bearer is not a passive vessel: **what is poured out reshapes the collective tide**.\n• Aquarius closes the Age of Pisces' fish-dogma and opens the age of direct structural knowing.`,
        ['11', '9/11/2001', 'Water Bearer']),
    ],
  },

  // ─────────────────────────────── 12. PISCES ─────────────────────────────
  Pisces: {
    name: 'Pisces',
    glyph: '♓',
    rank: 12,
    dates: 'Feb 19 – Mar 20',
    element: 'Water',
    ruling: 'The Fish · Age of Pisces',
    powerPoint: 'Feet & Toes',
    chineseParallel: 'Soft Water pole (with Cancer)',
    archetype: 'The absorbing mystic — faith, sensitivity, water and energetic imprint.',
    keywords: ['Fish', 'Religious', 'Empath', 'Water', 'Feet'],
    rankNote: 'Wild relational reputation · energy absorption',
    entries: [
      e('Pisces', 'archetype', 'The 12th Sign, The Fish & The Water Element',
        `• **Position:** The **12th and final sign** of the Western zodiac, symbolized by **the Fish**.\n• **Element:** A **Water sign**, sharing the soft, receptive current with **Cancer** (in contrast to Scorpio's enforcer force).\n• **Most religious sign:** Pisces is by far the **most religious sign in astrology** — the native vessel of faith, devotion and surrender.`,
        ['12th sign', 'Fish', 'Water', 'Religious']),
      e('Pisces', 'anatomy', 'The Feet & The Foot-Massage Key',
        `• **Power point — the feet and toes:** Pisces' energy zone, sensitivity center and erogenous area.\n• **Foot vulnerability:** Pisces women naturally experience **foot sensitivities and issues**.\n• **Connection technique:** A **foot massage** is the ultimate physical key to a Pisces — it opens them completely and dissolves resistance.`,
        ['Feet', 'Foot massage', 'Sensitivity']),
      e('Pisces', 'temperament', 'Energy Absorption & The Need for Water',
        `• **Psychic sponge:** Pisces naturally **absorbs the energy** of the people, environments and partners around them — emotional atmosphere is taken in, not filtered out.\n• **High sensitivity:** Extremely emotional, porous and responsive to unseen currents.\n• **Water as medicine:** Pisces women need to be **physically near bodies of water for their mental health** — ocean, river or lake restores the system.`,
        ['Absorbs energy', 'Water', 'Empath']),
      e('Pisces', 'bonds', 'Wild Reputation & Energetic Degradation',
        `• **Relational reputation:** Pisces women carry a **wild, promiscuous reputation** among the female Western signs.\n• **The absorption cost:** Because Pisces absorbs energy, accumulating a high number of partners means absorbing accumulated **negative energetic baggage** until the sign is completely **"cooked" and finished energetically**.\n• **The antidote:** Clean water, boundaries and conscious energetic hygiene.`,
        ['Energy baggage', 'Reputation', 'Boundaries']),
      e('Pisces', 'fortune', 'Devotion & Sacrificial Current',
        `• **Resource posture:** Not driven by acquisition; value flows through devotion, creativity and service.\n• **Risk:** Absorbing partners' energies and fortunes without filtration can blur the boundary between sacrifice and depletion.`,
        ['Devotion', 'Porousness']),
      e('Pisces', 'family', 'The Porous Caregiver',
        `• **Emotional atmosphere:** The home is felt as an energetic field; Pisces takes on the mood of the household.\n• **Caregiving current:** Deeply compassionate, but requires solitude and water to avoid absorbing every family tension.`,
        ['Empathy', 'Boundaries']),
      e('Pisces', 'correspondences', 'Age of Pisces & The Soft Water Pole',
        `• **Pre-2001 era:** Humanity lived through the **Age of Pisces** until the Age of Aquarius began on **9/11/2001**.\n• **Fish symbolism:** The **Pope's mitre (fish hat)** is the direct esoteric emblem of the Piscean age.\n• **Constantine the Pisces:** The Roman emperor who adopted Christianity, defeated rival emperors and converted Rome into a Christian empire belonged to this sign.\n• **Water triad:** With **Cancer**, Pisces forms the soft, yielding pole; **Scorpio** is the enforcer.`,
        ['Pope mitre', 'Constantine', 'Age of Pisces']),
      e('Pisces', 'esoterica', 'The Fish, The Mitre & The Aeon',
        `• The fish is both the symbol of **the Piscean aeon** and an emblem of abundance carried through water.\n• Pisces closes the twelve-sign cycle: **the absorbed many dissolve back into the one** — the mystic's completion.`,
        ['Fish', 'Aeon', 'Completion']),
    ],
  },
};

export const WESTERN_SIGN_ORDER: WesternSignName[] = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces',
];

export const POWER_POINT_MAP: { sign: WesternSignName; glyph: string; point: string; note: string }[] =
  WESTERN_SIGN_ORDER.map((name) => {
    const s = WESTERN_SIGN_CODEX[name];
    return { sign: name, glyph: s.glyph, point: s.powerPoint, note: s.archetype };
  });

/** Universal, cross-sign laws classified as codex rules. */
export const WESTERN_SYSTEM_RULES: WesternCodexEntry[] = [
  e('System', 'fortune', 'The Wealth Hierarchy — Before & After 2001',
    `• **Pre-Aquarius (before 9/11/2001):** **Taurus #1 · Capricorn #2 · Scorpio #3** — the Earth-and-water wealth triumvirate.\n• **Age of Aquarius (from 9/11/2001):** **Aquarius #1** takes the financial crown for centuries to come.\n• **The Sea-Goat exception:** As the Water Bearer raises the tides, **Capricorn swims and floats right alongside Aquarius** at the top — still among the richest and most powerful signs.`,
    ['Taurus', 'Capricorn', 'Scorpio', 'Aquarius']),
  e('System', 'bonds', 'The Resource-Focus Ranking',
    `• **#1 Aries** — direct demand, pampering expected, *"gone like the wind"* if the money falls off.\n• **#2 Capricorn** — may remain through a financial collapse if the drive to rebuild is present.\n• **#3 Scorpio** — commanding, high-standard, historically wealthy current.\n• **Top-tier muse: Libra** — Chinese **Goat** parallel; charm and elegance rather than confrontation.\n• **Bottom six: Virgo** — pragmatic, not money-obsessed.\n• **Not resource-driven by sign:** **Cancer** (marry for love) and **Sagittarius** (freedom over gold), both with strict numerology overrides.`,
    ['#1 Aries', '#2 Capricorn', '#3 Scorpio', 'Libra', 'Virgo']),
  e('System', 'bonds', 'The Venus Fidelity Matrix',
    `• **Venus in Cancer or Venus in Capricorn:** The **#1 indicators of absolute marital loyalty** in a woman.\n• **Venus in Sagittarius:** Deeply devoted and ride-or-die — **until a sudden morning when the love is simply gone**.\n• **Venus in Aquarius:** Explicitly **unfaithful**; the placement is marked to stray and eventually leave.\n• **Venus in Leo / Venus in Virgo:** Marked as **unfaithful** placements for Leos.\n• **Venus in Cancer (for Leo men):** The singular placement that softens Leo's roughly two-thirds unfaithfulness rate.\n• **The 1/3 Venus rule:** Roughly **1/3 Venus in Capricorn** (loyal), **1/3 Venus in Sagittarius** (devoted then sudden exit), **1/3 Venus in Aquarius** (unfaithful) — applied to Capricorn and Sagittarius natal patterns.`,
    ['Venus', 'Loyalty', '1/3 rule']),
  e('System', 'correspondences', 'Numerology Overrides the Sun Sign',
    `• **The founding proof:** Gemini is the **3rd sign**, aligned with **3**, and **Communication** begins with **C** (3rd letter) — numeric law behind the symbol.\n• **8 / 28 Cancer:** Born on the **8th, 17th or 28th** can override Cancer's love-first nature with resource-driven tendencies.\n• **8 / 17 / 26 Sagittarius:** Born on these days overrides Sagittarius' non-gold-digger signature.\n• **5-energy Capricorn:** Born on the **5th or 14th**, or carrying strong 5-energy, unlocks glamour and magnetic appearance.\n• **April 7 Aries:** Blends Aries fire with a **7 Day** (pattern analysis) and **4 Life Path** (discipline).\n• **Master 11 + Cancer:** Master Number 11 supercharges lunar volatility into an explosive emotional signature.`,
    ['3 = C', '8/28', '8/17/26', '5-energy', 'Cancer 11']),
  e('System', 'correspondences', 'Chinese ↔ Western Structural Parallels',
    `• **Taurus = Ox:** Exact behavioral mirror — slow, sure, routine, possessive, risk-averse; the Ox carries hotter anger.\n• **Sagittarius = Tiger:** Closest Western equivalent in body style and mindset — bold, blunt, independent.\n• **Libra = Goat (muse):** The refined finesse archetype versus Aries' frontal demand.\n• **Aries ↔ Rat:** The singular Chinese-year exception in Aries partner selection.\n• **Gemini ↔ Virgo:** The two human "people signs" and mutual zodiac twins.\n• **Scorpio ↔ Capricorn:** The enforcer of water and the Sea-Goat who alone can dominate it.\n• **Aquarius ↔ Capricorn:** Water Bearer and Sea Goat rising together in the Aquarian tide.`,
    ['Ox', 'Tiger', 'Goat', 'Rat', 'Twin']),
  e('System', 'bonds', 'The Absolute Capricorn–Scorpio Dominance Law',
    `• **The unbreakable rule:** **Only Capricorn can dominate a Scorpio.** Scorpio women can dominate nearly every other sign, and prefer younger partners they can lead — but never a Capricorn.\n• **The reason:** Capricorn is the **Sea-Goat floating above the rising water tides**; a Scorpio cannot reach or overpower what rides above the water.\n• **The matrix hack for Scorpio:** Direct, sustained **eye contact** — look them dead in the eyes and hold the gaze with authority.`,
    ['Capricorn', 'Scorpio', 'Eye contact']),
  e('System', 'anatomy', 'The Twelve Power Points — Quick Reference',
    `• **Aries — Face** (opal features, smile & teeth)\n• **Taurus — Neck & voice** (neck massage; singing)\n• **Gemini — Arms** (throwing power; touch connection)\n• **Cancer — Chest** (natural voluptuousness)\n• **Leo — Lower back** (sensitivity center)\n• **Virgo — Stomach** (two body types; belly massage)\n• **Libra — Glutes** (physical frequency)\n• **Scorpio — Groin / private center** (modesty & pride)\n• **Sagittarius — Thighs & legs** (tall, muscular, best overall body)\n• **Capricorn — Knees** (Saturn & the prayer code)\n• **Aquarius — Calves** (vertical jumping power)\n• **Pisces — Feet & toes** (foot massage key)\n\n==Principle:== Each sign concentrates its energy in one anatomical zone; that zone is both its vulnerability and its most effective channel of connection.`,
    ['Anatomy', 'Power points', '12 signs']),
  e('System', 'esoterica', 'The Eras, The Cusp & The Number Codes',
    `• **Age of Pisces → Age of Aquarius:** The pivot is **September 11, 2001** — Twin Towers as the **11** — ending religious dogma and opening an era of esoteric knowledge, numerology and astrology.\n• **April 20 — Aries/Taurus "Cusp of Power":** Fire/war meets Ox-force; extreme anger potential and enormous drive.\n• **Sign-letter codes:** **Aries = A (1st)**; **Gemini = 3 / C / Communication**.\n• **Name & symbol codes:** **"Cleopatra" contains "Leo"**; **"Sage" = in a foreign land**; the **Pope's mitre = the Fish**; **Saturn + black cube + kneeling in prayer**.\n• **Marduk:** Libra's destroyed planet, now scattered as the asteroid belt around Saturn — *"Beware, Libra. You are being judged."*`,
    ['9/11/2001', 'April 20', 'A = 1', '3 = C']),
  e('System', 'archetype', 'Starters, Finishers & The Elemental Alignments',
    `• **Starter ↔ Finisher axis:** **Aries** originates (the starting pitcher) but struggles through the ninth inning; **Capricorn** steps in to take the work to completion.\n• **Fire:** **Aries** (ignition), **Leo** (radiance), **Sagittarius** (proclamation) — Aries and Leo share the Fire current, with Sagittarius as the Western Tiger.\n• **Earth:** **Taurus** (tangible security), **Virgo** (precision & discipline), **Capricorn** (structure & empire).\n• **Water:** **Scorpio** (the enforcer), **Cancer** & **Pisces** (soft, porous, "soft as a napkin").\n• **Human twins:** **Gemini** & **Virgo**; **Libra** alone is neither animal nor human.`,
    ['Fire', 'Earth', 'Water', 'Starter/Finisher']),
];

export const getWesternSignCodex = (sign?: string | null): WesternSignCodex | undefined => {
  if (!sign) return undefined;
  const key = sign.trim() as WesternSignName;
  return WESTERN_SIGN_CODEX[key];
};

export const filterWesternEntries = (
  entries: WesternCodexEntry[],
  category: WesternCategoryId | 'all',
  query = '',
): WesternCodexEntry[] => {
  const q = query.trim().toLowerCase();
  return entries.filter((entry) => {
    if (category !== 'all' && entry.category !== category) return false;
    if (!q) return true;
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.text.toLowerCase().includes(q) ||
      (entry.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  });
};

/** Plain-text serialization for PDF / EPUB exports. */
export const westernCodexTextForExport = (signName: string): string => {
  const sign = getWesternSignCodex(signName);
  if (!sign) return '';
  const categoryOrder: WesternCategoryId[] = [
    'archetype', 'anatomy', 'temperament', 'bonds',
    'fortune', 'family', 'correspondences', 'esoterica',
  ];
  const blocks = categoryOrder.map((cat) => {
    const items = sign.entries.filter((x) => x.category === cat);
    if (!items.length) return '';
    const body = items
      .map((item) =>
        `${item.title.toUpperCase()}\n${item.text
          .replace(/\*\*/g, '')
          .replace(/^[•]\s*/gm, '• ')
          .replace(/\n{3,}/g, '\n\n')}`,
      )
      .join('\n\n');
    return `${WESTERN_CATEGORY_MAP[cat].label.toUpperCase()}\n${body}`;
  });
  return [
    `${sign.glyph} ${sign.name.toUpperCase()} — ${sign.dates} · ${sign.element} · ${sign.ruling}`,
    `POWER POINT: ${sign.powerPoint} · CHINESE PARALLEL: ${sign.chineseParallel}`,
    sign.archetype,
    ...blocks.filter(Boolean),
  ].join('\n\n');
};
