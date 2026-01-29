/* eslint-disable react-hooks/exhaustive-deps */
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Helmet } from "react-helmet-async";
import { FiUpload } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { getByIdGalleryBelajarRequest } from "../request/GalleryBelajar/getByIdGalleryBelajar.request";
import { updateGalleryBelajarRequest } from "../request/GalleryBelajar/updateGalleryBelajar.request";
import { updateGalleryBelajarValidationSchema } from "../validationSchema/GalleryBelajar/updateGalleryBelajar.schema";

const EditGalleryBelajar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    const fetchAboutUs = async () => {
      try {
        const { data } = await getByIdGalleryBelajarRequest(id);
        formik.setValues({
          title: data.title || "",
          category: data.category || "",
          image: null,
        });
        setExistingImage(data.url_image);
      } catch (error) {
        Swal.fire("Error", "Gagal mengambil data", "error");
      }
    };
    fetchAboutUs();
  }, [id]);

  const formik = useFormik({
    initialValues: {
      title: "",
      category: "",
      image: null,
    },
    validationSchema: updateGalleryBelajarValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("category", values.category);
        if (values.image) {
          formData.append("image", values.image);
        }

        const result = await updateGalleryBelajarRequest(id, formData);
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
        <title>Edit Testimoni - Alfa Privat</title>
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
            <div className="parent-child-form-statistik">
              <label>Title</label>
              <input
                className="form-input-data"
                placeholder="Masukkan Title..."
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

export default EditGalleryBelajar;
