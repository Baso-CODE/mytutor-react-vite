import { useFormik } from "formik";
import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Helmet } from "react-helmet-async";
import { FiUpload } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { createGalleryBelajarRequest } from "../request/GalleryBelajar/createGalleryBelajar.request";
import { galleryBelajarValidationSchema } from "../validationSchema/GalleryBelajar/galleryBelajar.schema";

const CreateGalleryBelajar = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: "",
      image: null,
      category: "",
    },
    validationSchema: galleryBelajarValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("category", values.category);
        if (values.image) {
          formData.append("image", values.image);
        }

        const result = await createGalleryBelajarRequest(formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Memperbarui data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        }).then(() => {
          resetForm();
          setSelectedImage(null);
          navigate("/gallery-belajar");
        });
      } catch (error) {
        Swal.fire({
          title: "Gagal!",
          text: error.message || "Gagal memperbarui data.",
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
        <title>Tambah Gallery Belajar - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-create-statistik">
        <SidebarNav />
        <div className="content-create-statistik">
          <form
            onSubmit={formik.handleSubmit}
            className="child-create-statistik">
            {isLoading && (
              <div className="loading-overlay">
                <div className="spinner"></div>
                <p className="loading-text">Sedang Memproses...</p>
              </div>
            )}
            <div className="parent-child-form-statistik">
              <label>Title</label>
              <input
                className="form-input-data"
                placeholder="Masukkan Title☺..."
                type="text"
                name="title"
                value={formik.values.title}
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
              />
              {formik.touched.title && formik.errors.title && (
                <p className="error-text">{formik.errors.title}</p>
              )}
            </div>

            {/* Tambahan Pilihan Kategori */}
            <div className="parent-child-form-statistik">
              <label>Kategori</label>
              <select
                className="form-input-data"
                name="category"
                value={formik.values.category}
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}>
                <option value="">-- Pilih Kategori --</option>
                <option value="offline">Offline</option>
                <option value="online">Online</option>
              </select>
              {formik.touched.category && formik.errors.category && (
                <p className="error-text">{formik.errors.category}</p>
              )}
            </div>

            <div className="parent-child-form-statistik">
              <label htmlFor="image">Image Testimoni</label>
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
            {/* Tombol Submit */}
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

export default CreateGalleryBelajar;
