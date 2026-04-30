import { useParams, useNavigate } from 'react-router-dom'
import { blogPosts } from '@/data/blog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import BlogCard from '@/components/shared/BlogCard'
import { RiArrowLeftLine, RiCalendarLine, RiTimeLine } from 'react-icons/ri'

export default function BlogPostPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="py-32 text-center">
        <p className="text-muted-foreground text-lg">Article not found.</p>
        <Button className="mt-4" onClick={() => navigate('/blog')}>Back to Blog</Button>
      </div>
    )
  }

  const date = new Date(post.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
  const related = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3)
  const authorInitials = post.author.split(' ').map((n) => n[0]).join('').slice(0, 2)

  // Parse simple markdown-like content
  const renderContent = (text) => {
    return text.split('\n').map((line, i) => {
      line = line.trim()
      if (!line) return null
      if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-foreground mt-6 mb-2">{line.slice(3)}</h2>
      if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-foreground mt-6 mb-2">{line.slice(2)}</h1>
      return <p key={i} className="text-muted-foreground leading-relaxed mb-2">{line}</p>
    }).filter(Boolean)
  }

  return (
    <div className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Button variant="ghost" className="mb-6 -ml-2" onClick={() => navigate('/blog')}>
            <RiArrowLeftLine className="h-4 w-4 mr-1" /> Back to Blog
          </Button>

          <Badge className="mb-4">{post.category}</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 leading-tight">{post.title}</h1>
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{post.excerpt}</p>

          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                  {authorInitials}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold text-foreground">{post.author}</p>
                <p className="text-xs text-muted-foreground">{post.authorRole}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground ml-auto">
              <span className="flex items-center gap-1"><RiCalendarLine className="h-3 w-3" />{date}</span>
              <span className="flex items-center gap-1"><RiTimeLine className="h-3 w-3" />{post.readTime}</span>
            </div>
          </div>

          <Separator className="mb-8" />

          <div className="prose-like space-y-1">
            {renderContent(post.content)}
          </div>

          <Separator className="my-10" />

          {/* Related Posts */}
          {related.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-foreground mb-5">Related Articles</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {related.map((p) => (
                  <BlogCard key={p.id} post={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
