import React from "react";
import SidebarNav from "../../../Components/Sidebar/SidebarNav";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";

const CreateBoxCTA = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Data Berhasil ditambahkan",
      text: "Terimakasih :)",
      icon: "success",
    });
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Tambah Box CTA - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-create-statistik">
        <SidebarNav />
        <div className="content-create-statistik">
          <form
            onSubmit={handleSubmit}
            className="child-create-statistik"
            action=""
          >
            <div className="parent-child-form-statistik">
              <label htmlFor="">Judul</label>
              <input
                className="form-input-data"
                placeholder="masukan judul..."
                type="text"
                name=""
                id=""
              />
            </div>
            <div className="parent-child-form-statistik">
              <label htmlFor="">Text Button</label>
              <input
                className="form-input-data"
                placeholder="masukan text button..."
                type="text"
                name=""
                id=""
              />
            </div>
            <div className="parent-child-form-statistik">
              <label htmlFor="">URL Cta</label>
              <textarea
                className="form-input-data"
                placeholder="masukan url cta..."
                name=""
                id=""
                style={{ height: "150px" }}
              ></textarea>
            </div>
            <input className="btn-create-data" type="submit" name="" id="" />
          </form>
        </div>
      </div>
    </React.Fragment>
  );
};

export default CreateBoxCTA;
