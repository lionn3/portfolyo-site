/**
 * Sitenin tüm proje verisi burada. Yeni proje eklemek için:
 *  1. mp3'leri public/<klasör>/ altına koy
 *  2. kapak varsa scripts/make-covers.py içindeki COVERS listesine ekle
 *  3. python3 scripts/make-peaks.py && python3 scripts/make-covers.py
 *  4. Aşağıdaki `projects` listesine bir blok ekle
 *
 * İsteğe bağlı alanlar (doldurursan proje sayfasında görünür, boşsa hiç görünmez):
 *   tools: ['Ableton Live', 'Field recordings']
 *   notes: [{ en: 'Süreç notu...', fr: 'Note de processus...' }]
 */

/** @typedef {{ en: string, fr: string }} L */
/** @typedef {{ title: string, cue: L, src: string }} Track */

/** @type {Record<'stage'|'game', L>} */
export const kindLabel = {
  stage: { en: 'Stage', fr: 'Scène' },
  game: { en: 'Video Games', fr: 'Jeux Vidéo' },
};

export const projects = [
  {
    id: 'avlunun-krali',
    name: 'Avlunun Kralı',
    translation: { en: 'King of the Courtyard', fr: 'Le Roi de la Cour' },
    kind: 'stage',
    role: { en: 'Original Soundtrack & Sound Design', fr: 'Musique Originale et Création Sonore' },
    event: 'Animus Tiyatro - Short Fest, Pax Sahne',
    year: 2026,
    summary: {
      en: 'Original dramatic score and atmospheric cues for a one-act tragedy contrasting childhood games in a village courtyard with the harsh reality behind locked doors.',
      fr: "Partition dramatique originale et repères atmosphériques pour une tragédie en un acte opposant les jeux d'enfants dans une cour de village à la réalité derrière des portes closes.",
    },
    link: { url: 'https://tiyatrolar.com.tr/tiyatro/avlunun-krali', label: 'tiyatrolar.com.tr' },
    tracks: [
      { title: 'Prologue', src: '/avlunun_krali/prologue.mp3', cue: { en: 'Rising, unsettling intro (main theme starts at 0:42)', fr: 'Intro inquiétante, en crescendo (thème principal à 0:42)' } },
      { title: 'Commedia', src: '/avlunun_krali/commedia.mp3', cue: { en: 'Chase scene', fr: 'Scène de poursuite' } },
      { title: 'Frenzy in the Dust', src: '/avlunun_krali/frenzy_in_the_dust.mp3', cue: { en: 'Cleaning scene', fr: 'Scène de nettoyage' } },
      { title: 'Cultivating Chaos', src: '/avlunun_krali/cultivating_chaos.mp3', cue: { en: 'Dramatic tension', fr: 'Tension dramatique' } },
      { title: 'Wrapped & Clumsy', src: '/avlunun_krali/wrapped_n_clumsy.mp3', cue: { en: 'Chase scene II', fr: 'Poursuite II' } },
      { title: 'Pastoral Relief', src: '/avlunun_krali/pastoral_relief.mp3', cue: { en: 'Scene ambience and motif', fr: 'Ambiance de scène et motif' } },
      { title: 'Epilogue', src: '/avlunun_krali/epilogue.mp3', cue: { en: 'Finale, with swelling rain', fr: 'Final, avec une pluie grandissante' } },
    ],
  },
  {
    id: 'sovyet-cicek',
    name: 'Sovyet Çiçek Laboratuvarı',
    translation: { en: 'Soviet Flower Lab', fr: 'Laboratoire Soviétique' },
    kind: 'stage',
    role: { en: 'Original Soundtrack & Sound Design', fr: 'Musique Originale et Création Sonore' },
    event: 'Animus Tiyatro - Short Fest, Pax Sahne',
    year: 2026,
    summary: {
      en: 'Original music and sound design exploring the blurred boundary between plant sentience, scientific ethics, and state authority.',
      fr: "Musique originale et sound design explorant la frontière floue entre la sensibilité végétale, l'éthique scientifique et le pouvoir d'État.",
    },
    link: { url: 'https://tiyatrolar.com.tr/tiyatro/sovyet-cicek-laboratuvari-veya-cicek-sovyeti', label: 'tiyatrolar.com.tr' },
    tracks: [
      { title: '5 Min Intro Noise', src: '/sovyet_cicek_laboratuvari/5_min_intro_noise.mp3', cue: { en: 'Escalating pre-show noise', fr: "Bruit d'avant-spectacle, en crescendo" } },
      { title: "Sofiya's Lullaby", src: '/sovyet_cicek_laboratuvari/sofiyas_lullaby.mp3', cue: { en: 'Piano solo, calming the flowers', fr: 'Piano solo, pour apaiser les fleurs' } },
      { title: 'Fear', src: '/sovyet_cicek_laboratuvari/fear.mp3', cue: { en: 'Flower distress sound effect', fr: 'Détresse des fleurs' } },
      { title: 'Farewell Comrade', src: '/sovyet_cicek_laboratuvari/farewell_comrade.mp3', cue: { en: 'Closing credits and finale', fr: 'Générique de fin' } },
      { title: 'Bonus Track', src: '/sovyet_cicek_laboratuvari/bonus_track.mp3', cue: { en: '', fr: '' } },
    ],
  },
  {
    id: 'rocket-rat',
    name: 'Rocket Rat',
    kind: 'game',
    role: { en: 'Soundtrack & Sound Design', fr: 'Musique Originale et Création Sonore' },
    event: 'Mini Jame Gam #60',
    year: 2026,
    platform: { en: 'Unity', fr: 'Unity' },
    summary: {
      en: 'High-energy soundtrack composed for a fast-paced 2D pixel-art platformer.',
      fr: 'Musique originale énergique composée pour un jeu de plateforme pixel-art 2D.',
    },
    link: { url: 'https://zh0ranch1k.itch.io/rocket-rat', label: 'itch.io' },
    tracks: [
      { title: 'Pre-Flight Inspection', src: '/rocket_rat/pre-flight_inspection.mp3', cue: { en: 'Main menu theme', fr: 'Thème du menu principal' } },
      { title: 'Not Today Whiskers', src: '/rocket_rat/not_today_whiskers.mp3', cue: { en: 'Gameplay theme', fr: 'Thème de jeu' } },
    ],
  },
  {
    id: 'final-crystal',
    name: 'The Final Crystal',
    kind: 'game',
    role: { en: 'Sound Design', fr: 'Création Sonore' },
    event: 'Mini Jam 220: Crystal',
    year: 2026,
    platform: { en: 'Unity', fr: 'Unity' },
    summary: {
      en: 'Mine atmosphere loops, act transitions, and rhythm-based skill check audio feedback.',
      fr: "Boucles d'ambiance de mine, transitions d'actes et retours sonores de skill-check rythmiques.",
    },
    link: { url: 'https://zh0ranch1k.itch.io/the-final-crystal', label: 'itch.io' },
    tracks: [
      { title: 'Usual Background Loop', src: '/find_the_last_crystal/usual_background_loop.mp3', cue: { en: 'Mine ambience', fr: 'Ambiance de mine' } },
      { title: 'Lone Background Loop', src: '/find_the_last_crystal/lone_background_loop.mp3', cue: { en: 'Isolated, deep mine loop', fr: 'Boucle de mine profonde et isolée' } },
      { title: 'Act Transition 1', src: '/find_the_last_crystal/act_transition_1.mp3', cue: { en: 'Instrumental scene stinger I', fr: "Transition d'acte instrumentale I" } },
      { title: 'Act Transition 2', src: '/find_the_last_crystal/act_transition_2.mp3', cue: { en: 'Instrumental scene stinger II', fr: "Transition d'acte instrumentale II" } },
    ],
    pads: {
      title: { en: 'Skill-check feedback', fr: 'Retours de skill-check' },
      hint: {
        en: 'Start a loop above, then trigger these over it to hear how they sit in the mix.',
        fr: "Lancer une boucle ci-dessus, puis déclencher ces sons par-dessus pour entendre comment ils s'intègrent.",
      },
      items: [
        { label: { en: 'Miss', fr: 'Raté' }, src: '/find_the_last_crystal/skill_check_miss.mp3' },
        { label: { en: 'Average', fr: 'Moyen' }, src: '/find_the_last_crystal/skill_check_average.mp3' },
        { label: { en: 'Good', fr: 'Bien' }, src: '/find_the_last_crystal/skill_check_good.mp3' },
        { label: { en: 'Perfect', fr: 'Parfait' }, src: '/find_the_last_crystal/skill_check_perfect.mp3' },
      ],
    },
  },
  {
    id: 'nine-stages',
    name: 'Nine Stages of Heaven',
    kind: 'game',
    role: { en: 'Soundtrack', fr: 'Musique Originale' },
    event: 'Independent game project',
    year: 2026,
    summary: {
      en: 'Thematic menu composition and climactic late-game soundtrack crafted for an independent game project.',
      fr: 'Thème de menu principal et musique de fin de jeu dramatique composés pour un projet indépendant.',
    },
    tracks: [
      { title: 'Main Title', src: '/nine_stages_of_heaven/main_title.mp3', cue: { en: 'Opening menu theme', fr: "Thème d'ouverture" } },
      { title: 'Trapped with High Hopes', src: '/nine_stages_of_heaven/trapped_with_high_hopes.mp3', cue: { en: 'Endgame climax', fr: "Apogée de fin de jeu" } },
    ],
  },
  {
    id: 'the-tunnels',
    name: 'The Tunnels',
    kind: 'game',
    role: { en: 'Soundtrack & Sound Design', fr: 'Musique Originale et Création Sonore' },
    event: 'Independent game project',
    year: 2026,
    summary: {
      en: 'Thematic menu composition and climactic late-game soundtrack crafted for an independent game project.',
      fr: 'Thème de menu principal et musique de fin de jeu dramatique composés pour un projet indépendant.',
    },
    tracks: [
      { title: 'The Tunnels', src: '/the_tunnels/the_tunnels.mp3', cue: { en: '', fr: "" } },
      { title: 'Zone 085', src: '/the_tunnels/zone_085.mp3', cue: { en: '', fr: "" } },
    ],
  },
];

export const releases = [
  {
    id: 'uncultivated',
    title: 'Uncultivated',
    src: '/uncultivated.mp3',
    cue: { en: 'Single', fr: 'Single' },
  },
  {
    id: 'fine-flow',
    title: 'Fine Flow',
    src: '/fine_flow.mp3',
    cue: { en: 'Single', fr: 'Single' },
  },
  {
    id: 'fine-flow-ii',
    title: 'Fine Flow II',
    src: '/fine_flow_ii.mp3',
    cue: { en: 'Single', fr: 'Single' },
  },
];

/** Ana sayfanın en üstünde çalınabilir parça. İstediğin parçayla değiştir. */
export const featured = {
  projectId: 'nine-stages',
  src: '/nine_stages_of_heaven/main_title.mp3',
};

export function displayName(p) {
  return p.translation ? { en: `${p.name} (${p.translation.en})`, fr: `${p.name} (${p.translation.fr})` } : { en: p.name, fr: p.name };
}
