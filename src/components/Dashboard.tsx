import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import Filters from './Filters';
import GigCard from './GigCard';
import type { Gig, FilterState } from '../types/gig';
import { GigService } from '../services/gigService';

const Dashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [filteredGigs, setFilteredGigs] = useState<Gig[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtering, setFiltering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedGig, setSelectedGig] = useState<Gig | null>(null);
  const [mobileOverlayOpen, setMobileOverlayOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: ''
  });

  useEffect(() => {
    const fetchGigs = async () => {
      try {
        setLoading(true);
        const gigsData = await GigService.fetchGigs();
        setGigs(gigsData);
        setSelectedGig(gigsData[0]); // Select first gig by default
        setError(null);
      } catch (err) {
        setError('Failed to fetch gigs. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchGigs();
  }, []);

  useEffect(() => {
    const filterGigs = async () => {
      // Skip filtering if still loading initial data
      if (loading) return;
      
      setFiltering(true);
      try {
        let filtered: Gig[] = [];

        // Try API filtering first, fallback to client-side filtering
        if (filters.search || filters.category) {
          console.log('Filtering with:', { search: filters.search, category: filters.category });
          try {
            if (filters.search && filters.category) {
              // Both search and category - use advanced search
              console.log('Using advanced search API');
              filtered = await GigService.searchGigsAdvanced(filters.search, filters.category);
            } else if (filters.search) {
              // Only search - use API search
              console.log('Using search API');
              filtered = await GigService.searchGigs(filters.search);
            } else if (filters.category) {
              // Only category - use API category filter
              console.log('Using category API');
              filtered = await GigService.getGigsByCategory(filters.category);
            }
            
            console.log('API returned:', filtered.length, 'results');
            
            // Check if API returned meaningful results (not just all gigs)
            if (filtered.length === gigs.length && (filters.search || filters.category)) {
              console.log('API returned all gigs, falling back to client-side filtering');
              throw new Error('API returned all gigs');
            }
          } catch (apiError) {
            console.log('API filtering failed, using client-side fallback:', apiError);
            // Fallback to client-side filtering
            filtered = gigs.filter(gig => {
              const matchesSearch = !filters.search || 
                gig.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                gig.description.toLowerCase().includes(filters.search.toLowerCase()) ||
                gig.category.toLowerCase().includes(filters.search.toLowerCase());
              
              const matchesCategory = !filters.category || 
                gig.category === filters.category;
              
              return matchesSearch && matchesCategory;
            });
            console.log('Client-side filtering returned:', filtered.length, 'results');
          }
        } else {
          // No filters - show all gigs
          filtered = gigs;
        }

        console.log('Final filtered results:', filtered.map(g => ({ id: g.id, title: g.title, category: g.category })));
        setFilteredGigs(filtered);
        
        // Update selected gig if current one is filtered out
        if (selectedGig && !filtered.find(g => g.id === selectedGig.id)) {
          setSelectedGig(filtered[0] || null);
        }
      } catch (error) {
        console.error('Error filtering gigs:', error);
        // If all filtering fails, show error state or empty results
        setFilteredGigs([]);
        setSelectedGig(null);
      } finally {
        setFiltering(false);
      }
    };

    filterGigs();
  }, [gigs, filters, selectedGig, loading]);

  const categories = Array.from(new Set(gigs.map(gig => gig.category)));
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  
  const handleGigSelect = (gig: Gig) => {
    setSelectedGig(gig);
    // On mobile, open the overlay
    if (window.innerWidth < 1280) { // xl breakpoint
      setMobileOverlayOpen(true);
    }
  };

  const closeMobileOverlay = () => {
    setMobileOverlayOpen(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading gigs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar onSidebarToggle={toggleSidebar} />
        
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* New Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Welcome Back, Let's Find Your Perfect Gig! 🔥
              </h1>
              <p className="text-gray-600 text-lg">Discover amazing freelance opportunities from talented professionals</p>
            </div>

            {/* Search and Filters */}
            <Filters 
              filters={filters}
              onFiltersChange={setFilters}
              categories={categories}
              isFiltering={filtering}
            />

            {/* Results count */}
            <div className="mb-6">
              <div className="bg-gray-800 text-white px-4 py-2 rounded-full inline-flex items-center">
                <span className="mr-2">Search Result</span>
                                 <span className="bg-white text-gray-800 px-2 py-1 rounded-full text-sm font-medium">
                   {filtering ? '...' : `${filteredGigs.length} Gigs found`}
                 </span>
                {filtering && (
                  <div className="ml-3 animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                )}
              </div>
            </div>

                    {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left Panel - Job Listings */}
          <div className="xl:col-span-2">
                {filtering ? (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Searching for jobs...</p>
                  </div>
                ) : filteredGigs.length > 0 ? (
                  <div className="space-y-4">
                    {filteredGigs.map((gig) => (
                      <GigCard 
                        key={gig.id} 
                        gig={gig} 
                        isSelected={selectedGig?.id === gig.id}
                        onSelect={() => handleGigSelect(gig)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="text-gray-400 text-6xl mb-4">🔍</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No gigs found</h3>
                    <p className="text-gray-600">Try adjusting your search or filters</p>
                  </div>
                )}
              </div>

                        {/* Right Panel - Job Details (Desktop Only) */}
          <div className="hidden xl:block xl:col-span-1">
                {selectedGig ? (
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
                    <div className="mb-6">
                                             <div className="flex items-center space-x-3 mb-4">
                         <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                           {selectedGig.title.charAt(0).toUpperCase()}
                         </div>
                         <div>
                           <h3 className="font-semibold text-lg text-gray-900">{selectedGig.title}</h3>
                           <p className="text-gray-600">{selectedGig.category}</p>
                         </div>
                       </div>
                      
                                             <div className="flex flex-wrap gap-2 mb-4">
                         <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                           Budget ${selectedGig.price}
                         </span>
                         <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                           Category {selectedGig.category}
                         </span>
                         <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                           Project-based
                         </span>
                       </div>
                    </div>

                    {/* Tabs */}
                    <div className="mb-6">
                      <div className="flex border-b border-gray-200">
                        <button className="px-4 py-2 text-sm font-medium text-gray-900 border-b-2 border-gray-900">
                          Details
                        </button>
                        <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">
                          Deliverables
                        </button>
                      </div>
                    </div>

                    {/* Project Description */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Project Description</h4>
                      <p className="text-gray-600 text-sm leading-relaxed mb-3">
                        {selectedGig.description}
                      </p>
                      <ul className="space-y-2 text-gray-600 text-sm">
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          Professional quality deliverables
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          Fast turnaround time
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          Clear communication throughout
                        </li>
                      </ul>
                    </div>

                    {/* What You'll Get */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">What You'll Get</h4>
                      <ul className="space-y-2 text-gray-600 text-sm">
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          High-quality {selectedGig.category.toLowerCase()} work
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          Source files and documentation
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          Revisions until you're satisfied
                        </li>
                      </ul>
                    </div>

                    {/* Order Button */}
                    <button className="w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200">
                      Apply Now
                    </button>
                  </div>
                ) : (
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
                    <div className="text-gray-400 text-4xl mb-4">💼</div>
                    <p className="text-gray-600">Select a job to view details</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Mobile Overlay for Gig Details */}
        {mobileOverlayOpen && selectedGig && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 xl:hidden animate-fade-in">
            <div className="fixed inset-0 overflow-y-auto">
              <div className="min-h-full flex items-start justify-center p-4">
                <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto mt-8 animate-slide-in">
                  {/* Header with back button */}
                  <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <button
                      onClick={closeMobileOverlay}
                      className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                      <span className="font-medium">Back</span>
                    </button>
                    <h3 className="text-lg font-semibold text-gray-900">Gig Details</h3>
                    <div className="w-10"></div> {/* Spacer for centering */}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="mb-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                          {selectedGig.title.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900">{selectedGig.title}</h3>
                          <p className="text-gray-600">{selectedGig.category}</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          Budget ${selectedGig.price}
                        </span>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                          Category {selectedGig.category}
                        </span>
                        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                          Project-based
                        </span>
                      </div>
                    </div>

                    {/* Project Description */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Project Description</h4>
                      <p className="text-gray-600 text-sm leading-relaxed mb-3">
                        {selectedGig.description}
                      </p>
                      <ul className="space-y-2 text-gray-600 text-sm">
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          Professional quality deliverables
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          Fast turnaround time
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          Clear communication throughout
                        </li>
                      </ul>
                    </div>

                    {/* What You'll Get */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">What You'll Get</h4>
                      <ul className="space-y-2 text-gray-600 text-sm">
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          High-quality {selectedGig.category.toLowerCase()} work
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          Source files and documentation
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          Revisions until you're satisfied
                        </li>
                      </ul>
                    </div>

                    {/* Order Button */}
                    <button className="w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200">
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard; 