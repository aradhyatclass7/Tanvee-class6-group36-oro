export type Habitat = 'Wetlands' | 'Forests' | 'Grasslands' | 'Urban Areas';

export interface BirdSpecies {
  id: string;
  plateNumber: string;
  commonName: string;
  scientificName: string;
  teluguName: string;
  habitats: Habitat[];
  primaryHabitat: Habitat;
  food: string;
  size: string;
  fact: string;
  whereToSpot: string;
  image?: string;
  illustrationType?: 'little-egret' | 'black-drongo';
  featured?: boolean;
  specialTitle?: string;
}

export interface HabitatGuide {
  id: Habitat;
  title: string;
  summary: string;
  examples: string;
  birdCount: string;
  accentColor: string;
}

export interface BirdFact {
  title: string;
  text: string;
  birdRef: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_indian_roller_1798527952066.jpg';

export const HABITATS: Habitat[] = ['Wetlands', 'Forests', 'Grasslands', 'Urban Areas'];

export const BIRDS: BirdSpecies[] = [
  {
    id: 'indian-roller',
    plateNumber: '01',
    commonName: 'Indian Roller',
    scientificName: 'Coracias benghalensis',
    teluguName: 'Pala Pitta',
    habitats: ['Grasslands', 'Urban Areas'],
    primaryHabitat: 'Grasslands',
    food: 'Insects, grasshoppers, beetles, and small lizards',
    size: '30–34 cm (like a pigeon)',
    fact: 'Telangana’s State Bird! During flight, it flashes brilliant light and dark blue wings and performs joyful tumbling “roller” loops in the sky.',
    whereToSpot: 'Open fields, electric wires, and park edges around Hyderabad, Warangal, and Medak',
    image: '/src/assets/images/hero_indian_roller_1798527952066.jpg',
    featured: true,
    specialTitle: 'State Bird of Telangana',
  },
  {
    id: 'indian-peafowl',
    plateNumber: '02',
    commonName: 'Indian Peafowl',
    scientificName: 'Pavo cristatus',
    teluguName: 'Nemali',
    habitats: ['Forests', 'Grasslands'],
    primaryHabitat: 'Forests',
    food: 'Seeds, berries, grains, insects, and small snakes',
    size: '100–230 cm (including male train)',
    fact: 'India’s National Bird! Only the male peacock grows the famous shimmering tail train with glowing “eye” spots, which he fans open to attract a mate.',
    whereToSpot: 'KBR National Park, Pocharam Sanctuary, Kawal Tiger Reserve, and village groves',
    image: '/src/assets/images/bird_indian_peafowl_1798527951315.jpg',
    featured: true,
    specialTitle: 'National Bird of India',
  },
  {
    id: 'rose-ringed-parakeet',
    plateNumber: '03',
    commonName: 'Rose-ringed Parakeet',
    scientificName: 'Psittacula krameri',
    teluguName: 'Rama Chiluka',
    habitats: ['Urban Areas', 'Forests'],
    primaryHabitat: 'Urban Areas',
    food: 'Fruits, berries, seeds, blossoms, and tender shoots',
    size: '38–42 cm (long slender tail)',
    fact: 'This bright green talker sleeps in noisy treetop flocks every evening. Only adult males wear the neat pink and black collar around their neck.',
    whereToSpot: 'City gardens, neem trees, school playgrounds, and mango orchards',
    image: '/src/assets/images/bird_roseringed_parakeet_1798527952601.jpg',
    featured: true,
  },
  {
    id: 'painted-stork',
    plateNumber: '04',
    commonName: 'Painted Stork',
    scientificName: 'Mycteria leucocephala',
    teluguName: 'Errakaluva / Painted Stork',
    habitats: ['Wetlands'],
    primaryHabitat: 'Wetlands',
    food: 'Small fish, frogs, snails, and water insects',
    size: '93–102 cm (tall wading bird)',
    fact: 'It sweeps its long yellow beak side-to-side in shallow water while stirring the mud with its feet to flush out hiding fish.',
    whereToSpot: 'Manjeera Wildlife Sanctuary, Osman Sagar, Ameenpur Lake, and Nizam Sagar',
    image: '/src/assets/images/bird_painted_stork_1798527952039.jpg',
    featured: true,
  },
  {
    id: 'asian-koel',
    plateNumber: '05',
    commonName: 'Asian Koel',
    scientificName: 'Eudynamys scolopaceus',
    teluguName: 'Kokila / Koyila',
    habitats: ['Urban Areas', 'Forests'],
    primaryHabitat: 'Urban Areas',
    food: 'Ripe figs, berries, mangoes, and caterpillars',
    size: '39–46 cm (long tail)',
    fact: 'Its famous rising “ku-oo, ku-oo” song announces summer in Telangana. Remarkably, the Asian Koel does not build a nest—it lays its eggs in crow nests!',
    whereToSpot: 'Shady mango trees, parks, and residential colonies across every district',
    image: '/src/assets/images/bird_asian_koel_1798527953096.jpg',
  },
  {
    id: 'green-bee-eater',
    plateNumber: '06',
    commonName: 'Green Bee-eater',
    scientificName: 'Merops orientalis',
    teluguName: 'Pachha Pitta',
    habitats: ['Grasslands', 'Urban Areas'],
    primaryHabitat: 'Grasslands',
    food: 'Honeybees, wasps, dragonflies, and flying beetles',
    size: '16–18 cm (tiny emerald hunter)',
    fact: 'Before swallowing a bee, it taps the insect against a branch to safely remove the sting—a clever trick that keeps it from getting hurt!',
    whereToSpot: 'Sunny twigs, fence posts, dry sandy banks, and open scrublands',
    image: '/src/assets/images/bird_green_beeeater_1798527953168.jpg',
  },
  {
    id: 'little-egret',
    plateNumber: '07',
    commonName: 'Little Egret',
    scientificName: 'Egretta garzetta',
    teluguName: 'Chinna Konga',
    habitats: ['Wetlands'],
    primaryHabitat: 'Wetlands',
    food: 'Minnows, tadpoles, shrimp, and aquatic bugs',
    size: '55–65 cm (slender white heron)',
    fact: 'Look closely at its legs: it has black legs with bright yellow feet! It gently jiggles one yellow foot in the water to attract curious fish.',
    whereToSpot: 'Hussain Sagar edges, paddy fields, shallow ponds, and village tanks (cheruvulu)',
    illustrationType: 'little-egret',
  },
  {
    id: 'black-drongo',
    plateNumber: '08',
    commonName: 'Black Drongo',
    scientificName: 'Dicrurus macrocercus',
    teluguName: 'Pasala Poli',
    habitats: ['Grasslands', 'Urban Areas'],
    primaryHabitat: 'Grasslands',
    food: 'Moths, grasshoppers, locusts, and wasps',
    size: '28 cm (sleek with forked tail)',
    fact: 'Even though it is small, the Black Drongo is fearless! It chases away much bigger crows and hawks that wander near its nest, earning the nickname “King Crow”.',
    whereToSpot: 'Open farmland, grazing cattle pastures, school grounds, and utility lines',
    illustrationType: 'black-drongo',
  },
];

export const HABITAT_GUIDES: HabitatGuide[] = [
  {
    id: 'Wetlands',
    title: 'Wetlands & Lakes',
    summary:
      'Telangana is known for its ancient cheruvulu (tanks), rivers, and lotus lakes where wading birds fish, nest, and rest during winter.',
    examples: 'Ameenpur Lake · Manjeera Sanctuary · Osman Sagar',
    birdCount: 'Home to Painted Storks & Little Egrets',
    accentColor: '#1b6b93',
  },
  {
    id: 'Forests',
    title: 'Dry Deciduous Forests',
    summary:
      'Shady teak, bamboo, and neem canopies shelter shy ground-dwellers, loud parakeets, and fruit-eating songbirds all year round.',
    examples: 'KBR National Park · Kawal · Amrabad Hills',
    birdCount: 'Home to Indian Peafowl & Asian Koels',
    accentColor: '#2a5b40',
  },
  {
    id: 'Grasslands',
    title: 'Grasslands & Farmland',
    summary:
      'Sunlit scrub fields, rocky Deccan hills, and paddy bunds overflow with insects—creating open dining halls for nimble aerial hunters.',
    examples: 'Pocharam Edges · Medak Fields · Deccan Scrub',
    birdCount: 'Home to Indian Rollers & Green Bee-eaters',
    accentColor: '#a86416',
  },
  {
    id: 'Urban Areas',
    title: 'Urban Parks & Gardens',
    summary:
      'Even inside busy towns, avenue trees, backyard mango groves, and school campuses give birds safe perches, fruits, and nesting hollows.',
    examples: 'Public Gardens · Neighbourhood Trees · Campuses',
    birdCount: 'Home to Rose-ringed Parakeets & Black Drongos',
    accentColor: '#6d5440',
  },
];

export const FUN_FACTS: BirdFact[] = [
  {
    title: 'A Flying Flash of Blue',
    text: 'When an Indian Roller sits quietly on a wire, it looks mostly soft brown. The moment it opens its wings to fly, two bright shades of electric blue appear!',
    birdRef: 'Indian Roller · Pala Pitta',
  },
  {
    title: 'Why the Peafowl’s Train Isn’t Its Tail',
    text: 'The giant sparkling fan of a peacock is actually made of extra-long upper tail feathers that grow behind its shorter brown true tail—up to 200 feathers in total.',
    birdRef: 'Indian Peafowl · Nemali',
  },
  {
    title: 'Clever Sting-Free Dinners',
    text: 'A Green Bee-eater beats every bee or wasp against a twig before eating it. This rubs off the sharp stinger and makes the snack completely safe.',
    birdRef: 'Green Bee-eater · Pachha Pitta',
  },
  {
    title: 'Golden Boots in the Shallows',
    text: 'If you spot an all-white bird standing in a Telangana pond wearing bright yellow “shoes” on black legs, you have found a Little Egret!',
    birdRef: 'Little Egret · Chinna Konga',
  },
  {
    title: 'The Bravest Little Guard',
    text: 'A Black Drongo weighs less than a small banana, yet it dives fearlessly at crows and kites to protect its nest—so other gentle birds often nest right beside it.',
    birdRef: 'Black Drongo · Pasala Poli',
  },
  {
    title: 'Summer’s Favourite Singer',
    text: 'The Asian Koel’s musical “ku-oo” call gets louder and faster as spring warms into summer. Only the glossy black male sings this famous song!',
    birdRef: 'Asian Koel · Kokila',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Which colourful bird is the official State Bird of Telangana?',
    options: ['Indian Peafowl', 'Indian Roller (Pala Pitta)', 'Painted Stork', 'Rose-ringed Parakeet'],
    correctIndex: 1,
    explanation:
      'The Indian Roller, lovingly called Pala Pitta in Telugu, is the State Bird of Telangana and is famous for its bright blue wings.',
    topic: 'State Symbol',
  },
  {
    id: 2,
    question: 'Which habitat would you visit to see a Painted Stork wading and fishing?',
    options: ['Wetlands and shallow lakes', 'Thick mountain pine forests', 'Sandy desert dunes', 'Rooftop ledges'],
    correctIndex: 0,
    explanation:
      'Painted Storks spend their days in wetlands, ponds, and lakes like Ameenpur and Manjeera Sanctuary, hunting fish in shallow water.',
    topic: 'Habitats',
  },
  {
    id: 3,
    question: 'What clever trick does the Green Bee-eater use before swallowing a bee?',
    options: [
      'It dips the bee in lake water',
      'It waits for the bee to fall asleep',
      'It taps the bee on a branch to remove the sting',
      'It hides the bee under dry leaves',
    ],
    correctIndex: 2,
    explanation:
      'Green Bee-eaters beat bees and wasps against a wooden perch to knock off the stinger safely before eating them.',
    topic: 'Food & Behaviour',
  },
  {
    id: 4,
    question: 'Which bird is famous for laying its eggs in the nests of crows instead of building its own?',
    options: ['Black Drongo', 'Little Egret', 'Asian Koel', 'Indian Roller'],
    correctIndex: 2,
    explanation:
      'The Asian Koel is a brood parasite—it quietly lays its eggs in a crow’s nest so the crow parents raise the chicks.',
    topic: 'Behaviour',
  },
  {
    id: 5,
    question: 'How can you quickly recognize a Little Egret standing in shallow water?',
    options: [
      'Red curved beak and green body',
      'White feathers, black legs, and bright yellow feet',
      'Pink wing feathers and long yellow bill',
      'Forked black tail and red eyes',
    ],
    correctIndex: 1,
    explanation:
      'The Little Egret is snowy white with slender black legs and striking yellow feet that it uses to stir up tiny fish.',
    topic: 'Identification',
  },
  {
    id: 6,
    question: 'What do Rose-ringed Parakeets mostly like to eat?',
    options: [
      'Large fish and frogs',
      'Fruits, berries, seeds, and tender buds',
      'Only flying honeybees',
      'Snakes and lizards',
    ],
    correctIndex: 1,
    explanation:
      'With their strong hooked red beaks, Rose-ringed Parakeets easily crack open seeds and munch on ripe guavas, berries, and mangoes.',
    topic: 'Food',
  },
  {
    id: 7,
    question: 'Why is the Black Drongo nicknamed the “King Crow”?',
    options: [
      'It is much larger than an eagle',
      'It wears a golden crown of feathers',
      'It fearlessly chases bigger crows and hawks away from its nest',
      'It sleeps inside caves all day',
    ],
    correctIndex: 2,
    explanation:
      'Even though it is quite small, the Black Drongo dives boldly at crows, kites, and owls to guard its territory and nest.',
    topic: 'Behaviour',
  },
  {
    id: 8,
    question: 'On an Indian Peafowl, which bird grows the giant fan of shimmering “eye-spotted” feathers?',
    options: ['Only the male (peacock)', 'Only the female (peahen)', 'Both grow the exact same train', 'Baby chicks at birth'],
    correctIndex: 0,
    explanation:
      'Only the male peacock grows the iridescent blue-green feather train, while the female peahen wears soft brown plumage for camouflage.',
    topic: 'Identification',
  },
  {
    id: 9,
    question: 'How does the Indian Roller get the word “Roller” in its name?',
    options: [
      'It builds round nests that roll downhill',
      'It rolls seeds inside mud balls',
      'It performs tumbling and rolling flips in the air while flying',
      'It hops sideways across lakes',
    ],
    correctIndex: 2,
    explanation:
      'During courtship and sunny mornings, the Indian Roller climbs high and rolls and tumbles dramatically through the sky.',
    topic: 'Behaviour',
  },
  {
    id: 10,
    question: 'Which simple habit helps Class 6 students protect birds around their home and school?',
    options: [
      'Playing loud music under nesting trees',
      'Leaving clean shallow bowls of drinking water during hot summers',
      'Throwing plastic wrappers into local lakes',
      'Removing every old tree with small hollows',
    ],
    correctIndex: 1,
    explanation:
      'Telangana summers get very hot! Placing a clean, shallow water bowl in the shade helps thirsty sparrows, parakeets, koels, and rollers survive.',
    topic: 'Conservation',
  },
];
