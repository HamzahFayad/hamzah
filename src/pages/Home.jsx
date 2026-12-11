import "../App.css";
import { private_projects } from "./home-data";
import { ux_projects } from "./ux-data";
import Filter from "../interactions/Filter";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
// importing aos
import AOS from "aos";
import "aos/dist/aos.css";
import { visuals00 } from "./creation-data";

function Home() {
  const [filter, setFilter] = useState("All Projects");
  const [loaded, setIsLoaded] = useState(false);
  const [next, setNext] = useState(6);

  const handleMoreProjects = () => {
    setNext(next + 3);
  };
  //const [count, setCount] = useState(0);

  let projectsFilter = private_projects.filter((f) => f.topic.includes(filter));
  let num = projectsFilter.length;

  let uxProjects = ux_projects;

  useEffect(() => {
    setIsLoaded(false);
    setTimeout(() => {
      setIsLoaded(true);
    }, 800);
  }, [filter]);

  const handleFilter = (item) => {
    console.log(item);
    setFilter(item);
    //setIsLoaded(false);
  };

  useEffect(() => {
    AOS.init();
  }, []);

  function resizeImg(src) {
    console.log("resized", src);
    console.log(document.querySelector("#imgSrc").style.zIndex);
    document.querySelector("#imgSrc").src = src;
    document.querySelector("#imgSrc").style.zIndex =
      document.querySelector("#imgSrc").style.zIndex === "1" ? "-1" : "1";
  }

  return (
    <div className="Home">
      <div className="Grid-width-wide Center">
        <h1 className="Headline">Hello. 👋🏼</h1>
      </div>
      <hr></hr>
      <div className="Img-container Img-container-narrow Img-container-narrow-home">
        <img src="/images/mnt.jpeg" alt="img" />
        <div className="scroller">
          <span>
            Creative Developer
            <br />
            Data & ML
            <br />
            Generative Art
            <br />
            Visual Stories
          </span>
        </div>
      </div>
      <hr></hr>

      <section className="Grid-width-wide Main-content" id="work">
        <div className="Center bottom-space">
          <p>• Creative Technologist •</p>
          <p>Crafting digital experiences & visual stories.</p>
          {/* <p>I Create. For The Web. And With My Camera.</p> */}
          <p>I Develop. I Build. I Photograph. I Film.</p>
        </div>
        <div className="Projects top-space bottom-space">
          <h2 data-aos="zoom-in" className="Subheadline Text-color">
            Projects 🖥️ <code>{"// DEV • Creative Coding"}</code>
          </h2>
          <Filter onClick={handleFilter} />
          <div
            data-aos="fade-up"
            data-aos-duration="1000"
            className="Projects-wrap top-space bottom-space"
          >
            {!loaded && (
              <>
                <div className="Project-preview"></div>
                <div className="Project-preview"></div>
                <div className="Project-preview"></div>
              </>
            )}
            {loaded &&
              projectsFilter?.slice(0, next)?.map((data) => {
                return (
                  <a
                    key={data.id}
                    target="_blank"
                    rel="noreferrer"
                    href={data.link}
                  >
                    <div
                      key={data.id}
                      className={
                        "Project-item " + (data.fullSize ? data.fullSize : "")
                      }
                    >
                      <div className="Project-thumb">
                        <img src={data.img} alt={"project-image-" + data.id} />
                      </div>
                      <p className="project-title">{data.title}</p>
                    </div>
                  </a>
                );
              })}
            {num < 1 && <p>new projects coming soon ;)</p>}
          </div>
          {next < projectsFilter?.length && (
            <button onClick={handleMoreProjects}>SHOW MORE</button>
          )}
        </div>

        <div className="Projects top-space bottom-space">
          <h2 data-aos="zoom-in" className="Subheadline Text-color">
            Case Studies📱 <code>{"// UX • UI Design"}</code>
          </h2>
          <br />
          {uxProjects.map((data, index) => {
            return (
              <div className="ux_section" key={data.id ?? index}>
                <div className="left_ux">
                  <h2 className="Text-color">{data.title}</h2>
                  <code>{data.subtitle}</code>
                  <br />
                  <br />
                  <h3 className="Subheadline2">Concept</h3>
                  <p>{data.concept}</p>
                  <h3 className="Subheadline2">Unique Selling Points</h3>
                  <p style={{ whiteSpace: "pre-line" }}>{data.reasons}</p>
                  <h3 className="Subheadline2">Key Focus</h3>
                  <p style={{ whiteSpace: "pre-line" }}>{data.challenges}</p>
                  {data.link && (
                    <a
                      rel="noreferrer"
                      target="_blank"
                      href={data.link}
                      className="left_ux_link"
                    >
                      → Visit
                    </a>
                  )}
                </div>
                <div className="right_ux">
                  {data.images.map((img, i) => (
                    <img key={i} alt={img.title} src={img} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="Grid-width-wide" id="creation">
        <h2 className="Text-color" style={{ textAlign: "center" }}>
          visuals stories - check out more{" "}
          <a style={{ textDecoration: "underline" }} href="creation">
            here
          </a>
        </h2>
        <div className="img-vertical">
          {visuals00.map((visual) => {
            return (
              <img
                onClick={() => {
                  resizeImg(visual.img);
                }}
                key={visual.id}
                className="img-vertical-item"
                src={visual.img}
                alt={visual.img}
              />
            );
          })}
          <img
            onClick={() => {
              resizeImg();
            }}
            src="https://w3bits.com/wp-content/uploads/css-image-hover-zoom.jpg"
            id="imgSrc"
            alt="placehlder"
          />
        </div>
      </section>
      <Outlet />
    </div>
  );
}

export default Home;
