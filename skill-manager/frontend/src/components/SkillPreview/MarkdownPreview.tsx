import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import { cn } from '@/lib/utils'

interface MarkdownPreviewProps {
  content: string
}

export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none break-words overflow-hidden" style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
      <ReactMarkdown
        rehypePlugins={[rehypeHighlight]}
        components={{
          h1: ({ className, node, ...props }) => (
            <h1 className={cn('text-2xl font-bold mt-6 mb-4 break-words', className)} {...props} />
          ),
          h2: ({ className, node, ...props }) => (
            <h2 className={cn('text-xl font-semibold mt-5 mb-3 break-words', className)} {...props} />
          ),
          h3: ({ className, node, ...props }) => (
            <h3 className={cn('text-lg font-medium mt-4 mb-2 break-words', className)} {...props} />
          ),
          p: ({ className, node, ...props }) => (
            <p className={cn('my-3 leading-7 break-words', className)} {...props} />
          ),
          ul: ({ className, node, ...props }) => (
            <ul className={cn('my-3 ml-6 list-disc break-words', className)} {...props} />
          ),
          ol: ({ className, node, ...props }) => (
            <ol className={cn('my-3 ml-6 list-decimal break-words', className)} {...props} />
          ),
          li: ({ className, node, ...props }) => (
            <li className={cn('mt-1 break-words', className)} {...props} />
          ),
          code: ({ className, children, node, ...props }) => {
            const match = /language-(\w+)/.exec(className || '')
            const isInline = !match
            if (isInline) {
              return (
                <code
                  className={cn(
                    'relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm',
                    className
                  )}
                  {...props}
                >
                  {children}
                </code>
              )
            }
            return (
              <code
                className={cn(
                  'block overflow-x-auto rounded-lg p-4 font-mono text-sm',
                  className
                )}
                {...props}
              >
                {children}
              </code>
            )
          },
          pre: ({ className, node, ...props }) => (
            <pre
              className={cn(
                'my-4 overflow-x-auto rounded-lg bg-muted p-4',
                className
              )}
              {...props}
            />
          ),
          table: ({ className, node, ...props }) => (
            <table
              className={cn(
                'my-4 w-full border-collapse border border-border',
                className
              )}
              {...props}
            />
          ),
          th: ({ className, node, ...props }) => (
            <th
              className={cn(
                'border border-border bg-muted px-4 py-2 text-left font-medium',
                className
              )}
              {...props}
            />
          ),
          td: ({ className, node, ...props }) => (
            <td
              className={cn('border border-border px-4 py-2', className)}
              {...props}
            />
          ),
          a: ({ className, node, ...props }) => (
            <a
              className={cn('text-primary underline underline-offset-4', className)}
              {...props}
            />
          ),
          blockquote: ({ className, node, ...props }) => (
            <blockquote
              className={cn(
                'mt-6 border-l-2 pl-6 italic text-muted-foreground break-words',
                className
              )}
              {...props}
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
