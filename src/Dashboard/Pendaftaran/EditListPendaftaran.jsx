import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { createListAlurPendaftranRequest } from "../request/AlurPendaftaran/createListAlurPendaftran.request";
import { alurPendaftaranValidationSchema } from "../validationSchema/AlurPendaftaran/createAlurPendaftaran.schema";
import { getByIdListAlurPendaftaranRequest } from "../request/AlurPendaftaran/getByIdListAlurPendaftaran.request copy";

const EditListPendaftaran = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    const fetchMapels = async () => {
      try {
        const { data } = await getByIdListAlurPendaftaranRequest(id);

        formik.setValues({
          title: data.title || "",
          slug: data.slug || "",
          description: data.description || "",
        });
      } catch (error) {
        Swal.fire(error.message, "Gagal mengambil data", "error");
      }
    };
    fetchMapels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const formik = useFormik({
    initialValues: {
      title: "",
      slug: "",
      description: "",
    },
    validationSchema: alurPendaftaranValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = {
          title: values.title,
          slug: values.title.toLowerCase().replace(/\s+/g, "-"),
          description: values.description,
        };

        const result = await createListAlurPendaftranRequest(formData);
        Swal.fire(result.message, "Data berhasil ditambahkan.", "success");
        resetForm();

        navigate("/pendaftaran");
      } catch (error) {
        Swal.fire(error.message, "Gagal menambahkan data.", "error");
      }
      setIsLoading(false);
    },
  });
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Tambah List Pendaftaran - Alfa Privat</title>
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
              <label>Sub Title</label>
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

export default EditListPendaftaran;
