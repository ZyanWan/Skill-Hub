import { Highlight, themes } from 'prism-react-renderer'
import { useThemeStore } from '@/stores/themeStore'

interface CodePreviewProps {
  content: string
  language: string
}

export function CodePreview({ content, language }: CodePreviewProps) {
  const { theme } = useThemeStore()
  const isDark = theme === 'dark' || 
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)

  return (
    <Highlight
      theme={isDark ? themes.vsDark : themes.vsLight}
      code={content}
      language={language as any}
    >
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <pre
          className={className}
          style={{
            ...style,
            padding: '1rem',
            borderRadius: '0.5rem',
            overflow: 'auto',
            fontSize: '0.875rem',
            lineHeight: '1.5',
          }}
        >
          {tokens.map((line, i) => (
            <div key={i} {...getLineProps({ line })}>
              <span
                style={{
                  display: 'inline-block',
                  width: '2.5em',
                  color: isDark ? '#6b7280' : '#9ca3af',
                  userSelect: 'none',
                }}
              >
                {i + 1}
              </span>
              {line.map((token, key) => (
                <span key={key} {...getTokenProps({ token })} />
              ))}
            </div>
          ))}
        </pre>
      )}
    </Highlight>
  )
}
