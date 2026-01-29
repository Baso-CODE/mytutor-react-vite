import { useFormik } from "formik";
import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import SidebarNav from "../../Components/Sidebar/SidebarNav";

import { useNavigate } from "react-router-dom";
import { createCategoryBelajarRequest } from "../request/LearnhingSystem/createCategoryBelajar.request";
import { categoryBelajarValidationSchema } from "../validationSchema/LearnhingSystem/categoryBelajar.schema";
import "./SistemBelajar.css";
import Swal from "sweetalert2";

const CreateCategorySistemBelajar = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: "",
      slug: "",
    },
    validationSchema: categoryBelajarValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = {
          name: values.name,
          slug: values.name.toLowerCase().replace(/\s+/g, "-"),
        };

        const result = await createCategoryBelajarRequest(formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Memperbarui data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        resetForm();
        navigate("/learnhing-system");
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
        <title>Category Tambah Sistem Belajar - Alfa Privat</title>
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
              <label htmlFor="name">Judul</label>
              <input
                className="form-input-data"
                placeholder="Masukkan judul..."
                type="text"
                name="name"
                value={formik.values.name}
                onChange={(e) => {
                  formik.handleChange(e);
                  formik.setFieldValue(
                    "slug",
                    e.target.value.toLowerCase().replace(/\s+/g, "-")
                  );
                }}
              />
              {formik.touched.name && formik.errors.name && (
                <p className="error-text">{formik.errors.name}</p>
              )}
            </div>

            {/* Input Slug */}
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
              {isLoading ? "Memproses..." : "Add"}
            </button>
          </form>
        </div>
      </div>
    </React.Fragment>
  );
};

export default CreateCategorySistemBelajar;
