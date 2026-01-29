import React, { useState } from "react";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";
import { useDropzone } from "react-dropzone";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { createSlideLogoSekolahRequest } from "../request/slideLogoSekolah/createSlideLogoSekolah.request";
import { slideLogoSekolahValidationSchema } from "../validationSchema/SlideLogoSekolah/slideLogoSekolah.schema";
import { FiUpload } from "react-icons/fi";

const CreateLogoAsalSekolah = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);

  const formik = useFormik({
    initialValues: {
      name_sekolah: "",
      slug: "",
      description: "",
      image: null,
    },
    validationSchema: slideLogoSekolahValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const formData = new FormData();
        formData.append("name_sekolah", values.name_sekolah);
        formData.append(
          "slug",
          values.name_sekolah.toLowerCase().replace(/\s+/g, "-")
        );
        formData.append("description", values.description);
        if (values.image) {
          formData.append("image", values.image);
        }

        const result = await createSlideLogoSekolahRequest(formData);
        Swal.fire(result.message, "Data berhasil ditambahkan!", "success").then(
          () => {
            resetForm();
            setSelectedImage(null);
            navigate("/asal-sekolah-siswa");
          }
        );
      } catch (error) {
        Swal.fire("Error", "Gagal menambahkan About Us", "error");
      }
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
        <title>Tambah Asal Sekolah Siswa - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-create-statistik">
        <SidebarNav />
        <div className="content-create-statistik">
          <form
            onSubmit={formik.handleSubmit}
            className="child-create-statistik">
            <div className="parent-child-form-statistik">
              <label>Nama Sekolah</label>
              <input
                className="form-input-data"
                placeholder="Masukkan Nama Sekolah..."
                type="text"
                name="name_sekolah"
                value={formik.values.name_sekolah}
                onChange={(e) => {
                  formik.handleChange(e);
                  formik.setFieldValue(
                    "slug",
                    e.target.value.toLowerCase().replace(/\s+/g, "-")
                  );
                }}
                onBlur={formik.handleBlur}
              />
              {formik.touched.name_sekolah && formik.errors.name_sekolah && (
                <p className="error-text">{formik.errors.name_sekolah}</p>
              )}
            </div>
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
            <div className="parent-child-form-statistik">
              <label>Deskripsi</label>
              <textarea
                className="form-input-data"
                placeholder="Masukkan deskripsi..."
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.description && formik.errors.description && (
                <p className="error-text">{formik.errors.description}</p>
              )}
            </div>

            <div className="parent-child-form-statistik">
              <label htmlFor="image">Logo</label>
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
              {formik.touched.image && formik.errors.image && (
                <p className="error-text">{formik.errors.image}</p>
              )}
            </div>
            <input className="btn-create-data" type="submit" value="Tambah" />
          </form>
        </div>
      </div>
    </React.Fragment>
  );
};

export default CreateLogoAsalSekolah;
