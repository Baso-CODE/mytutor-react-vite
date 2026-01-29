import React, { useEffect, useState } from "react";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { useDropzone } from "react-dropzone";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { getAllGradeForAddTutorRequest } from "../request/Tutor/getAllGradeAddTutor.request";
import { getAllMapelAddTutorRequest } from "../request/Tutor/getAllMapelAddTutor.request";
import { tutorValidationSchema } from "../validationSchema/Tutor/addTutor.schema";
import { createTutorRequest } from "../request/Tutor/createTutor.request";
import { FiUpload } from "react-icons/fi";

const CreateMasterTeacher = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [grades, setGrades] = useState([]);
  const [mapels, setMapels] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const gradesResponse = await getAllGradeForAddTutorRequest();
        setGrades(gradesResponse.data);
        const mapelsResponse = await getAllMapelAddTutorRequest();
        setMapels(mapelsResponse.data);
      } catch (error) {
        Swal.fire("Error", "Gagal mengambil kategori.", "error");
      }
    };
    fetchData();
  }, []);

  const formik = useFormik({
    initialValues: {
      nama: "",
      universitas: "",
      jurusan: "",
      masterId: "",
      mapelIds: [],
      gradeIds: [],
      image: null,
    },
    validationSchema: tutorValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("nama", values.nama);
        formData.append("universitas", values.universitas);
        formData.append("jurusan", values.jurusan);
        formData.append("masterId", values.masterId);
        values.mapelIds.forEach((id) => formData.append("mapelIds", id));
        values.gradeIds.forEach((id) => formData.append("gradeIds", id));
        if (values.image) {
          formData.append("image", values.image);
        }

        const result = await createTutorRequest(formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Memperbarui data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        resetForm();
        setSelectedImage(null);
        navigate("/master-teacher");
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

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    setSelectedImage(file);
    formik.setFieldValue("image", file);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: "image/*",
    multiple: false,
  });
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Tambah Master Teacher - Alfa Privat</title>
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
            {/* Input Nama */}
            <div className="parent-child-form-statistik">
              <label htmlFor="nama">Nama</label>
              <input
                className="form-input-data"
                type="text"
                name="nama"
                placeholder="Masukkan nama..."
                value={formik.values.nama}
                onChange={formik.handleChange}
              />
              {formik.touched.nama && formik.errors.nama && (
                <p className="error-text">{formik.errors.nama}</p>
              )}
            </div>
            {/* Input Universitas */}
            <div className="parent-child-form-statistik">
              <label htmlFor="universitas">Universitas</label>
              <input
                className="form-input-data"
                type="text"
                name="universitas"
                placeholder="Masukkan universitas..."
                value={formik.values.universitas}
                onChange={formik.handleChange}
              />
              {formik.touched.universitas && formik.errors.universitas && (
                <p className="error-text">{formik.errors.universitas}</p>
              )}
            </div>
            {/* Input Jurusan */}
            <div className="parent-child-form-statistik">
              <label htmlFor="jurusan">Jurusan</label>
              <input
                className="form-input-data"
                type="text"
                name="jurusan"
                placeholder="Masukkan jurusan..."
                value={formik.values.jurusan}
                onChange={formik.handleChange}
              />
              {formik.touched.jurusan && formik.errors.jurusan && (
                <p className="error-text">{formik.errors.jurusan}</p>
              )}
            </div>
            {/* Pilih Master */}
            <div className="parent-child-form-statistik">
              <label htmlFor="masterId">Master</label>
              <select
                className="form-input-data"
                name="masterId"
                value={formik.values.masterId}
                onChange={formik.handleChange}>
                <option value="">Pilih Master</option>
                {mapels.map((mapel) => (
                  <option key={mapel.id} value={mapel.id}>
                    {mapel.title}
                  </option>
                ))}
              </select>
              {formik.touched.masterId && formik.errors.masterId && (
                <p className="error-text">{formik.errors.masterId}</p>
              )}
            </div>
            {/* Pilih Mata Pelajaran */}
            <div className="parent-child-form-statistik">
              <label>Mata Pelajaran</label>
              {mapels.map((mapel) => (
                <div key={mapel.id}>
                  <input
                    type="checkbox"
                    name="mapelIds"
                    value={mapel.id}
                    onChange={(e) => {
                      const { checked, value } = e.target;
                      formik.setFieldValue(
                        "mapelIds",
                        checked
                          ? [...formik.values.mapelIds, value]
                          : formik.values.mapelIds.filter((id) => id !== value)
                      );
                    }}
                  />
                  {mapel.title}
                </div>
              ))}
            </div>
            <div className="parent-child-form-statistik">
              <label>Grade</label>
              {grades.map((grade) => (
                <div key={grade.id}>
                  <input
                    type="checkbox"
                    name="gradeIds"
                    value={grade.id}
                    onChange={(e) => {
                      const { checked, value } = e.target;
                      formik.setFieldValue(
                        "gradeIds",
                        checked
                          ? [...formik.values.gradeIds, value]
                          : formik.values.gradeIds.filter((id) => id !== value)
                      );
                    }}
                  />
                  {grade.title}
                </div>
              ))}
            </div>
            {/* Input Gambar */}
            <div className="parent-child-form-statistik">
              <label htmlFor="image">Gambar</label>
              <div {...getRootProps()} className="upload-box">
                <input {...getInputProps()} />
                <div className="upload-content">
                  {selectedImage ? (
                    <span className="upload-text">{selectedImage.name}</span>
                  ) : (
                    <>
                      <FiUpload className="upload-icon" />
                      <span className="upload-text">
                        Klik atau drag & drop gambar
                      </span>
                    </>
                  )}
                </div>
              </div>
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

export default CreateMasterTeacher;
