import type { MDXComponents } from 'mdx/types';
import { ArchitectureDiagram } from '@/components/case-study/ArchitectureDiagram';
import { PainFix } from '@/components/case-study/PainFix';
import { Results, Section } from '@/components/case-study/Section';
import { FusionDemo } from '@/components/demos/FusionDemo';
import { MatchDemo } from '@/components/demos/MatchDemo';

/** Components every case-study MDX can use. The project-bound Highlight is passed per page. */
const components: MDXComponents = {
  Section,
  PainFix,
  Results,
  Architecture: ArchitectureDiagram,
  FusionDemo,
  MatchDemo,
  p: (props) => <p className="mb-4 max-w-3xl text-lg leading-relaxed text-muted" {...props} />,
  strong: (props) => <strong className="font-medium text-text" {...props} />,
  a: (props) => <a className="border-b border-accent hover:text-accent" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
