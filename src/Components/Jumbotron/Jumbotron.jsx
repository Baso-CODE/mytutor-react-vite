import React from "react";
import RotatingCTA from "../RotatingCTA/RotatingCTA";
import "./Jumbotron.css";

const Jumbotron = ({ dataJumbotron }) => {
  return (
    <React.Fragment>
      <div className="container-jumbotron">
        <div className="text-jumbotron">
          <h1 className="title-jumbotron">{dataJumbotron?.title}</h1>
          <p className="desk-jumbotron">{dataJumbotron?.description}</p>
          <RotatingCTA className="btn-jumbotron">
            <span>Chat Us Now!</span>
          </RotatingCTA>
          {/* <a
            href={finalUrl}
            className="btn-jumbotron"
            target="_blank"
            rel="noreferrer">
            {dataJumbotron?.button_text}
          </a> */}
        </div>
        <img
          loading="eager"
          src={"/images/hero-image-homepage.webp"}
          alt={`Illustration of ${dataJumbotron?.title} - ${dataJumbotron?.description}`}
          className="model-jumbotron"
          width={500}
          height={500}
        />
      </div>
    </React.Fragment>
  );
};

export default Jumbotron;
