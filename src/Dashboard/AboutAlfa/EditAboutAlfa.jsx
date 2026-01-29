/* eslint-disable react-hooks/exhaustive-deps */
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { FiUpload } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import { Helmet } from "react-helmet-async";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { getAboutUsByIdRequest } from "../request/aboutUs/getByIdAboutUs.request";
import { updateAboutUsRequest } from "../request/aboutUs/updateAboutUs.request";
import { aboutUsValidationSchema } from "../validationSchema/AboutUS/addAboutUs.schema";

const EditAboutAlfa = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchAboutUs = async () => {
      try {
        const { data } = await getAboutUsByIdRequest(id);
        formik.setValues({
          title: data.title || "",
          description: data.description || "",
          vision: data.vision || "",
          mission: data.mission || "",
          image: null,
        });
        setExistingImage(data.url_image);
      } catch (error) {
        Swal.fire("Error", "Gagal mengambil data About Us", "error");
      }
    };
    fetchAboutUs();
  }, [id]);

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      vision: "",
      mission: "",
      image: null,
    },
    validationSchema: aboutUsValidationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("description", values.description);
        formData.append("vision", values.vision);
        formData.append("mission", values.mission);
        if (values.image) {
          formData.append("image", values.image);
        }

        const result = await updateAboutUsRequest(id, formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Memperbarui data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        }).then(() => {
          navigate("/about-alfa");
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
      <Helmet>
        <title>Edit About Alfa - Alfa Privat</title>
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
              <label>Judul</label>
              <input
                className="form-input-data"
                placeholder="edit judul..."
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
            <div className="parent-child-form-statistik">
              <label>Deskripsi</label>
              <textarea
                className="form-input-data"
                placeholder="edit deskripsi ..."
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.description && formik.errors.description && (
                <p className="error-text">{formik.errors.description}</p>
              )}
            </div>
            <div className="parent-child-form-statistik">
              <label>Visi</label>
              <input
                className="form-input-data"
                placeholder="edit visi..."
                type="text"
                name="vision"
                value={formik.values.vision}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.vision && formik.errors.vision && (
                <p className="error-text">{formik.errors.vision}</p>
              )}
            </div>
            <div className="parent-child-form-statistik">
              <label>Misi</label>
              <input
                className="form-input-data"
                placeholder="edit misi..."
                type="text"
                name="mission"
                value={formik.values.mission}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.mission && formik.errors.mission && (
                <p className="error-text">{formik.errors.mission}</p>
              )}
            </div>
            <div className="parent-child-form-statistik">
              <label>Logo</label>
              <div {...getRootProps()} className="upload-box">
                <input {...getInputProps()} />
                <div className="upload-content">
                  {selectedImage ? (
                    <span className="upload-text">{selectedImage.name}</span>
                  ) : existingImage ? (
                    <img
                      loading="lazy"
                      src={existingImage}
                      alt="Gambar logo saat ini"
                      className="existing-image"
                    />
                  ) : (
                    <>
                      <FiUpload className="upload-icon" />
                      <span className="upload-text">
                        Klik atau seret & lepaskan gambar logo di sini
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

export default EditAboutAlfa;
