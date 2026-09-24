/**
 * Canonical Reference Listing Data
 * Listing: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10"
 * Visual source of truth: Reference Screenshots & Analysis
 */

const mockListing = {
  id: "mirashya-ug10",
  title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10",
  propertyType: "Entire serviced apartment in Candolim, India",
  location: {
    city: "Candolim",
    region: "Goa",
    country: "India",
    addressSummary: "Candolim, Goa, India",
    lat: 15.5174,
    lng: 73.7635,
    neighbourhoodHighlights:
      "Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés, and popular attractions."
  },
  capacity: {
    maxGuests: 3,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    summary: "3 guests · 1 bedroom · 1 bed · 1 bathroom"
  },
  rating: {
    score: 4.95,
    reviewCount: 19,
    isGuestFavourite: true,
    badgeText: "One of the most loved homes on Airbnb, according to guests",
    categories: {
      cleanliness: 5.0,
      accuracy: 5.0,
      checkIn: 5.0,
      communication: 5.0,
      location: 4.8,
      value: 4.8
    },
    distribution: {
      5: 18,
      4: 1,
      3: 0,
      2: 0,
      1: 0
    }
  },
  pricing: {
    currency: "₹",
    currencyCode: "INR",
    basePricePerNight: 5199,
    defaultNights: 5,
    cleaningFee: 1200,
    serviceFee: 1304,
    discountPercent: 10,
    freeCancellationDate: "17 October",
    checkInDate: "10/18/2026",
    checkOutDate: "10/23/2026"
  },
  host: {
    name: "Mirashya Homes",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80",
    yearsHosting: 2,
    reviewsCount: 1463,
    rating: 4.68,
    isVerified: true,
    responseRate: "100%",
    responseTime: "Responds within an hour",
    trivia: [
      { icon: "balloon", text: "Born in the 80s" },
      { icon: "graduation", text: "Where I went to school: NICMAR GOA" }
    ],
    coHosts: [
      { name: "Sharath", avatar: "" },
      { name: "Aman Dev Pahwa", avatar: "" },
      { name: "Maria Karen Priyanka", avatar: "" },
      { name: "Simran", avatar: "" },
      { name: "Pallavi", avatar: "" },
      { name: "Sanyukta", avatar: "" },
      { name: "Shruti", avatar: "" },
      { name: "Amisha", avatar: "" }
    ]
  },
  highlights: [
    {
      id: "outdoor",
      title: "Outdoor entertainment",
      description: "The pool and alfresco dining are great for summer trips.",
      icon: "tent"
    },
    {
      id: "cool",
      title: "Designed for staying cool",
      description: "Beat the heat with the A/C and ceiling fan.",
      icon: "snowflake"
    },
    {
      id: "checkin",
      title: "Self check-in",
      description: "You can check in with the building staff.",
      icon: "door-closed"
    }
  ],
  description: {
    intro:
      "📍 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi for the perfect unwind.",
    body:
      "Enjoy high-speed WiFi, Smart TV, pet-friendly comfort, and stylish interiors. Just minutes from Candolim Beach, popular cafés, restaurants and nightlife.",
    full:
      "📍 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi for the perfect unwind. Enjoy high-speed WiFi, Smart TV, pet-friendly comfort, and stylish interiors. Just minutes from Candolim Beach, popular cafés, restaurants and nightlife.\n\nWhether you're visiting Goa for a romantic getaway or a relaxed workation, our serviced apartment provides resort-style luxury with full privacy. The private balcony jacuzzi offers the ideal setting for sunset relaxation after a day at the beach."
  },
  images: [
    {
      id: "img-1",
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      caption: "Living room and private jacuzzi terrace",
      category: "Living room"
    },
    {
      id: "img-2",
      url: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
      caption: "Spacious seating and ambient lighting",
      category: "Living room"
    },
    {
      id: "img-3",
      url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
      caption: "Private romantic jacuzzi",
      category: "Jacuzzi"
    },
    {
      id: "img-4",
      url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      caption: "Cozy bedroom with double bed",
      category: "Bedroom"
    },
    {
      id: "img-5",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      caption: "Exterior resort facade and swimming pool",
      category: "Exterior"
    }
  ],
  sleepingSpaces: [
    {
      id: "sleep-1",
      title: "Bedroom",
      description: "1 double bed",
      imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "sleep-2",
      title: "Living room",
      description: "1 sofa",
      imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"
    }
  ],
  amenities: {
    topAmenities: [
      { id: "kitchen", name: "Kitchen", icon: "utensils", available: true },
      { id: "wifi", name: "Wifi", icon: "wifi", available: true },
      { id: "workspace", name: "Dedicated workspace", icon: "laptop", available: true },
      { id: "parking", name: "Free parking on premises", icon: "car", available: true },
      { id: "pool", name: "Pool", icon: "waves", available: true },
      { id: "hottub", name: "Hot tub", icon: "bath", available: true },
      { id: "pets", name: "Pets allowed", icon: "paw-print", available: true },
      { id: "cameras", name: "Exterior security cameras on property", icon: "camera", available: true },
      { id: "co-alarm", name: "Carbon monoxide alarm", icon: "shield-alert", available: false, note: "not reported" },
      { id: "smoke-alarm", name: "Smoke alarm", icon: "bell-off", available: false, note: "not reported" }
    ],
    totalCount: 50,
    categories: [
      {
        categoryName: "Bathroom",
        items: [
          { name: "Private hot tub / Jacuzzi", available: true },
          { name: "Hair dryer", available: true },
          { name: "Hot water", available: true },
          { name: "Body soap & Shampoo", available: true }
        ]
      },
      {
        categoryName: "Bedroom & Laundry",
        items: [
          { name: "Washing machine", available: true },
          { name: "Essentials (Towels, bed sheets, soap)", available: true },
          { name: "Hangers", available: true },
          { name: "Bed linen", available: true },
          { name: "Iron & Ironing board", available: true }
        ]
      },
      {
        categoryName: "Entertainment",
        items: [
          { name: "Smart TV with Netflix & streaming apps", available: true },
          { name: "High quality sound system", available: true }
        ]
      },
      {
        categoryName: "Heating and cooling",
        items: [
          { name: "Air conditioning in bedroom and living area", available: true },
          { name: "Ceiling fans", available: true }
        ]
      },
      {
        categoryName: "Home safety",
        items: [
          { name: "Exterior security cameras on premises", available: true },
          { name: "First aid kit", available: true },
          { name: "Fire extinguisher", available: true },
          { name: "Smoke alarm", available: false, note: "Not reported" },
          { name: "Carbon monoxide alarm", available: false, note: "Not reported" }
        ]
      },
      {
        categoryName: "Internet and office",
        items: [
          { name: "Fast wifi – 100 Mbps", available: true },
          { name: "Dedicated workspace with desk and ergonomic chair", available: true }
        ]
      },
      {
        categoryName: "Kitchen and dining",
        items: [
          { name: "Space where guests can cook their own meals", available: true },
          { name: "Refrigerator", available: true },
          { name: "Microwave", available: true },
          { name: "Cooking basics (Pots and pans, oil, salt and pepper)", available: true },
          { name: "Dishes and silverware", available: true },
          { name: "Electric kettle", available: true }
        ]
      },
      {
        categoryName: "Outdoor",
        items: [
          { name: "Private balcony with jacuzzi", available: true },
          { name: "Outdoor furniture and dining area", available: true },
          { name: "Shared outdoor pool", available: true }
        ]
      },
      {
        categoryName: "Parking and facilities",
        items: [
          { name: "Free parking on premises", available: true },
          { name: "Elevator in building", available: true }
        ]
      },
      {
        categoryName: "Services",
        items: [
          { name: "Self check-in with building staff", available: true },
          { name: "Luggage drop-off allowed", available: true },
          { name: "Long-term stays allowed (28+ days)", available: true }
        ]
      }
    ]
  },
  reviewsCount: 19,
  reviews: [
    {
      id: "rev-1",
      authorName: "Amit",
      authorAvatar: "",
      tenure: "2 months on Airbnb",
      rating: 5,
      relativeDate: "1 week ago",
      text: "Very helpful and responsive team. Safe and peaceful stay. loved everything about the property.",
      tags: ["Hospitality", "Cleanliness", "Accuracy"]
    },
    {
      id: "rev-2",
      authorName: "Aheesh",
      authorAvatar: "",
      tenure: "3 years on Airbnb",
      rating: 5,
      relativeDate: "2 weeks ago",
      text: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
      tags: ["Comfort", "Cleanliness", "Accuracy", "Hot tub"]
    },
    {
      id: "rev-3",
      authorName: "Samiksha",
      authorAvatar: "",
      tenure: "8 months on Airbnb",
      rating: 5,
      relativeDate: "May 2026",
      text: "the host nitish was really great help",
      tags: ["Hospitality"]
    },
    {
      id: "rev-4",
      authorName: "Vedant",
      authorAvatar: "",
      tenure: "4 years on Airbnb",
      rating: 5,
      relativeDate: "May 2026",
      text: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine...",
      tags: ["Cleanliness", "Comfort", "Condition"]
    },
    {
      id: "rev-5",
      authorName: "Vaibhav S",
      authorAvatar: "",
      tenure: "3 years on Airbnb",
      rating: 5,
      relativeDate: "May 2026",
      text: "Great great experience living out there, can't expect more, will always look for it in the future and will recommend my friends too.",
      tags: ["Hospitality", "Comfort"]
    },
    {
      id: "rev-6",
      authorName: "Mohd",
      authorAvatar: "",
      tenure: "5 years on Airbnb",
      rating: 5,
      relativeDate: "May 2026",
      text: "Great place. Exactly as described in the listing.",
      tags: ["Accuracy"]
    },
    {
      id: "rev-7",
      authorName: "Rohan Mehta",
      authorAvatar: "",
      tenure: "1 year on Airbnb",
      rating: 5,
      relativeDate: "April 2026",
      text: "The private jacuzzi was definitely the highlight of our vacation. Very peaceful atmosphere yet walking distance to Candolim's best cafes.",
      tags: ["Hot tub", "Comfort"]
    },
    {
      id: "rev-8",
      authorName: "Pooja Sharma",
      authorAvatar: "",
      tenure: "2 years on Airbnb",
      rating: 5,
      relativeDate: "April 2026",
      text: "Superb hospitality by Mirashya Homes. The check-in was seamless and the apartment had all the amenities we needed for our week-long stay.",
      tags: ["Hospitality", "Amenities"]
    },
    {
      id: "rev-9",
      authorName: "Karan Kapoor",
      authorAvatar: "",
      tenure: "3 years on Airbnb",
      rating: 5,
      relativeDate: "March 2026",
      text: "Spotless apartment with high-speed wifi that allowed me to work remotely without any glitches. Highly recommended!",
      tags: ["Cleanliness", "Accuracy"]
    },
    {
      id: "rev-10",
      authorName: "Ananya Deshmukh",
      authorAvatar: "",
      tenure: "6 months on Airbnb",
      rating: 5,
      relativeDate: "March 2026",
      text: "Loved the decor and the outdoor entertainment setup. The air conditioning was powerful and kept the place nice and cool.",
      tags: ["Condition", "Comfort"]
    },
    {
      id: "rev-11",
      authorName: "Siddharth Verma",
      authorAvatar: "",
      tenure: "4 years on Airbnb",
      rating: 5,
      relativeDate: "February 2026",
      text: "Everything was top-notch. Co-hosts were super responsive on WhatsApp. The jacuzzi after a long beach day was bliss.",
      tags: ["Hot tub", "Hospitality"]
    },
    {
      id: "rev-12",
      authorName: "Divya Nair",
      authorAvatar: "",
      tenure: "2 years on Airbnb",
      rating: 5,
      relativeDate: "February 2026",
      text: "Very secure, well-maintained building with friendly staff. The kitchen had all essentials ready.",
      tags: ["Hospitality", "Amenities"]
    },
    {
      id: "rev-13",
      authorName: "Nikhil Patel",
      authorAvatar: "",
      tenure: "5 years on Airbnb",
      rating: 5,
      relativeDate: "January 2026",
      text: "Candolim beach is just 5 minutes away. Excellent location, peaceful nights, and great bed comfort.",
      tags: ["Location", "Comfort"]
    },
    {
      id: "rev-14",
      authorName: "Sneha Roy",
      authorAvatar: "",
      tenure: "1 year on Airbnb",
      rating: 5,
      relativeDate: "January 2026",
      text: "The photos do complete justice to the place. Clean linen, hygienic bathroom, and wonderful ambient lighting.",
      tags: ["Accuracy", "Cleanliness"]
    },
    {
      id: "rev-15",
      authorName: "Manish Gupta",
      authorAvatar: "",
      tenure: "3 years on Airbnb",
      rating: 5,
      relativeDate: "December 2025",
      text: "One of the best Airbnbs we have stayed in Goa. Host ensured we had zero issues. Will visit again!",
      tags: ["Hospitality", "Condition"]
    },
    {
      id: "rev-16",
      authorName: "Tarun Joshi",
      authorAvatar: "",
      tenure: "2 years on Airbnb",
      rating: 5,
      relativeDate: "December 2025",
      text: "Great value for money considering the private jacuzzi and prime location in Candolim.",
      tags: ["Hot tub", "Value"]
    },
    {
      id: "rev-17",
      authorName: "Isha Malhotra",
      authorAvatar: "",
      tenure: "4 years on Airbnb",
      rating: 5,
      relativeDate: "November 2025",
      text: "Clean, comfortable, and beautifully designed. Felt right at home. 10/10 recommendation!",
      tags: ["Cleanliness", "Comfort"]
    },
    {
      id: "rev-18",
      authorName: "Gaurav Bhatia",
      authorAvatar: "",
      tenure: "6 years on Airbnb",
      rating: 5,
      relativeDate: "November 2025",
      text: "Fast check-in with building staff, quiet neighborhood, and excellent maintenance throughout our stay.",
      tags: ["Condition", "Accuracy"]
    },
    {
      id: "rev-19",
      authorName: "Aditi Kulkarni",
      authorAvatar: "",
      tenure: "2 years on Airbnb",
      rating: 4,
      relativeDate: "October 2025",
      text: "Wonderful holiday! The jacuzzi and pool were delightful. Minor delay during check-in but the team sorted it out quickly.",
      tags: ["Hot tub", "Hospitality"]
    }
  ],
  reviewFilterTags: [
    { label: "Comfort", count: 6 },
    { label: "Accuracy", count: 5 },
    { label: "Hot tub", count: 5 },
    { label: "Condition", count: 4 },
    { label: "Hospitality", count: 8 },
    { label: "Cleanliness", count: 4 },
    { label: "Amenities", count: 2 }
  ],
  thingsToKnow: {
    cancellationPolicy: {
      title: "Cancellation policy",
      summary: "Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.",
      detail: "Review this host's full policy for details."
    },
    houseRules: {
      title: "House rules",
      rules: [
        "Check-in after 2:00 pm",
        "Checkout before 11:00 am",
        "3 guests maximum"
      ]
    },
    safetyAndProperty: {
      title: "Safety & property",
      items: [
        "Carbon monoxide alarm not reported",
        "Smoke alarm not reported",
        "Exterior security cameras on property"
      ]
    }
  },
  nearbyStays: [
    {
      id: "nearby-1",
      title: "Luxury Beachfront Suite in Candolim",
      type: "Apartment in Candolim",
      rating: 4.92,
      pricePerNight: 6400,
      imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "nearby-2",
      title: "Modern Villa with Private Plunge Pool",
      type: "Villa in Candolim",
      rating: 4.88,
      pricePerNight: 9800,
      imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "nearby-3",
      title: "Chic 1BHK near Candolim Beach",
      type: "Condo in Candolim",
      rating: 4.96,
      pricePerNight: 4900,
      imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80"
    }
  ]
};

module.exports = { mockListing };
