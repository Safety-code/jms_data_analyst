import { useState } from 'react'
import { MEDIUM_PROFILE_URL, blogCategories, posts } from '../data/posts'

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredPosts =
    activeCategory === 'All'
      ? posts
      : posts.filter((post) => post.category === activeCategory)

  return (
    <main className="page-shell pt-32 pb-section-gap grow">
      <header className="glass-panel mx-auto mb-12 max-w-4xl rounded-3xl px-8 py-11 text-center md:px-12">
        <div>
          <p className="font-label-caps text-label-caps font-extrabold uppercase tracking-widest text-secondary mb-4">
            Technical Writing on Medium
          </p>
          <h1 className="font-display text-display font-extrabold text-on-surface">
            Computer networking labs, Linux &amp; security write-ups.
          </h1>
          <p className="mx-auto font-body-lg text-body-lg font-semibold text-on-surface-variant mt-4 max-w-3xl">
            Step-by-step Cisco Packet Tracer topologies, OverTheWire Bandit walkthroughs, and Kali
            Linux guides published on Medium.
          </p>
          <div className="mt-7 flex justify-center">
            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="vibrant-button inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 font-label-caps text-[14px] font-extrabold uppercase tracking-wider text-white transition-all duration-200"
            >
              Follow @jomens136 on Medium
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
            </a>
          </div>
        </div>
      </header>

      <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
        {blogCategories.map((category) => {
          const isSelected = activeCategory === category
          const count =
            category === 'All'
              ? posts.length
              : posts.filter((post) => post.category === category).length

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-2xl px-5 py-2.5 font-label-caps text-[13px] font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'vibrant-button text-white'
                  : 'border border-white/80 bg-white/75 text-on-surface-variant shadow-level-1 hover:bg-white hover:text-primary'
              }`}
            >
              {category} ({count})
            </button>
          )
        })}
      </div>

      <div className="grid gap-7 md:grid-cols-2">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="card-hover glass-panel group animate-fade-in-up flex h-full flex-col overflow-hidden rounded-3xl"
          >
            <a
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block aspect-16/9 w-full overflow-hidden border-b border-white/70 bg-surface-container-low"
            >
              <img
                src={post.image}
                alt={post.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </a>

            <div className="flex grow flex-col p-7 md:p-8">
              <div className="grow flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-label-caps text-label-caps font-extrabold uppercase tracking-wider text-secondary">
                    {post.category}
                  </span>
                  {post.featured && (
                    <span className="chip-vibrant rounded-full px-3 py-1 font-label-caps text-[11px] font-extrabold uppercase tracking-wider text-primary">
                      Latest Lab
                    </span>
                  )}
                  {post.pinned && (
                    <span className="chip-vibrant rounded-full px-3 py-1 font-label-caps text-[11px] font-extrabold uppercase tracking-wider text-secondary">
                      Pinned on Medium
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-on-surface-variant">
                  <span className="font-data-mono text-data-mono font-bold text-on-surface-variant">
                    {post.date}
                  </span>
                  <span className="text-outline-variant font-bold">·</span>
                  <span className="font-data-mono text-data-mono font-bold text-on-surface-variant">
                    {post.readTime}
                  </span>
                </div>

                <h2 className="font-headline-md text-headline-md font-extrabold text-on-surface transition-colors duration-200 group-hover:text-primary">
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline decoration-2 underline-offset-4"
                  >
                    {post.title}
                  </a>
                </h2>

                <p className="font-body-md text-body-md font-semibold text-on-surface-variant line-clamp-3 grow">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="chip-vibrant rounded-2xl px-3 py-1 font-data-mono text-[13px] font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 font-label-caps text-[14px] font-extrabold uppercase tracking-wider text-primary transition-colors duration-200 hover:text-secondary"
              >
                Read on Medium
                <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
