import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import SidebarNav from "../../../Components/Sidebar/SidebarNav";
import { getByIdBottomCTAParentRequest } from "../../request/FooterCTA/getByIdFooterCTAParent.request";
import { updateCTABottomParentRequest } from "../../request/FooterCTA/updateFooterCTAParent.request";
import { ctaBottomValidationSchema } from "../../validationSchema/CTABottom/createCTABottom.schema";

const EditParentFooterCTA = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fethData = async () => {
      try {
        const { data } = await getByIdBottomCTAParentRequest(id);

        formik.setValues({
          title: data.title || "",
          slug: data.slug || "",
          description: data.description || "",
        });
      } catch (error) {
        Swal.fire(error.message, "Gagal menambahkan data.", "error");
      }
    };

    fethData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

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

        const result = await updateCTABottomParentRequest(id, formData);
        Swal.fire({
          icon: "success",
          title: "Berhasil!",
          text: result.message || "Parent Footer CTA, berhasil ditambahkan!",
        });
        resetForm();
        navigate("/cta-footer");
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Gagal!",
          text:
            error.message ||
            "Gagal menambahkan  Parent Footer CTA,  Coba lagi.",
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

export default EditParentFooterCTA;
