import React, { useEffect } from "react";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";
import { useFormik } from "formik";
import { faqValidationSchema } from "../validationSchema/Faq/faq.schema";
import { getByIdFaqRequest } from "../request/Faq/getByIdFaq.request";
import { updateFaqRequest } from "../request/Faq/updateFaq.request";

const EditCrudFaq = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategoryBelajar = async () => {
      try {
        const { data } = await getByIdFaqRequest(id);

        formik.setValues({
          title: data.title || "",
          slug: data.slug || "",
          description: data.description || "",
        });
      } catch (error) {
        Swal.fire(error.message, "Gagal menambahkan data.", "error");
      }
    };

    fetchCategoryBelajar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const formik = useFormik({
    initialValues: {
      title: "",
      slug: "",
      description: "",
    },
    validationSchema: faqValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const formData = {
          title: values.title,
          slug: values.title.toLowerCase().replace(/\s+/g, "-"),
          description: values.description,
        };

        const result = await updateFaqRequest(id, formData);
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
        <title>Edit FAQ - Alfa Privat</title>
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
            <input className="btn-create-data" type="submit" value="Simpan" />
          </form>
        </div>
      </div>
    </React.Fragment>
  );
};

export default EditCrudFaq;
