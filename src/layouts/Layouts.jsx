import { Fragment, useEffect } from "react";
import ImageView from "../components/ImageView.jsx";
import { scrollAnimation } from "../utils.jsx";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import Splitting from "splitting";
import { jarallax, jarallaxVideo } from "jarallax";

const Layouts = ({ children }) => {
  useEffect(() => {
    scrollAnimation();
    window.addEventListener("scroll", scrollAnimation);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.Splitting = Splitting;
    }
    Splitting();
  }, []);

  useEffect(() => {
    try {
      jarallaxVideo();
      jarallax(document.querySelectorAll(".js-parallax"), {
        speed: 0.65,
        type: "scroll",
      });
    } catch (e) {
      console.warn("Jarallax not loaded:", e);
    }
  }, []);

  return (
    <Fragment>
      <ImageView />
      <div className="bg">
        <Header />
        <div className="wrapper">{children}</div>
        <Footer />
      </div>
    </Fragment>
  );
};
export default Layouts;
