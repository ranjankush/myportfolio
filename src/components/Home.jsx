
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
