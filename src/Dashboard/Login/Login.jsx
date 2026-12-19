import React, { useState } from "react";
import "./Login.css";
import { Helmet } from "react-helmet-async";
import { useFormik } from "formik";

import Cookies from "js-cookie";

import { useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { loginUserRequest } from "../request/user/loginUser.request";
import { loginAction } from "../../lib/features/userSlice";
import Swal from "sweetalert2";
import { loginValidationSchema } from "../validationSchema/user/LoginSchema";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginValidationSchema,
    onSubmit: async (values) => {
      try {
        const response = await loginUserRequest(values);

        dispatch(loginAction(response.data));
        Cookies.set("token_auth", response.token, {
          secure: window.location.protocol === "https:",
          sameSite: "strict",
        });
        Swal.fire({
          icon: "success",
          title: "Login Berhasil",
          text: response.message || "Selamat datang!",
        });
        navigate("/dashboard");
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Login Gagal",
          text: error.message || "Email atau password salah.",
        });
      }
    },
  });

  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Login - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-login">
        <div className="box-login">
          <div className="parent-logo-login">
            <img
              loading="eager"
              src="https://alfaprivat.com/wp-content/uploads/2022/04/logo.webp"
              alt="Logo Alfa Privat"
              className="logo-login"
            />
          </div>
          <div className="parent-line-login">
            <hr className="line-login" />
            <h3 className="title-login">Masuk</h3>
            <hr className="line-login" />
          </div>
          <form onSubmit={formik.handleSubmit} className="box-form">
            {/* Input Email */}
            <input
              className="form-login"
              type="email"
              name="email"
              placeholder="Email"
              {...formik.getFieldProps("email")}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="error-message">{formik.errors.email}</div>
            )}

            {/* Input Password */}
            <div className="password-container">
              <input
                className="form-login"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                {...formik.getFieldProps("password")}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={handleTogglePassword}>
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {formik.touched.password && formik.errors.password && (
              <div className="error-message">{formik.errors.password}</div>
            )}

            {/* Tombol Login */}
            <button type="submit" className="btn-login">
              <span className="material-symbols-outlined">login</span>Masuk
            </button>
          </form>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Login;
