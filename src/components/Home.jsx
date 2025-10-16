// import { Link } from 'react-router-dom';
// import { Helmet, HelmetProvider } from '@dr.pogodin/react-helmet'

// export default function Home() {
//   return (
//     <>
//       <Helmet>
//         <title>Home – Your Name</title>
//       </Helmet>

//       <section className="py-20 text-center">
//         <h1 className="text-5xl font-bold tracking-tight">
//           Building reliable web products.
//         </h1>
//         <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
//           React, Spring Boot, Docker, and cloud deployments.
//         </p>

//         <div className="mt-8 flex flex-wrap justify-center gap-3">
//           <a
//             href="/assets/resume.pdf"
//             className="px-5 py-2 rounded bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-medium"
//           >
//             Download Resume
//           </a>
//           <a
//             href="mailto:you@domain.com"
//             className="px-5 py-2 rounded border border-neutral-300 dark:border-neutral-700"
//           >
//             Email
//           </a>
//           <Link
//             to="/projects"
//             className="px-5 py-2 rounded border border-neutral-300 dark:border-neutral-700"
//           >
//             View Projects
//           </Link>
//         </div>
//       </section>
//     </>
//   );
// }

import { Helmet } from '@dr.pogodin/react-helmet';
import Hero from './Hero';
import About from './About';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Home – Ranjan Kumar</title>
      </Helmet>

      {/* Hero section at top */}
      <Hero />
      <About/>

    </>
  );
}
