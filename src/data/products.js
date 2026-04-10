export const productsData = [
  {
    id: 1,
    name: "GND Super Gold Tomato",
    varieties: "4 Varieties",
    image: "/seed_bag.png",
    description: "High yielding tomatoes characterized by vibrant colors and remarkable disease resistance, making them perfect for local markets and long distance transport.",
    features: [
      "Disease Resistant",
      "High Yield Potential",
      "Excellent Shelf Life",
      "Adaptable to varying soil conditions"
    ],
    varietiesList: [
      {
        varietyId: "v1-1",
        name: "Super Gold T-1",
        type: "Hybrid Seed",
        cropName: "Tomato",
        traits: "Early maturity, round shape, 80-100g",
        description: "Super Gold T-1 is bred for rapid growth cycles, ensuring early entry to the market with an exceptionally round fruit shape.",
        benefits: [
          "Early market advantage due to short maturity.",
          "High immunity to tomato leaf curl virus.",
          "Maintains firmness during transport over 300+ km."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "60-65 Days" },
          { label: "Sowing Season", value: "Summer / Kharif" },
          { label: "Fruit Weight", value: "80-100g" },
          { label: "Shape", value: "Round" }
        ],
        physicalFeatures: [
          "Compact bushy plant habit.",
          "Fruit exhibits a uniform bright red color.",
          "Dense internal flesh with minimal gel."
        ]
      },
      {
        varietyId: "v1-2",
        name: "Super Gold T-2",
        type: "Hybrid Seed",
        cropName: "Tomato",
        traits: "Medium maturity, oval shape, excellent transportability",
        description: "An oval-shaped variant that balances yield with superior skin thickness, dramatically reducing post-harvest losses.",
        benefits: [
          "Extended shelf life up to 14 days post-harvest.",
          "High tolerance to early blight.",
          "Ideal for processing and purees due to low water content."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "70-75 Days" },
          { label: "Sowing Season", value: "Rabi" },
          { label: "Fruit Weight", value: "90-110g" },
          { label: "Shape", value: "Blocky Oval" }
        ],
        physicalFeatures: [
          "Semi-determinate growth.",
          "Thick fruit walls.",
          "Deep red coloration when fully ripe."
        ]
      },
      {
        varietyId: "v1-3",
        name: "Super Gold T-3",
        type: "Hybrid Seed",
        cropName: "Tomato",
        traits: "High heat tolerance, flat-round, 90-110g",
        description: "Specifically selected for peak summer cultivation, capable of fruiting even when temperatures soar above historical averages.",
        benefits: [
          "Maintains fruit set in temperatures up to 40°C.",
          "Resistant to blossom end rot.",
          "High lycopene content for premium market pricing."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "65-70 Days" },
          { label: "Sowing Season", value: "Late Summer" },
          { label: "Fruit Weight", value: "90-110g" },
          { label: "Shape", value: "Flat-Round" }
        ],
        physicalFeatures: [
          "Broad leaf canopy prevents fruit sunburn.",
          "Sturdy pedicels.",
          "Smooth, unribbed shoulders."
        ]
      },
      {
        varietyId: "v1-4",
        name: "Super Gold Premium",
        type: "Hybrid Seed",
        cropName: "Tomato",
        traits: "Premium color, virus tolerant, long shelf life",
        description: "The flagship tomato variety combining the absolute best disease resistance profiles with top-tier aesthetic fruit quality.",
        benefits: [
          "Unmatched combined resistance to TYLCV, ToMV, and Nematodes.",
          "Extremely uniform grading size reduces sorting labor.",
          "Highest market auction rates due to glossy finish."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "75-80 Days" },
          { label: "Sowing Season", value: "Kharif / Rabi" },
          { label: "Fruit Weight", value: "100-120g" },
          { label: "Shape", value: "Square Round" }
        ],
        physicalFeatures: [
          "Vigorous indeterminate growth requiring staking.",
          "Extremely glossy, deep scarlet skin.",
          "Firm, meaty texture."
        ]
      }
    ]
  },
  {
    id: 2,
    name: "GND Pro-Yield Maize",
    varieties: "3 Varieties",
    image: "/seed_bag.png",
    description: "Drought-tolerant maize variety with strong stalks and heavy ears, providing steady output for challenging environments.",
    features: [
      "Drought Tolerant",
      "Strong Stalks preventing lodging",
      "Heavy Grain Weight",
      "Early Maturity"
    ],
    varietiesList: [
      {
        varietyId: "v2-1",
        name: "Pro-Yield M-100",
        type: "Hybrid Corn",
        cropName: "Maize",
        traits: "Yellow grain, 100-110 days maturity",
        description: "A fast-growing yellow maize hybrid tailored for areas requiring an early harvest window before dry spells.",
        benefits: [
          "Escapes late-season droughts due to early maturity.",
          "Good tolerance to stalk rot.",
          "High shelling percentage (80%+)."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "100-110 Days" },
          { label: "Grain Color", value: "Yellow-Orange" },
          { label: "Yield Potential", value: "35-40 q/acre" },
          { label: "Plant Height", value: "Medium Tall" }
        ],
        physicalFeatures: [
          "Semi-flint grains.",
          "Complete husk cover guarding against bird damage.",
          "Ears are cylindrical and uniform."
        ]
      },
      {
        varietyId: "v2-2",
        name: "Pro-Yield M-200",
        type: "Hybrid Corn",
        cropName: "Maize",
        traits: "Orange-yellow grain, excellent fodder quality",
        description: "A dual-purpose maize hybrid providing both high-quality grain and exceptional green fodder for dairy framing applications.",
        benefits: [
          "Stays green even at the time of grain harvest.",
          "Highly palatable stalks improve dairy output.",
          "Resistant to Turcicum leaf blight."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "115-120 Days" },
          { label: "Grain Color", value: "Orange-Yellow" },
          { label: "Fodder Yield", value: "Very High" },
          { label: "Plant Height", value: "Tall (200cm+)" }
        ],
        physicalFeatures: [
          "Flint to semi-flint grain type.",
          "Thick stalks with strong brace roots.",
          "Broad, dark green leaves."
        ]
      },
      {
        varietyId: "v2-3",
        name: "Pro-Yield Elite",
        type: "Hybrid Corn",
        cropName: "Maize",
        traits: "High starch content, perfect for industrial use",
        description: "Developed strictly for peak industrial yield. This hybrid expresses a massive starch matrix highly valued by the processing sector.",
        benefits: [
          "Premium procurement rates from starch mills.",
          "Extremely high test-weight grains.",
          "Strong root systems prevent wind lodging."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "120-130 Days" },
          { label: "Starch Content", value: "72%+" },
          { label: "Yield Potential", value: "40-45 q/acre" },
          { label: "Cob Size", value: "Large & Girthy" }
        ],
        physicalFeatures: [
          "Deep orange dent grains.",
          "Heavy cob weight.",
          "Erect leaf orientation for close planting."
        ]
      }
    ]
  },
  {
    id: 3,
    name: "GND Emerald Chili",
    varieties: "5 Varieties",
    image: "/seed_bag.png",
    description: "Produces an abundance of spicy, green chilies with excellent shelf life. Highly sought after by both local grids and export markets.",
    features: [
      "High Pungency",
      "Continuous Picking",
      "Virus Tolerant",
      "Attractive Dark Green Color"
    ],
    varietiesList: [
      {
        varietyId: "v3-1",
        name: "Emerald C-1",
        type: "Hybrid Seed",
        cropName: "Chili",
        traits: "Light green, high pungency, 8-10 cm",
        description: "A highly pungent light-green chili designed for the fresh market. It boasts an incredibly early first-pick date.",
        benefits: [
          "Quick returns on investment with early harvests.",
          "Extremely spicy flavor profile favored by regional cuisines.",
          "Tolerant to sucking pests."
        ],
        technicalSpecifications: [
          { label: "First Picking", value: "55-60 Days" },
          { label: "Length", value: "8-10 cm" },
          { label: "Pungency", value: "Very High" },
          { label: "Fruit Color", value: "Light Green" }
        ],
        physicalFeatures: [
          "Pendant bearing habit.",
          "Slightly wrinkled skin texture.",
          "Dense branching pattern."
        ]
      },
      {
        varietyId: "v3-2",
        name: "Emerald C-2",
        type: "Hybrid Seed",
        cropName: "Chili",
        traits: "Dark green, medium pungency, excellent shelf life",
        description: "A smooth, dark green chili with an incredibly robust skin, enabling long-distance transport without shriveling.",
        benefits: [
          "Stays fresh and turgid for days post-harvest.",
          "Consistent uniform length prevents rejection.",
          "Resistant to powdery mildew."
        ],
        technicalSpecifications: [
          { label: "First Picking", value: "65-70 Days" },
          { label: "Length", value: "10-12 cm" },
          { label: "Pungency", value: "Medium" },
          { label: "Fruit Color", value: "Dark Green" }
        ],
        physicalFeatures: [
          "Smooth, glossy fruit surface.",
          "Straight and firm pods.",
          "Tall erect plant structure."
        ]
      },
      {
        varietyId: "v3-3",
        name: "Emerald C-3",
        type: "Hybrid Seed",
        cropName: "Chili",
        traits: "Dual purpose (green/dry), high yield",
        description: "A highly versatile hybrid that dries effortlessly into a vibrant red powder, while remaining profitable when sold fresh.",
        benefits: [
          "Dual market (fresh or dry) provides price security.",
          "High color retention when sun-dried (high ASTA).",
          "Tolerant to fruit rot and anthracnose."
        ],
        technicalSpecifications: [
          { label: "First Picking", value: "70-75 Days" },
          { label: "Yield Type", value: "Green / Red Dry" },
          { label: "ASTA Value", value: "High" },
          { label: "Fruit Color", value: "Green turning Deep Red" }
        ],
        physicalFeatures: [
          "Medium thick walls to aid drying.",
          "Slight curve at the tip.",
          "Vigorous semi-spreading habit."
        ]
      },
      {
        varietyId: "v3-4",
        name: "Emerald Flame",
        type: "Hybrid Seed",
        cropName: "Chili",
        traits: "Very high pungency, export quality",
        description: "Our hottest commercial variety, tailored specifically for the spice extract (oleoresin) and export powder markets.",
        benefits: [
          "Premium price at industrial spice procurements.",
          "High capsaicin levels.",
          "Excellent field holding capacity."
        ],
        technicalSpecifications: [
          { label: "First Picking", value: "75-80 Days" },
          { label: "Pungency (SHU)", value: "Extremely High" },
          { label: "Length", value: "6-8 cm" },
          { label: "Capsaicin Content", value: "Premium" }
        ],
        physicalFeatures: [
          "Small, highly wrinkled pods.",
          "Upright cluster bearing.",
          "Dark red when fully mature."
        ]
      },
      {
        varietyId: "v3-5",
        name: "Emerald Compact",
        type: "Hybrid Seed",
        cropName: "Chili",
        traits: "Short internodes, high density planting",
        description: "Bred for modern intensive farming, allowing for nearly double the plant population per acre compared to standard varieties.",
        benefits: [
          "Massive yield bumps due to high-density planting.",
          "Easier harvesting due to concentrated fruiting.",
          "Highly resistant to leaf curl virus."
        ],
        technicalSpecifications: [
          { label: "First Picking", value: "60-65 Days" },
          { label: "Spacing", value: "45cm x 30cm" },
          { label: "Length", value: "9-11 cm" },
          { label: "Growth Habit", value: "Compact Determinate" }
        ],
        physicalFeatures: [
          "Very short internodal distances.",
          "Umbrella-like canopy protects fruit.",
          "Heavy clustered fruit set."
        ]
      }
    ]
  },
  {
    id: 4,
    name: "GND Royal Wheat",
    varieties: "2 Varieties",
    image: "/seed_bag.png",
    description: "Premium wheat seeds developed for maximum grain fill and resistance to rust diseases. Ensures a plentiful harvest.",
    features: [
      "Rust Resistant",
      "High Protein Content",
      "Excellent Tillering",
      "Wide Adaptability"
    ],
    varietiesList: [
      {
        varietyId: "v4-1",
        name: "Royal W-Gold",
        type: "Wheat Seed",
        cropName: "Wheat",
        traits: "High protein, amber grain, rust resistant",
        description: "An early-sown premium wheat offering amber grains highly valued by the baking and milling industry.",
        benefits: [
          "Premium market price due to high gluten index.",
          "Strong resistance to Yellow & Brown Rust.",
          "Doesn't shatter easily during mechanical harvesting."
        ],
        technicalSpecifications: [
          { label: "Sowing Time", value: "Early to Normal (Nov)" },
          { label: "Maturity", value: "130-135 Days" },
          { label: "Protein Content", value: "12-13%" },
          { label: "Plant Height", value: "95-100 cm" }
        ],
        physicalFeatures: [
          "Bold, hard, amber, and lustrous grains.",
          "Erect dark green leaves.",
          "Dense earheads with a high grain count."
        ]
      },
      {
        varietyId: "v4-2",
        name: "Royal W-Plus",
        type: "Wheat Seed",
        cropName: "Wheat",
        traits: "Late sown variety, heat tolerant during grain filling",
        description: "Perfect for farmers rotating from late-harvest crops like sugarcane or potato, specifically tolerating terminal heat stress in March.",
        benefits: [
          "Maintains grain weight despite soaring late-season temperatures.",
          "Rapid early growth to catch up on lost time.",
          "Excellent response to late fertilization."
        ],
        technicalSpecifications: [
          { label: "Sowing Time", value: "Late (Dec - Jan)" },
          { label: "Maturity", value: "115-120 Days" },
          { label: "Terminal Heat Tolerance", value: "High" },
          { label: "Plant Height", value: "85-90 cm" }
        ],
        physicalFeatures: [
          "Slightly smaller, but intensely dense grains.",
          "Stiff straw preventing lodging during spring winds.",
          "Quick canopy coverage."
        ]
      }
    ]
  },
  {
    id: 5,
    name: "GND Golden Mustard",
    varieties: "6 Varieties",
    image: "/seed_bag.png",
    description: "A vigorous mustard variety that produces high oil-content seeds. It shows great resilience against common pests.",
    features: [
      "High Oil Content",
      "Pest Tolerant",
      "Frost Resistant",
      "Medium Duration"
    ],
    varietiesList: [
      {
        varietyId: "v5-1",
        name: "Golden M-1",
        type: "Hybrid Seed",
        cropName: "Mustard",
        traits: "Early maturity, bold seeds",
        description: "An early maturing hybrid suitable for multiple cropping systems, allowing for a swift transition to summer crops.",
        benefits: [
          "Frees up the field 15 days earlier than standard varieties.",
          "High pungency oil preferred by Northern markets.",
          "Low incidence of White Rust."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "105-110 Days" },
          { label: "Oil Content", value: "40-41%" },
          { label: "Seed Size", value: "Bold" },
          { label: "Yield", value: "10-12 q/acre" }
        ],
        physicalFeatures: [
          "Medium tall plant (140-150cm).",
          "Dark brown, plump seeds.",
          "High number of primary branches."
        ]
      },
      {
        varietyId: "v5-2",
        name: "Golden M-2",
        type: "Hybrid Seed",
        cropName: "Mustard",
        traits: "High oil percentage (40%+)",
        description: "The oil-mill favorite. Focuses energy into producing seeds with an exceptionally high lipid percentage.",
        benefits: [
          "Commands a premium from oil extractors.",
          "Vigorous tap root accesses deep soil moisture.",
          "Holds pods tightly to prevent shattering."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "120-125 Days" },
          { label: "Oil Content", value: "42-43%" },
          { label: "Seed Size", value: "Medium Bold" },
          { label: "Yield", value: "12-14 q/acre" }
        ],
        physicalFeatures: [
          "Tall structure (180-200cm).",
          "Long siliquae (pods) clustered heavily.",
          "Blackish-brown seeds."
        ]
      },
      {
        varietyId: "v5-3",
        name: "Golden M-3",
        type: "Hybrid Seed",
        cropName: "Mustard",
        traits: "Frost tolerant, medium maturity",
        description: "Bred for regions experiencing severe cold snaps in January. Defends its flowers and developing pods against frost damage.",
        benefits: [
          "Immune to yield drops following frost events.",
          "Highly branched resulting in high pod volume.",
          "Resistant to stem rot."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "125-130 Days" },
          { label: "Frost Tolerance", value: "Excellent" },
          { label: "Oil Content", value: "40%" },
          { label: "Plant Height", value: "160-180 cm" }
        ],
        physicalFeatures: [
          "Thick hairy stems protecting against frost.",
          "Abundant yellow florets.",
          "Medium brown seeds."
        ]
      },
      {
        varietyId: "v5-4",
        name: "Golden M-4",
        type: "Hybrid Seed",
        cropName: "Mustard",
        traits: "Aphid tolerant, high branching",
        description: "Features morphological traits that naturally deter aphid colonization, reducing the need for pesticide sprays.",
        benefits: [
          "Reduces chemical application costs by up to 40%.",
          "Environmentally friendly profile.",
          "Massive branching creates a 'bush' effect."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "130-135 Days" },
          { label: "Aphid Tolerance", value: "High" },
          { label: "Oil Content", value: "41%" },
          { label: "Yield", value: "13-15 q/acre" }
        ],
        physicalFeatures: [
          "Waxy leaf surface deterring insects.",
          "Extensive secondary and tertiary branching.",
          "Dark foliage."
        ]
      },
      {
        varietyId: "v5-5",
        name: "Golden M-5",
        type: "Hybrid Seed",
        cropName: "Mustard",
        traits: "Suitable for rainfed conditions",
        description: "An incredibly hardy strain that performs admirably even when subject to minimal irrigation and rainfall.",
        benefits: [
          "Reliable harvest in drought-prone regions.",
          "Deep penetrating root system.",
          "Early vigor establishes the plant before moisture loss."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "115-120 Days" },
          { label: "Water Requirement", value: "Low (1-2 Irrigations)" },
          { label: "Oil Content", value: "39-40%" },
          { label: "Yield (Rainfed)", value: "8-10 q/acre" }
        ],
        physicalFeatures: [
          "Narrow leaves to reduce transpiration.",
          "Extremely deep taproot.",
          "Quick pod filling mechanism."
        ]
      },
      {
        varietyId: "v5-6",
        name: "Golden Superb",
        type: "Hybrid Seed",
        cropName: "Mustard",
        traits: "Premium oil quality, high yield stability",
        description: "A double-zero (Canola quality) type mustard offering oil with low erucic acid and meal with low glucosinolates.",
        benefits: [
          "Produces healthy, heart-friendly oil.",
          "Seed meal is highly valued as premium animal feed.",
          "Consistent yield across varying soil qualities."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "135-140 Days" },
          { label: "Erucic Acid", value: "< 2%" },
          { label: "Glucosinolates", value: "< 30 micromoles" },
          { label: "Oil Content", value: "42%" }
        ],
        physicalFeatures: [
          "Yellowish-brown seeds.",
          "Tall stature with thick main stem.",
          "High pod density per branch."
        ]
      }
    ]
  },
  {
    id: 6,
    name: "GND Crunchy Cabbage",
    varieties: "3 Varieties",
    image: "/seed_bag.png",
    description: "Compact and uniform cabbage heads with outstanding field holding capacity and crisp texture.",
    features: [
      "Excellent Field Holding",
      "Compact Heads",
      "Black Rot Tolerant",
      "Uniform Maturity"
    ],
    varietiesList: [
      {
        varietyId: "v6-1",
        name: "Crunchy C-1",
        type: "Hybrid Seed",
        cropName: "Cabbage",
        traits: "Round head, 1.5-2.0 kg, 65-70 days",
        description: "A fast-growing round cabbage displaying excellent internal leaf arrangement and a sweet, crisp eating quality.",
        benefits: [
          "65-day harvest allows for fast market entry.",
          "Extremely uniform head sizes simplify boxing.",
          "Tolerant to tipburn and black rot."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "65-70 Days" },
          { label: "Head Shape", value: "Perfectly Round" },
          { label: "Head Weight", value: "1.5 - 2.0 Kg" },
          { label: "Field Holding", value: "10-15 Days" }
        ],
        physicalFeatures: [
          "Bluish-green outer foliage.",
          "Very dense interior, short core.",
          "Upright wrapper leaves."
        ]
      },
      {
        varietyId: "v6-2",
        name: "Crunchy C-2",
        type: "Hybrid Seed",
        cropName: "Cabbage",
        traits: "Flat-round head, excellent transportability",
        description: "Designed for ruggedness. This flat-round cabbage can withstand rough handling and hours of truck transit without splitting.",
        benefits: [
          "Zero splitting during long distance transport.",
          "Flattened shape is preferred in specific regional markets.",
          "Holds in the field for up to 25 days post-maturity."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "75-80 Days" },
          { label: "Head Shape", value: "Flat-Round" },
          { label: "Head Weight", value: "2.0 - 2.5 Kg" },
          { label: "Field Holding", value: "20-25 Days" }
        ],
        physicalFeatures: [
          "Dark green waxy leaves.",
          "Very compact overlapping layers.",
          "Broad, sturdy base."
        ]
      },
      {
        varietyId: "v6-3",
        name: "Crunchy Winter",
        type: "Hybrid Seed",
        cropName: "Cabbage",
        traits: "High cold tolerance, large head size",
        description: "A heavier, massive winter cabbage variety capable of thriving in deep cold while producing heads upwards of 3kg.",
        benefits: [
          "Massive ton-per-acre yield.",
          "Frost resistant outer wrapper leaves.",
          "Sweetest flavor profile after a mild frost."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "85-95 Days" },
          { label: "Head Shape", value: "Round to Semi-Dome" },
          { label: "Head Weight", value: "2.5 - 3.5 Kg" },
          { label: "Season", value: "Deep Winter" }
        ],
        physicalFeatures: [
          "Large vigorous plant frame.",
          "Thick, heavily waxed blue-green leaves.",
          "Solid inner core."
        ]
      }
    ]
  },
  {
    id: 7,
    name: "GND Hearty Onion",
    varieties: "4 Varieties",
    image: "/seed_bag.png",
    description: "Known for its extended storage life and pungent flavor, this onion variety thrives in various climates.",
    features: [
      "Long Storage Life",
      "Strong Pungency",
      "Uniform Bulb Size",
      "Pink Root Resistant"
    ],
    varietiesList: [
      {
        varietyId: "v7-1",
        name: "Hearty O-Red",
        type: "Hybrid Seed",
        cropName: "Onion",
        traits: "Deep red color, excellent storage (5-6 months)",
        description: "The gold standard for Rabi season red onions. Features tight skins that prevent moisture loss over half a year in storage.",
        benefits: [
          "Allows farmers to hold stock for months to wait for higher prices.",
          "Striking dark red color commands a premium.",
          "Highly tolerant to purple blotch."
        ],
        technicalSpecifications: [
          { label: "Sowing Season", value: "Rabi (Winter)" },
          { label: "Maturity", value: "110-120 Days post-transplant" },
          { label: "Storage Life", value: "5-6 Months" },
          { label: "Bulb Shape", value: "Round to Globe" }
        ],
        physicalFeatures: [
          "Deep blood-red outer scales.",
          "Thin neck allows tight curing.",
          "High pungency and medium bulb size."
        ]
      },
      {
        varietyId: "v7-2",
        name: "Hearty O-Pink",
        type: "Hybrid Seed",
        cropName: "Onion",
        traits: "Light pink bulbs, early maturity",
        description: "A fast-maturing pink onion favored by specific culinary markets seeking milder flavor profiles and quick turnarounds.",
        benefits: [
          "Ready to harvest 15-20 days earlier than red types.",
          "Milder pungency preferred for salads.",
          "Excellent uniform globe shapes."
        ],
        technicalSpecifications: [
          { label: "Sowing Season", value: "Late Kharif / Rabi" },
          { label: "Maturity", value: "95-105 Days" },
          { label: "Storage Life", value: "2-3 Months" },
          { label: "Bulb Shape", value: "Perfectly Round" }
        ],
        physicalFeatures: [
          "Beautiful light pink/rose skins.",
          "Fleshy, thick inner rings.",
          "Vigorous early green tops."
        ]
      },
      {
        varietyId: "v7-3",
        name: "Hearty O-White",
        type: "Hybrid Seed",
        cropName: "Onion",
        traits: "White bulbs, suitable for processing/dehydration",
        description: "Developed strictly for the dehydration and processing industry. Its high Total Soluble Solids (TSS) makes it the most profitable white onion.",
        benefits: [
          "Direct buy-back contracts easily secured with processing plants.",
          "Extremely high dry matter content reduces dehydration costs.",
          "Resistant to pink root disease."
        ],
        technicalSpecifications: [
          { label: "Sowing Season", value: "Rabi" },
          { label: "Maturity", value: "120-130 Days" },
          { label: "TSS", value: "14-16%" },
          { label: "Usage", value: "Dehydration (Flakes/Powder)" }
        ],
        physicalFeatures: [
          "Pure silvery-white scales.",
          "Very firm bulb density.",
          "Large uniform sizes (80-100mm)."
        ]
      },
      {
        varietyId: "v7-4",
        name: "Hearty O-Kharif",
        type: "Hybrid Seed",
        cropName: "Onion",
        traits: "Specifically developed for Kharif season",
        description: "A rugged variety engineered to withstand heavy monsoon rains and high humidity without bolting or rotting in the field.",
        benefits: [
          "Survives and thrives in waterlogged monsoon conditions.",
          "Extremely low bolting percentage.",
          "Capitalizes on high off-season market prices."
        ],
        technicalSpecifications: [
          { label: "Sowing Season", value: "Kharif (Monsoon)" },
          { label: "Maturity", value: "100-110 Days" },
          { label: "Storage Life", value: "1-2 Months (To be sold fresh)" },
          { label: "Bolting Tolerance", value: "Excellent" }
        ],
        physicalFeatures: [
          "Dark red to purple skin.",
          "Slightly flatter globe shape.",
          "Extremely thick foliage acts as rain umbrella."
        ]
      }
    ]
  },
  {
    id: 8,
    name: "GND Sweet Capsicum",
    varieties: "5 Varieties",
    image: "/seed_bag.png",
    description: "Blocky, thick-walled capsicums that mature to a vibrant color, offering sweet flavor and excellent export quality.",
    features: [
      "Thick Walled",
      "Blocky Shape",
      "Export Quality",
      "High Setting Rate"
    ],
    varietiesList: [
      {
        varietyId: "v8-1",
        name: "Sweet C-Green",
        type: "Hybrid Seed",
        cropName: "Capsicum",
        traits: "Dark green blocky, continuous fruiting",
        description: "The standard workhorse green bell pepper. Produces high yields of heavy, thick-walled fruit over an extended harvest period in open fields.",
        benefits: [
          "High average fruit weight increases tonnage.",
          "Stays crisp and dark green for days in the market.",
          "Tolerant to extreme heat drops during flowering."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "65-70 Days" },
          { label: "Fruit Weight", value: "150-180g" },
          { label: "Wall Thickness", value: "6-8 mm" },
          { label: "Growth Type", value: "Open Field" }
        ],
        physicalFeatures: [
          "4-lobed blocky shape.",
          "Deep emerald green color.",
          "Strong, bushy plant architecture protecting fruit from sun scald."
        ]
      },
      {
        varietyId: "v8-2",
        name: "Sweet C-Red",
        type: "Hybrid Seed",
        cropName: "Capsicum",
        traits: "Turns bright red on maturity, high sugar content",
        description: "A premium net-house variety that starts green but ripens to a brilliant glossy red, loaded with Vitamin C and sugars.",
        benefits: [
          "Commands double the price of standard green capsicums.",
          "Excellent keeping quality for long-distance luxury markets.",
          "Highly resistant to internal rot."
        ],
        technicalSpecifications: [
          { label: "Maturity (Red)", value: "85-95 Days" },
          { label: "Fruit Weight", value: "160-200g" },
          { label: "Sugar (Brix)", value: "High" },
          { label: "Cultivation", value: "Net House / Polyhouse" }
        ],
        physicalFeatures: [
          "Thick walls.",
          "Intense scarlet red at full maturity.",
          "Tall indeterminate growth needing trellising."
        ]
      },
      {
        varietyId: "v8-3",
        name: "Sweet C-Yellow",
        type: "Hybrid Seed",
        cropName: "Capsicum",
        traits: "Turns bright yellow, premium market value",
        description: "Produces stunning canary-yellow fruits. Partnered with the red variety, it completely corners the luxury salad and hotel industry markets.",
        benefits: [
          "Highest market demand for visual culinary presentations.",
          "Delicate, exceptionally sweet and crisp flavor.",
          "High proportion of 4-lobed 'Class-A' fruits."
        ],
        technicalSpecifications: [
          { label: "Maturity (Yellow)", value: "85-95 Days" },
          { label: "Fruit Weight", value: "160-190g" },
          { label: "Shape", value: "Blocky (9x9 cm)" },
          { label: "Cultivation", value: "Net House / Polyhouse" }
        ],
        physicalFeatures: [
          "Bright, luminous yellow coloring.",
          "Smooth, unblemished skin.",
          "Open plant habit for easy harvesting."
        ]
      },
      {
        varietyId: "v8-4",
        name: "Sweet C-Nethouse",
        type: "Hybrid Seed",
        cropName: "Capsicum",
        traits: "Optimized for polyhouse/nethouse cultivation",
        description: "Specifically engineered for vertical trellising in controlled environments. Offers continuous yield spanning up to 9 months.",
        benefits: [
          "Massive cumulative yields reaching 30-40 tons per acre.",
          "Very short internodes allow for extreme high density.",
          "Resilient against powdery mildew in humid polyhouses."
        ],
        technicalSpecifications: [
          { label: "First Harvest", value: "75 Days" },
          { label: "Total Span", value: "8-9 Months" },
          { label: "Fruit Weight", value: "170-190g" },
          { label: "Color", value: "Dark Green" }
        ],
        physicalFeatures: [
          "Continuous indeterminate vertical growth.",
          "Extremely uniform fruit sizing across the entire season.",
          "Pendant bearing."
        ]
      },
      {
        varietyId: "v8-5",
        name: "Sweet C-Mini",
        type: "Hybrid Seed",
        cropName: "Capsicum",
        traits: "Snacking type, small size, very sweet",
        description: "A trendy 'snacking' capsicum. Produces hundreds of tiny, ultra-sweet bell peppers per plant, popular in modern supermarkets.",
        benefits: [
          "Niche market product with high profit margins.",
          "No seed cavity cleaning required by consumers.",
          "Prolific fruiting mechanism."
        ],
        technicalSpecifications: [
          { label: "Maturity", value: "60-65 Days" },
          { label: "Fruit Weight", value: "30-50g" },
          { label: "Flavor Profile", value: "Ultra Sweet (High Brix)" },
          { label: "Color Mix", value: "Red/Orange/Yellow genetics" }
        ],
        physicalFeatures: [
          "Miniature conical shape.",
          "Virtually seedless interior.",
          "Bushy sprawling growth."
        ]
      }
    ]
  }
];
