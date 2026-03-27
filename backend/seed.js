const { sequelize, User, Package, Accommodation } = require('./models');
require('dotenv').config();

async function seedDatabase() {
  try {
    // Connect and sync
    await sequelize.authenticate();
    console.log('✅ MySQL connected!');

    // Force sync (drops and recreates all tables)
    await sequelize.sync({ force: true });
    console.log('✅ Tables recreated!');

    // ── Seed Demo User ──
    const demoUser = await User.create({
      username: 'demo_user',
      email: 'demo@gosikkim.com',
      password: 'password123'
    });
    console.log('✅ Demo user created: demo@gosikkim.com / password123');

    // ── Seed Packages ──
    const packages = await Package.bulkCreate([
      {
        title: 'Monastery 360° Tour',
        category: 'monastery-tour',
        description: 'An immersive journey through the most sacred monasteries. Includes guided virtual and on-site tours with our smart audio guide app.',
        highlights: 'Experience Sikkim\'s ancient monasteries through cutting-edge 360° virtual reality tours combined with on-site guided visits.',
        features: JSON.stringify([
          { icon: 'fas fa-vr-cardboard', title: 'Virtual Reality Tours', description: 'Explore monasteries in immersive 360° VR before visiting in person' },
          { icon: 'fas fa-headphones', title: 'Smart Audio Guide', description: 'AI-powered audio guide with multilingual support' },
          { icon: 'fas fa-map-marked-alt', title: 'Guided On-site Visits', description: 'Expert monks guide you through history and rituals' },
          { icon: 'fas fa-camera', title: 'Photography Allowed', description: 'Capture memories at designated photography spots' }
        ]),
        images: JSON.stringify(['360.jpg']),
        price: 4500.00,
        duration: '3 Days / 2 Nights',
        bestSeason: 'October to March',
        difficulty: 'easy'
      },
      {
        title: 'Himalayan Adventure',
        category: 'himalayan-adventure',
        description: 'Combine spiritual exploration with thrilling treks across Sikkim\'s breathtaking landscapes and high-altitude lakes.',
        highlights: 'Trek through rhododendron forests, cross high-altitude passes, and witness sunrise over Kanchenjunga.',
        features: JSON.stringify([
          { icon: 'fas fa-mountain', title: 'Popular Routes', description: 'Kanchenjunga Base Camp, Goecha La Pass, Dzongri Trek, Green Lake Basin' },
          { icon: 'fas fa-calendar-alt', title: 'Best Season', description: 'March to May and September to November' },
          { icon: 'fas fa-hiking', title: 'Difficulty Levels', description: 'Easy to challenging options with professional guides' },
          { icon: 'fas fa-campground', title: 'Accommodation', description: 'Luxury campsites, tea houses, and eco-lodges' }
        ]),
        images: JSON.stringify(['moutains.jpg']),
        price: 12000.00,
        duration: '7 Days / 6 Nights',
        bestSeason: 'March to May, September to November',
        difficulty: 'challenging'
      },
      {
        title: 'Cultural Immersion',
        category: 'cultural-immersion',
        description: 'Experience local life, taste authentic cuisine, and participate in vibrant festivals and rituals with our exclusive cultural packages.',
        highlights: 'Live with local families, learn traditional crafts, and participate in colorful Buddhist festivals.',
        features: JSON.stringify([
          { icon: 'fas fa-utensils', title: 'Authentic Cuisine', description: 'Cook and taste traditional Sikkimese dishes' },
          { icon: 'fas fa-theater-masks', title: 'Festival Participation', description: 'Join local celebrations and rituals' },
          { icon: 'fas fa-palette', title: 'Traditional Crafts', description: 'Learn thangka painting and butter sculpture' },
          { icon: 'fas fa-home', title: 'Homestay Experience', description: 'Live with local families for authentic immersion' }
        ]),
        images: JSON.stringify(['cultural.jpg']),
        price: 8500.00,
        duration: '5 Days / 4 Nights',
        bestSeason: 'Year Round',
        difficulty: 'easy'
      },
      {
        title: 'Adventure Trekking',
        category: 'adventure-trekking',
        description: 'Conquer the Himalayan trails with guided trekking expeditions to Kanchenjunga base camp, Goecha La, and pristine alpine valleys.',
        highlights: 'Experience the thrill of reaching high-altitude passes, witness stunning sunrise views over Kanchenjunga, and traverse through lush rhododendron forests and remote mountain villages.',
        features: JSON.stringify([
          { icon: 'fas fa-map-marked-alt', title: 'Popular Routes', description: 'Kanchenjunga Base Camp, Goecha La Pass, Dzongri Trek, Green Lake Basin' },
          { icon: 'fas fa-calendar-alt', title: 'Best Season', description: 'March to May and September to November for optimal weather conditions' },
          { icon: 'fas fa-mountain', title: 'Difficulty Levels', description: 'Easy to challenging options available with professional guides' },
          { icon: 'fas fa-campground', title: 'Accommodation', description: 'Luxury campsites, tea houses, and eco-lodges along the routes' }
        ]),
        images: JSON.stringify(['https://c.myholidays.com/blog/2024/5/161019_Trekking4-ezgif.com-jpg-to-webp-converter.webp']),
        price: 15000.00,
        duration: '8 Days / 7 Nights',
        bestSeason: 'March to May, September to November',
        difficulty: 'challenging'
      },
      {
        title: 'Photography Tours',
        category: 'photography-tours',
        description: 'Capture the mystical beauty of ancient monasteries, prayer flags, and snow-capped peaks with professional photography guidance.',
        highlights: 'From golden hour at ancient monasteries to dramatic mountain landscapes and vibrant cultural festivals, our tours provide endless opportunities to capture breathtaking images.',
        features: JSON.stringify([
          { icon: 'fas fa-camera', title: 'Professional Guidance', description: 'Learn from experienced photographers specializing in landscape and cultural photography' },
          { icon: 'fas fa-landmark', title: 'Iconic Locations', description: 'Rumtek Monastery, Tsomgo Lake, Yumthang Valley, and hidden gems' },
          { icon: 'fas fa-lightbulb', title: 'Technical Workshops', description: 'Masterclasses on composition, lighting, and post-processing' },
          { icon: 'fas fa-images', title: 'Portfolio Development', description: 'Create a professional portfolio with guidance on storytelling through images' }
        ]),
        images: JSON.stringify(['box1.jpg']),
        price: 9500.00,
        duration: '5 Days / 4 Nights',
        bestSeason: 'October to December',
        difficulty: 'easy'
      },
      {
        title: 'Wellness Retreats',
        category: 'wellness-retreats',
        description: 'Find inner peace through meditation sessions in serene monasteries, yoga practices, and traditional healing therapies.',
        highlights: 'Our programs integrate traditional Buddhist meditation techniques, yoga, and natural therapies to promote deep relaxation, mindfulness, and overall well-being.',
        features: JSON.stringify([
          { icon: 'fas fa-spa', title: 'Therapies Offered', description: 'Traditional herbal treatments, meditation sessions, yoga, and mindfulness practices' },
          { icon: 'fas fa-hands', title: 'Expert Practitioners', description: 'Learn from experienced monks and certified wellness practitioners' },
          { icon: 'fas fa-utensils', title: 'Healthy Cuisine', description: 'Nutritious meals prepared with organic, locally sourced ingredients' },
          { icon: 'fas fa-bed', title: 'Accommodation', description: 'Eco-friendly retreat centers with stunning mountain views' }
        ]),
        images: JSON.stringify(['https://rudraspiritualpursuits.com/wp-content/uploads/2023/02/2.Spritual-Retreat.png']),
        price: 11000.00,
        duration: '6 Days / 5 Nights',
        bestSeason: 'Year Round',
        difficulty: 'easy'
      }
    ]);
    console.log(`✅ ${packages.length} packages seeded!`);

    // ── Seed Accommodations ──
    const accommodations = await Accommodation.bulkCreate([
      {
        name: 'Himalayan Heritage Resort',
        location: 'Gangtok',
        type: 'resort',
        description: 'Experience luxury amidst the Himalayas with panoramic mountain views and world-class amenities.',
        highlights: 'The Himalayan Heritage Resort seamlessly blends traditional architecture with contemporary design, offering a tranquil retreat after your day of exploration. Our award-winning spa incorporates ancient Himalayan healing traditions with modern wellness techniques.',
        features: JSON.stringify([
          { icon: 'fas fa-hotel', title: 'Room Types', description: 'Luxury Suites, Heritage Rooms, Mountain View Villas' },
          { icon: 'fas fa-utensils', title: 'Dining Options', description: '2 restaurants serving local and international cuisine, bar, 24-hour room service' },
          { icon: 'fas fa-spa', title: 'Amenities', description: 'Full-service spa, heated indoor pool, fitness center, yoga studio' },
          { icon: 'fas fa-map-marker-alt', title: 'Location', description: '15 minutes from Gangtok, with panoramic views of Kanchenjunga' }
        ]),
        amenities: JSON.stringify(['Mountain View', 'Spa & Wellness', 'Airport Transfer']),
        specialFeatures: JSON.stringify(['24/7 Room Service', 'Traditional Architecture', 'Yoga Classes', 'Cultural Programs']),
        pricePerNight: 8500.00,
        priceNote: 'Starting from ₹8,500 per night',
        images: JSON.stringify(['stay1.jpg']),
        gallery: JSON.stringify([
          'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400',
          'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400',
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400'
        ])
      },
      {
        name: 'Monastery View Lodge',
        location: 'Pelling',
        type: 'lodge',
        description: 'Stay in a traditional lodge overlooking ancient monasteries with authentic Sikkimese hospitality.',
        highlights: 'Our lodge offers a unique opportunity to immerse yourself in the spiritual atmosphere of Sikkim. We organize guided meditation sessions, monastery visits, and cultural evenings where guests can interact with local monks and learn about Buddhist traditions.',
        features: JSON.stringify([
          { icon: 'fas fa-bed', title: 'Room Types', description: 'Monastery View Rooms, Traditional Cottages, Family Suites' },
          { icon: 'fas fa-concierge-bell', title: 'Services', description: 'Daily meditation sessions, guided monastery tours, traditional tea ceremony' },
          { icon: 'fas fa-mountain', title: 'Views', description: 'Panoramic views of Rumtek Monastery and Himalayan ranges' },
          { icon: 'fas fa-om', title: 'Cultural Activities', description: 'Prayer flag making, butter sculpture workshops, Buddhist philosophy discussions' }
        ]),
        amenities: JSON.stringify(['Monastery Views', 'Traditional Meals', 'Guided Tours']),
        specialFeatures: JSON.stringify(['Cultural Immersion', 'Prayer Wheel Garden', 'Local Cuisine', 'Meditation Hall']),
        pricePerNight: 5200.00,
        priceNote: 'Starting from ₹5,200 per night',
        images: JSON.stringify(['stay2.jpg']),
        gallery: JSON.stringify([
          'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=400',
          'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400',
          'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400'
        ])
      },
      {
        name: 'Tea Garden Homestay',
        location: 'Temi',
        type: 'homestay',
        description: 'Live with local families in the heart of tea gardens and experience authentic rural life.',
        highlights: 'Our homestay is more than just accommodation - it\'s an immersive cultural experience. Guests can participate in gardening, cooking classes, and traditional craft workshops. We source most of our ingredients from our organic garden, ensuring fresh and healthy meals.',
        features: JSON.stringify([
          { icon: 'fas fa-seedling', title: 'Organic Garden', description: 'Guests can participate in harvesting and cooking with fresh produce' },
          { icon: 'fas fa-home', title: 'Accommodation', description: 'Private rooms with attached bathrooms in a traditional Sikkimese house' },
          { icon: 'fas fa-utensils', title: 'Meals', description: 'Home-cooked traditional meals with the family using organic ingredients' },
          { icon: 'fas fa-hands-helping', title: 'Experiences', description: 'Cooking classes, traditional craft workshops, local guided walks' }
        ]),
        amenities: JSON.stringify(['Organic Meals', 'Tea Tasting', 'Farm Activities']),
        specialFeatures: JSON.stringify(['Family Experience', 'Sustainable Tourism', 'Local Crafts', 'Fresh Air']),
        pricePerNight: 2800.00,
        priceNote: 'Starting from ₹2,800 per night (including meals)',
        images: JSON.stringify(['stay3.jpg']),
        gallery: JSON.stringify([
          'stay3.jpg',
          'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400',
          'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400'
        ])
      }
    ]);
    console.log(`✅ ${accommodations.length} accommodations seeded!`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('──────────────────────────────');
    console.log('Demo Login: demo@gosikkim.com / password123');
    console.log('──────────────────────────────');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    console.error('\n💡 Make sure:');
    console.error('   1. MySQL is running');
    console.error('   2. Database "gosikkim" exists');
    console.error('   3. .env credentials are correct');
    process.exit(1);
  }
}

seedDatabase();
