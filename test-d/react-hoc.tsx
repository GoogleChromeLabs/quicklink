import {withQuicklink} from '../dist/react/hoc.js';
import {withQuicklink as withoutExtension} from '../dist/react/hoc';

const Article = ({slug}: {slug: string}) => <a href={slug} />;
const LinkedArticle = withQuicklink(Article, {
  origins: [],
  ignores: (href, link) => href === link.href,
});
const DefaultArticle = withoutExtension(Article);

<LinkedArticle slug="/docs" />;
<DefaultArticle slug="/about" />;
// @ts-expect-error The wrapped component still requires a slug.
<LinkedArticle />;
// @ts-expect-error Preserve the original prop types.
<DefaultArticle slug={42} />;
// @ts-expect-error Origins must be a list of hostnames.
withQuicklink(Article, {origins: 'example.com'});
