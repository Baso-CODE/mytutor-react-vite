/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import SidebarNav from "../../../Components/Sidebar/SidebarNav";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { useFormik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import { updateJumbotronKecamatanRequest } from "../../request/JumbotronKecamatan/updateJumbotronKecamatan.request";
import { useDropzone } from "react-dropzone";
import { updateJumbotronKecamatanValidationSchema } from "../../validationSchema/JumbotronKecamatan/updateJumbotronKecamatan.schema";
import { FiUpload } from "react-icons/fi";
import { getByIdJumbotronKecamatanRequest } from "../../request/JumbotronKecamatan/getByIdJumbotronKecamatan.request";

const EditHeroKec = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false); // Tambahkan state isLoading

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await getByIdJumbotronKecamatanRequest(id);

        formik.setValues({
          title: data.title || "",
          description: data.description || "",
          button_text: data.button_text || "",
          url_button: data.url_button || "",
          SEO: data.SEO || "",
          meta_deskripsi: data.meta_deskripsi || "",
          image: null,
        });

        setExistingImage(data.url_image);
      } catch (error) {
        Swal.fire("Error", "Gagal mengambil data.", "error");
      }
    };
    fetchData();
  }, [id]);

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
    validationSchema: updateJumbotronKecamatanValidationSchema,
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

        const result = await updateJumbotronKecamatanRequest(id, formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Update Data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        }).then(() => {
          resetForm();
          setSelectedImage(null);
          navigate("/jumbotron-kecamatan");
        });
      } catch (error) {
        Swal.fire({
          title: "Gagal!",
          text: error.message || "Gagal memperbarui Data.",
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
        <title>Edit Jumbotron Kecamatan - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-create-statistik">
        <SidebarNav />
        <div className="content-create-statistik">
          <form
            onSubmit={formik.handleSubmit}
            className="child-create-statistik">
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

            {/* Input Gambar */}
            <div className="parent-child-form-statistik">
              <label>Image</label>
              <div {...getRootProps()} className="upload-box">
                <input {...getInputProps()} />
                <div className="upload-content">
                  {selectedImage ? (
                    <span className="upload-text">{selectedImage.name}</span>
                  ) : existingImage ? (
                    <img
                      loading="lazy"
                      src={existingImage}
                      alt="Gambar Lama"
                      className="existing-image"
                    />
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
            {/* Tombol Submit */}
            <button
              type="submit"
              className="btn-create-data"
              disabled={isLoading}>
              {isLoading ? "Memproses..." : "Update"}
            </button>
          </form>
        </div>
      </div>
    </React.Fragment>
  );
};

export default EditHeroKec;
