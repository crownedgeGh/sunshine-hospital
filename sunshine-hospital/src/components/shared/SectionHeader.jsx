import { cn } from '@/lib/utils'

export default function SectionHeader({ label, title, description, className, align = 'center' }) {
  return (
    <div className={cn('mb-10', align === 'center' && 'text-center', className)}>
      {label && (
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-2 px-3 py-1 rounded-full bg-accent">
          {label}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mt-1 mb-3">{title}</h2>
      {description && (
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
