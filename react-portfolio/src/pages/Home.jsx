import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";
import {
  Twitter,
  Facebook,
  Linkedin,
  HardHat,
  PenTool,
  CreditCard,
  Headphones,
  Wheat,
  FileX,
  Bold,
} from "lucide-react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import TestimonialSlider from "../components/TestimonialSlider";

import ProjectSlider from "../components/ProjectSlider";

export default function PortfolioHero() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const stats = [
    { number: 8000, label: ["PARTNER", "WORLDWIDE"] },
    { number: 1250, label: ["EMPLOYEES AND", "STAFFS"] },
    { number: 904, label: ["PROJECT COMPLETED", "ON 60 COUNTRIES"] },
  ];

  const slides = [
    [
      {
        image: "work-1.webp",
        category: "Residential",
        title: "Cubic Villa",
      },
      {
        image: "work-2.webp",
        category: "Architecture",
        title: "OBERO",
      },
      {
        image: "work-3.webp",
        category: "Commercial",
        title: "ABC Financial Bank",
      },
      {
        image: "work-4 (1) - Copy.webp",
        category: "Interior",
        title: "B6-No.5 OLA Tower",
      },
    ],

    [
      {
        image: "work-1.webp",
        category: "Residential",
        title: "Modern Villa",
      },
      {
        image: "work-2.webp",
        category: "Architecture",
        title: "Tower Design",
      },
      {
        image: "work-3.webp",
        category: "Commercial",
        title: "Office Building",
      },
      {
        image: "work-4 (1) - Copy.webp",
        category: "Interior",
        title: "Penthouse Suite",
      },
    ],
  ];

  return (
    <>
      <div className="hero-section">
        <div className="hero-content">
          <div className="latest-project">Portfolio</div>
          <h1 className="hero-title">
            Njoku Chimaobim
            <br />
            Kingsley
          </h1>
          <p className="hero-description">
            Combine with ideas of owner, Dustin Mahone.
            <br />
            Arquito's team completed a super villa with many powerful features,
            <br />
            help owner really enjoy his life beside the beach
          </p>
          <a href="#" className="see-project-btn">
            SEE PROJECT
          </a>
          <div className="container mt-5 d-flex gap-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter size={24} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook size={24} />
            </a>
          </div>
        </div>
      </div>
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-3 ">
              <img
                src="client-1.webp"
                alt=""
                style={{ width: "150px", height: "100px" }}
              />
            </div>
            <div
              className="col-md-3 
             "
            >
              {" "}
              <img
                src="client-2.webp"
                alt=""
                style={{ width: "150px", height: "100px" }}
              />
            </div>
            <div className="col-md-3  ">
              {" "}
              <img
                src="client-3.webp"
                alt=""
                style={{ width: "150px", height: "100px" }}
              />
            </div>
            <div className="col-md-3  ">
              {" "}
              <img
                src="client-4.webp"
                alt=""
                style={{ width: "150px", height: "100px" }}
              />
            </div>
            <div className="col-md-3   ">
              {" "}
              <img
                src="client-5.webp"
                alt=""
                style={{ width: "150px", height: "100px" }}
              />
            </div>
          </div>
        </div>
      </motion.section>
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.5 }}
        style={{
          backgroundColor: "#090909",
          padding: "2rem 1rem",
          marginTop: "10px",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <img
                src="about-images.webp"
                alt="Project Image"
                className="img-1"
                style={{ width: "100%", height: "auto", borderRadius: "0%" }}
              />
            </div>
            <div className="col-md-6 pt-5">
              <h1 style={{ marginBottom: "30px" }}>Njoku Chimaobim</h1>

              <h3>
                I am a passionate web developer with expertise in creating
                stunning and functional websites.
              </h3>
              <br />
              <p>
                With a keen eye for design and a strong foundation in coding, I
                bring ideas to life on the web. My goal is to deliver
                exceptional user experiences through innovative solutions and
                cutting-edge technologies.
              </p>

              <p>Let's work together to build something amazing!</p>
            </div>
          </div>
        </div>
      </motion.section>
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.5 }}
        style={{
          backgroundColor: "#212529",
          padding: "2rem 1rem",
          marginTop: "10px",
        }}
      >
        <div className="container ">
          <div className="row">
            <div className="col-12 m-5">
              <h1
                style={{
                  marginTop: "3rem",
                  textAlign: "left",
                  fontWeight: "bolder",
                }}
              >
                WHY CHOOSE ME
              </h1>
            </div>
            <div className="col-md-3 mb-5 g-1">
              <div
                className="card"
                id="premiumcard"
                style={{ borderRadius: "0%" }}
              >
                <div className="card-body">
                  <h5>PROFESSIONAL AND DEDICATED TEAM</h5>
                  <p>Building architectures with modern technology.</p>
                  <HardHat size={60} color="#89715b" strokeWidth={1.5} />
                  <br />
                  <h5 className="mt-4">MORE</h5>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-5 g-1">
              <div
                className="card"
                id="premiumcard"
                style={{ borderRadius: "0%" }}
              >
                <div className="card-body">
                  <h5>UNIQUE DESIGN</h5>
                  <p>Bring the beautifully for your house. Just enjoy!.</p>
                  <PenTool size={60} color="#89715b" strokeWidth={1.5} />
                  <br />
                  <h5 className="mt-4">MORE</h5>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-5 g-1">
              <div
                className="card"
                id="premiumcard"
                style={{ borderRadius: "0%" }}
              >
                <div className="card-body ">
                  <h5>AFFORDABLE AND FLEXIBLE</h5>
                  <p>Bring nature in your house. Health is important</p>
                  <CreditCard size={60} color="#89715b" strokeWidth={1.5} />
                  <br />
                  <h5 className="mt-4">MORE</h5>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-5 g-1">
              <div
                className="card"
                id="premiumcard"
                style={{ borderRadius: "0%" }}
              >
                <div className="card-body">
                  <h5>24/7 SUPPORT</h5>
                  <p>Consulting solutions and make plan to renovation</p>
                  <Headphones size={60} color="#89715b" strokeWidth={1.5} />
                  <br />
                  <h5 className="mt-4">MORE</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
      <motion.section
        ref={ref}
        className="stat-section"
        style={{ marginTop: "10px" }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className="container">
          <div className="row text-center m-5">
            {stats.map((stat, index) => (
              <div key={index} className="col-md-4 mb-4 mb-md-0 d-flex gap-2">
                <h2 className="number m-0">
                  {inView && (
                    <CountUp end={stat.number} duration={2.5} separator="," />
                  )}
                </h2>
                <p className="label">
                  {stat.label[0]}
                  <br />
                  {stat.label[1]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.5 }}
        style={{
          backgroundColor: "#090909",
          padding: "2rem 1rem",
          marginTop: "10px",
        }}
      >
        <div className="container mt-4">
          <div className="row m-5">
            <div className="col-md-4 m">
              <h1 style={{ color: "#0d9488" }}>WORKS</h1>
            </div>
            <div className="col-md-8  text-white m p-3 ">
              <ul
                className="won"
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "25px",
                  fontWeight: "bolder",
                }}
              >
                <li className="won1">
                  <a href="">
                    {" "}
                    <u>ALL</u>
                  </a>
                </li>
                <li className="won2">
                  <a href="">ARCHITECTURE</a>
                </li>
                <li className="won3">
                  <a href="">INTERIOR</a>
                </li>
                <li className="won4">
                  <a href="">LANDSCAPE</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div>
          <ProjectSlider />
        </div>
      </motion.section>

      <motion.section
        style={{
          backgroundColor: "#212529",
          padding: "2rem 1rem",
          marginTop: "10px",
        }}
      >
        <div className="container mt-5 m p-md-5 p-3">
          <p style={{ marginBottom: "80px" }}>Award Achieved</p>
          <div className="row mt-5 ">
            <div className="col-md-3">
              <p>2019</p>
            </div>
            <div className="col-md-9 ">
              <p>Awwwards </p>
              <h3 style={{ color: "wheat" }}>
                <span style={{ color: "red" }}>
                  Site Of The Years for Norda
                </span>{" "}
                Landing Site Lorem ipsum dolor sit amet.
              </h3>
              <p>Awwwards </p>
              <h3 style={{ color: "wheat" }}>
                {" "}
                <span style={{ color: "green" }}>
                  Site Of The Years for Norda
                </span>{" "}
                Landing Site
              </h3>
              <p>Awwwards </p>
              <h3 style={{ color: "wheat" }}>
                <span style={{ color: "blue" }}>Site Of The Years for</span>{" "}
                Norda Landing Site
              </h3>
            </div>
          </div>
          <div className="row mt-5 ">
            <div className="col-md-3">
              <p>2020</p>
            </div>
            <div className="col-9 ">
              <p>Fwa </p>
              <h3 style={{ color: "wheat" }}>
                <span style={{ color: "brown" }}>Coporate Social</span>{" "}
                Responsiblity for Unore
              </h3>
              <p>Fwa </p>
              <h3 style={{ color: "wheat" }}>
                <span style={{ color: "orange" }}>Coporate Social </span>
                Responsiblity for Unore
              </h3>
            </div>
          </div>
          <hr />
        </div>
      </motion.section>
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.5 }}
        style={{
          backgroundColor: "black",
          padding: "0 1rem",
        }}
      >
        <div className="container-fluid ">
          <div className="row">
            <div className="col-md-12 m">
              <h1 style={{ textAlign: "left", marginTop: "20px" }}>
                Testimonial
              </h1>
            </div>
          </div>
          <TestimonialSlider />
        </div>
      </motion.section>
      <footer
        style={{
          padding: "0 1rem",
          marginTop: "5px",
        }}
      >
        <div className="container m">
          <div className="row ">
            <div className="col-md-12 d-flex justify-content ">
              <p style={{ marginBottom: "20px" }}>Let’s work together</p>
            </div>
            <div className="container">
              <h1
                id="Great"
                style={{
                  textAlign: "center",
                  fontWeight: "bolder",
                  marginBottom: "100px",
                  marginTop: "150px",
                  fontWeight: "bolder",
                }}
              >
                {" "}
                Hello@andle.com
              </h1>
            </div>
          </div>
        </div>
        <div
          className="container mb-5"
          style={{ paddingLeft: "1rem", paddingRight: "1rem" }}
        >
          <div className="row mb-5">
            <div className="col-6 col-md-6">
              <p style={{ color: "red" }}>
                <span style={{ color: "blue" }}>© 2025 Andle Made </span>with by
                HasThemes
              </p>
            </div>
            <div className="col-6 col-md-6">
              <ul
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "15px",
                  listStyle: "none",
                  fontWeight: "50px",
                }}
              >
                <li id="Great1">Twitter</li>
                <li id="Great2">Behance</li>
                <li id="Great3">Dribble</li>
                <li id="Great4">Github</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
