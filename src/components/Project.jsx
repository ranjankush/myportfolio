// import { useEffect, useMemo, useState } from "react";
// import { Link, useSearchParams } from "react-router-dom";
// import { Helmet, HelmetProvider } from '@dr.pogodin/react-helmet'
// import data from "/project.json";

// export default function Projects() {
//   const [params, setParams] = useSearchParams();
//   const [q, setQ] = useState(params.get("q") ?? "");
//   const [tag, setTag] = useState(params.get("tag") ?? "");

//   useEffect(() => {
//     const next = new URLSearchParams();
//     if (q) next.set("q", q);
//     if (tag) next.set("tag", tag);
//     setParams(next, { replace: true });
//   }, [q, tag, setParams]);

//   const results = useMemo(() => {
//     return data.filter((p) => {
//       const matchesQ = q
//         ? (p.title + p.summary + p.problem + p.solution)
//             .toLowerCase()
//             .includes(q.toLowerCase())
//         : true;
//       const matchesTag = tag ? p.tags.includes(tag) : true;
//       return matchesQ && matchesTag;
//     });
//   }, [q, tag]);

//   const allTags = Array.from(new Set(data.flatMap((p) => p.tags))).sort();

//   return (
//     <>
//       <Helmet>
//         <title>Projects – Your Name</title>
//       </Helmet>

//       <div className="flex flex-wrap gap-2 mb-6 items-center">
//         <input
//           value={q}
//           onChange={(e) => setQ(e.target.value)}
//           placeholder="Search projects..."
//           className="px-3 py-2 rounded border border-neutral-300 dark:border-neutral-950 w-full sm:w-auto"
//         />
//         <select
//           className="px-3 py-2 rounded border border-neutral-300 dark:border-neutral-950"
//           value={tag}
//           onChange={(e) => setTag(e.target.value)}
//         >
//           <option value="">All tech</option>
//           {allTags.map((t) => (
//             <option key={t}>{t}</option>
//           ))}
//         </select>
//       </div>

//       <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {results.map((p) => (
//           <li
//             key={p.slug}
//             className="border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
//           >
//             <img
//               src={p.image}
//               alt={p.title}
//               className="aspect-video object-cover"
//             />
//             <div className="p-4">
//               <h3 className="text-lg font-semibold">{p.title}</h3>
//               <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">
//                 {p.summary}
//               </p>
//               <div className="flex flex-wrap gap-1 mt-3">
//                 {p.tags.map((t) => (
//                   <span
//                     key={t}
//                     className="text-xs px-2 py-1 rounded bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700"
//                   >
//                     {t}
//                   </span>
//                 ))}
//               </div>
//               <div className="flex gap-3 mt-4 text-sm">
//                 <Link to={`/projects/${p.slug}`} className="underline">
//                   Case Study
//                 </Link>
//                 <a href={p.links.demo} target="_blank" rel="noreferrer">
//                   Live
//                 </a>
//                 <a href={p.links.code} target="_blank" rel="noreferrer">
//                   Code
//                 </a>
//               </div>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </>
//   );
// }


import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from '@dr.pogodin/react-helmet';

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [tag, setTag] = useState(params.get("tag") ?? "");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/Project.json') // path in public folder
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const next = new URLSearchParams();
    if (q) next.set("q", q);
    if (tag) next.set("tag", tag);
    setParams(next, { replace: true });
  }, [q, tag, setParams]);

  const results = useMemo(() => {
    return data.filter((p) => {
      const matchesQ = q
        ? (p.title + p.summary + p.problem + p.solution)
            .toLowerCase()
            .includes(q.toLowerCase())
        : true;
      const matchesTag = tag ? p.tags.includes(tag) : true;
      return matchesQ && matchesTag;
    });
  }, [data, q, tag]);

  const allTags = Array.from(new Set(data.flatMap((p) => p.tags))).sort();

  if (loading) return <p>Loading projects...</p>;

  return (
    <>
      <Helmet>
        <title>Projects – Your Name</title>
      </Helmet>

      <div className="flex flex-wrap gap-2 mb-6 items-center">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search projects..."
          className="px-3 py-2 rounded border border-neutral-300 dark:border-neutral-950 w-full sm:w-auto"
        />
        <select
          className="px-3 py-2 rounded border border-neutral-300 dark:border-neutral-950"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        >
          <option value="">All tech</option>
          {allTags.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((p) => (
          <li
            key={p.slug}
            className="border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
          >
            <img
              src={p.image}
              alt={p.title}
              className="aspect-video object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">
                {p.summary}
              </p>
              <div className="flex flex-wrap gap-1 mt-3">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 rounded bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-3 mt-4 text-sm">
                <Link to={`/projects/${p.slug}`} className="underline">
                  Case Study
                </Link>
                <a href={p.links.demo} target="_blank" rel="noreferrer">
                  Live
                </a>
                <a href={p.links.code} target="_blank" rel="noreferrer">
                  Code
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
