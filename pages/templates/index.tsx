import { useState, useEffect } from "react";
import HeaderLanding from "@/components/header/landing/HeaderLanding";
import FooterSeven from "@/components/footer/FooterSeven";
import CopyRightFive from "@/components/footer/CopyRightFive";
import Head from "next/head";
import { Search, Filter, ChevronDown, X, Loader2, Star, Users, Award, Zap, Sparkles, TrendingUp, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import { Playfair_Display, Inter } from 'next/font/google';

const playfair = Playfair_Display({ subsets: ['latin'] });
const inter = Inter({ subsets: ['latin'] });

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function TemplateGallery() {
  // State variables
  const [searchQuery, setSearchQuery] = useState("");
  const [templates, setTemplates] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [styles, setStyles] = useState<string[]>([]);
  const [formats, setFormats] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [filteredTemplates, setFilteredTemplates] = useState<any[]>([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch categories, styles, and formats on component mount
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        // Fetch categories
        const { data: categoriesData, error: categoriesError } = await supabase
          .from('categories')
          .select('name');
        
        if (categoriesError) throw new Error(`Categories error: ${categoriesError.message}`);
        setCategories(categoriesData.map(cat => cat.name));

        // Fetch enum values for styles
        const { data: stylesData, error: stylesError } = await supabase
          .rpc('get_template_styles');
        
        if (stylesError) throw new Error(`Styles error: ${stylesError.message}`);
        setStyles(stylesData);

        // Fetch enum values for formats
        const { data: formatsData, error: formatsError } = await supabase
          .rpc('get_template_formats');
        
        if (formatsError) throw new Error(`Formats error: ${formatsError.message}`);
        setFormats(formatsData);
        
      } catch (err: any) {
        console.error("Error fetching metadata:", err);
        setError(err.message);
      }
    };

    fetchMetadata();
  }, []);

  // Fetch templates
  useEffect(() => {
    const fetchTemplates = async () => {
      setIsLoading(true);
      try {
        // Basic query to get all templates with category names
        let query = supabase
          .from('templates')
          .select(`
            id, 
            name, 
            thumbnail_url,
            preview_url,
            style,
            format,
            is_popular,
            categories (name)
          `);

        // Apply category filter if any
        if (selectedCategories.length > 0) {
          const { data: categoryIds } = await supabase
            .from('categories')
            .select('id')
            .in('name', selectedCategories);
          
          if (categoryIds && categoryIds.length > 0) {
            query = query.in('category_id', categoryIds.map(c => c.id));
          }
        }
        
        // Apply style filter if any
        if (selectedStyles.length > 0) {
          query = query.in('style', selectedStyles);
        }
        
        // Apply format filter if any
        if (selectedFormats.length > 0) {
          query = query.in('format', selectedFormats);
        }
        
        const { data, error } = await query;
        
        if (error) throw error;
        
        // Transform the data to match the component's expected structure
        const transformedData = data.map(template => ({
          id: template.id,
          name: template.name,
          image: template.thumbnail_url,
          category: template.categories[0]?.name,
          style: template.style,
          format: template.format,
          popular: template.is_popular
        }));
        
        setTemplates(transformedData);
        
        // Apply search filter client-side
        if (searchQuery) {
          setFilteredTemplates(transformedData.filter(template =>
            template.name.toLowerCase().includes(searchQuery.toLowerCase())
          ));
        } else {
          setFilteredTemplates(transformedData);
        }
        
        setIsLoading(false);
      } catch (err: any) {
        console.error("Error fetching templates:", err);
        setError(err.message);
        setIsLoading(false);
      }
    };

    fetchTemplates();
  }, [selectedCategories, selectedStyles, selectedFormats]);

  // Filter templates when search query changes
  useEffect(() => {
    if (templates.length > 0) {
      const filtered = templates.filter(template =>
        template.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredTemplates(filtered);
    }
  }, [searchQuery, templates]);

  // Toggle functions for filters
  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const toggleStyle = (style: string) => {
    if (selectedStyles.includes(style)) {
      setSelectedStyles(selectedStyles.filter(s => s !== style));
    } else {
      setSelectedStyles([...selectedStyles, style]);
    }
  };

  const toggleFormat = (format: string) => {
    if (selectedFormats.includes(format)) {
      setSelectedFormats(selectedFormats.filter(f => f !== format));
    } else {
      setSelectedFormats([...selectedFormats, format]);
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedStyles([]);
    setSelectedFormats([]);
  };

  return (
    <div className={`min-h-screen bg-white ${inter.className}`}>
      <Head>
        <title>Professional Certificate Templates | 500+ Designs for Every Industry | Certopus</title>
        <meta name="description" content="Discover 500+ professional certificate templates for education, business, and organizations. Easy customization, instant download, and industry-specific designs. Start creating certificates in minutes." />
        <meta name="keywords" content="certificate templates, professional certificates, custom certificates, education certificates, business certificates, award templates, completion certificates, training certificates" />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://certopus.com/templates" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://certopus.com/templates" />
        <meta property="og:title" content="Professional Certificate Templates | 500+ Designs for Every Industry | Certopus" />
        <meta property="og:description" content="Discover 500+ professional certificate templates for education, business, and organizations. Easy customization, instant download, and industry-specific designs." />
        <meta property="og:image" content="https://certopus.com/images/templates-gallery-preview.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Certopus" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://certopus.com/templates" />
        <meta name="twitter:title" content="Professional Certificate Templates | 500+ Designs for Every Industry | Certopus" />
        <meta name="twitter:description" content="Discover 500+ professional certificate templates for education, business, and organizations. Easy customization, instant download, and industry-specific designs." />
        <meta name="twitter:image" content="https://certopus.com/images/templates-gallery-preview.jpg" />
        <meta name="twitter:site" content="@certopus" />
        <meta name="twitter:creator" content="@certopus" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Professional Certificate Templates",
            "description": "Discover 500+ professional certificate templates for education, business, and organizations. Easy customization, instant download, and industry-specific designs.",
            "url": "https://certopus.com/templates",
            "mainEntity": {
              "@type": "ItemList",
              "name": "Certificate Templates",
              "description": "Professional certificate templates for all industries",
              "numberOfItems": 500,
              "itemListElement": [
                {
                  "@type": "Product",
                  "name": "Certificate Templates",
                  "description": "Professional certificate templates with easy customization",
                  "brand": {
                    "@type": "Brand",
                    "name": "Certopus"
                  },
                  "category": "Digital Templates",
                  "offers": {
                    "@type": "Offer",
                    "availability": "https://schema.org/InStock",
                    "price": "0",
                    "priceCurrency": "USD"
                  }
                }
              ]
            },
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://certopus.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Templates",
                  "item": "https://certopus.com/templates"
                }
              ]
            }
          })}
        </script>
      </Head>
      
      <HeaderLanding showLoginButton={true} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-3 mb-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-orange-100">
              <Sparkles className="w-4 h-4 text-orange-600" />
              <span className="text-sm font-medium text-orange-600">500+ Templates</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-green-100">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-600">Industry Approved</span>
            </div>
          </div>
          
          <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 ${playfair.className}`}>
            Professional Certificate
            <span className="block" style={{ color: '#ff6e30' }}>Templates</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Discover our collection of expertly designed certificate templates for education, business, and organizations. 
            Create stunning certificates in minutes with our easy-to-use customization tools.
          </p>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="w-5 h-5" style={{ color: '#ff6e30' }} />
              <span className="font-semibold">500K+</span>
              <span>Certificates Issued</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Award className="w-5 h-5" style={{ color: '#34585A' }} />
              <span className="font-semibold">2900+</span>
              <span>Organizations</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="font-semibold">4.9/5</span>
              <span>Customer Rating</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <TrendingUp className="w-5 h-5" style={{ color: '#AB5762' }} />
              <span className="font-semibold">82</span>
              <span>Countries</span>
            </div>
          </div>
        </div>
        
        {/* Search and Filter Section */}
        <div className="mb-12 bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates by name, category, or industry..."
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:border-gray-300 text-lg"
                style={{ '--tw-ring-color': '#ff6e30' } as React.CSSProperties}
              />
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowMobileFilters(true)}
                className="flex items-center text-white rounded-xl px-6 py-4 text-sm font-medium hover:opacity-90 transition-colors"
                style={{ backgroundColor: '#ff6e30' }}
              >
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </button>
              
              {(selectedCategories.length > 0 || selectedStyles.length > 0 || selectedFormats.length > 0) && (
                <button 
                  onClick={resetFilters}
                  className="flex items-center bg-gray-100 text-gray-700 rounded-xl px-6 py-4 text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  <X className="h-4 w-4 mr-2" />
                  Clear All
                </button>
              )}
            </div>
          </div>
          
          {/* Active Filters */}
          {(selectedCategories.length > 0 || selectedStyles.length > 0 || selectedFormats.length > 0) && (
            <div className="mt-6 flex flex-wrap gap-2">
              {selectedCategories.map(category => (
                <span key={category} className="inline-flex items-center px-3 py-1 rounded-full text-sm text-white" style={{ backgroundColor: '#ff6e30' }}>
                  {category}
                  <X className="ml-1 h-3 w-3 cursor-pointer" onClick={() => {
                    setSelectedCategories(prev => prev.filter(c => c !== category));
                  }} />
                </span>
              ))}
              {selectedStyles.map(style => (
                <span key={style} className="inline-flex items-center px-3 py-1 rounded-full text-sm text-white" style={{ backgroundColor: '#34585A' }}>
                  {style}
                  <X className="ml-1 h-3 w-3 cursor-pointer" onClick={() => {
                    setSelectedStyles(prev => prev.filter(s => s !== style));
                  }} />
                </span>
              ))}
              {selectedFormats.map(format => (
                <span key={format} className="inline-flex items-center px-3 py-1 rounded-full text-sm text-white" style={{ backgroundColor: '#AB5762' }}>
                  {format}
                  <X className="ml-1 h-3 w-3 cursor-pointer" onClick={() => {
                    setSelectedFormats(prev => prev.filter(f => f !== format));
                  }} />
                </span>
              ))}
            </div>
          )}
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile filter panel */}
          {showMobileFilters && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
              <div className="bg-white h-full w-80 p-6 overflow-y-auto shadow-2xl">
                <div className="flex justify-between items-center mb-8">
                  <h2 className={`text-xl font-bold text-gray-900 ${playfair.className}`}>Filters</h2>
                  <button 
                    onClick={() => setShowMobileFilters(false)}
                    className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                {/* Category Filter */}
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Category</h3>
                  <div className="space-y-3">
                    {categories.map(category => (
                      <div key={category} className="flex items-center">
                        <input
                          id={`mobile-category-${category}`}
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() => toggleCategory(category)}
                          className="h-4 w-4 rounded border-gray-300 focus:ring-2"
                          style={{ '--tw-ring-color': '#ff6e30', accentColor: '#ff6e30' } as React.CSSProperties}
                        />
                        <label htmlFor={`mobile-category-${category}`} className="ml-3 text-sm text-gray-700 hover:text-gray-900 cursor-pointer">
                          {category}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Style Filter */}
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Style</h3>
                  <div className="space-y-3">
                    {styles.map(style => (
                      <div key={style} className="flex items-center">
                        <input
                          id={`mobile-style-${style}`}
                          type="checkbox"
                          checked={selectedStyles.includes(style)}
                          onChange={() => toggleStyle(style)}
                          className="h-4 w-4 rounded border-gray-300 focus:ring-2"
                          style={{ '--tw-ring-color': '#34585A', accentColor: '#34585A' } as React.CSSProperties}
                        />
                        <label htmlFor={`mobile-style-${style}`} className="ml-3 text-sm text-gray-700 hover:text-gray-900 cursor-pointer">
                          {style}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Format Filter */}
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Format</h3>
                  <div className="space-y-3">
                    {formats.map(format => (
                      <div key={format} className="flex items-center">
                        <input
                          id={`mobile-format-${format}`}
                          type="checkbox"
                          checked={selectedFormats.includes(format)}
                          onChange={() => toggleFormat(format)}
                          className="h-4 w-4 rounded border-gray-300 focus:ring-2"
                          style={{ '--tw-ring-color': '#AB5762', accentColor: '#AB5762' } as React.CSSProperties}
                        />
                        <label htmlFor={`mobile-format-${format}`} className="ml-3 text-sm text-gray-700 hover:text-gray-900 cursor-pointer">
                          {format}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3 pt-6 border-t border-gray-200">
                  <button 
                    onClick={resetFilters}
                    className="flex-1 bg-gray-100 text-gray-700 rounded-xl px-4 py-3 text-sm font-medium hover:bg-gray-200 transition-colors"
                  >
                    Clear All
                  </button>
                  <button 
                    onClick={() => setShowMobileFilters(false)}
                    className="flex-1 text-white rounded-xl px-4 py-3 text-sm font-medium hover:opacity-90 transition-colors"
                    style={{ backgroundColor: '#ff6e30' }}
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block w-80 bg-white rounded-2xl shadow-lg p-8 border border-gray-100 h-fit sticky top-8">
            <h2 className={`text-xl font-bold text-gray-900 mb-6 ${playfair.className}`}>Filters</h2>
            
            {/* Category Filter */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Category</h3>
              <div className="space-y-3">
                {categories.map(category => (
                  <div key={category} className="flex items-center">
                    <input
                      id={`desktop-category-${category}`}
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => toggleCategory(category)}
                      className="h-4 w-4 rounded border-gray-300 focus:ring-2"
                      style={{ '--tw-ring-color': '#ff6e30', accentColor: '#ff6e30' } as React.CSSProperties}
                    />
                    <label htmlFor={`desktop-category-${category}`} className="ml-3 text-sm text-gray-700 hover:text-gray-900 cursor-pointer">
                      {category}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Style Filter */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Style</h3>
              <div className="space-y-3">
                {styles.map(style => (
                  <div key={style} className="flex items-center">
                    <input
                      id={`desktop-style-${style}`}
                      type="checkbox"
                      checked={selectedStyles.includes(style)}
                      onChange={() => toggleStyle(style)}
                      className="h-4 w-4 rounded border-gray-300 focus:ring-2"
                      style={{ '--tw-ring-color': '#34585A', accentColor: '#34585A' } as React.CSSProperties}
                    />
                    <label htmlFor={`desktop-style-${style}`} className="ml-3 text-sm text-gray-700 hover:text-gray-900 cursor-pointer">
                      {style}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Format Filter */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Format</h3>
              <div className="space-y-3">
                {formats.map(format => (
                  <div key={format} className="flex items-center">
                    <input
                      id={`desktop-format-${format}`}
                      type="checkbox"
                      checked={selectedFormats.includes(format)}
                      onChange={() => toggleFormat(format)}
                      className="h-4 w-4 rounded border-gray-300 focus:ring-2"
                      style={{ '--tw-ring-color': '#AB5762', accentColor: '#AB5762' } as React.CSSProperties}
                    />
                    <label htmlFor={`desktop-format-${format}`} className="ml-3 text-sm text-gray-700 hover:text-gray-900 cursor-pointer">
                      {format}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Clear Filters Button */}
            <button
              onClick={resetFilters}
              className="w-full bg-gray-100 text-gray-700 rounded-xl px-4 py-3 text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
          
          {/* Templates Grid */}
          <div className="flex-1">
            {/* Loading State */}
            {isLoading && (
              <div className="flex justify-center items-center py-16">
                <div className="flex items-center space-x-3">
                  <Loader2 className="h-8 w-8 animate-spin" style={{ color: '#ff6e30' }} />
                  <span className="text-gray-600 font-medium">Loading templates...</span>
                </div>
              </div>
            )}
            
            {/* Error State */}
            {error && (
              <div className="text-center py-16">
                <div className="max-w-md mx-auto bg-red-50 rounded-lg p-6">
                  <p className="text-red-600 font-medium mb-2">Error loading templates</p>
                  <p className="text-red-500 text-sm">{error}</p>
                </div>
              </div>
            )}
            
            {/* No Results State */}
            {!isLoading && !error && filteredTemplates.length === 0 && (
              <div className="text-center py-16">
                <div className="max-w-md mx-auto">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className={`text-lg font-medium text-gray-900 mb-2 ${playfair.className}`}>No templates found</h3>
                  <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
                  <button
                    onClick={resetFilters}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Clear all filters
                  </button>
                </div>
              </div>
            )}
            
            {/* Templates Grid */}
            {!isLoading && !error && filteredTemplates.length > 0 && (
              <>
                <div className="mb-6 flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''}
                  </p>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span>Sort by:</span>
                    <select className="border-gray-300 rounded-md text-sm focus:ring-2 focus:border-gray-300" 
                            style={{ '--tw-ring-color': '#ff6e30' } as React.CSSProperties}>
                      <option>Most Popular</option>
                      <option>Newest</option>
                      <option>Name A-Z</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredTemplates.map((template) => (
                    <div key={template.id} className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                      <Link href={`/templates/${template.id}`} className="block">
                        <div className="relative">
                          <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                            <img
                              src={template.image || '/images/placeholder-template.jpg'}
                              alt={template.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          
                          {/* Overlay on hover */}
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300 flex items-center justify-center">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <div className="bg-white rounded-full p-3 shadow-lg">
                                <ArrowRight className="h-6 w-6" style={{ color: '#ff6e30' }} />
                              </div>
                            </div>
                          </div>
                          
                          {/* Premium badge */}
                          {template.popular && (
                            <div className="absolute top-4 left-4">
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white" style={{ backgroundColor: '#ff6e30' }}>
                                <Sparkles className="w-3 h-3 mr-1" />
                                Popular
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className={`text-lg font-semibold text-gray-900 transition-colors ${playfair.className}`} 
                                style={{ color: 'inherit' }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = '#ff6e30')}
                                onMouseLeave={(e) => (e.currentTarget.style.color = 'inherit')}>
                              {template.name}
                            </h3>
                            <Star className="h-5 w-5 text-yellow-400 fill-current" />
                          </div>
                          
                          <div className="flex items-center text-sm text-gray-600 mb-3">
                            <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-800 mr-2">
                              {template.category || 'General'}
                            </span>
                            <span className="text-gray-400">•</span>
                            <span className="ml-2">{template.style || 'Professional'}</span>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-sm text-gray-600">
                              <Users className="h-4 w-4 mr-1" />
                              <span>{Math.floor(Math.random() * 1000) + 100} downloads</span>
                            </div>
                            <div className="flex items-center text-sm font-medium" style={{ color: '#ff6e30' }}>
                              <span>Customize</span>
                              <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
        
        {/* Features Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-bold text-gray-900 mb-4 ${playfair.className}`}>
              Why Choose Certopus?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted by leading organizations worldwide for professional certificate creation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#ff6e30' + '20' }}>
                <Zap className="h-8 w-8" style={{ color: '#ff6e30' }} />
              </div>
              <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${playfair.className}`}>Lightning Fast</h3>
              <p className="text-gray-600">Create professional certificates in under 5 minutes with our intuitive editor</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#34585A' + '20' }}>
                <Award className="h-8 w-8" style={{ color: '#34585A' }} />
              </div>
              <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${playfair.className}`}>Industry Standard</h3>
              <p className="text-gray-600">Templates designed by professionals and approved by industry experts</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#AB5762' + '20' }}>
                <Users className="h-8 w-8" style={{ color: '#AB5762' }} />
              </div>
              <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${playfair.className}`}>Bulk Creation</h3>
              <p className="text-gray-600">Generate hundreds of certificates at once with our bulk creation tools</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#3D2F5D' + '20' }}>
                <CheckCircle className="h-8 w-8" style={{ color: '#3D2F5D' }} />
              </div>
              <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${playfair.className}`}>Verified Digital</h3>
              <p className="text-gray-600">Verified certificates that can be instantly validated online</p>
            </div>
          </div>
        </section>
      </main>
      
      <div className="max-w-7xl mx-auto px-6 pb-8">
        <FooterSeven />
        <CopyRightFive />
      </div>
    </div>
  );
}
