import React, { useState } from "react";
import SidebarNav from "../../../Components/Sidebar/SidebarNav";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { listCTABottomValidationSchema } from "../../validationSchema/CTABottom/createListCTABottom.schema";
import { createListCTABottomRequest } from "../../request/FooterCTA/createListCTAFooter.request";

const CreateFooterCTA = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      adminName: "",
      slug: "",
      phoneNumber: "",
      linkCTA: "",
      ket: "",
    },
    validationSchema: listCTABottomValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = {
          adminName: values.adminName,
          phoneNumber: values.phoneNumber,
          linkCTA: values.linkCTA,
          ket: values.ket,
          slug: values.adminName.toLowerCase().replace(/\s+/g, "-"),
        };

        const result = await createListCTABottomRequest(formData);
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
        <title>Tambah Footer CTA - Alfa Privat</title>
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
            {/* Admin Name */}
            <div className="parent-child-form-statistik">
              <label>Admin Name</label>
              <input
                className="form-input-data"
                placeholder="Masukkan judul..."
                type="text"
                name="adminName"
                value={formik.values.adminName}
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
              {formik.touched.adminName && formik.errors.adminName && (
                <p className="error-text">{formik.errors.adminName}</p>
              )}
            </div>

            {/* SLUG */}
            <div className="parent-child-form-statistik">
              <label>Slug</label>
              <input
                className="form-input-data"
                placeholder="Masukkan judul..."
                type="text"
                name="slug"
                value={formik.values.slug}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.slug && formik.errors.slug && (
                <p className="error-text">{formik.errors.slug}</p>
              )}
            </div>
            {/* Phone Number */}
            <div className="parent-child-form-statistik">
              <label>Phone Number</label>
              <input
                className="form-input-data"
                placeholder="Masukkan judul..."
                type="text"
                name="phoneNumber"
                value={formik.values.phoneNumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                <p className="error-text">{formik.errors.phoneNumber}</p>
              )}
            </div>
            {/* Link CTA */}
            <div className="parent-child-form-statistik">
              <label>Link CTA</label>
              <textarea
                className="form-input-data"
                placeholder="Masukkan deskripsi..."
                name="linkCTA"
                value={formik.values.linkCTA}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.linkCTA && formik.errors.linkCTA && (
                <p className="error-text">{formik.errors.linkCTA}</p>
              )}
            </div>

            {/* Keterangan */}
            <div className="parent-child-form-statistik">
              <label>Keterangan</label>
              <input
                className="form-input-data"
                placeholder="Masukkan judul..."
                type="text"
                name="ket"
                value={formik.values.ket}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.ket && formik.errors.ket && (
                <p className="error-text">{formik.errors.ket}</p>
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

export default CreateFooterCTA;
