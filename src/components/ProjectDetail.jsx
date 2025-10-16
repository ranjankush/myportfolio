import { useParams } from 'react-router-dom';
import { Helmet, HelmetProvider } from '@dr.pogodin/react-helmet'
import data from '../contents/project.json';

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = data.find(x => x.slug === slug);

  if (!p) return <p>Not found.</p>;

  return (
    <>
    
      <Helmet>
        <title>{p.title} – Case Study</title>
        <meta name="description" content={p.summary} />
        <link rel="canonical" href={`https://yourdomain.com/projects/${p.slug}`} />
        <meta property="og:title" content={`${p.title} – Case Study`} />
        <meta property="og:description" content={p.summary} />
      </Helmet>

      <article className="prose dark:prose-invert max-w-none">
        <h1>{p.title}</h1>
        <p className="text-neutral-600 dark:text-neutral-300">{p.summary}</p>
        <h2>Problem</h2>
        <p>{p.problem}</p>
        <h2>Solution</h2>
        <p>{p.solution}</p>
        <h2>Impact</h2>
        <p>{p.impact}</p>
        <h2>Highlights</h2>
        <ul>
          {p.highlights.map(h => <li key={h}>{h}</li>)}
        </ul>
        <p className="mt-6">
          <a href={p.links.demo} target="_blank" rel="noreferrer">Live Demo</a> ·{' '}
          <a href={p.links.code} target="_blank" rel="noreferrer">Source Code</a>
        </p>
      </article>
    </>
  );
}
