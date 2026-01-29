/* eslint-disable react-hooks/exhaustive-deps */
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Helmet } from "react-helmet-async";
import { FiUpload } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { getByIdParentKeunggulanRequest } from "../request/Keunggulan/getByIdParentKeunggulan.request";
import { updateParentKeunggulanRequest } from "../request/Keunggulan/updateParentKeunggulan.request";
import { updateParentKeunggulanValidationSchema } from "../validationSchema/Keunggulan/updateParentKeunggulan.schema";

const EditParentKeunggulan = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchAboutUs = async () => {
      try {
        const { data } = await getByIdParentKeunggulanRequest(id);
        formik.setValues({
          title: data.title || "",
          slug: data.slug || "",
          subTitle: data.subTitle || "",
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
      subTitle: "",
      slug: "",
      image: null,
    },
    validationSchema: updateParentKeunggulanValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("subTitle", values.subTitle);
        formData.append(
          "slug",
          values.title.toLowerCase().replace(/\s+/g, "-")
        );
        if (values.image) {
          formData.append("image", values.image);
        }

        const result = await updateParentKeunggulanRequest(id, formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Memperbarui data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        }).then(() => {
          resetForm();
          setSelectedImage(null);
          navigate("/keunggulan");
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
            {/* Title */}
            <div className="parent-child-form-statistik">
              <label htmlFor="title">Judul</label>
              <input
                className="form-input-data"
                placeholder="Masukkan judul..."
                type="text"
                name="title"
                value={formik.values.title}
                onChange={(e) => {
                  formik.handleChange(e);
                  formik.setFieldValue(
                    "slug",
                    e.target.value.toLowerCase().replace(/\s+/g, "-")
                  );
                }}
              />
              {formik.touched.title && formik.errors.title && (
                <p className="error-text">{formik.errors.title}</p>
              )}
            </div>
            {/* Sub Title */}
            <div className="parent-child-form-statistik">
              <label>Sub Title</label>
              <input
                className="form-input-data"
                placeholder="Masukkan Sub Title..."
                type="text"
                name="subTitle"
                value={formik.values.subTitle}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.subTitle && formik.errors.subTitle && (
                <p className="error-text">{formik.errors.subTitle}</p>
              )}
            </div>

            {/* SLUG */}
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

export default EditParentKeunggulan;
