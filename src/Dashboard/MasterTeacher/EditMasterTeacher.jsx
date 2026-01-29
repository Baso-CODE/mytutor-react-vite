/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { useFormik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import { getAllGradeForAddTutorRequest } from "../request/Tutor/getAllGradeAddTutor.request";
import { getAllMapelAddTutorRequest } from "../request/Tutor/getAllMapelAddTutor.request";
import { tutorValidationSchema } from "../validationSchema/Tutor/addTutor.schema";
import { updateTutorRequest } from "../request/Tutor/updateTutor.request";
import { useDropzone } from "react-dropzone";
import { FiUpload } from "react-icons/fi";
import { getByIdTutoRequest } from "../request/Tutor/getByIdTutor.request";

const EditMasterTeacher = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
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

        const { data } = await getByIdTutoRequest(id);

        formik.setValues({
          nama: data.nama || "",
          universitas: data.universitas || "",
          jurusan: data.jurusan || "",
          masterId: data.MasterMapel?.id || "",
          mapelIds: data.MapelList?.map((mapel) => mapel.id) || [],
          gradeIds: data.Grades?.map((grade) => grade.id) || [],
          image: null,
        });

        setExistingImage(data.url_image);
      } catch (error) {
        Swal.fire("Error", "Gagal mengambil kategori.", "error");
      }
    };
    fetchData();
  }, [id]);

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

        const result = await updateTutorRequest(id, formData);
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
        <title>Edit Master Teacher - Alfa Privat</title>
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
              {mapels.map((mapel) => {
                const isChecked = formik.values.mapelIds.includes(mapel.id);

                return (
                  <div key={mapel.id}>
                    <input
                      type="checkbox"
                      name="mapelIds"
                      value={mapel.id}
                      checked={isChecked}
                      onChange={() => {
                        const updatedMapelIds = isChecked
                          ? formik.values.mapelIds.filter(
                              (id) => id !== mapel.id
                            ) // Hapus jika sudah ada
                          : [...formik.values.mapelIds, mapel.id]; // Tambahkan jika belum ada

                        formik.setFieldValue("mapelIds", updatedMapelIds);
                      }}
                    />
                    {mapel.title}
                  </div>
                );
              })}
            </div>

            {/* Pilih Grade */}
            <div className="parent-child-form-statistik">
              <label>Grade</label>
              {grades.map((grade) => {
                const isChecked = formik.values.gradeIds.includes(grade.id);

                return (
                  <div key={grade.id}>
                    <input
                      type="checkbox"
                      name="gradeIds"
                      value={grade.id}
                      checked={isChecked}
                      onChange={() => {
                        const updatedGradeIds = isChecked
                          ? formik.values.gradeIds.filter(
                              (id) => id !== grade.id
                            ) // Hapus jika sudah ada
                          : [...formik.values.gradeIds, grade.id]; // Tambahkan jika belum ada

                        formik.setFieldValue("gradeIds", updatedGradeIds);
                      }}
                    />
                    {grade.title}
                  </div>
                );
              })}
            </div>

            {/* Input Gambar */}
            <div className="parent-child-form-statistik">
              <label>Image</label>
              <div {...getRootProps()} className="upload-box">
                <input {...getInputProps()} />
                <div className="upload-content">
                  {selectedImage ? (
                    <span className="upload-text">{selectedImage.name}</span>
                  ) : existingImage ? (
                    <img
                      loading="lazy"
                      src={existingImage}
                      alt="Gambar Lama"
                      className="existing-image"
                    />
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
              {formik.touched.image && formik.errors.image && (
                <p className="error-text">{formik.errors.image}</p>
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

export default EditMasterTeacher;
