/* eslint-disable react-hooks/exhaustive-deps */
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { getByIdParentGalleryBelajarRequest } from "../request/GalleryBelajar/getByIdParentGalleryBelajar.request";
import { updateParentGalleryBelajarRequest } from "../request/GalleryBelajar/updateParentGalleryBelajar.request";
import { parentGalleryBelajarValidationSchema } from "../validationSchema/GalleryBelajar/parentGalleryBelajar.schema";

const EditParentGalleryBelajar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchMapels = async () => {
      try {
        const { data } = await getByIdParentGalleryBelajarRequest(id);
        formik.setValues({
          title: data.title || "",
          subTitle: data.subTitle || "",
          slug: data.slug || "",
        });
      } catch (error) {
        Swal.fire(error.message, "Gagal mengambil data", "error");
      }
    };
    fetchMapels();
  }, [id]);

  const formik = useFormik({
    initialValues: {
      title: "",
      subTitle: "",
      slug: "",
    },
    validationSchema: parentGalleryBelajarValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = {
          title: values.title,
          subTitle: values.subTitle,
          slug: values.title.toLowerCase().replace(/\s+/g, "-"),
        };

        const result = await updateParentGalleryBelajarRequest(id, formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Memperbarui data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        resetForm();
        navigate("/gallery-belajar");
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
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Edit Parent Gallery Belajar - Alfa Privat</title>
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

export default EditParentGalleryBelajar;
