import { useState } from 'react';
import Layout from '../components/Layout';
import CurrencyDisplay from '../components/CurrencyDisplay';
import StickerCard from '../components/StickerCard';
import { 
  Settings, 
  Award, 
  Download, 
  Heart, 
  Bell, 
  Crown,
  Trophy,
  Star,
  Gem
} from 'lucide-react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState<'created' | 'downloaded' | 'settings'>('created');

  const userProfile = {
    name: 'StickerArtist',
    avatar: '/api/placeholder/80/80',
    artPoints: 12500,
    stars: 850,
    level: 15,
    badges: [
      { id: 'creator', name: 'Creator', icon: Crown, unlocked: true },
      { id: 'popular', name: 'Popular', icon: Star, unlocked: true },
      { id: 'top-earner', name: 'Top Earner', icon: Trophy, unlocked: false }
    ]
  };

  const createdPacks = [
    {
      id: '1',
      title: 'My Anime Collection',
      author: { name: 'StickerArtist', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 1240,
      likes: 856,
      stars: 150
    },
    {
      id: '2',
      title: 'Daily Emotions',
      author: { name: 'StickerArtist', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 890,
      likes: 432,
      stars: 120
    }
  ];

  const downloadedPacks = [
    {
      id: '3',
      title: 'Funny Memes',
      author: { name: 'MemeKing', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 2180,
      likes: 1456,
      stars: 200,
      isDownloaded: true
    },
    {
      id: '4',
      title: 'Gaming Pack',
      author: { name: 'GameArt', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 1560,
      likes: 923,
      stars: 175,
      isDownloaded: true
    }
  ];

  const HeaderActions = () => (
    <button className="thumb-zone flex items-center justify-center rounded-lg hover:bg-muted transition-colors">
      <Settings className="w-5 h-5" />
    </button>
  );

  const BadgeComponent = ({ badge }: { badge: typeof userProfile.badges[0] }) => {
    const Icon = badge.icon;
    return (
      <div className={`
        flex flex-col items-center p-3 rounded-xl border transition-all duration-200
        ${badge.unlocked 
          ? 'bg-gradient-to-b from-currency-gold-light to-white border-currency-gold/30' 
          : 'bg-muted border-border opacity-60'
        }
      `}>
        <Icon className={`w-6 h-6 mb-1 ${badge.unlocked ? 'text-currency-gold' : 'text-muted-foreground'}`} />
        <span className={`text-xs font-medium ${badge.unlocked ? 'text-foreground' : 'text-muted-foreground'}`}>
          {badge.name}
        </span>
      </div>
    );
  };

  return (
    <Layout title="Profile" headerActions={<HeaderActions />}>
      <div className="pb-4">
        {/* Profile Header */}
        <div className="p-6 bg-gradient-to-b from-primary-light to-background">
          <div className="flex items-center gap-4 mb-4">
            <img 
              src={userProfile.avatar} 
              alt={userProfile.name}
              className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
            />
            <div className="flex-1">
              <h1 className="text-xl font-bold text-foreground mb-1">
                {userProfile.name}
              </h1>
              <div className="flex items-center gap-2 mb-2">
                <div className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                  Level {userProfile.level}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CurrencyDisplay type="art-points" amount={userProfile.artPoints} size="sm" />
                <CurrencyDisplay type="stars" amount={userProfile.stars} size="sm" />
              </div>
            </div>
          </div>

          {/* Badges */}
          <div>
            <h3 className="font-medium text-foreground mb-3">Achievements</h3>
            <div className="grid grid-cols-3 gap-3">
              {userProfile.badges.map((badge) => (
                <BadgeComponent key={badge.id} badge={badge} />
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4 mb-4">
          <div className="flex bg-muted rounded-xl p-1">
            {[
              { id: 'created', label: 'Created', count: createdPacks.length },
              { id: 'downloaded', label: 'Downloaded', count: downloadedPacks.length },
              { id: 'settings', label: 'Settings' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`
                  flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${activeTab === tab.id
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                  }
                `}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span className="ml-1 opacity-75">({tab.count})</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="px-4">
          {activeTab === 'created' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-foreground">My Creations</h2>
                <button className="text-sm text-primary hover:text-primary/80 transition-colors">
                  View All
                </button>
              </div>
              
              {createdPacks.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {createdPacks.map((pack) => (
                    <StickerCard key={pack.id} pack={pack} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-medium text-foreground mb-2">No stickers yet</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Create your first sticker pack to get started
                  </p>
                  <button className="btn-telegram">
                    Create First Sticker
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'downloaded' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-foreground">Downloaded</h2>
                <span className="text-sm text-muted-foreground">
                  {downloadedPacks.length} packs
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {downloadedPacks.map((pack) => (
                  <StickerCard key={pack.id} pack={pack} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-4">
              <h2 className="font-semibold text-foreground mb-4">Settings</h2>
              
              {/* Notification Settings */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-medium text-foreground mb-3">Notifications</h3>
                <div className="space-y-3">
                  {[
                    { label: 'New sticker packs', enabled: true },
                    { label: 'Download notifications', enabled: true },
                    { label: 'Tournament updates', enabled: false },
                    { label: 'Author subscriptions', enabled: true }
                  ].map((setting, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-foreground">{setting.label}</span>
                      <button
                        className={`
                          w-12 h-6 rounded-full transition-colors relative
                          ${setting.enabled ? 'bg-primary' : 'bg-muted'}
                        `}
                      >
                        <div
                          className={`
                            absolute top-1 w-4 h-4 bg-white rounded-full transition-transform
                            ${setting.enabled ? 'translate-x-7' : 'translate-x-1'}
                          `}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Account Actions */}
              <div className="bg-card border border-border rounded-xl p-4 space-y-3">
                <h3 className="font-medium text-foreground mb-3">Account</h3>
                <button className="w-full text-left text-sm text-foreground hover:text-primary transition-colors py-2">
                  Privacy Policy
                </button>
                <button className="w-full text-left text-sm text-foreground hover:text-primary transition-colors py-2">
                  Terms of Service
                </button>
                <button className="w-full text-left text-sm text-foreground hover:text-primary transition-colors py-2">
                  Contact Support
                </button>
                <button className="w-full text-left text-sm text-destructive hover:text-destructive/80 transition-colors py-2">
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Profile;