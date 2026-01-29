/* eslint-disable react-hooks/exhaustive-deps */
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import SidebarNav from "../../Components/Sidebar/SidebarNav";

import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { getByIdCategoryLearnhingRequest } from "../request/LearnhingSystem/getByIdCategoryLearnhing.request";
import { updateCategoryBelajarRequest } from "../request/LearnhingSystem/updateCategoryBelajar.request";
import { categoryBelajarValidationSchema } from "../validationSchema/LearnhingSystem/categoryBelajar.schema";
import "./SistemBelajar.css";

const EditCategorySistemBelajar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchListSekolah = async () => {
      try {
        const { data } = await getByIdCategoryLearnhingRequest(id);
        formik.setValues({
          name: data.name || "",
          slug: data.slug || "",
          description: data.description || "",
        });
      } catch {
        Swal.fire({
          title: "Error",
          text: "Gagal mengambil data list sekolah.",
          icon: "error",
          confirmButtonColor: "#d33",
        });
      }
    };

    fetchListSekolah();
  }, [id]);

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

        const result = await updateCategoryBelajarRequest(id, formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Memperbarui data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        resetForm();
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

  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title> Update Category Sistem Belajar - Alfa Privat</title>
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
              <label htmlFor="title">Judul</label>
              <input
                className="form-input-data"
                placeholder="Edit judul..."
                type="text"
                name="name"
                value={formik.values.name}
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

export default EditCategorySistemBelajar;
