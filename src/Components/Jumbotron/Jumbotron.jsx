import React from "react";
import { selectContactCsData } from "../../lib/features/contactCsSlice";
import { useAppSelector } from "../../lib/hooks";
import "./Jumbotron.css";

const Jumbotron = ({ dataJumbotron }) => {
  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;
  return (
    <React.Fragment>
      <div className="container-jumbotron">
        <div className="text-jumbotron">
          <h2 className="title-jumbotron">{dataJumbotron?.title}</h2>
          <p className="desk-jumbotron">{dataJumbotron?.description}</p>
          <a
            href={finalUrl}
            className="btn-jumbotron"
            target="_blank"
            rel="noreferrer">
            {dataJumbotron?.button_text}
          </a>
        </div>
        <img
          src={dataJumbotron?.url_image}
          alt={`Illustration of ${dataJumbotron?.title} - ${dataJumbotron?.description}`}
          className="model-jumbotron"
        />
      </div>
      <div className="bar-jumbotron"></div>
    </React.Fragment>
  );
};

export default Jumbotron;
