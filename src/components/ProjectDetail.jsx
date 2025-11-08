
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Helmet, HelmetProvider } from '@dr.pogodin/react-helmet';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    fetch('/Project.json')
      .then((res) => res.json())
      .then((data) => {
        const p = data.find((x) => x.slug === slug);
        setProject(p || null);
      })
      .catch((err) => console.error(err));
  }, [slug]);

  if (!project) return <p>Not found.</p>;

  return (
    <>
      <Helmet>
        <title>{project.title} – Case Study</title>
        <meta name="description" content={project.summary} />
        <link rel="canonical" href={`https://yourdomain.com/projects/${project.slug}`} />
        <meta property="og:title" content={`${project.title} – Case Study`} />
        <meta property="og:description" content={project.summary} />
      </Helmet>

      <article className="prose dark:prose-invert max-w-none">
        <h1>{project.title}</h1>
        <p className="text-neutral-600 dark:text-neutral-300">{project.summary}</p>
        <h2>Problem</h2>
        <p>{project.problem}</p>
        <h2>Solution</h2>
        <p>{project.solution}</p>
        <h2>Impact</h2>
        <p>{project.impact}</p>
        <h2>Highlights</h2>
        <ul>
          {project.highlights.map(h => <li key={h}>{h}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap">
           <a href={project.links.demo} target="_blank" rel="noreferrer" 
           className='flex flex-wrap p-2 bg-blue-600 rounded-full'>
            Live Demo</a> ·{' '}
          {/* <a href={project.links.code} target="_blank" rel="noreferrer">Source Code</a> */}
        </div>
      </article>
    </>
  );
}
