import { useState } from 'react';
import { Search, ChevronRight, User, Calendar, Tag } from 'lucide-react';
import blogPosts from '../data/blogPosts.json';
import styles from './BlogPage.module.css';

const CATEGORIES = ['All', 'Travel Guides', 'Food Reviews', 'Culture', 'Tips & Tricks'];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter(p => p.category === activeCategory);

  const featured = blogPosts[0];

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className="container">
          <div className={styles.headerInner}>
            <div>
              <h1>Halal Travel Blog</h1>
              <p>Discover the best halal food, travel tips, and cultural insights around the world.</p>
            </div>
            <div className={styles.searchBox}>
              <Search size={18} />
              <input type="text" placeholder="Search articles..." />
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 64 }}>
        {/* Categories */}
        <div className={styles.categories}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`${styles.catBtn} ${activeCategory === cat ? styles.catBtnActive : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post (Only show on 'All') */}
        {activeCategory === 'All' && featured && (
          <div className={styles.featured}>
            <div className={styles.featuredImgWrap}>
              <img src={featured.image} alt={featured.title} className={styles.featuredImg} />
            </div>
            <div className={styles.featuredContent}>
              <span className={styles.categoryBadge}>{featured.category}</span>
              <h2 className={styles.featuredTitle}>{featured.title}</h2>
              <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
              <div className={styles.postMeta}>
                <span><User size={14} /> {featured.author}</span>
                <span><Calendar size={14} /> {featured.date}</span>
                <span><Clock size={14} /> {featured.read_time}</span>
              </div>
              <button className="btn btn-outline" style={{ marginTop: 24 }}>Read Full Article <ChevronRight size={16} /></button>
            </div>
          </div>
        )}

        {/* Post Grid */}
        <div className={styles.grid}>
          {filteredPosts.map((post, i) => {
            if (activeCategory === 'All' && i === 0) return null; // Skip featured
            return (
              <div key={post.id} className={styles.card}>
                <div className={styles.cardImgWrap}>
                  <img src={post.image} alt={post.title} className={styles.cardImg} />
                  <span className={styles.cardCategory}>{post.category}</span>
                </div>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{post.title}</h3>
                  <p className={styles.cardExcerpt}>{post.excerpt}</p>
                  <div className={styles.postMeta}>
                    <span><User size={14} /> {post.author}</span>
                    <span><Calendar size={14} /> {post.date}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Simple clock icon component for this file
function Clock(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size} height={props.size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  )
}
