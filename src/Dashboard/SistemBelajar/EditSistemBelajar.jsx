/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { FiUpload } from "react-icons/fi";
import { useDropzone } from "react-dropzone";
import { updateLearnhingSystemRequest } from "../request/LearnhingSystem/updateLearnhingSystem.request";
import { useNavigate, useParams } from "react-router-dom";
import { getAllCategoryBelajarForAddLearnhingSystem } from "../request/LearnhingSystem/getAllCategoryForAddLearmhingSystem.request";
import { getByIdLearnhingRequest } from "../request/LearnhingSystem/getByIdLearnhing.request";
import { useFormik } from "formik";
import { learningSystemValidationSchema } from "../validationSchema/LearnhingSystem/learnhingSystem.schema";

const EditSistemBelajar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Ambil daftar kategori
        const categoryResponse =
          await getAllCategoryBelajarForAddLearnhingSystem();
        setCategories(categoryResponse.data);

        // Ambil data sistem belajar berdasarkan ID
        const { data } = await getByIdLearnhingRequest(id);
        formik.setValues({
          title: data.title || "",
          description: data.description || "",
          duration: data.duration || "",
          level: data.level || "",
          category_id: data.category_id || "",
          image: null,
        });
        setExistingImage(data.url_image);
      } catch (error) {
        Swal.fire("Error", "Gagal mengambil data sistem belajar.", "error");
      }
    };
    fetchData();
  }, [id]);

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      duration: "",
      level: "",
      category_id: "",
      image: null,
    },
    validationSchema: learningSystemValidationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("description", values.description);
        formData.append("duration", values.duration);
        formData.append("level", values.level);
        formData.append("category_id", values.category_id);
        if (values.image) {
          formData.append("image", values.image);
        }

        const result = await updateLearnhingSystemRequest(id, formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Memperbarui data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        navigate("/sistem-belajar");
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
        <title>Update Sistem Belajar - Alfa Privat</title>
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
              <label>Judul</label>
              <input
                className="form-input-data"
                placeholder="Masukkan judul..."
                type="text"
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
              />
              {formik.touched.title && formik.errors.title && (
                <p className="error-text">{formik.errors.title}</p>
              )}
            </div>

            {/* Input Deskripsi */}
            <div className="parent-child-form-statistik">
              <label>Deskripsi</label>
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

            {/* Input Durasi */}
            <div className="parent-child-form-statistik">
              <label>Durasi (minggu/bulan)</label>
              <input
                className="form-input-data"
                placeholder="Masukkan durasi..."
                type="number"
                name="duration"
                value={formik.values.duration}
                onChange={formik.handleChange}
              />
              {formik.touched.duration && formik.errors.duration && (
                <p className="error-text">{formik.errors.duration}</p>
              )}
            </div>

            {/* Input Level */}
            <div className="parent-child-form-statistik">
              <label>Tingkat Kesulitan</label>
              <select
                className="form-input-data"
                name="level"
                value={formik.values.level}
                onChange={formik.handleChange}>
                <option value="">Pilih Level</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              {formik.touched.level && formik.errors.level && (
                <p className="error-text">{formik.errors.level}</p>
              )}
            </div>

            {/* Input Kategori */}
            <div className="parent-child-form-statistik">
              <label>Kategori Belajar</label>
              <select
                className="form-input-data"
                name="category_id"
                value={formik.values.category_id}
                onChange={formik.handleChange}>
                <option value="">Pilih Kategori</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {formik.touched.category_id && formik.errors.category_id && (
                <p className="error-text">{formik.errors.category_id}</p>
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

export default EditSistemBelajar;
