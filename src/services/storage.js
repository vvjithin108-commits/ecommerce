// Supabase Storage compatible service layer
// To connect to real Supabase:
// import { supabase } from './supabaseClient';
// export const storage = supabase.storage;

export const storage = {
  from: (bucketName) => {
    return {
      getPublicUrl: (path) => {
        // High-resolution premium sneaker images from Unsplash
        const placeholderImages = {
          'nebula-run.jpg': 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1000&q=80', // Volt green runner
          'stealth-court.jpg': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80', // Red/Black classic
          'retro-aura.jpg': 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80', // Purple/Pink retro
          'oasis-knit.jpg': 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80', // Modern lifestyle knit
          'ignite-pro.jpg': 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1000&q=80', // Sleek dark athletic
          'glide-max.jpg': 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1000&q=80', // Premium dark minimal
          'vertex-hiker.jpg': 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=80', // Orange-brown leather sport
          'street-flow.jpg': 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80', // Tan leather street shoe
        };

        const publicUrl = placeholderImages[path] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80';
        
        return {
          data: {
            publicUrl
          }
        };
      }
    };
  }
};
