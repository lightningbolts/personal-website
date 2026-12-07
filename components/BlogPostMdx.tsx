import { MDXRemote } from 'next-mdx-remote/rsc'
import type { MDXRemoteProps } from 'next-mdx-remote/rsc'
import type { ComponentPropsWithoutRef } from 'react'
import rehypePrettyCode from 'rehype-pretty-code'
import { nodeText, slugify } from '@/lib/slug'

const mdxRemoteOptions: NonNullable<MDXRemoteProps['options']> = {
  mdxOptions: {
    rehypePlugins: [
      [
        rehypePrettyCode,
        {
          theme: {
            light: 'github-light',
            dark: 'github-dark',
          },
        },
      ],
    ],
  },
}

function anchored(Tag: 'h2' | 'h3') {
  return function Heading({ children, ...rest }: ComponentPropsWithoutRef<'h2'>) {
    const id = slugify(nodeText(children))
    return (
      <Tag id={id} className="group scroll-mt-24" {...rest}>
        {children}
        <a href={`#${id}`} aria-label="Link to this section" className="ml-2 font-mono text-[0.6em] text-faint no-underline opacity-0 transition-opacity hover:text-accent group-hover:opacity-100 focus-visible:opacity-100">
          #
        </a>
      </Tag>
    )
  }
}

// The page title is the only H1, so markdown H1s render as H2.
const components: MDXRemoteProps['components'] = {
  h1: anchored('h2'),
  h2: anchored('h2'),
  h3: anchored('h3'),
}

interface BlogPostMdxProps {
  source: string
}

export async function BlogPostMdx({ source }: BlogPostMdxProps) {
  return <MDXRemote source={source} options={mdxRemoteOptions} components={components} />
}
