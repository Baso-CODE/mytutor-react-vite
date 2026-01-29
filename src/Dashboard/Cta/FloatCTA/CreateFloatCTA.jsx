import React from "react";
import SidebarNav from "../../../Components/Sidebar/SidebarNav";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";

const CreateFloatCTA = () => {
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
        <title>Tambah Float CTA - Alfa Privat</title>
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
              <label htmlFor="">Nama & Nomor CS</label>
              <input
                className="form-input-data"
                placeholder="contoh : Ms. Wulan - 0821-1317-7113..."
                type="text"
                name=""
                id=""
              />
            </div>
            <div className="parent-child-form-statistik">
              <label htmlFor="">Deskripsi CS</label>
              <input
                className="form-input-data"
                placeholder="contoh : (Customer Service)..."
                type="text"
                name=""
                id=""
              />
            </div>
            <div className="parent-child-form-statistik">
              <label htmlFor="">URL Cta</label>
              <textarea
                className="form-input-data"
                placeholder="contoh : https://api.whatsapp.com/send?phone=082113177113&text=Halo%20Kak%20Wulan,%20Saya%20ingin%20tanya%20program%20belajar%20yang%20ada%20di%20Alfa%20Privat...."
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

export default CreateFloatCTA;
