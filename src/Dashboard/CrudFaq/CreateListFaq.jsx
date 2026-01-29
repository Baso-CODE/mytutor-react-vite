import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { getAllCategoryForAddListFaqRequest } from "../request/Faq/getAllCategoryForAddListFaq.request";
import { listFaqValidationSchema } from "../validationSchema/Faq/listFaq.schema";
import { createListFaqRequest } from "../request/Faq/createListFaq.request";

const CreateListsFaq = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getAllCategoryForAddListFaqRequest();
        setCategories(response.data);
      } catch (error) {
        Swal.fire(error.message, "Gagal mengambil kategori.");
      }
    };
    fetchCategories();
  }, []);
  const formik = useFormik({
    initialValues: {
      question: "",
      answer: "",
      categoryId: "",
    },
    validationSchema: listFaqValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = {
          question: values.question,
          answer: values.answer,
          categoryId: values.categoryId,
        };

        const result = await createListFaqRequest(formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil add data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        resetForm();

        navigate("/faq");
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
        <title>Tambah FAQ - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-create-statistik">
        <SidebarNav />
        <div className="content-create-statistik">
          <form
            onSubmit={formik.handleSubmit}
            className="child-create-statistik">
            {" "}
            {/* Loading Overlay */}
            {isLoading && (
              <div className="loading-overlay">
                <div className="spinner"></div>
                <p className="loading-text">Sedang Memproses...</p>
              </div>
            )}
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

export default CreateListsFaq;
