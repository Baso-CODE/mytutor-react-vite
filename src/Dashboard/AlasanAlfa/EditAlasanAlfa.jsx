import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Helmet } from "react-helmet-async";
import { FiUpload } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";

import { getByIdAlasanMemilihAlfaRequest } from "../request/AlasanMemilihAlfa/getByIdAlasanMemilihAlfa.request";
import { updateAlasanMemilihAlfaRequest } from "../request/AlasanMemilihAlfa/updateAlasanMemilihAlfa.request";
import { alasanMemilihAlfaSchema } from "../validationSchema/AlasanMemilihAlfa/alasanMemilihAlfaValidation.schema";
import "./AlasanAlfa.css";

const EditAlasanAlfa = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await getByIdAlasanMemilihAlfaRequest(id);
        formik.setValues({
          title: data.title || "",
          slug: data.slug || "",
          description: data.description || "",
          image: null,
        });
        setExistingImage(data.url_image);
      } catch (error) {
        Swal.fire(error.message, "Gagal menambahkan data.", "error");
      }
    };
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const formik = useFormik({
    initialValues: {
      title: "",
      slug: "",
      description: "",
      image: null,
    },
    validationSchema: alasanMemilihAlfaSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append(
          "slug",
          values.title.toLowerCase().replace(/\s+/g, "-")
        );
        formData.append("description", values.description);
        if (values.image) {
          formData.append("image", values.image);
        }

        const result = await updateAlasanMemilihAlfaRequest(id, formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Update Data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        resetForm();
        setSelectedImage(null);
        navigate("/alasan");
      } catch (error) {
        Swal.fire({
          title: "Gagal!",
          text: error.message || "Gagal memperbarui List Sekolah.",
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
        <title>Update Alasan - Alfa Privat</title>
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
            {/* Input Judul */}
            <div className="parent-child-form-statistik">
              <label htmlFor="title">Judul</label>
              <input
                className="form-input-data"
                placeholder="Masukkan judul..."
                type="text"
                name="title"
                value={formik.values.title}
                onChange={(e) => {
                  const cleanSlug = e.target.value
                    .toLowerCase()
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "")
                    .replace(/[^a-z0-9\s-]/g, "")
                    .replace(/\s+/g, "-")
                    .replace(/-+/g, "-")
                    .trim();

                  formik.handleChange(e);
                  formik.setFieldValue("slug", cleanSlug);
                }}
                onBlur={formik.handleBlur}
              />
              {formik.touched.title && formik.errors.title && (
                <p className="error-text">{formik.errors.title}</p>
              )}
            </div>

            {/* Slug */}
            <div className="parent-child-form-statistik">
              <label htmlFor="slug">Slug</label>
              <input
                className="form-input-data bg-gray-100 cursor-not-allowed"
                type="text"
                name="slug"
                value={formik.values.slug}
                onChange={formik.handleChange}
                readOnly
              />
              {formik.touched.slug && formik.errors.slug && (
                <p className="error-text">{formik.errors.slug}</p>
              )}
            </div>

            {/* Input Deskripsi */}
            <div className="parent-child-form-statistik">
              <label htmlFor="description">Deskripsi</label>
              <textarea
                className="form-input-data"
                placeholder="Masukkan deskripsi..."
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
              />
              {formik.touched.description && formik.errors.description && (
                <p className="error-text">{formik.errors.description}</p>
              )}
            </div>

            {/* Input Gambar */}
            <div className="parent-child-form-statistik">
              <label>Gambar</label>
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

export default EditAlasanAlfa;
