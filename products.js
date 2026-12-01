// Product list: each item uses a real product photo.

// Every product needs a real photo URL.
// category: "sports", "gym" or "tools" (selects the product section)
// oldPrice is the original price, used to show the discount
const products = [
    { name: "Cricket Kit", desc: "Includes a cricket bat, batting gloves and basic practice gear.", price: 2999, oldPrice: 3999, rating: 4.5, reviews: 128, category: "sports", photo: "https://images.unsplash.com/photo-1523275147196-8c1f5e82a3a3?auto=format&fit=crop&w=600&h=450&q=70", color: "#fde7c8" },
    { name: "Football", desc: "Durable football for training and outdoor matches.", price: 799, oldPrice: 999, rating: 4.3, reviews: 214, category: "sports", photo: "https://images.unsplash.com/photo-1519516806580-c11fe89bd47f?auto=format&fit=crop&w=600&h=450&q=70", color: "#dff3e3" },
    { name: "Badminton Racket Set", desc: "Two lightweight rackets with shuttlecocks for recreational play.", price: 1299, oldPrice: 1699, rating: 4.4, reviews: 176, category: "sports", photo: "https://images.unsplash.com/photo-1785449742068-6b329a8874cd?auto=format&fit=crop&w=600&h=450&q=70", color: "#e0ecfb" },
    { name: "Basketball", desc: "Grip-friendly basketball for indoor and outdoor practice.", price: 899, oldPrice: 1199, rating: 4.2, reviews: 97, category: "sports", photo: "https://images.unsplash.com/photo-1567113379515-6e85e7168eb1?auto=format&fit=crop&w=600&h=450&q=70", color: "#fde0cf" },
    { name: "Table Tennis Set", desc: "Two table tennis bats and practice balls.", price: 699, oldPrice: 899, rating: 4.1, reviews: 83, category: "sports", photo: "https://images.unsplash.com/photo-1708268418738-4863baa9cf72?auto=format&fit=crop&w=600&h=450&q=70", color: "#f9dede" },
    { name: "Skipping Rope", desc: "Simple cardio equipment for warm-ups and sports conditioning.", price: 249, oldPrice: 399, rating: 4.0, reviews: 305, category: "sports", photo: "https://images.unsplash.com/photo-1514994667787-b48ca37155f0?auto=format&fit=crop&w=600&h=450&q=70", color: "#fff3c4" },

    { name: "Adjustable Dumbbell Set", desc: "For strength training and a variety of upper-body exercises.", price: 2499, oldPrice: 3299, rating: 4.6, reviews: 241, category: "gym", photo: "https://images.unsplash.com/photo-1562771242-a02d9090c90c?auto=format&fit=crop&w=600&h=450&q=70", color: "#e3e3f5" },
    { name: "Yoga Mat", desc: "Comfortable mat for yoga, stretching and floor exercises.", price: 599, oldPrice: 899, rating: 4.4, reviews: 389, category: "gym", photo: "https://images.unsplash.com/photo-1646239646963-b0b9be56d6b5?auto=format&fit=crop&w=600&h=450&q=70", color: "#ece3f5" },
    { name: "Resistance Bands Set", desc: "Different resistance levels for strength and mobility workouts.", price: 499, oldPrice: 799, rating: 4.3, reviews: 152, category: "gym", photo: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=600&h=450&q=70", color: "#fbe3ef" },
    { name: "Push-Up Bars", desc: "Supports push-up exercises and helps provide a raised grip.", price: 399, oldPrice: 599, rating: 4.2, reviews: 74, category: "gym", photo: "https://www.viomar.co/cdn/shop/files/push-upbars2_3b9f6172-e17e-4743-842a-833fb17181bf.jpg?v=1763145479", color: "#dcf1f5" },
    { name: "Exercise Bench", desc: "Workout bench for supported strength-training exercises.", price: 3499, oldPrice: 4499, rating: 4.5, reviews: 66, category: "gym", photo: "https://images.unsplash.com/photo-1623874514711-0f321325f318?auto=format&fit=crop&w=600&h=450&q=70", color: "#ece5dc" },
    { name: "Foam Roller", desc: "Useful for self-massage and post-workout muscle relaxation.", price: 699, oldPrice: 999, rating: 4.4, reviews: 118, category: "gym", photo: "https://images.unsplash.com/photo-1591741535585-9c4f52b3f13f?auto=format&fit=crop&w=600&h=450&q=70", color: "#dcebf7" },

    { name: "Digital Weighing Scale", desc: "Check and record your body weight at home.", price: 899, oldPrice: 1299, rating: 4.1, reviews: 203, category: "tools", photo: "https://cdn.moglix.com/p/u8ZYKbyzmAoo7-xxlarge.jpg", color: "#e8ecef" },
    { name: "Fitness Resistance Tube", desc: "Portable exercise tool for warm-ups and resistance workouts.", price: 349, oldPrice: 549, rating: 4.0, reviews: 91, category: "tools", photo: "https://cdn.shopify.com/s/files/1/0574/1215/7598/products/Shopify-RBS-3000-1R2A8503.jpg?v=1635876010", color: "#fde2e2" },
    { name: "Sports Water Bottle", desc: "Reusable bottle to help you stay hydrated during exercise.", price: 299, oldPrice: 449, rating: 4.3, reviews: 267, category: "tools", photo: "https://images.unsplash.com/photo-1625834317364-b32c140fd360?auto=format&fit=crop&w=600&h=450&q=70", color: "#d9f0fb" },
    { name: "Fitness Gloves", desc: "Workout gloves designed for grip and hand comfort.", price: 399, oldPrice: 599, rating: 4.2, reviews: 134, category: "tools", photo: "https://boxe-store.com/9324-large_default/gants-de-musculation-demi-doigts-rouge-rdx-w1.jpg", fallbackPhoto: "https://www.atercel.com/cdn/shop/files/atercel-cwg02-workout-gloves-black-191.webp?v=1764280695", color: "#f0e4f7" },
    { name: "Jump Training Cones", desc: "Training cones for agility drills and footwork practice.", price: 499, oldPrice: 699, rating: 4.1, reviews: 58, category: "tools", photo: "https://iol-prod.appspot.com/image/5c56e3bbe7fb5dd48d1c80579fcc6f50877d0a84%3Dw700", color: "#fff0c2" }
];


