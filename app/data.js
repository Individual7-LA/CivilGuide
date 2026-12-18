// CivilGuide content. Edit text here. To use a real village picture, put the file
// beside index.html and set MAP_IMAGE to its name, e.g. "village.jpg".
// Pin x/y are percentages across and down the map.
const MAP_IMAGE = null;

const ICONS = {
  water: '<path d="M12 2s-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13z"/>',
  food: '<path d="M12 22V9m0 4c-4 0-6-3-6-6 3 0 6 2 6 6zm0 0c4 0 6-3 6-6-3 0-6 2-6 6zm0-6c-2.5 0-3.5-2.5-3.5-5C11 2 12 4 12 7zm0 0c2.5 0 3.5-2.5 3.5-5C13 2 12 4 12 7z" stroke="currentColor" stroke-width="1.6" fill="none"/>',
  energy: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
  housing: '<path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/>',
  tools:
    '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.1-.6-.6-2.1z"/>',
  health:
    '<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5zm1 6v3h3v2h-3v3h-2v-3H8v-2h3V8z"/>',
  table: '<path d="M3 7h18v3H3zm2 3h2v9H5zm12 0h2v9h-2z"/>',
};

const TOPICS = [
  {
    id: "water",
    name: "Water",
    tag: "Find it. Use it. Keep it clean.",
    color: "#4ea8ff",
    x: 41,
    y: 40,
    desc: "Water is essential for life. In the wild, you can find it in rivers, lakes, and rain. In a village, you can collect and store it using:",
    items: ["Buckets & containers", "Filtration (sand + charcoal)", "Wells"],
    tips: [
      "Always purify water before drinking!",
      "Store water in clean containers.",
      "Use rainwater when possible.",
    ],
    course: {
      title: "Water Systems",
      sub: "Rivers, wells, and more",
      lessons: [
        "Finding water",
        "Collecting rainwater",
        "Filtering and purifying",
        "Digging a well",
        "Storing water safely",
      ],
    },
  },
  {
    id: "food",
    name: "Food",
    tag: "Grow it. Harvest it. Keep it.",
    color: "#7ed957",
    x: 22,
    y: 62,
    desc: "Food keeps a village going. You can grow crops, raise animals, forage, and preserve what you harvest so it lasts through winter.",
    items: ["Seeds & gardens", "Harvesting", "Preserving (drying, salting, canning)"],
    tips: [
      "Save seeds from your best plants.",
      "Rotate crops each season.",
      "Store food cool, dry, and sealed.",
    ],
    course: {
      title: "Food Production",
      sub: "Grow, harvest, sustain",
      lessons: [
        "Starting seeds",
        "Building garden beds",
        "Soil and watering",
        "Harvest time",
        "Preserving food",
      ],
    },
  },
  {
    id: "energy",
    name: "Electricity",
    tag: "Make it. Store it. Use it wisely.",
    color: "#ffd23f",
    x: 64,
    y: 22,
    desc: "Power runs lights, tools, and pumps. A small village can make its own from the sun, the wind, and moving water.",
    items: ["Solar panels", "Wind turbines", "Batteries"],
    tips: [
      "Use less before you make more.",
      "Keep panels clean and facing the sun.",
      "Never touch live wires.",
    ],
    course: {
      title: "Energy Basics",
      sub: "Solar, wind, and more",
      lessons: [
        "How electricity works",
        "Solar power",
        "Wind power",
        "Water wheels",
        "Storing energy",
      ],
    },
  },
  {
    id: "housing",
    name: "Housing",
    tag: "Build it. Warm it. Keep it dry.",
    color: "#c9a06a",
    x: 60,
    y: 66,
    desc: "A good shelter keeps you safe from the weather. Homes can be built from wood, stone, earth, and whatever grows nearby.",
    items: ["Timber framing", "Roofing", "Insulation"],
    tips: [
      "Build on high, dry ground.",
      "A good roof comes first.",
      "Keep air moving to stop damp.",
    ],
    course: {
      title: "Building Shelters",
      sub: "Simple to advanced",
      lessons: ["Picking a site", "Simple shelters", "Foundations", "Walls and framing", "Roofs"],
    },
  },
  {
    id: "tools",
    name: "Tools",
    tag: "Make it. Fix it. Improve it.",
    color: "#ff8a3d",
    x: 86,
    y: 56,
    desc: "Tools turn hard work into quick work. Learning to make, sharpen, and repair them is one of the most useful skills in a village.",
    items: ["Hand tools", "Blacksmithing", "Sharpening"],
    tips: [
      "Keep blades sharp and dry.",
      "Put every tool back where it lives.",
      "Wear eye protection.",
    ],
    course: {
      title: "Tools & Crafting",
      sub: "Make, repair, improve",
      lessons: [
        "Essential hand tools",
        "Sharpening",
        "Woodworking basics",
        "Blacksmithing basics",
        "Repair and care",
      ],
    },
  },
  {
    id: "health",
    name: "Healthcare",
    tag: "Stay well. Help others.",
    color: "#5fd3c8",
    x: 14,
    y: 84,
    desc: "Health keeps everyone able to work and enjoy life. Clean habits, good food, and basic first aid prevent most problems.",
    items: ["First aid kit", "Cleaning wounds", "Medicinal plants"],
    tips: [
      "Wash hands before eating.",
      "Keep a first aid kit stocked.",
      "Get help for serious injuries.",
    ],
    course: {
      title: "Healthcare Basics",
      sub: "First aid and staying well",
      lessons: [
        "Hygiene",
        "First aid basics",
        "Treating cuts and burns",
        "Medicinal plants",
        "When to get help",
      ],
    },
  },
];

const LEVELS = ["Newcomer", "Helper", "Village Builder", "Craftsperson", "Elder", "Founder"];
const XP_PER_LESSON = 50,
  XP_PER_LEVEL = 500;
