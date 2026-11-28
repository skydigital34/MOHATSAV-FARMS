import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, 
  ZoomIn, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Calendar,
  ArrowRight,
  ArrowLeft,
  Maximize2
} from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Photos (27)' },
  { id: 'hall', label: 'AC Banquet Hall' },
  { id: 'lawn', label: 'Outdoor Lawn' },
  { id: 'celebrations', label: 'Weddings & Celebrations' },
  { id: 'amenities', label: 'Dining & Suites' }
];

const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Grand Celebration Stage',
    category: 'hall',
    categoryLabel: 'AC Banquet Hall',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854922/WhatsApp_Image_2026-11-27_at_5.31.49_PM.jpg',
    spanClass: 'gallery-item-featured',
    description: 'Centrally air-conditioned 3,000 sq ft banquet hall featuring elegant stage illumination and acoustic clarity.'
  },
  {
    id: 2,
    title: '8,000 Sq Ft Open Lawn',
    category: 'lawn',
    categoryLabel: 'Outdoor Lawn',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854921/WhatsApp_Image_2026-11-27_at_5.31.49_PM_6.jpg',
    spanClass: 'gallery-item-tall',
    description: 'Expansive manicured open lawn under the sky, ideal for grand evening receptions and open-air gatherings.'
  },
  {
    id: 3,
    title: 'Ceremonial Stage Setup',
    category: 'celebrations',
    categoryLabel: 'Weddings',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854920/WhatsApp_Image_2026-11-27_at_5.31.49_PM_4.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Exquisite custom floral mandapam and backdrop designed for traditional rituals and memorable ceremonies.'
  },
  {
    id: 4,
    title: 'Royal Reception Ambience',
    category: 'celebrations',
    categoryLabel: 'Celebrations',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854921/WhatsApp_Image_2026-11-27_at_5.31.49_PM_5.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Atmospheric lighting and bespoke event decorations creating a magical setting for family milestones.'
  },
  {
    id: 5,
    title: 'Spacious Hall Seating',
    category: 'hall',
    categoryLabel: 'AC Banquet Hall',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854920/WhatsApp_Image_2026-11-27_at_5.31.49_PM_2.jpg',
    spanClass: 'gallery-item-wide',
    description: 'Comfortable banquet seating arrangements accommodating up to 200 seated and 350 floating guests with ease.'
  },
  {
    id: 6,
    title: 'Lawn Evening Fairylights',
    category: 'lawn',
    categoryLabel: 'Outdoor Lawn',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854920/WhatsApp_Image_2026-11-27_at_5.31.49_PM_3.jpg',
    spanClass: 'gallery-item-tall',
    description: 'Charming tree fairylights and landscape illumination transforming the evening into an unforgettable festival.'
  },
  {
    id: 7,
    title: 'Traditional Mandapam Decor',
    category: 'celebrations',
    categoryLabel: 'Weddings',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854919/WhatsApp_Image_2026-11-27_at_5.31.49_PM_1.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Authentic cultural elements crafted for South Indian marriage ceremonies and sacred muhurtham rites.'
  },
  {
    id: 8,
    title: 'Scenic Lawn Pathway',
    category: 'lawn',
    categoryLabel: 'Outdoor Lawn',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854919/WhatsApp_Image_2026-11-27_at_5.31.48_PM_2.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Picturesque landscaped pathways offering stunning natural angles for wedding photography and couple shoots.'
  },
  {
    id: 9,
    title: 'Grand Hall Interior Overview',
    category: 'hall',
    categoryLabel: 'AC Banquet Hall',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854918/WhatsApp_Image_2026-11-27_at_5.31.47_PM.jpg',
    spanClass: 'gallery-item-featured',
    description: 'Panoramic view of the climate-controlled indoor celebration hall, engineered for comfort across all seasons.'
  },
  {
    id: 10,
    title: 'Dining & Buffet Arena',
    category: 'amenities',
    categoryLabel: 'Dining',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854918/WhatsApp_Image_2026-11-27_at_5.31.47_PM_3.jpg',
    spanClass: 'gallery-item-standard',
    description: '3,000 sq ft dedicated dining area designed for both traditional banana-leaf service and buffet feasts.'
  },
  {
    id: 11,
    title: 'Aesthetic Event Details',
    category: 'celebrations',
    categoryLabel: 'Celebrations',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854917/WhatsApp_Image_2026-11-27_at_5.31.47_PM_2.jpg',
    spanClass: 'gallery-item-tall',
    description: 'Finely curated floral arrangements and welcoming entryway decorations tailored to your event theme.'
  },
  {
    id: 12,
    title: 'Lush Green Boundary',
    category: 'lawn',
    categoryLabel: 'Outdoor Lawn',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854916/WhatsApp_Image_2026-11-27_at_5.31.46_PM.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Bordered by lush natural flora and coconut palms providing privacy and serene country ambience in Veerakeralam.'
  },
  {
    id: 13,
    title: 'Stage Spotlight View',
    category: 'hall',
    categoryLabel: 'AC Banquet Hall',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854916/WhatsApp_Image_2026-11-27_at_5.31.47_PM_1.jpg',
    spanClass: 'gallery-item-wide',
    description: 'Elevated stage platform ensuring clear line-of-sight for every guest during felicitation and rituals.'
  },
  {
    id: 14,
    title: 'Garden Party Setup',
    category: 'lawn',
    categoryLabel: 'Outdoor Lawn',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854916/WhatsApp_Image_2026-11-27_at_5.31.46_PM_1.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Versatile open-air garden space configured for outdoor games, musical nights, and interactive stalls.'
  },
  {
    id: 15,
    title: 'Executive Bridal Suite',
    category: 'amenities',
    categoryLabel: 'Suites & Rooms',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854916/WhatsApp_Image_2026-11-27_at_5.31.46_PM_2.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Air-conditioned private preparation room equipped with full-length vanity mirror and attached bath.'
  },
  {
    id: 16,
    title: 'Daylight Venue Perspective',
    category: 'lawn',
    categoryLabel: 'Outdoor Lawn',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854916/WhatsApp_Image_2026-11-27_at_5.29.42_PM.jpg',
    spanClass: 'gallery-item-featured',
    description: 'Sunlit panoramic view of the expansive outdoor venue grounds capturing natural beauty and openness.'
  },
  {
    id: 17,
    title: 'Festive Celebration Corner',
    category: 'celebrations',
    categoryLabel: 'Celebrations',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854915/WhatsApp_Image_2026-11-27_at_5.29.42_PM_3.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Dedicated celebration corner perfect for birthday photo-ops, baby shower moments, and family portraits.'
  },
  {
    id: 18,
    title: 'Venue Entrance Grandeur',
    category: 'amenities',
    categoryLabel: 'Suites & Facilities',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854915/WhatsApp_Image_2026-11-27_at_5.29.41_PM.jpg',
    spanClass: 'gallery-item-tall',
    description: 'Welcoming entrance with convenient vehicle drop-off and dedicated parking access for guest convenience.'
  },
  {
    id: 19,
    title: 'Indoor Ceiling & Lighting',
    category: 'hall',
    categoryLabel: 'AC Banquet Hall',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854915/WhatsApp_Image_2026-11-27_at_5.29.42_PM_2.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Modern warm-toned ambient lighting fixtures creating a regal, comfortable atmosphere inside the hall.'
  },
  {
    id: 20,
    title: 'Lawn Receptions Setup',
    category: 'lawn',
    categoryLabel: 'Outdoor Lawn',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854915/WhatsApp_Image_2026-11-27_at_5.29.42_PM_4.jpg',
    spanClass: 'gallery-item-wide',
    description: 'Under-the-stars reception seating arrangement accommodating up to 800 floating guests comfortably.'
  },
  {
    id: 21,
    title: 'Catering & Service Section',
    category: 'amenities',
    categoryLabel: 'Dining',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854915/WhatsApp_Image_2026-11-27_at_5.29.42_PM_5.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Seamless service corridors enabling prompt catering coordination and live food counters.'
  },
  {
    id: 22,
    title: 'Milestone Event Backdrops',
    category: 'celebrations',
    categoryLabel: 'Celebrations',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854915/WhatsApp_Image_2026-11-27_at_5.29.42_PM_1.jpg',
    spanClass: 'gallery-item-tall',
    description: 'Personalized ceremonial backdrops reflecting family traditions, puberty ceremonies, and anniversaries.'
  },
  {
    id: 23,
    title: 'Comfort Guest Rooms',
    category: 'amenities',
    categoryLabel: 'Suites & Rooms',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854914/WhatsApp_Image_2026-11-27_at_5.29.41_PM_1.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Four well-maintained air-conditioned suites available for family stay and bride-groom rejuvenation.'
  },
  {
    id: 24,
    title: 'Hall Stage Artistry',
    category: 'hall',
    categoryLabel: 'AC Banquet Hall',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854915/WhatsApp_Image_2026-11-27_at_5.29.41_PM_4.jpg',
    spanClass: 'gallery-item-featured',
    description: 'Bespoke stage styling crafted to bring your dream wedding decor and colors to vibrant life.'
  },
  {
    id: 25,
    title: 'Evening Venue Illumination',
    category: 'lawn',
    categoryLabel: 'Outdoor Lawn',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854914/WhatsApp_Image_2026-11-27_at_5.29.41_PM_5.jpg',
    spanClass: 'gallery-item-standard',
    description: 'Stunning perimeter and pathway floodlighting ensuring safety and a welcoming nighttime presence.'
  },
  {
    id: 26,
    title: 'Corporate & Social Gatherings',
    category: 'celebrations',
    categoryLabel: 'Celebrations',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854914/WhatsApp_Image_2026-11-27_at_5.29.41_PM_3.jpg',
    spanClass: 'gallery-item-wide',
    description: 'Professional space setup suitable for community meetings, company off-sites, and reunions.'
  },
  {
    id: 27,
    title: 'Full Venue Combo Experience',
    category: 'amenities',
    categoryLabel: 'Suites & Facilities',
    src: 'https://res.cloudinary.com/wghv8qbh/image/upload/v1795854914/WhatsApp_Image_2026-11-27_at_5.29.41_PM_2.jpg',
    spanClass: 'gallery-item-tall',
    description: 'Combined hall, lawn, dining, and suite access delivering a total capacity of up to 1,200 guests.'
  }
];

export default function Gallery({ onNavigate, isDynamicView = false, onBackToHome }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);

  const filteredItems = activeCategory === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const openLightbox = (index) => {
    setActiveLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setActiveLightboxIndex(null);
    document.body.style.overflow = 'unset';
  }, []);

  const handleNext = useCallback((e) => {
    if (e) e.stopPropagation();
    setActiveLightboxIndex((prev) => 
      prev !== null ? (prev + 1) % filteredItems.length : null
    );
  }, [filteredItems.length]);

  const handlePrev = useCallback((e) => {
    if (e) e.stopPropagation();
    setActiveLightboxIndex((prev) => 
      prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null
    );
  }, [filteredItems.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeLightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex, closeLightbox, handleNext, handlePrev]);

  // Cleanup overflow on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBookClick = () => {
    closeLightbox();
    if (onNavigate) {
      onNavigate('contact');
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentItem = activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  return (
    <section className={`gallery-section ${isDynamicView ? 'dynamic-gallery-page' : ''}`} id="gallery">
      {/* Background Ambience */}
      <div className="gallery-bg-glow"></div>
      
      <div className="section-container">
        {/* Dynamic Breadcrumb Bar */}
        {isDynamicView && (
          <div className="gallery-dynamic-breadcrumb-bar">
            <button 
              type="button" 
              className="gallery-back-btn" 
              onClick={onBackToHome || (() => onNavigate && onNavigate('home'))}
            >
              <ArrowLeft size={16} />
              <span>Back to Home Overview</span>
            </button>
            <div className="gallery-breadcrumb-meta">
              <span>{GALLERY_ITEMS.length} High-Resolution Venue Photos</span>
            </div>
          </div>
        )}

        {/* Section Header */}
        <div className="section-header-center">
          <span className="section-tag">
            <Camera size={13} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            PHOTO GALLERY
          </span>
          <h2 className="section-title">
            MAHOTSAV FARMS<br />
            <span className="highlight-serif">EXCLUSIVE PHOTO GALLERY</span>
          </h2>
          <div className="header-divider-center">
            <Sparkles className="divider-icon-center" size={14} />
          </div>
          <p className="section-desc-center">
            Explore authentic moments and venue views from Mahotsav Farms in Veerakeralam, Coimbatore. From our 3,000 sq ft AC Banquet Hall and 8,000 sq ft open lawn to luxury bridal suites and grand dining facilities.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="gallery-filters-wrapper">
          <div className="gallery-filters-bar">
            {CATEGORIES.map(category => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  className={`gallery-filter-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                  type="button"
                >
                  {category.label}
                  {isActive && (
                    <motion.div 
                      layoutId="activeFilterPill"
                      className="gallery-filter-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Bento Grid */}
        <motion.div 
          layout
          className="gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 15 }}
                transition={{ duration: 0.45, delay: index * 0.03 }}
                className={`gallery-card ${item.spanClass}`}
                onClick={() => openLightbox(index)}
              >
                <div className="gallery-card-inner">
                  {/* Image */}
                  <img 
                    src={item.src} 
                    alt={item.title} 
                    className="gallery-card-img"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="gallery-card-overlay"></div>

                  {/* Category Pill Tag */}
                  <span className="gallery-card-pill">{item.categoryLabel}</span>

                  {/* Zoom Action Icon */}
                  <div className="gallery-card-zoom-btn">
                    <Maximize2 size={16} />
                  </div>

                  {/* Bottom Text Content */}
                  <div className="gallery-card-info">
                    <h3 className="gallery-card-title">{item.title}</h3>
                    <p className="gallery-card-desc">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Banner CTA */}
        <motion.div 
          className="gallery-cta-banner"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="gallery-cta-content">
            <h3 className="gallery-cta-heading">Love What You See?</h3>
            <p className="gallery-cta-sub">
              Schedule an in-person venue tour in Veerakeralam, Coimbatore or check availability for your special event date.
            </p>
          </div>
          <div className="gallery-cta-actions">
            <button 
              type="button" 
              className="btn-primary" 
              onClick={handleBookClick}
            >
              <span>Book Venue Consultation</span>
              <ArrowRight size={15} style={{ marginLeft: '8px' }} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxIndex !== null && currentItem && (
          <motion.div 
            className="gallery-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button 
              className="lightbox-close-btn"
              onClick={closeLightbox}
              aria-label="Close Lightbox"
            >
              <X size={24} />
            </button>

            {/* Previous Button */}
            <button 
              className="lightbox-nav-btn lightbox-prev-btn"
              onClick={handlePrev}
              aria-label="Previous Photo"
            >
              <ChevronLeft size={30} />
            </button>

            {/* Next Button */}
            <button 
              className="lightbox-nav-btn lightbox-next-btn"
              onClick={handleNext}
              aria-label="Next Photo"
            >
              <ChevronRight size={30} />
            </button>

            {/* Modal Dialog Content */}
            <motion.div 
              className="lightbox-modal-box"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Main Image Container */}
              <div className="lightbox-image-wrap">
                <img 
                  src={currentItem.src} 
                  alt={currentItem.title} 
                  className="lightbox-main-img"
                />
              </div>

              {/* Bottom Caption Bar */}
              <div className="lightbox-caption-bar">
                <div className="lightbox-caption-left">
                  <div className="lightbox-meta-row">
                    <span className="lightbox-category-tag">{currentItem.categoryLabel}</span>
                    <span className="lightbox-counter">
                      {String(activeLightboxIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="lightbox-title">{currentItem.title}</h3>
                  <p className="lightbox-desc">{currentItem.description}</p>
                </div>
                
                <div className="lightbox-caption-right">
                  <button 
                    type="button"
                    className="btn-lightbox-reserve"
                    onClick={handleBookClick}
                  >
                    <span>Reserve Date</span>
                    <ArrowRight size={14} style={{ marginLeft: '6px' }} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
