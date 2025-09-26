import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>Serious about flavor, playful about everything else</p>
            </div>
            <p className="mid">
            At our core, we believe food is more than just a meal — it’s an experience that brings people together. Every dish we create is crafted with passion, fresh ingredients, and a dash of creativity.

From timeless classics to bold new flavors, our mission is simple: to make every bite unforgettable
            </p>
            <Link to={"/"}>
            What’s Cooking?{" "}
              <span>
                <HiOutlineArrowRight />
              </span>
            </Link>
          </div>
          <div className="banner">
            <img src="about.png" alt="about" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
