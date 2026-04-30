import { useState } from 'react'
import SectionHeader from '@/components/shared/SectionHeader'
import BlogCard from '@/components/shared/BlogCard'
import { blogPosts } from '@/data/blog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { RiSearchLine } from 'react-icons/ri'

export default function BlogPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const categories = ['All', ...Array.from(new Set(blogPosts.map((p) => p.category)))]
  const filtered = blogPosts.filter((p) => {
    const matchesCat = category === 'All' || p.category === category
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchesCat && matchesSearch
  })

  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeader
          label="Health Tips & News"
          title="Insights from Our Experts"
          description="Medically reviewed articles, tips, and updates from our team of specialist doctors."
        />

        <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mb-6">
          <div className="relative flex-1">
            <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={category === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground">
            <RiSearchLine className="h-10 w-10 mx-auto mb-3 opacity-50" />
            <p>No articles found. Try a different search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
