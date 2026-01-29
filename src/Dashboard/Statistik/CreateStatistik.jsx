import { useFormik } from "formik";
import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { createStatistikAlfaRequest } from "../request/statistikAlfa/createStatistikAlfa.request";
import { statistikAlfaValidationSchema } from "../validationSchema/StatistikAlfa/statistikAlfa.schema";
import { FiUpload } from "react-icons/fi";

const CreateStatistik = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      image: null,
    },
    validationSchema: statistikAlfaValidationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("description", values.description);
        if (values.image) {
          formData.append("image", values.image);
        }

        const result = await createStatistikAlfaRequest(formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Memperbarui data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        navigate("/statistik");
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Gagal!",
          text:
            error.message ||
            "Gagal menambahkan  Parent Mata Testimoni,  Coba lagi.",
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
    <div className="container-create-statistik">
      <Helmet>
        <title>Add Statistik - Alfa Privat</title>
        <meta property="robots" content="noindex" />
      </Helmet>
      <SidebarNav />
      <div className="content-create-statistik">
        <form onSubmit={formik.handleSubmit} className="child-create-statistik">
          {/* Loading Overlay */}
          {isLoading && (
            <div className="loading-overlay">
              <div className="spinner"></div>
              <p className="loading-text">Sedang Memproses...</p>
            </div>
          )}
          <div className="parent-child-form-statistik">
            <label>Judul</label>
            <input
              className="form-input-data"
              placeholder="Add judul..."
              type="text"
              name="title"
              value={formik.values.title}
              onChange={formik.handleChange}
            />
            {formik.touched.title && formik.errors.title && (
              <p className="error-text">{formik.errors.title}</p>
            )}
          </div>

          <div className="parent-child-form-statistik">
            <label>Deskripsi</label>
            <textarea
              className="form-input-data"
              placeholder="Add deskripsi..."
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
            />
            {formik.touched.description && formik.errors.description && (
              <p className="error-text">{formik.errors.description}</p>
            )}
          </div>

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
  );
};

export default CreateStatistik;
