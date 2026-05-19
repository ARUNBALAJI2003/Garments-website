export const collections = [
  {
    name: "Women",
    tagline: "Timeless couture for your most sacred day",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",
    links: ["Bridal Lehengas", "Bridal Sarees", "Reception Gowns", "Mehendi Outfits", "Sangeet Wear", "Engagement Wear"]
  },
  {
    name: "Men",
    tagline: "Regal sherwanis for the king of the day",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85",
    links: ["Sherwanis", "Bandhgalas", "Indo-Western", "Jodhpuri Suits", "Achkan", "Accessories"]
  },
  {
    name: "Kids",
    tagline: "Little royals dressed in heritage splendour",
    image: "/images/kids-navbar.png",
    links: ["Girls Lehengas", "Boys Sherwanis", "Festive Sets", "Ethnic Frocks", "Kurta Pyjama", "Accessories"]
  },
  {
    name: "Festive",
    tagline: "Celebrate every occasion in heritage style",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=85",
    links: ["Anarkali Suits", "Salwar Kameez", "Palazzo Sets", "Kurtas", "Shawls", "Dupattas"]
  }
];

export const filters = {
  categories: ["All", "Women", "Men", "Festive", "Kids"],
  occasions: ["All", "Wedding", "Reception", "Sangeet", "Mehendi", "Festive"],
  types: ["All", "Lehenga", "Saree", "Anarkali", "Sherwani", "Suit", "Gown", "Kurti"]
};

export const products = [
  {
    id: 1,
    name: "Maharani Crimson Lehenga",
    category: "Women",
    type: "Lehenga",
    occasion: "Wedding",
    badge: "Bestseller",
    price: 125000,
    originalPrice: 160000,
    rating: 4.9,
    reviews: 312,
    stock: 5,
    colors: ["Crimson", "Maroon", "Wine"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    color: "Crimson",
    description: "Hand-embroidered with over 10,000 Swarovski crystals and zardozi work by our master karigars in Banaras. A timeless heirloom piece.",
    image: "/images/maharani-crimson-lehenga.png",
    images: [
      "/images/maharani-crimson-lehenga.png",
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80",
      "https://images.unsplash.com/photo-1610030181087-540017dc9d61?w=800&q=80"
    ]
  },
  {
    id: 2,
    name: "Royal Ivory Banarasi Saree",
    category: "Women",
    type: "Saree",
    occasion: "Wedding",
    badge: "Exclusive",
    price: 85000,
    originalPrice: 95000,
    rating: 4.8,
    reviews: 198,
    stock: 12,
    colors: ["Ivory", "Champagne", "Gold"],
    sizes: ["Free Size"],
    color: "Ivory",
    description: "Pure Katan silk with real gold zari weaving. Each saree takes three master weavers 45 days to complete on the handloom.",
    image: "/images/royal-ivory-banarasi-saree.png",
    images: [
      "/images/royal-ivory-banarasi-saree.png",
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80"
    ]
  },
  {
    id: 3,
    name: "Nawabi Gold Sherwani",
    category: "Men",
    type: "Sherwani",
    occasion: "Wedding",
    badge: "Runway",
    price: 95000,
    originalPrice: 115000,
    rating: 4.9,
    reviews: 87,
    stock: 3,
    colors: ["Gold", "Ivory", "Champagne"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: "Gold",
    description: "An opulent sherwani featuring real gold thread embroidery and hand-set stones. Inspired by royal Mughal miniatures.",
    image: "/images/nawabi-gold-sherwani.png",
    images: [
      "/images/nawabi-gold-sherwani.png",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80"
    ]
  },
  {
    id: 4,
    name: "Rose Chandbali Lehenga",
    category: "Women",
    type: "Lehenga",
    occasion: "Reception",
    badge: "Limited",
    price: 98000,
    originalPrice: 115000,
    rating: 4.8,
    reviews: 54,
    stock: 3,
    colors: ["Rose", "Pink", "Peach"],
    sizes: ["XS", "S", "M", "L", "XL"],
    color: "Rose",
    description: "Inspired by Mughal floral motifs, this lehenga features intricate resham and gota-patti embroidery across blush rose silk.",
    image: "/images/rose-chandbali-lehenga.png",
    images: [
      "/images/rose-chandbali-lehenga.png",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80"
    ]
  },
  {
    id: 5,
    name: "Emerald Heritage Anarkali",
    category: "Women",
    type: "Anarkali",
    occasion: "Festive",
    badge: "New",
    price: 52000,
    originalPrice: 62000,
    rating: 4.7,
    reviews: 41,
    stock: 18,
    colors: ["Emerald", "Maroon", "Navy"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    color: "Emerald",
    description: "Floor-length anarkali in deep emerald silk with hand-block-printed dupatta and mirror embellishments at the hem.",
    image: "/images/emerald-heritage-anarkali.png",
    images: [
      "/images/emerald-heritage-anarkali.png",
      "https://images.unsplash.com/photo-1596435779494-93e6d1c91d57?w=800&q=80"
    ]
  },
  {
    id: 6,
    name: "Bandhgala Heritage Suit",
    category: "Men",
    type: "Suit",
    occasion: "Reception",
    badge: "Bestseller",
    price: 72000,
    originalPrice: 85000,
    rating: 4.8,
    reviews: 73,
    stock: 8,
    colors: ["Navy", "Black", "Maroon"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: "Navy",
    description: "A refined Bandhgala in fine wool-silk blend with hand-stitched lapels and custom brass buttons.",
    image: "/images/bandhgala-heritage-suit.png",
    images: [
      "/images/bandhgala-heritage-suit.png",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80"
    ]
  },
  {
    id: 7,
    name: "Mehendi Lime Sharara Set",
    category: "Women",
    type: "Kurti",
    occasion: "Mehendi",
    badge: "New",
    price: 38000,
    originalPrice: 45000,
    rating: 4.6,
    reviews: 29,
    stock: 22,
    colors: ["Mint", "Yellow", "Peach"],
    sizes: ["XS", "S", "M", "L", "XL"],
    color: "Mint",
    description: "Vibrant hand-block-printed sharara set in lime green cotton silk — crafted for the Mehendi ceremony.",
    image: "https://images.unsplash.com/photo-1622122201714-77da0ca8e5d2?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1622122201714-77da0ca8e5d2?w=800&q=80"
    ]
  },
  {
    id: 8,
    name: "Lavender Silk Reception Gown",
    category: "Women",
    type: "Gown",
    occasion: "Reception",
    badge: "Exclusive",
    price: 115000,
    originalPrice: 130000,
    rating: 4.9,
    reviews: 61,
    stock: 4,
    colors: ["Lavender", "Rose", "Ivory"],
    sizes: ["XS", "S", "M", "L", "XL"],
    color: "Lavender",
    description: "A contemporary Indo-western gown in pure mulberry silk with hand-embroidered floral trails.",
    image: "/images/lavender-silk-gown.png",
    images: [
      "/images/lavender-silk-gown.png",
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80"
    ]
  },
  {
    id: 9,
    name: "Little Prince Sherwani Set",
    category: "Kids",
    type: "Sherwani",
    occasion: "Wedding",
    badge: "New",
    price: 18000,
    originalPrice: 22000,
    rating: 4.7,
    reviews: 33,
    stock: 15,
    colors: ["Gold", "Ivory", "Maroon"],
    sizes: ["2Y", "4Y", "6Y", "8Y", "10Y", "12Y"],
    color: "Gold",
    description: "An adorable sherwani set for the little prince, crafted in pure silk with zari embroidery and matching churidar.",
    image: "/images/little-prince-sherwani.png",
    images: [
      "/images/little-prince-sherwani.png"
    ]
  },
  {
    id: 10,
    name: "Princess Lehenga Set",
    category: "Kids",
    type: "Lehenga",
    occasion: "Festive",
    badge: "Bestseller",
    price: 15000,
    originalPrice: 19000,
    rating: 4.8,
    reviews: 47,
    stock: 20,
    colors: ["Pink", "Rose", "Lavender"],
    sizes: ["2Y", "4Y", "6Y", "8Y", "10Y", "12Y"],
    color: "Pink",
    description: "Enchanting lehenga set for girls in soft georgette with foil-print work and a net dupatta.",
    image: "/images/kids-girl-festive.png",
    images: [
      "/images/kids-girl-festive.png"
    ]
  },
  {
    id: 11,
    name: "Crimson Banarasi Silk Saree",
    category: "Women",
    type: "Saree",
    occasion: "Wedding",
    badge: "Bestseller",
    price: 72000,
    originalPrice: 88000,
    rating: 4.9,
    reviews: 156,
    stock: 7,
    colors: ["Crimson", "Maroon", "Wine"],
    sizes: ["Free Size"],
    color: "Crimson",
    description: "Rich Banarasi silk saree with intricate zari border and hand-woven peacock motifs. A treasured heirloom from the looms of Varanasi.",
    image: "/images/crimson-banarasi-saree.png",
    images: [
      "/images/crimson-banarasi-saree.png",
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80"
    ]
  },
  {
    id: 12,
    name: "Teal Kanjivaram Silk Saree",
    category: "Women",
    type: "Saree",
    occasion: "Festive",
    badge: "New",
    price: 55000,
    originalPrice: 65000,
    rating: 4.7,
    reviews: 89,
    stock: 11,
    colors: ["Sky", "Gold", "Ivory"],
    sizes: ["Free Size"],
    color: "Sky",
    description: "Handwoven Kanjivaram silk in deep teal with contrasting gold zari border — a South Indian classic reimagined for modern celebrations.",
    image: "/images/teal-kanjivaram-saree.png",
    images: [
      "/images/teal-kanjivaram-saree.png",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80"
    ]
  }
];

export const testimonials = [
  {
    name: "Priya Sharma",
    role: "Bride",
    location: "Mumbai",
    quote: "My Maharani Crimson Lehenga was everything I dreamed of. The embroidery was breathtaking and I felt like royalty on my wedding day.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
  },
  {
    name: "Arjun Mehta",
    role: "Groom",
    location: "Delhi",
    quote: "The sherwani fit like it was made for me — because it was. The atelier team guided me through every detail and the result was perfection.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
  },
  {
    name: "Kavya Nair",
    role: "Mother of the Bride",
    location: "Kochi",
    quote: "I ordered a Banarasi saree and it arrived flawlessly packaged. The silk quality is unmatched and the zari is simply breathtaking.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80"
  },
  {
    name: "Rahul Singhania",
    role: "Groom",
    location: "Bangalore",
    quote: "Rajvansh understood my vision for a contemporary royal look. The bandhgala was impeccably tailored and I received compliments all evening.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80"
  }
];

export const reviews = [
  {
    id: 1,
    author: "Meera Patel",
    rating: 5,
    date: "March 2026",
    title: "An heirloom I will treasure forever",
    body: "I purchased the Maharani Crimson Lehenga for my daughter's wedding and it was simply breathtaking. The embroidery detail is so intricate you can see the care in every single stitch.",
    product: "Maharani Crimson Lehenga",
    verified: true,
    helpful: 42
  },
  {
    id: 2,
    author: "Rohit Kapoor",
    rating: 5,
    date: "February 2026",
    title: "The finest sherwani I have ever worn",
    body: "The Nawabi Gold Sherwani exceeded all expectations. The embroidery shines differently in every light, and the fit was exceptional.",
    product: "Nawabi Gold Sherwani",
    verified: true,
    helpful: 28
  },
  {
    id: 3,
    author: "Ananya Singh",
    rating: 5,
    date: "January 2026",
    title: "I felt like royalty",
    body: "My Banarasi saree arrived wrapped in tissue and ribbon, like a gift from the universe. The zari weaving is gold in every sense of the word.",
    product: "Royal Ivory Banarasi Saree",
    verified: true,
    helpful: 19
  },
  {
    id: 4,
    author: "Vikram Joshi",
    rating: 4,
    date: "December 2025",
    title: "Stunning quality, worth the wait",
    body: "Delivery took three weeks but the Bandhgala arrived perfectly. Packaging was royal and the craftsmanship is visible in every detail.",
    product: "Bandhgala Heritage Suit",
    verified: true,
    helpful: 14
  },
  {
    id: 5,
    author: "Nisha Gupta",
    rating: 5,
    date: "November 2025",
    title: "My Mehendi look was perfect",
    body: "The Mehendi Lime Sharara was vibrant, well-stitched, and got so many compliments.",
    product: "Mehendi Lime Sharara Set",
    verified: false,
    helpful: 9
  },
  {
    id: 6,
    author: "Deepika Rajan",
    rating: 5,
    date: "October 2025",
    title: "Bought for my reception — phenomenal",
    body: "The Lavender Gown was the perfect blend of Indian and western. It moved beautifully on the dance floor and photographed like a dream.",
    product: "Lavender Silk Reception Gown",
    verified: true,
    helpful: 31
  }
];

export const orderHistory = [
  {
    id: "RVS-2026-0042",
    date: "15 Apr 2026",
    items: 2,
    total: 210000,
    status: "In Transit",
    tracking: ["Order Placed", "Atelier Crafting", "Quality Check", "Shipped"]
  },
  {
    id: "RVS-2025-0981",
    date: "20 Dec 2025",
    items: 1,
    total: 85000,
    status: "Delivered",
    tracking: ["Order Placed", "Atelier Crafting", "Quality Check", "Shipped", "Delivered"]
  },
  {
    id: "RVS-2025-0763",
    date: "8 Sep 2025",
    items: 3,
    total: 175000,
    status: "Delivered",
    tracking: ["Order Placed", "Atelier Crafting", "Quality Check", "Shipped", "Delivered"]
  }
];
