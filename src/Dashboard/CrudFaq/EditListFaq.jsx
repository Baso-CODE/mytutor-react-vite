/* eslint-disable react-hooks/exhaustive-deps */
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { getAllCategoryForAddListFaqRequest } from "../request/Faq/getAllCategoryForAddListFaq.request";
import { listFaqValidationSchema } from "../validationSchema/Faq/listFaq.schema";
import { getByIdListFaqRequest } from "../request/Faq/getByIdListFaq.request";
import { updateListFaqRequest } from "../request/Faq/updateListFaq.request";

const EditListsFaq = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getAllCategoryForAddListFaqRequest();
        setCategories(response.data);

        const { data } = await getByIdListFaqRequest(id);

        formik.setValues({
          question: data.question || "",
          answer: data.answer || "",
          categoryId: data.categoryId || "",
        });
      } catch (error) {
        Swal.fire(error.message, "Gagal mengambil kategori.");
      }
    };
    fetchCategories();
  }, [id]);
  const formik = useFormik({
    initialValues: {
      question: "",
      answer: "",
      categoryId: "",
    },
    validationSchema: listFaqValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const formData = {
          question: values.question,
          answer: values.answer,
          categoryId: values.categoryId,
        };

        const result = await updateListFaqRequest(id, formData);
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
        <title>Tambah FAQ - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-create-statistik">
        <SidebarNav />
        <div className="content-create-statistik">
          <form
            onSubmit={formik.handleSubmit}
            className="child-create-statistik">
            {/* Input Pertanyaan */}
            <div className="parent-child-form-statistik">
              <label htmlFor="question">Pertanyaan</label>
              <input
                className="form-input-data"
                placeholder="Masukkan pertanyaan..."
                type="text"
                name="question"
                value={formik.values.question}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.question && formik.errors.question && (
                <p className="error-text">{formik.errors.question}</p>
              )}
            </div>

            {/* Input Jawaban */}
            <div className="parent-child-form-statistik">
              <label htmlFor="answer">Jawaban</label>
              <textarea
                className="form-input-data"
                placeholder="Masukkan jawaban..."
                name="answer"
                value={formik.values.answer}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.answer && formik.errors.answer && (
                <p className="error-text">{formik.errors.answer}</p>
              )}
            </div>

            {/* Input Kategori */}
            <div className="parent-child-form-statistik">
              <label htmlFor="categoryId">Kategori</label>
              <select
                className="form-input-data"
                name="categoryId"
                value={formik.values.categoryId}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}>
                <option value="">Pilih Kategori</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {formik.touched.categoryId && formik.errors.categoryId && (
                <p className="error-text">{formik.errors.categoryId}</p>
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

export default EditListsFaq;
