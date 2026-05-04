export const staticProductsData = [
  {
    id: 1,
    name: "Beet Root",
    varieties: "1 Variety",
    image: "/product_pics/beetroot_main.jpg",
    varietiesList: [
      {
        varietyId: "v1-1",
        name: "Latika",
        type: "O.P",
        cropName: "Beetroot",
        image: "/Crops/Beetroot/Latika/Latika(1).png",
        benefits: [
          "Higher yield per acre.",
          "Better disease resistance.",
          "Tolerates heat, drought, and stress.",
          "Faster growth and early harvest.",
          "Lower pesticide requirement."
        ],
        Parameters: [
          { label: "First Harvest", value: "60 Days after Sowing" },
          { label: "Seed Quantity per acre", value: "4-6 kg" },
          { label: "Sowing Distance between plants ", value: "4-6 inches" },

        ],
        ObservableTraits: [
          { label: "Color", value: "Dark Red" },
          { label: "Shape", value: "Globe Shaped" },
          { label: "Fruit Weight", value: "80-100 gm" },

        ]
      },
    ]
  },
  {
    id: 2,
    name: "Bhindi",
    varieties: "3 Varieties",
    image: "/Crops/Bhindi/Saira/Saira(1).png",
    varietiesList: [
      {
        varietyId: "v2-1",
        name: "Green Star",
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
        name: "Saira",
        type: "Super Selection",
        cropName: "Bhindi",
        image: "/Crops/Bhindi/Saira/Saira(1).png",
        benefits: [
          "Higher yield per acre.",
          "Better disease resistance.",
          "Tolerates heat, drought, and stress.",
          "Faster growth and early harvest.",
        ],
        Parameters: [
          { label: "First Harvest", value: "40-45 Days" },
          { label: "Seed Quantity per acre", value: "5-6 kg" },
          { label: "Sowing Distance between plants ", value: "30-45 cm" },

        ],
        ObservableTraits: [
          { label: "Fruit Color", value: "Dark Green" },
          { label: "Fruit Length", value: "15-16 cm" },
          { label: "Fruit Width", value: "1.3-1.5 cm" },
          { label: "Plant Height", value: "Tall" },
        ]
      },
      {
        varietyId: "v2-3",
        name: "Super Pari",
        type: "F1 Hybrid",
        cropName: "Bhindi",
        benefits: [
          "Higher yield per acre.",
          "Better disease resistance.",
          "Medium Tolerane to YVMV and Elev.",
          "Tolerates heat, drought, and stress.",
          "Faster growth and early harvest.",
        ],
        Parameters: [
          { label: "First Harvest", value: "40-45 Days" },
          { label: "Seed Quantity per acre", value: "4-5 kg" },
          { label: "Sowing distance between plants ", value: "30-45 cm" },

        ],
        ObservableTraits: [
          { label: "Fruit Color", value: "Deep Dark Green" },
          { label: "Fruit Length", value: "12-14 cm" },
          { label: "Fruit Width", value: "1.5-1.8 cm" },
        ]
      }
    ]
  },
  {
    id: 3,
    name: "BitterGourd",
    varieties: "4 Varieties",
    image: "/Crops/Bitter Gourd/Amanat/Amanat(1).png",
    varietiesList: [
      {
        varietyId: "v3-1",
        name: "Amanat",
        type: "F1 Hybrid",
        cropName: "BitterGourd",
        benefits: [
          "Higher yield per acre.",
          "Higher demand in market → better price.",
          "Faster growth and early harvest.",
        ],
        Parameters: [
          { label: "First Harvest", value: "50-55 Days" },
          { label: "Seed Quantity per acre", value: "2.5-4 kg" },
          { label: "Sowing distance between plants ", value: "15-20 cm" },

        ],
        ObservableTraits: [
          { label: "Fruit Color", value: " Dark Green" },
          { label: "Fruit Length", value: "25-28cm" },
          { label: "Fruit Weight", value: "110-125gm" },
        ]
      },
      {
        varietyId: "v3-2",
        name: "Areet",
        type: "F1 Hybrid",
        cropName: "BitterGourd",

        benefits: [
          "Higher yield per acre.",
          "Better tolerance to common diseases.",
          "Higher demand in market → better price.",
          "Faster growth and early harvest.",
        ],
        Parameters: [
          { label: "First Harvest", value: "50-55 Days" },
          { label: "Seed Quantity per acre", value: "2.5-4 kg" },
          { label: "Sowing distance between plants ", value: "15-20 cm" },

        ],
        ObservableTraits: [
          { label: "Fruit Color", value: " Shining Green" },
          { label: "Fruit Length", value: "20-22 cm" },
          { label: "Fruit Weight", value: "130-150 gm" },
        ]
      },
      {
        varietyId: "v3-3",
        name: "Kareli",
        type: "F1 Hybrid",
        cropName: "BitterGourd",
        benefits: [
          "Higher yield per acre.",
          "Better tolerance to common diseases.",
          "Higher demand in market → better price.",
          "Faster growth and early harvest.",
          "Performs well in various climates.",
        ],
        Parameters: [
          { label: "First Harvest", value: "55-60 Days" },
          { label: "Seed Quantity per acre", value: "2.5-4 kg" },
          { label: "Sowing distance between plants ", value: "15-20 cm" },
        ],
        ObservableTraits: [
          { label: "Fruit Color", value: " Shining Green" },
          { label: "Fruit Length", value: "25-30cm" },
          { label: "Fruit Weight", value: "110-125gm" },
        ]
      },
      {
        varietyId: "v3-4",
        name: "White King",
        type: "F1 Hybrid",
        cropName: "Bitter Gourd",
        benefits: [
          "Higher yield per acre.",
          "Better tolerance to common diseases.",
          "Higher demand in market → better price.",
          "Faster growth and early harvest.",
          "Performs well in various climates."
        ],
        Parameters: [
          { label: "First Harvest", value: "55-60 Days" },
          { label: "Seed Quantity per acre", value: "2.5-4 kg" },
          { label: "Sowing distance between plants ", value: "15-20 cm" },
        ],
        ObservableTraits: [
          { label: "Fruit Color", value: " Light Green Color" },
          { label: "Fruit Length", value: "15-20cm" },
          { label: "Fruit Weight", value: "130-150 gm" },
        ]
      }
    ]
  },
  {
    id: 4,
    name: "Bottle Gourd",
    varieties: "4 Varieties",
    image: "/Crops/Bottle Gourd/Jeetu/Jeetu(1).png",
    varietiesList: [
      {
        varietyId: "v4-1",
        name: "Jeetu",
        type: "F1 Hybrid",
        cropName: "Bottle Gourd",

        benefits: [
          "Higher yield per acre.",
          "Better tolerance to common diseases.",
          "Higher demand in market → better price.",
          "Faster growth and early harvest.",
          "Performs well in various climates."
        ],
        Parameters: [
          { label: "First Harvest", value: "55-60 Days" },
          { label: "Seed Quantity per acre", value: "1-2 kg" },
          { label: "Sowing distance between plants ", value: "40-60 cm" },
        ],
        ObservableTraits: [
          { label: "Fruit Color", value: " Shining Green Color" },
          { label: "Fruit Length", value: "40-45cm" },
          { label: "Fruit Weight", value: "600-700 gm" },
          { label: "Fruit Shape", value: "Cylindrical Long Shape" },
        ]
      },
      {
        varietyId: "v4-2",
        name: "Jeven",
        type: "F1 Hybrid",
        cropName: "Bottle Gourd",
        benefits: [
          "Higher yield per acre.",
          "Better tolerance to common diseases.",
          "Higher demand in market → better price.",
          "Faster growth and early harvest.",
          "Performs well in various climates."
        ],
        Parameters: [
          { label: "First Harvest", value: "55-60 Days" },
          { label: "Seed Quantity per acre", value: "1-2 kg" },
          { label: "Sowing distance between plants ", value: "40-60 cm" },
        ],
        ObservableTraits: [
          { label: "Fruit Color", value: "Green Color" },
          { label: "Fruit Weight", value: "1100-1300 gm" },
          { label: "Fruit Shape", value: "Oval round Shape" },
        ]
      },
      {
        varietyId: "v4-3",
        name: "Jugnu",
        type: "F1 Hybrid",
        cropName: "Bottle Gourd",
        benefits: [
          "Higher yield per acre.",
          "Better tolerance to common diseases.",
          "Higher demand in market → better price.",
          "Faster growth and early harvest.",
          "Performs well in various climates."
        ],
        Parameters: [
          { label: "First Harvest", value: "50-55 Days" },
          { label: "Seed Quantity per acre", value: "1-2 kg" },
          { label: "Sowing distance between plants ", value: "40-60 cm" },
        ],
        ObservableTraits: [
          { label: "Fruit Color", value: "Light Green Color" },
          { label: "Fruit Weight", value: "1100-1300 gm" },
          { label: "Fruit Shape", value: "Oval round with slight neck Shape" },
        ]
      },
      {
        varietyId: "v4-4",
        name: "Jyoti",
        type: "F1 Hybrid",
        cropName: "Bottle Gourd",
        benefits: [
          "Higher yield per acre.",
          "Better tolerance to common diseases.",
          "Higher demand in market → better price.",
          "Faster growth and early harvest.",
          "Performs well in various climates."
        ],
        Parameters: [
          { label: "First Harvest", value: "50-55 Days" },
          { label: "Seed Quantity per acre", value: "1-2 kg" },
          { label: "Sowing distance between plants ", value: "40-60 cm" },
        ],
        ObservableTraits: [
          { label: "Fruit Color", value: "Light Green Color" },
          { label: "Fruit Weight", value: "600-700 gm" },
          { label: "Fruit Shape", value: "Cylindrical Long Shape" },
          { label: "Fruit Length", value: "45-50cm" },
        ]
      }
    ]
  },
  {
    id: 5,
    name: "Cauliflower",
    varieties: "6 Varieties",
    image: "/mustard_crop.png",
    varietiesList: [
      {
        varietyId: "v5-1",
        name: "Aghani",
        type: "O.P",
        cropName: "Cauliflower",
        benefits: [
          "High yield production.",
          "Better tolerance to common diseases.",
          "Higher demand in market → better price.",
          "Faster growth and early harvest."
        ],
        Parameters: [
          { label: "Maturity", value: "60-70 Days after Transplanting" },
          { label: "Group", value: "Mid" },
          { label: "Seed quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Dome" },
          { label: "Curd Weight", value: "700-800 gm" },
          { label: "Curd Color", value: "White" },
        ]
      },
      {
        varietyId: "v5-2",
        name: "Alisha",
        type: "Super Selection",
        cropName: "Cauliflower",
        benefits: [
          "High yield production.",
          "Better tolerance to common diseases.",
          "Higher demand in market → better price.",
          "Faster growth and early harvest."
        ],
        Parameters: [
          { label: "Maturity", value: "65-75 Days after Transplanting" },
          { label: "Group", value: "Mid" },
          { label: "Seed quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Dome" },
          { label: "Curd Weight", value: "1100-1200 gm" },
          { label: "Curd Color", value: "White" },
        ]
      },
      {
        varietyId: "v5-3",
        name: "Early Kunwari",
        type: "O.P",
        cropName: "Cauliflower",
        benefits: [
          "High yield production.",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent head size and weight.",
          "Excellent Performance."
        ],
        Parameters: [
          { label: "Maturity", value: "55-60 Days after Transplanting" },
          { label: "Group", value: "Early" },
          { label: "Seed quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Fairly Dome" },
          { label: "Curd Weight", value: "400-500 gm" },
          { label: "Curd Color", value: "White" },
        ]
      },
      {
        varietyId: "v5-4",
        name: "GH-Moti",
        type: "O.P",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
        ],
        Parameters: [
          { label: "Maturity", value: "60-70 Days after Transplanting" },
          { label: "Group", value: "Early" },
          { label: "Seed Quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Compact Semi Dome" },
          { label: "Curd Weight", value: "700-800 gm" },
          { label: "Curd Color", value: "Creamish White" },
        ]
      },
      {
        varietyId: "v5-5",
        name: "GH-Special",
        type: "Super Selection",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
        ],
        Parameters: [
          { label: "Maturity", value: "65-70 Days after Transplanting" },
          { label: "Group", value: "Mid" },
          { label: "Seed Quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Semi Dome" },
          { label: "Curd Weight", value: "100-1200 gm" },
          { label: "Curd Color", value: "White" },
        ]
      },
      {
        varietyId: "v5-6",
        name: "GND-Super Selection (IMP.)",
        type: "Super Selection",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
        ],
        Parameters: [
          { label: "Maturity", value: "60-70 Days after Transplanting" },
          { label: "Group", value: "Early" },
          { label: "Seed Quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Semi Dome" },
          { label: "Curd Weight", value: "600-700 gm" },
          { label: "Curd Color", value: "White" },
        ]
      },
      {
        varietyId: "v5-7",
        name: "Kartiki",
        type: "O.P",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
        ],
        Parameters: [
          { label: "Maturity", value: "60-75 Days after Transplanting" },
          { label: "Group", value: "Mid" },
          { label: "Seed Quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Dome" },
          { label: "Curd Weight", value: "800-900 gm" },
          { label: "Curd Color", value: "Pure White" },
        ]
      },
      {
        varietyId: "v5-8",
        name: "Kiran",
        type: "Super Selection",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
        ],
        Parameters: [
          { label: "Maturity", value: "60-70 Days after Transplanting" },
          { label: "Group", value: "Early" },
          { label: "Seed Quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Compact Semi Dome" },
          { label: "Curd Weight", value: "600-700 gm" },
          { label: "Curd Color", value: "Creamish White" },
        ]
      },
      {
        varietyId: "v5-9",
        name: "Kirti",
        type: "Super Selection",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
        ],
        Parameters: [
          { label: "Maturity", value: "60-65 Days after Transplanting" },
          { label: "Group", value: "Mid" },
          { label: "Seed Quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Compact Semi Dome" },
          { label: "Curd Weight", value: "800-900 gm" },
          { label: "Curd Color", value: "Very White" },
        ]
      },
      {
        varietyId: "v5-10",
        name: "KT-60",
        type: "F1 Hybrid",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
        ],
        Parameters: [
          { label: "Maturity", value: "60-65 Days after Transplanting" },
          { label: "Group", value: "Mid" },
          { label: "Seed Quantity Per Acre", value: "250-300 gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Dome" },
          { label: "Curd Weight", value: "1000-1200 gm" },
          { label: "Curd Color", value: "Very White" },
        ]
      },
      {
        varietyId: "v5-11",
        name: "Poosi",
        type: "O.P",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
        ],
        Parameters: [
          { label: "Maturity", value: "75-80 Days after Transplanting" },
          { label: "Group", value: "Late" },
          { label: "Seed Quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Dome" },
          { label: "Curd Weight", value: "800-900 gm" },
          { label: "Curd Color", value: "White" },
        ]
      },
      {
        varietyId: "v5-12",
        name: "Priya",
        type: "Super Selection ",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
        ],
        Parameters: [
          { label: "Maturity", value: "70-80 Days after Transplanting" },
          { label: "Group", value: "Late" },
          { label: "Seed Quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Dome" },
          { label: "Curd Weight", value: "1000-1500 gm" },
          { label: "Curd Color", value: "Very White" },
        ]
      },
      {
        varietyId: "v5-13",
        name: "Sabita",
        type: "Super Selection ",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
        ],
        Parameters: [
          { label: "Maturity", value: "70-80 Days after Transplanting" },
          { label: "Group", value: "Late" },
          { label: "Seed Quantity Per Acre", value: "350-400gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Dome" },
          { label: "Curd Weight", value: "1500-2000 gm" },
          { label: "Curd Color", value: "Very White" },
        ]
      },
      {
        varietyId: "v5-14",
        name: "Summer Deep",
        type: "F1 Hybrid ",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
          "Premium Quality Seeds.",
        ],
        Parameters: [
          { label: "Maturity", value: "60-70 Days after Transplanting" },
          { label: "Group", value: "Early" },
          { label: "Seed Quantity Per Acre", value: "250-300 gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Semi Dome" },
          { label: "Curd Weight", value: "800-900 gm" },
          { label: "Curd Color", value: "Very White" },
          { label: "Stem", value: "Small" },
        ]
      },
      {
        varietyId: "v5-15",
        name: "Summer Jeet",
        type: "F1 Hybrid ",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Better tolerance to common diseases.",
          "High market demand crop.",
          "Excellent Performance.",
          "Premium Quality Seeds.",
        ],
        Parameters: [
          { label: "Maturity", value: "60-70 Days after Transplanting" },
          { label: "Group", value: "Early" },
          { label: "Seed Quantity Per Acre", value: "250-350 gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Semi Dome" },
          { label: "Curd Weight", value: "700-900 gm" },
          { label: "Curd Color", value: "Very White" },
          { label: "Stem", value: "Long" },
        ]
      },
      {
        varietyId: "v5-16",
        name: "Summer Star HD 303",
        type: "F1 Hybrid ",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Good shelf life after harvest",
          "High market demand crop.",
          "Excellent Performance.",
          "Premium Quality Seeds.",
        ],
        Parameters: [
          { label: "Maturity", value: "60-70 Days after Transplanting" },
          { label: "Group", value: "Early" },
          { label: "Seed Quantity Per Acre", value: "250-350 gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Semi Dome" },
          { label: "Curd Weight", value: "900-1200 gm" },
          { label: "Curd Color", value: "Attractive White" },

        ]
      },
      {
        varietyId: "v5-17",
        name: "Super Queen",
        type: "F1 Hybrid ",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Good shelf life after harvest",
          "High market demand crop.",
          "Excellent Performance.",
          "Premium Quality Seeds.",
        ],
        Parameters: [
          { label: "Maturity", value: "80-85 Days after Transplanting" },
          { label: "Group", value: "Late" },
          { label: "Seed Quantity Per Acre", value: "250-350 gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Dome" },
          { label: "Curd Weight", value: "1500-2000 gm" },
          { label: "Curd Color", value: "Pure White" },

        ]
      },
      {
        varietyId: "v5-18",
        name: "Vanita",
        type: "F1 Hybrid ",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Attractive Curd with green foliage",
          "High market demand crop.",
          "Excellent Performance.",
          "Premium Quality Seeds.",
        ],
        Parameters: [
          { label: "Maturity", value: "70-75 Days after Transplanting" },
          { label: "Group", value: "Mid" },
          { label: "Seed Quantity Per Acre", value: "250-350 gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Semi Dome" },
          { label: "Curd Weight", value: "900-1000 gm" },
          { label: "Curd Color", value: "White" },

        ]
      },
      {
        varietyId: "v5-19",
        name: "White-75",
        type: "F1 Hybrid ",
        cropName: "Cauliflower",
        benefits: [
          "High yield production",
          "Good Shelf Life after Harvest",
          "High market demand crop.",
          "Excellent Performance.",
          "Premium Quality Seeds.",
        ],
        Parameters: [
          { label: "Maturity", value: "70-75 Days after Transplanting" },
          { label: "Group", value: "Late" },
          { label: "Seed Quantity Per Acre", value: "250-350 gm per acre" },
          { label: "Sowing Distance ", value: "25-30 cm" }
        ],
        ObservableTraits: [
          { label: "Curd Shape", value: "Dome" },
          { label: "Curd Weight", value: "1200-1500 gm" },
          { label: "Curd Color", value: "White" },

        ]
      },



    ]
  },
  {
    id: 6,
    name: "GND Crunchy Cabbage",
    varieties: "3 Varieties",
    image: "/cabbage_crop.png",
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
    image: "/onion_crop.png",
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
    image: "/capsicum_crop.png",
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

// Mock database merge: Combine static data with any newly added products from Admin Dashboard.
// In a real app, this would be an API call to a backend database.
let customProducts = [];
try {
  if (typeof window !== 'undefined') {
    customProducts = JSON.parse(localStorage.getItem('admin_added_products')) || [];
  }
} catch (e) {
  console.error("Could not load custom products", e);
}

export const productsData = [...staticProductsData, ...customProducts];
