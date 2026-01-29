/* eslint-disable react-hooks/exhaustive-deps */
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { listSekolahValidationSchema } from "../validationSchema/ListSekolah/listSekolah.schema";
import { getByIdListSekolahRequest } from "../request/listSekolah/getByIdListSekolah.request";
import { updateListSekolahRequest } from "../request/listSekolah/updateListSekolah.request";
import SidebarNav from "../../Components/Sidebar/SidebarNav";

const EditListSekolah = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchListSekolah = async () => {
      try {
        const { data } = await getByIdListSekolahRequest(id);
        formik.setValues({
          title: data.title || "",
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
      title: "",
      slug: "",
      description: "",
    },
    validationSchema: listSekolahValidationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const formData = {
          title: values.title,
          slug: values.title.toLowerCase().replace(/\s+/g, "-"),
          description: values.description,
        };

        const result = await updateListSekolahRequest(id, formData);

        Swal.fire({
          title: "Berhasil!",
          text: `${result.message}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        }).then(() => {
          navigate("/list-sekolah");
        });
      } catch (error) {
        Swal.fire({
          title: "Gagal!",
          text: error.message || "Gagal memperbarui List Sekolah.",
          icon: "error",
          confirmButtonColor: "#d33",
        });
      }
      setIsLoading(false);
    },
  });

  return (
    <div className="container-create-statistik">
      <SidebarNav />
      <div className="content-create-statistik">
        <h2 className="text-xl font-bold mb-4">Edit List Sekolah</h2>
        <form onSubmit={formik.handleSubmit} className="child-create-statistik">
          {" "}
          {/* Loading Overlay */}
          {isLoading && (
            <div className="loading-overlay">
              <div className="spinner"></div>
              <p className="loading-text">Sedang Memproses...</p>
            </div>
          )}
          {/* Input Title */}
          <div className="parent-child-form-statistik">
            <label htmlFor="title">Judul</label>
            <input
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
              className="form-input-data"
              placeholder="Edit judul..."
            />
            {formik.touched.title && formik.errors.title && (
              <p className="error-message">{formik.errors.title}</p>
            )}
          </div>
          {/* Input Slug (Read-Only) */}
          <div className="parent-child-form-statistik">
            <label htmlFor="slug">Slug</label>
            <input
              type="text"
              name="slug"
              value={formik.values.slug}
              readOnly
              className="form-input-data bg-gray-200"
            />
          </div>
          {/* Input Description */}
          <div className="parent-child-form-statistik">
            <label htmlFor="description">Deskripsi</label>
            <textarea
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              className="form-input-data"
              placeholder="Edit deskripsi..."
              style={{ height: "150px" }}></textarea>
            {formik.touched.description && formik.errors.description && (
              <p className="error-message">{formik.errors.description}</p>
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
  );
};

export default EditListSekolah;
