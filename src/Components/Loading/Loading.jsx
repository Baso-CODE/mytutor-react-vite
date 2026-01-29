import React from 'react'
import ClipLoader from "react-spinners/ClipLoader";
import "./Loading.css"

const Loading = () => {
  return (
    <div className="loading-spinner">
    <ClipLoader color="#0455c0" loading={true} size={50} />{" "}
    {/* Ukuran dan warna bisa disesuaikan */}
  </div>
  )
}

export default Loading