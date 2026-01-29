import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { getByIdCategoryFaqRequest } from "../request/Faq/getByIdCategoryFaq.request";
import { updateCategoryFaqRequest } from "../request/Faq/updateCategoryFaq.request";
import { categoryFaqValidationSchema } from "../validationSchema/Faq/categoryFaq.schema";

const EditCategoryFaq = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchCategoryBelajar = async () => {
      try {
        const { data } = await getByIdCategoryFaqRequest(id);

        formik.setValues({
          name: data.name || "",
          slug: data.slug || "",
          description: data.description || "",
        });
      } catch (error) {
        Swal.fire(error.message, "Gagal mendapatkan data.", "error");
      }
    };

    fetchCategoryBelajar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  const formik = useFormik({
    initialValues: {
      name: "",
      slug: "",
      description: "",
    },
    validationSchema: categoryFaqValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = {
          name: values.name,
          slug: values.name.toLowerCase().replace(/\s+/g, "-"),
          description: values.description,
        };

        const result = await updateCategoryFaqRequest(id, formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Update Data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        resetForm();
        navigate("/faq");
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
        <title>Update Category FAQ - Alfa Privat</title>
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
                placeholder="Masukkan Name..."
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

            {/* Slug */}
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

            {/* descripsi */}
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

export default EditCategoryFaq;
