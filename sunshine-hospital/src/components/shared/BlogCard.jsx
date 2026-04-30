import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { RiCalendarLine, RiTimeLine, RiArrowRightLine } from 'react-icons/ri'

export default function BlogCard({ post }) {
  const date = new Date(post.date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Link to={`/blog/${post.slug}`}>
      <Card className="group hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 h-full flex flex-col">
        {/* Blog image */}
        <div className="h-44 rounded-t-lg overflow-hidden shrink-0 relative">
          {post.image ? (
            <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-accent to-muted flex items-center justify-center">
              <div className="text-center px-4">
                <Badge className="mb-2">{post.category}</Badge>
                <p className="text-xs text-muted-foreground line-clamp-2">{post.excerpt}</p>
              </div>
            </div>
          )}
          <div className="absolute top-3 left-3">
            <Badge>{post.category}</Badge>
          </div>
        </div>
        <CardContent className="p-5 flex flex-col flex-1">
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
            <span className="flex items-center gap-1">
              <RiCalendarLine className="h-3 w-3" />
              {date}
            </span>
            <span className="flex items-center gap-1">
              <RiTimeLine className="h-3 w-3" />
              {post.readTime}
            </span>
          </div>
          <h3 className="font-semibold text-foreground text-base leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2 flex-1">
            {post.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{post.excerpt}</p>
          <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
            <span className="text-xs text-muted-foreground">{post.author}</span>
            <span className="flex items-center gap-1 text-primary text-xs font-medium">
              Read More <RiArrowRightLine className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
