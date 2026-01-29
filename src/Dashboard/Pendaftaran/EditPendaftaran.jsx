import React, { useEffect, useState } from "react";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { useFormik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import { alurPendaftaranValidationSchema } from "../validationSchema/AlurPendaftaran/createAlurPendaftaran.schema";
import { getByIdAlurPendaftaranRequest } from "../request/AlurPendaftaran/getByIdAlurPendaftaran.request";
import { updateAlurPendaftaranRequest } from "../request/AlurPendaftaran/updateAlurPendaftaran.request";

const EditPendaftaran = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchMapels = async () => {
      try {
        const { data } = await getByIdAlurPendaftaranRequest(id);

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

        const result = await updateAlurPendaftaranRequest(id, formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Memperbarui data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        resetForm();

        navigate("/pendaftaran");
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
        <title>Edit Pendaftaran - Alfa Privat</title>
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

export default EditPendaftaran;
