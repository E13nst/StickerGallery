import { useState } from 'react';
import Layout from '../components/Layout';
import TournamentBanner from '../components/TournamentBanner';
import CategoryScroll from '../components/CategoryScroll';
import StickerCard from '../components/StickerCard';
import CurrencyDisplay from '../components/CurrencyDisplay';
import { Bell, Wallet } from 'lucide-react';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('popular');

  const categories = [
    { id: 'popular', name: 'Popular', count: 156 },
    { id: 'top-earners', name: 'Top Earners', count: 42 },
    { id: 'new-authors', name: 'New Authors', count: 28 },
    { id: 'new-releases', name: 'New Releases', count: 73 }
  ];

  const stickerPacks = [
    {
      id: '1',
      title: 'Cute Anime Cats',
      author: { name: 'StickerMaster', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 1240,
      likes: 856,
      stars: 150,
      isLiked: true
    },
    {
      id: '2',
      title: 'Funny Meme Pack',
      author: { name: 'MemeKing', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 2180,
      likes: 1456,
      stars: 200,
      isDownloaded: true
    },
    {
      id: '3',
      title: 'Minimalist Emotions',
      author: { name: 'CleanDesign', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 890,
      likes: 432,
      stars: 100
    },
    {
      id: '4',
      title: 'Gaming Reactions',
      author: { name: 'GameArt', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 1560,
      likes: 923,
      stars: 175
    },
    {
      id: '5',
      title: 'Nature Vibes',
      author: { name: 'EcoArtist', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 720,
      likes: 345,
      stars: 120
    },
    {
      id: '6',
      title: 'Space Adventures',
      author: { name: 'CosmicCreator', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 1100,
      likes: 670,
      stars: 190
    }
  ];

  const userStats = {
    artPoints: 12500,
    stars: 850
  };

  const HeaderActions = () => (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2">
        <CurrencyDisplay type="art-points" amount={userStats.artPoints} size="sm" />
        <CurrencyDisplay type="stars" amount={userStats.stars} size="sm" />
      </div>
      <button className="thumb-zone flex items-center justify-center rounded-lg hover:bg-muted transition-colors">
        <Bell className="w-5 h-5" />
      </button>
    </div>
  );

  return (
    <Layout 
      title="StickerApp"
      headerActions={<HeaderActions />}
    >
      <div className="pb-4">
        {/* Tournament Banner */}
        <TournamentBanner 
          currentStars={425000}
          targetStars={500000}
          timeRemaining="2 days left"
        />

        {/* Categories */}
        <CategoryScroll 
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Featured Section */}
        <div className="px-4 mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">
            {categories.find(c => c.id === activeCategory)?.name || 'Featured'}
          </h2>
          
          {/* Sticker Grid */}
          <div className="grid grid-cols-2 gap-3">
            {stickerPacks.map((pack) => (
              <StickerCard 
                key={pack.id} 
                pack={pack}
                onClick={() => {/* Navigate to sticker pack detail */}}
              />
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="px-4">
          <button className="w-full btn-telegram">
            Load More Stickers
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Home;