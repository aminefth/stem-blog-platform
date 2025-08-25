import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { STEM_CATEGORIES } from '@/types/blog'

export function CategoryNavigation() {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6 text-stem-dark-blue dark:text-stem-pale-blue">
        Explore Categories
      </h2>
      <div className="flex flex-wrap gap-3">
        {Object.entries(STEM_CATEGORIES).map(([key, { name, icon: Icon }]) => (
          <Button
            key={key}
            variant="outline"
            className={cn(
              'rounded-full px-4 py-2 text-sm font-medium transition-colors',
              'border-stem-blue/20 text-stem-blue hover:bg-stem-blue/10',
              'dark:border-stem-pale-blue/30 dark:text-stem-pale-blue dark:hover:bg-stem-pale-blue/10',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stem-blue',
              'dark:focus-visible:ring-stem-pale-blue'
            )}
          >
            <Icon className="mr-2 h-4 w-4" />
            {name}
          </Button>
        ))}
      </div>
    </section>
  )
}
