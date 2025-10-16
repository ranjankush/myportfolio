// import { useParams } from 'react-router-dom';
// import { Helmet, HelmetProvider } from '@dr.pogodin/react-helmet'
// import data from './project.json';

// export default function ProjectDetail() {
//   const { slug } = useParams();
//   const p = data.find(x => x.slug === slug);

//   if (!p) return <p>Not found.</p>;

//   return (
//     <>
    
//       <Helmet>
//         <title>{p.title} – Case Study</title>
//         <meta name="description" content={p.summary} />
//         <link rel="canonical" href={`https://yourdomain.com/projects/${p.slug}`} />
//         <meta property="og:title" content={`${p.title} – Case Study`} />
//         <meta property="og:description" content={p.summary} />
//       </Helmet>

//       <article className="prose dark:prose-invert max-w-none">
//         <h1>{p.title}</h1>
//         <p className="text-neutral-600 dark:text-neutral-300">{p.summary}</p>
//         <h2>Problem</h2>
//         <p>{p.problem}</p>
//         <h2>Solution</h2>
//         <p>{p.solution}</p>
//         <h2>Impact</h2>
//         <p>{p.impact}</p>
//         <h2>Highlights</h2>
//         <ul>
//           {p.highlights.map(h => <li key={h}>{h}</li>)}
//         </ul>
//         <p className="mt-6">
//           <a href={p.links.demo} target="_blank" rel="noreferrer">Live Demo</a> ·{' '}
//           <a href={p.links.code} target="_blank" rel="noreferrer">Source Code</a>
//         </p>
//       </article>
//     </>
//   );
// }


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
        <p className="mt-6">
          <a href={project.links.demo} target="_blank" rel="noreferrer">Live Demo</a> ·{' '}
          <a href={project.links.code} target="_blank" rel="noreferrer">Source Code</a>
        </p>
      </article>
    </>
  );
}
