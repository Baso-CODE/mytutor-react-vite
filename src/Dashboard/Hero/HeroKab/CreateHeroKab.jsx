import React, { useState } from "react";
import SidebarNav from "../../../Components/Sidebar/SidebarNav";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { useDropzone } from "react-dropzone";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { jumbotronKabupatenValidationSchema } from "../../validationSchema/JumbotronKabupaten/addJumbotronKabupaten.schema";
import { createJumbotronKabupatenRequest } from "../../request/JumbotronKabupaten/createJumbotronKabupaten.request";
import { FiUpload } from "react-icons/fi";

const CreateHeroKab = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      button_text: "",
      url_button: "",
      SEO: "",
      meta_deskripsi: "",
      image: null,
    },
    validationSchema: jumbotronKabupatenValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("description", values.description);
        formData.append("button_text", values.button_text);
        formData.append("url_button", values.url_button);
        formData.append("SEO", values.SEO);
        formData.append("meta_deskripsi", values.meta_deskripsi);
        if (values.image) {
          formData.append("image", values.image);
        }

        const result = await createJumbotronKabupatenRequest(formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil add data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        }).then(() => {
          resetForm();
          setSelectedImage(null);
          navigate("/jumbotron-kabupaten");
        });
      } catch (error) {
        Swal.fire({
          title: "Gagal!",
          text: error.message || "Gagal menambah data",
          icon: "error",
          confirmButtonColor: "#d33",
        });
      }
      setIsLoading(false);
    },
  });

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    setSelectedImage(file);
    formik.setFieldValue("image", file);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: "image/*",
    multiple: false,
  });
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Tambah Jumbotron Kabupaten - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-create-statistik">
        <SidebarNav />
        <div className="content-create-statistik">
          <form
            onSubmit={formik.handleSubmit}
            className="child-create-statistik">
            {" "}
            {/* Loading Overlay */}
            {isLoading && (
              <div className="loading-overlay">
                <div className="spinner"></div>
                <p className="loading-text">Sedang Memproses...</p>
              </div>
            )}
            {/* Judul / Title */}
            <div className="parent-child-form-statistik">
              <label>Judul</label>
              <input
                className="form-input-data"
                placeholder="Masukkan judul..."
                type="text"
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.title && formik.errors.title && (
                <p className="error-text">{formik.errors.title}</p>
              )}
            </div>
            {/* Descripsi */}
            <div className="parent-child-form-statistik">
              <label>Deskripsi</label>
              <textarea
                className="form-input-data"
                placeholder="Masukkan deskripsi..."
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.description && formik.errors.description && (
                <p className="error-text">{formik.errors.description}</p>
              )}
            </div>
            {/* Button Text */}
            <div className="parent-child-form-statistik">
              <label>Button Text</label>
              <input
                className="form-input-data"
                placeholder="Masukkan visi..."
                type="text"
                name="button_text"
                value={formik.values.button_text}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.button_text && formik.errors.button_text && (
                <p className="error-text">{formik.errors.button_text}</p>
              )}
            </div>
            {/* Url Button */}
            <div className="parent-child-form-statistik">
              <label>Url Button</label>
              <input
                className="form-input-data"
                placeholder="Masukkan misi..."
                type="text"
                name="url_button"
                value={formik.values.url_button}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.url_button && formik.errors.url_button && (
                <p className="error-text">{formik.errors.url_button}</p>
              )}
            </div>
            {/* SEO */}
            <div className="parent-child-form-statistik">
              <label>SEO</label>
              <input
                className="form-input-data"
                placeholder="Masukkan misi..."
                type="text"
                name="SEO"
                value={formik.values.SEO}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.SEO && formik.errors.SEO && (
                <p className="error-text">{formik.errors.SEO}</p>
              )}
            </div>
            {/* Url Button */}
            <div className="parent-child-form-statistik">
              <label>Meta Deskripsi</label>
              <input
                className="form-input-data"
                placeholder="Masukkan misi..."
                type="text"
                name="meta_deskripsi"
                value={formik.values.meta_deskripsi}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.meta_deskripsi &&
                formik.errors.meta_deskripsi && (
                  <p className="error-text">{formik.errors.meta_deskripsi}</p>
                )}
            </div>
            {/* image */}
            <div className="parent-child-form-statistik">
              <label htmlFor="image">Gambar</label>
              <div {...getRootProps()} className="upload-box">
                <input {...getInputProps()} />
                <div className="upload-content">
                  {selectedImage ? (
                    <span className="upload-text">{selectedImage.name}</span>
                  ) : (
                    <>
                      <FiUpload className="upload-icon" />
                      <span className="upload-text">
                        Klik atau drag & drop gambar
                      </span>
                    </>
                  )}
                </div>
              </div>
              {formik.touched.image && formik.errors.image && (
                <p className="error-text">{formik.errors.image}</p>
              )}
            </div>
            <button
              type="submit"
              className="btn-create-data"
              disabled={isLoading}>
              {isLoading ? "Memproses..." : "Add"}
            </button>
          </form>
        </div>
      </div>
    </React.Fragment>
  );
};

export default CreateHeroKab;
