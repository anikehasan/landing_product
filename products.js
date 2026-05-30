const products = [
    {
        id: 1,
        name: "AURORA SERUM",
        shortDescription: "Anti-aging serum for youthful glow.",
        fullDescription: "Experience the rejuvenating power of our Aurora Serum. Formulated with potent antioxidants and hyaluronic acid, it deeply hydrates, reduces fine lines, and restores your skin's natural radiance. Perfect for daily use to achieve a youthful, luminous complexion.",
        benefits: [
            "Reduces appearance of fine lines and wrinkles",
            "Deeply hydrates and plumps skin",
            "Enhances natural skin radiance",
            "Protects against environmental stressors",
            "Suitable for all skin types"
        ],
        price: 45.99,
        image: "product1.jpg" // Placeholder image path
    },
    {
        id: 2,
        name: "RADIANT DAY CREAM",
        shortDescription: "Elevates skin tone and moisture.",
        fullDescription: "Start your day with the Radiant Day Cream. This lightweight, non-greasy formula provides essential moisture and a protective barrier against daily pollutants. Infused with brightening agents, it evens out skin tone and leaves a soft, dewy finish.",
        benefits: [
            "Provides all-day hydration",
            "Brightens and evens skin tone",
            "Protects from environmental damage",
            "Lightweight and non-greasy formula",
            "Creates a smooth base for makeup"
        ],
        price: 38.50,
        image: "product2.jpg"
    },
    {
        id: 3,
        name: "ETERNAL HOOPS",
        shortDescription: "Exquisite gold-plated earrings.",
        fullDescription: "Adorn yourself with the timeless elegance of our Eternal Hoops. These stunning gold-plated earrings are designed for comfort and durability, making them perfect for any occasion, from casual outings to sophisticated evenings.",
        benefits: [
            "Luxurious 18K gold plating",
            "Lightweight and comfortable for all-day wear",
            "Hypoallergenic materials",
            "Versatile design for any occasion",
            "Durable and tarnish-resistant finish"
        ],
        price: 129.99,
        image: "product3.jpg"
    },
    {
        id: 4,
        name: "REJUVENATING EYE GEL",
        shortDescription: "Reduces puffiness and dark circles.",
        fullDescription: "Awaken your eyes with our Rejuvenating Eye Gel. Specifically formulated to target delicate under-eye skin, it helps diminish puffiness, reduce the appearance of dark circles, and smooth fine lines for a refreshed, youthful look.",
        benefits: [
            "Reduces under-eye puffiness",
            "Minimizes dark circles",
            "Smooths fine lines around the eyes",
            "Cooling and refreshing sensation",
            "Fast-absorbing formula"
        ],
        price: 32.00,
        image: "product4.jpg"
    },
    {
        id: 5,
        name: "LUXURY BODY LOTION",
        shortDescription: "Deeply moisturizing and fragrant.",
        fullDescription: "Indulge your skin with our Luxury Body Lotion. Enriched with shea butter and essential oils, this rich lotion provides intense hydration, leaving your skin feeling soft, smooth, and delicately fragranced throughout the day.",
        benefits: [
            "Intense, long-lasting hydration",
            "Nourishes and softens skin",
            "Luxurious, subtle fragrance",
            "Non-greasy, fast-absorbing",
            "Improves skin elasticity"
        ],
        price: 28.00,
        image: "product5.jpg"
    },
    {
        id: 6,
        name: "GOLDEN GLOW HIGHLIGHTER",
        shortDescription: "Adds a radiant shimmer to skin.",
        fullDescription: "Achieve a luminous complexion with our Golden Glow Highlighter. This finely milled powder catches the light beautifully, giving your skin a healthy, sun-kissed radiance. Perfect for accentuating your best features.",
        benefits: [
            "Creates a natural, luminous glow",
            "Long-lasting shimmer",
            "Finely milled, blendable formula",
            "Enhances facial features",
            "Suitable for all skin tones"
        ],
        price: 24.50,
        image: "product6.jpg"
    },
    {
        id: 7,
        name: "PURIFYING FACE MASK",
        shortDescription: "Detoxifies and clarifies pores.",
        fullDescription: "Deep cleanse your skin with our Purifying Face Mask. Infused with activated charcoal and bentonite clay, it draws out impurities, minimizes pores, and leaves your skin feeling exceptionally clean and refreshed.",
        benefits: [
            "Deeply cleanses and detoxifies pores",
            "Minimizes pore appearance",
            "Absorbs excess oil and impurities",
            "Leaves skin feeling fresh and smooth",
            "Restores skin's natural balance"
        ],
        price: 29.99,
        image: "product7.jpg"
    },
    {
        id: 8,
        name: "VELVET LIPSTICK",
        shortDescription: "Rich, long-lasting color.",
        fullDescription: "Define your lips with our Velvet Lipstick. Its creamy, highly pigmented formula glides on smoothly, providing intense, long-lasting color with a luxurious matte finish. Available in a range of captivating shades.",
        benefits: [
            "Rich, highly pigmented color",
            "Smooth, velvety matte finish",
            "Long-lasting wear",
            "Comfortable and non-drying",
            "Nourishes lips with Vitamin E"
        ],
        price: 21.00,
        image: "product8.jpg"
    },
    {
        id: 9,
        name: "AROMATIC DIFFUSER",
        shortDescription: "Transforms your space with calming scents.",
        fullDescription: "Elevate your home's ambiance with our Aromatic Diffuser. Utilizing ultrasonic technology, it disperses a fine mist of essential oils, filling your space with soothing and invigorating aromas for ultimate relaxation.",
        benefits: [
            "Creates a calming and inviting atmosphere",
            "Improves air quality with essential oils",
            "Quiet ultrasonic operation",
            "Automatic shut-off for safety",
            "Stylish design complements any decor"
        ],
        price: 55.00,
        image: "product9.jpg"
    },
    {
        id: 10,
        name: "PREMIUM SILK PILLOWCASE",
        shortDescription: "Gentle on skin and hair.",
        fullDescription: "Experience the ultimate beauty sleep with our Premium Silk Pillowcase. Crafted from 100% pure mulberry silk, it minimizes friction on skin and hair, reducing wrinkles and preventing hair breakage for a truly luxurious sleep.",
        benefits: [
            "Reduces sleep lines and wrinkles",
            "Minimizes hair frizz and breakage",
            "Hypoallergenic and breathable",
            "Luxuriously soft and smooth",
            "Promotes healthier skin and hair"
        ],
        price: 65.00,
        image: "product10.jpg"
    }
];