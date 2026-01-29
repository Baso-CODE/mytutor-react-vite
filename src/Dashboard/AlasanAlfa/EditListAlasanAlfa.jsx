import { useFormik } from "formik";
import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { getByIdListAlasanMemilihAlfaRequest } from "../request/AlasanMemilihAlfa/getByIdListAlasanMemilihAlfa.request";
import { updateListsAlasanMemilihAlfaRequest } from "../request/AlasanMemilihAlfa/updateListAlasanMemilihAlfa.request";
import { listAlasanMemilihAlfaSchema } from "../validationSchema/AlasanMemilihAlfa/listAlasanMemilihAlfa.schema";

const UpdateListAlasanAlfa = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fethListAlasanMemilihAlfa = async () => {
      try {
        const { data } = await getByIdListAlasanMemilihAlfaRequest(id);

        formik.setValues({
          title: data.title || "",
          slug: data.slug || "",
        });
      } catch (error) {
        Swal.fire(error.message, "Gagal menambahkan data.", "error");
      }
    };

    fethListAlasanMemilihAlfa();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const formik = useFormik({
    initialValues: {
      title: "",
      slug: "",
    },
    validationSchema: listAlasanMemilihAlfaSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const formData = {
          title: values.title,
          slug: values.title.toLowerCase().replace(/\s+/g, "-"),
        };

        const result = await updateListsAlasanMemilihAlfaRequest(id, formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Update Data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        resetForm();

        navigate("/alasan");
      } catch (error) {
        Swal.fire({
          title: "Gagal!",
          text: error.message || "Gagal memperbarui Data.",
          icon: "error",
          confirmButtonColor: "#d33",
        });
      }
    },
  });
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Update List Alasan - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-create-statistik">
        <SidebarNav />
        <div className="content-create-statistik">
          <form
            onSubmit={formik.handleSubmit}
            className="child-create-statistik">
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

            {/* Tombol Submit */}
            <input className="btn-create-data" type="submit" value="Simpan" />
          </form>
        </div>
      </div>
    </React.Fragment>
  );
};

export default UpdateListAlasanAlfa;
