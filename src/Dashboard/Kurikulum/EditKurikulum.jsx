/* eslint-disable react-hooks/exhaustive-deps */
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Helmet } from "react-helmet-async";
import { FiUpload } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { updateKurikulumRequest } from "../request/Kurikulum/updateKurikulum.request";
import { updateKurikulumValidationSchema } from "../validationSchema/Kurikulum/updateKurikulum.schema";
import { getByIdKurikulumRequest } from "../request/Kurikulum/getByIdKurikulum.request";

const EditKurikulum = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [selectedListImage, setSelectedListImage] = useState(null);
  const [existingLogo, setExistingLogo] = useState(null);
  const [existingListImage, setExistingListImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchKurikulum = async () => {
      try {
        const { data } = await getByIdKurikulumRequest(id);
        formik.setValues({
          titleComponentKurikulum: data.titleComponentKurikulum || "",
          slug: data.slug || "",
          descriptionComponent: data.descriptionComponent || "",
          logoImage: null,
          listImage: null,
        });

        setExistingLogo(data.url_logoImage);
        setExistingListImage(data.url_listImage);
      } catch (error) {
        Swal.fire(error.message, "Gagal mengambil data kurikulum.", "error");
      }
    };
    fetchKurikulum();
  }, [id]);

  const formik = useFormik({
    initialValues: {
      titleComponentKurikulum: "",
      slug: "",
      descriptionComponent: "",
      logoImage: null,
      listImage: null,
    },
    validationSchema: updateKurikulumValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append(
          "titleComponentKurikulum",
          values.titleComponentKurikulum
        );
        formData.append(
          "slug",
          values.titleComponentKurikulum.toLowerCase().replace(/\s+/g, "-")
        );
        formData.append("descriptionComponent", values.descriptionComponent);
        if (values.logoImage) {
          formData.append("logoImage", values.logoImage);
        }
        if (values.listImage) {
          formData.append("listImage", values.listImage);
        }
        const result = await updateKurikulumRequest(id, formData);
        Swal.fire({
          title: "Berhasil!",
          text: `${result.message || "Berhasil Memperbarui data"}`,
          icon: "success",
          confirmButtonColor: "#3085d6",
        }).then(() => {
          resetForm();
          setSelectedLogo(null);
          setSelectedListImage(null);
          navigate("/kurikulum");
        });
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

  const onDropLogo = (acceptedFiles) => {
    const file = acceptedFiles[0];
    setSelectedLogo(file);
    formik.setFieldValue("logoImage", file);
  };

  const onDropListImage = (acceptedFiles) => {
    const file = acceptedFiles[0];
    setSelectedListImage(file);
    formik.setFieldValue("listImage", file);
  };

  const { getRootProps: getRootPropsLogo, getInputProps: getInputPropsLogo } =
    useDropzone({
      onDrop: onDropLogo,
      accept: "image/*",
      multiple: false,
    });

  const { getRootProps: getRootPropsList, getInputProps: getInputPropsList } =
    useDropzone({
      onDrop: onDropListImage,
      accept: "image/*",
      multiple: false,
    });

  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Tambah Kurikulum - Alfa Privat</title>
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
            {/* Judul */}
            <div className="parent-child-form-statistik">
              <label>Judul</label>
              <input
                className="form-input-data"
                placeholder="Masukkan judul..."
                type="text"
                name="titleComponentKurikulum"
                value={formik.values.titleComponentKurikulum}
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
              {formik.touched.titleComponentKurikulum &&
                formik.errors.titleComponentKurikulum && (
                  <p className="error-text">
                    {formik.errors.titleComponentKurikulum}
                  </p>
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

            {/* Descriptsi */}
            <div className="parent-child-form-statistik">
              <label>Deskripsi</label>
              <textarea
                className="form-input-data"
                placeholder="Masukkan deskripsi..."
                name="descriptionComponent"
                value={formik.values.descriptionComponent}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.descriptionComponent &&
                formik.errors.descriptionComponent && (
                  <p className="error-text">
                    {formik.errors.descriptionComponent}
                  </p>
                )}
            </div>

            {/* Upload Logo */}
            <div className="parent-child-form-statistik">
              <label>Logo Image</label>
              <div {...getRootPropsLogo()} className="upload-box">
                <input {...getInputPropsLogo()} />
                <div className="upload-content">
                  {selectedLogo ? (
                    <span className="upload-text">{selectedLogo.name}</span>
                  ) : existingLogo ? (
                    <img
                      loading="lazy"
                      src={existingLogo}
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
              {formik.touched.logoImage && formik.errors.logoImage && (
                <p className="error-text">{formik.errors.logoImage}</p>
              )}
            </div>

            {/* Upload List Image */}
            <div className="parent-child-form-statistik">
              <label>List Image</label>
              <div {...getRootPropsList()} className="upload-box">
                <input {...getInputPropsList()} />
                <div className="upload-content">
                  {selectedListImage ? (
                    <span className="upload-text">
                      {selectedListImage.name}
                    </span>
                  ) : existingListImage ? (
                    <img
                      loading="lazy"
                      src={existingListImage}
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
              {formik.touched.listImage && formik.errors.listImage && (
                <p className="error-text">{formik.errors.listImage}</p>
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

export default EditKurikulum;
