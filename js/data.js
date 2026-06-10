const destinationsData = [
    {
        id: 1,
        name: "Kyoto",
        country: "Japan",
        continent: "Asia",
        description: "Famous for its classical Buddhist temples, gardens, imperial palaces, and traditional wooden houses.",
        image: "assets/images/destinations/kyoto.webp",
        attractions: ["Fushimi Inari Shrine", "Kinkaku-ji", "Arashiyama Bamboo Grove"],
        costs: { budget: 60, moderate: 150, luxury: 350 }
    },
    {
        id: 2,
        name: "Paris",
        country: "France",
        continent: "Europe",
        description: "The city of light, famous for the Eiffel Tower, art museums like the Louvre, and elegant boulevards.",
        image: "assets/images/destinations/paris.webp",
        attractions: ["Eiffel Tower", "Louvre Museum", "Notre-Dame"],
        costs: { budget: 80, moderate: 200, luxury: 500 }
    },
    {
        id: 3,
        name: "Cape Town",
        country: "South Africa",
        continent: "Africa",
        description: "A port city on South Africa's southwest coast, beneath the imposing Table Mountain.",
        image: "assets/images/destinations/cape-town.webp",
        attractions: ["Table Mountain", "Cape Point", "Kirstenbosch Botanical Gardens"],
        costs: { budget: 50, moderate: 120, luxury: 300 }
    },
    {
        id: 4,
        name: "New York City",
        country: "USA",
        continent: "North America",
        description: "The Big Apple, known for its skyline, Central Park, and vibrant culture.",
        image: "assets/images/destinations/new-york.webp",
        attractions: ["Statue of Liberty", "Central Park", "Times Square"],
        costs: { budget: 100, moderate: 250, luxury: 600 }
    },
    {
        id: 5,
        name: "Rio de Janeiro",
        country: "Brazil",
        continent: "South America",
        description: "Famous for its Copacabana beach, Christ the Redeemer statue, and Carnival.",
        image: "assets/images/destinations/rio.webp",
        attractions: ["Christ the Redeemer", "Sugarloaf Mountain", "Copacabana Beach"],
        costs: { budget: 40, moderate: 100, luxury: 250 }
    },
    {
        id: 6,
        name: "Sydney",
        country: "Australia",
        continent: "Australia",
        description: "Known for its Sydney Opera House, Harbour Bridge, and beautiful beaches.",
        image: "assets/images/destinations/sydney.webp",
        attractions: ["Sydney Opera House", "Bondi Beach", "Sydney Harbour Bridge"],
        costs: { budget: 80, moderate: 180, luxury: 400 }
    },
    {
        id: 7,
        name: "Rome",
        country: "Italy",
        continent: "Europe",
        description: "Italy's capital, known for nearly 3000 years of globally influential art, architecture, and culture.",
        image: "assets/images/destinations/rome.webp",
        attractions: ["Colosseum", "Trevi Fountain", "Pantheon"],
        costs: { budget: 70, moderate: 180, luxury: 450 }
    },
    {
        id: 8,
        name: "Bangkok",
        country: "Thailand",
        continent: "Asia",
        description: "Known for ornate shrines and vibrant street life.",
        image: "assets/images/destinations/bangkok.webp",
        attractions: ["Grand Palace", "Wat Arun", "Chatuchak Market"],
        costs: { budget: 30, moderate: 80, luxury: 200 }
    },
    {
        id: 9,
        name: "Cairo",
        country: "Egypt",
        continent: "Africa",
        description: "Set on the Nile River, known for the Giza Pyramids complex and Egyptian Museum.",
        image: "assets/images/destinations/cairo.webp",
        attractions: ["Pyramids of Giza", "Egyptian Museum", "Khan el-Khalili"],
        costs: { budget: 30, moderate: 80, luxury: 250 }
    },
    {
        id: 10,
        name: "Banff",
        country: "Canada",
        continent: "North America",
        description: "A resort town known for its mountainous surroundings, hot springs, and stunning glacial lakes.",
        image: "assets/images/destinations/banff.webp",
        attractions: ["Lake Louise", "Banff National Park", "Moraine Lake"],
        costs: { budget: 80, moderate: 200, luxury: 450 }
    },
    {
        id: 11,
        name: "Machu Picchu",
        country: "Peru",
        continent: "South America",
        description: "An Incan citadel set high in the Andes Mountains in Peru.",
        image: "assets/images/destinations/machu-picchu.webp",
        attractions: ["Sun Gate", "Temple of the Sun", "Huayna Picchu"],
        costs: { budget: 50, moderate: 120, luxury: 300 }
    },
    {
        id: 12,
        name: "Queenstown",
        country: "New Zealand",
        continent: "Australia",
        description: "Known for its adventure sports, set against the dramatic Southern Alps.",
        image: "assets/images/destinations/queenstown.webp",
        attractions: ["Milford Sound", "Lake Wakatipu", "Ben Lomond"],
        costs: { budget: 90, moderate: 220, luxury: 500 }
    },
    {
        id: 13,
        name: "Barcelona",
        country: "Spain",
        continent: "Europe",
        description: "The cosmopolitan capital of Spain's Catalonia region, known for its art and architecture.",
        image: "assets/images/destinations/barcelona.webp",
        attractions: ["Sagrada Familia", "Park Güell", "Casa Batlló"],
        costs: { budget: 70, moderate: 160, luxury: 400 }
    },
    {
        id: 14,
        name: "Dubai",
        country: "UAE",
        continent: "Asia",
        description: "Known for luxury shopping, ultramodern architecture and a lively nightlife scene.",
        image: "assets/images/destinations/dubai.webp",
        attractions: ["Burj Khalifa", "Dubai Mall", "Palm Jumeirah"],
        costs: { budget: 80, moderate: 250, luxury: 800 }
    },
    {
        id: 15,
        name: "Marrakech",
        country: "Morocco",
        continent: "Africa",
        description: "A former imperial city in western Morocco, home to mosques, palaces and gardens.",
        image: "assets/images/destinations/marrakech.webp",
        attractions: ["Jemaa el-Fnaa", "Majorelle Garden", "Bahia Palace"],
        costs: { budget: 40, moderate: 100, luxury: 300 }
    },
    {
        id: 16,
        name: "Cancun",
        country: "Mexico",
        continent: "North America",
        description: "Known for its beaches, numerous resorts and nightlife.",
        image: "assets/images/destinations/cancun.webp",
        attractions: ["Chichen Itza", "Isla Mujeres", "Xcaret Park"],
        costs: { budget: 50, moderate: 150, luxury: 400 }
    },
    {
        id: 17,
        name: "Buenos Aires",
        country: "Argentina",
        continent: "South America",
        description: "Argentina's big, cosmopolitan capital city, known for its European atmosphere.",
        image: "assets/images/destinations/buenos-aires.webp",
        attractions: ["Teatro Colón", "La Boca", "Casa Rosada"],
        costs: { budget: 40, moderate: 100, luxury: 250 }
    },
    {
        id: 18,
        name: "Fiji",
        country: "Fiji",
        continent: "Australia",
        description: "An archipelago of more than 300 islands, famous for rugged landscapes and palm-lined beaches.",
        image: "assets/images/destinations/fiji.webp",
        attractions: ["Mamanuca Islands", "Denarau Island", "Coral Coast"],
        costs: { budget: 70, moderate: 200, luxury: 600 }
    },
    {
        id: 19,
        name: "London",
        country: "UK",
        continent: "Europe",
        description: "The capital of England and the United Kingdom, a 21st-century city with history stretching back to Roman times.",
        image: "assets/images/destinations/london.webp",
        attractions: ["Tower of London", "British Museum", "London Eye"],
        costs: { budget: 90, moderate: 200, luxury: 500 }
    },
    {
        id: 20,
        name: "Santorini",
        country: "Greece",
        continent: "Europe",
        description: "One of the Cyclades islands in the Aegean Sea, known for its white-washed buildings and blue domes.",
        image: "assets/images/destinations/santorini.webp",
        attractions: ["Oia", "Akrotiri", "Red Beach"],
        costs: { budget: 80, moderate: 200, luxury: 600 }
    },
    {
        id: 21,
        name: "Antarctic Peninsula",
        country: "Antarctica",
        continent: "Antarctica",
        description: "The northernmost part of Antarctica, known for breathtaking icy landscapes and wildlife.",
        image: "assets/images/destinations/antarctica.webp",
        attractions: ["Lemaire Channel", "Deception Island", "Port Lockroy"],
        costs: { budget: 300, moderate: 600, luxury: 1500 }
    }
];
