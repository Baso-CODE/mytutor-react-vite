import { useFormik } from "formik";
import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import { createCTAFooterRequest } from "../../request/FooterCTA/createCTAFooter.request";
import { ctaBottomValidationSchema } from "../../validationSchema/CTABottom/createCTABottom.schema";
import SidebarNav from "../../../Components/Sidebar/SidebarNav";

const CreateParentFooterCTA = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      slug: "",
    },
    validationSchema: ctaBottomValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = {
          title: values.title,
          description: values.description,
          slug: values.title.toLowerCase().replace(/\s+/g, "-"),
        };

        const result = await createCTAFooterRequest(formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil add data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        resetForm();
        navigate("/cta-footer");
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
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Tambah Parent Footer CTA - Alfa Privat</title>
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
            {/* Sub Title */}
            <div className="parent-child-form-statistik">
              <label>Sub Title</label>
              <input
                className="form-input-data"
                placeholder="Masukkan Subtitle..."
                type="text"
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.description && formik.errors.description && (
                <p className="error-text">{formik.errors.description}</p>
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

export default CreateParentFooterCTA;
