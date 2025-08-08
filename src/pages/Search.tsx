import { useState } from 'react';
import Layout from '../components/Layout';
import StickerCard from '../components/StickerCard';
import { Search as SearchIcon, Camera, Filter, X } from 'lucide-react';

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const filterCategories = {
    style: ['Anime', 'Memes', 'Minimalist', 'Realistic', 'Cartoon'],
    emotion: ['Angry', 'Happy', 'Sarcastic', 'Sad', 'Excited', 'Calm']
  };

  const searchResults = [
    {
      id: '1',
      title: 'Happy Anime Faces',
      author: { name: 'AnimeArt', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 890,
      likes: 456,
      stars: 120
    },
    {
      id: '2',
      title: 'Sarcastic Memes',
      author: { name: 'MemeQueen', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 1240,
      likes: 789,
      stars: 180
    },
    {
      id: '3',
      title: 'Minimalist Emotions',
      author: { name: 'CleanDesign', avatar: '/api/placeholder/32/32' },
      preview: '/api/placeholder/300/300',
      downloads: 670,
      likes: 234,
      stars: 90
    }
  ];

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const clearFilters = () => {
    setActiveFilters([]);
  };

  return (
    <Layout title="Search Stickers">
      <div className="p-4 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Find stickers by style or emotion"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-muted border-0 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-200
              ${showFilters || activeFilters.length > 0
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-background border-border hover:border-primary/30'
              }
            `}
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            {activeFilters.length > 0 && (
              <span className="bg-white/20 text-xs px-1.5 py-0.5 rounded-full">
                {activeFilters.length}
              </span>
            )}
          </button>

          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border hover:border-primary/30 transition-colors">
            <Camera className="w-4 h-4" />
            <span>Search by photo</span>
          </button>
        </div>

        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {activeFilters.map((filter) => (
              <div
                key={filter}
                className="inline-flex items-center gap-2 px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm"
              >
                <span>{filter}</span>
                <button
                  onClick={() => toggleFilter(filter)}
                  className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            <button
              onClick={clearFilters}
              className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 transition-colors"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-card border border-border rounded-xl p-4 space-y-4 animate-slide-up">
            {Object.entries(filterCategories).map(([category, filters]) => (
              <div key={category}>
                <h3 className="font-medium text-foreground mb-2 capitalize">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {filters.map((filter) => (
                    <button
                      key={filter}
                      onClick={() => toggleFilter(filter)}
                      className={`
                        px-3 py-1.5 text-sm rounded-lg border transition-all duration-200
                        ${activeFilters.includes(filter)
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-background border-border hover:border-primary/30'
                        }
                      `}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Search Results */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">
              {searchQuery ? `Results for "${searchQuery}"` : 'Popular Stickers'}
            </h2>
            <span className="text-sm text-muted-foreground">
              {searchResults.length} found
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {searchResults.map((pack) => (
              <StickerCard key={pack.id} pack={pack} />
            ))}
          </div>
        </div>

        {/* Empty State */}
        {searchQuery && searchResults.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <SearchIcon className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium text-foreground mb-2">No stickers found</h3>
            <p className="text-muted-foreground text-sm">
              Try adjusting your search terms or filters
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Search;