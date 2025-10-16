import { Helmet, HelmetProvider } from "@dr.pogodin/react-helmet";
import { FaLinkedinIn, FaGithub, FaBehance } from "react-icons/fa";
import { motion } from "framer-motion";
import profilePic from "../assets/ProfilePics.jpg";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
export default function About() {
  const skills = [
    { name: "Java", level: 90 },
    { name: "Spring Boot", level: 85 },
    { name: "HTML5", level: 83 },
    { name: "CSS3", level: 85 },
    { name: "JavaScript", level: 75 },
    { name: "UX/UI", level: 80 },
  ];

  const certificates = [
    { src: "/certimage/servicenowCSA.png", alt: "ServiceNow Certified System Administrator",link: "https://www.linkedin.com/feed/update/urn:li:activity:7308506020828393472/" },
    { src: "/certimage/CAD.png", alt: "ServiceNow Certified Application Developer",link:"https://www.linkedin.com/feed/update/urn:li:activity:7346079749389107201/" },
    { src: "/certimage/vi.png", alt: "VOIS Internship Certificate", link:"https://www.linkedin.com/feed/update/urn:li:activity:7272127423687618560/" },
    { src: "/certimage/AWS.png", alt: "AWS Forage Solutions Architecture",link:"https://www.linkedin.com/feed/update/urn:li:activity:7282723257080860672/" },
    { src: "/certimage/oracle.png", alt: "oracle",link:"https://www.linkedin.com/feed/update/urn:li:activity:7364275064130691073/?originTrackingId=330K3JlSQ7GzQCSZaSARkQ%3D%3D" },
    { src: "/certimage/Hackathon.png", alt: "Smart India Hackathon Certificate",link:"https://www.linkedin.com/feed/update/urn:li:activity:7252525677348835329/" },
    { src: "/certimage/HPE.png", alt: "HPE-Forage",link:"https://www.linkedin.com/feed/update/urn:li:activity:7282723257080860672/?originTrackingId=RWIKN4I3R4Cb6wdfRn4dTg%3D%3D" },
    { src: "/certimage/udemy.png", alt: "Udemy",link:"https://www.linkedin.com/feed/update/urn:li:activity:7305993320357314560/?originTrackingId=i7J630cwT%2Fy06UXD8tzTYg%3D%3D" },
  ];

  return (
    <HelmetProvider>
      <Helmet>
        <title>Ranjan Kumar</title>
        <meta
          name="description"
          content="Ranjan Kumar — Full-Stack Java Developer specializing in React, Spring Boot, and cloud technologies."
        />
        <link rel="canonical" href="https://yourdomain.com/about" />
      </Helmet>

      <main className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200">
        {/* Hero Section */}
        <section className="flex flex-col-reverse md:flex-row items-center justify-between px-8 md:px-20 py-16">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold mb-3">Hi,</h1>
            <h2 className="text-4xl font-semibold mb-4">
              I'm <span className="text-blue-600">Ranjan</span>,
              <br /> A FullStack Java Developer
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Focused on building scalable web applications with React, Spring Boot,
              and Docker. Passionate about performance, design, and developer experience.
            </p>
          <Link
          to="/contact"
          className="px-6 py-3 border bg-blue-600 border-blue-600 dark:border-gray-700 rounded-lg font-medium 
                     hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors"
        >
          Contact
        </Link>

            {/* Social Links */}
            <div className="flex gap-6 mt-8 text-2xl">
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="https://www.linkedin.com/in/ranjankush028/"
                target="_blank"
                className="hover:text-blue-600 transition"
              >
                <FaLinkedinIn />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="#"
                target="_blank"
                className="hover:text-blue-600 transition"
              >
                <FaBehance />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2 }}
                href="https://github.com/ranjankush"
                target="_blank"
                className="hover:text-blue-600 transition"
              >
                <FaGithub />
              </motion.a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="mb-10 md:mb-0">
            <motion.img
              src={profilePic}
              alt="Ranjan Kumar"
              className="w-64 h-64 rounded-full shadow-lg border-4 border-blue-500 object-cover"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8 }}
            />
          </div>
        </section>

        {/* Skills Section */}
        <section className="bg-white dark:bg-gray-800 py-16 px-8 md:px-20 text-center">
          <h2 className="text-3xl font-bold mb-3 text-blue-600">Skills</h2>
          {/* <h3 className="text-2xl font-semibold mb-6">Professional Skills</h3> */}
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400 mb-12">
            As a Full-Stack Developer, I’ve built strong foundations across both frontend
            and backend technologies, creating end-to-end web applications with responsive
            designs and efficient backends.
          </p>

          <div className="max-w-xl mx-auto space-y-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex justify-between mb-2 font-medium">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <motion.div
                    className="h-3 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Achievements Section */}
        {/* <section className="py-16 px-8 md:px-20 text-center bg-gray-50 dark:bg-gray-900">
          <h2 className="text-3xl font-bold text-blue-600 mb-8">Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
            {certificates.map((cert, index) => (
              <motion.img
                key={index}
                src={cert.src}
                alt={cert.alt}
                className="rounded-xl shadow-lg w-full max-w-md object-cover"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              />
            ))}
          </div>
        </section> */}
<section className="py-16 px-6 md:px-20 text-center bg-gray-50 dark:bg-gray-900 relative">
  <h2 className="text-3xl font-bold text-blue-600 mb-10">
    Achievements & Certifications
  </h2>

  <div className="max-w-6xl mx-auto relative">
    {/* Desktop arrows */}
    <div className="hidden md:flex swiper-button-prev-desktop absolute left-0 top-1/2 -translate-y-1/2 text-blue-800 dark:text-blue-600 cursor-pointer text-5xl z-10">
      ‹
    </div>
    <div className="hidden md:flex swiper-button-next-desktop absolute right-0 top-1/2 -translate-y-1/2 text-blue-800 dark:text-blue-600 cursor-pointer text-5xl z-10">
      ›
    </div>

    <Swiper
      modules={[Navigation, Pagination, A11y, Autoplay]}
      spaceBetween={20}
      slidesPerView={1}
      navigation={{
        nextEl: window.innerWidth >= 768 ? ".swiper-button-next-desktop" : ".swiper-button-next-mobile",
        prevEl: window.innerWidth >= 768 ? ".swiper-button-prev-desktop" : ".swiper-button-prev-mobile",
      }}
      pagination={{
        clickable: true,
        bulletClass: "swiper-pagination-bullet !bg-blue-600 dark:!bg-blue-400",
        bulletActiveClass: "swiper-pagination-bullet-active !scale-110",
      }}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      breakpoints={{
        640: { slidesPerView: 1, spaceBetween: 20 },
        768: { slidesPerView: 2, spaceBetween: 25 },
        1024: { slidesPerView: 3, spaceBetween: 30 },
      }}
      className="pb-16"
    >
      {certificates.map((cert, index) => (
        <SwiperSlide key={index}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden transition-all h-[350px] flex flex-col justify-between relative"
          >
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-center items-center bg-gray-100 dark:bg-gray-700 h-[250px] group relative"
            >
              <img
                src={cert.src}
                alt={cert.alt}
                className="max-h-[230px] object-contain w-auto transition-transform duration-300 group-hover:scale-105"
              />
 <div className="flex md:hidden absolute bottom-[-50px] left-1/2 transform -translate-x-1/2 gap-16 text-3xl text-blue-600 dark:text-blue-400 z-10">
                <div className="swiper-button-prev-mobile cursor-pointer">‹</div>
                <div className="swiper-button-next-mobile cursor-pointer">›</div>
              </div>
            </a>

            <div className="p-4">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {cert.alt}
              </p>
            </div>
          </motion.div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
</section>



      </main>
    </HelmetProvider>
  );
}
