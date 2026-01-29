import React from "react";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"; // Mengimpor gaya default

import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import SidebarNav from "../../../Components/Sidebar/SidebarNav";
import { Helmet } from "react-helmet-async";

const ReadFloatCTA = () => {
  const toggleDelete = () => {
    Swal.fire("<p>Data Berhasil dihapus</p>");
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Float CTA - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link to={"/float-cta/tambah-data"} className="btn-add-dashboard">
              <span class="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Nama & Nomor CS</Th>
                <Th>Deskripsi CS</Th>
                <Th>URL</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              <Tr>
                <Td>Ms. Wulan - 0821-1317-7113</Td>
                <Td>(Customer Service)</Td>
                <Td>
                  https://api.whatsapp.com/send?phone=6282113177113&text=Hallo%20Ms.%20Wulan%20https://alfaprivat.com,%20mohon%20info%20detailnya%20untuk%20privat%20kelas%20:%20_%20mapel%20:%20_%20kurikulum%20:%20_%20wilayah%20:%20_
                </Td>
                <Td>
                  <Link
                    to={"/float-cta/edit-data"}
                    className="btn-edit-dashboard"
                  >
                    <span class="material-symbols-outlined">edit_square</span>
                  </Link>
                </Td>
                <Td>
                  <Link
                    to={""}
                    onClick={() => toggleDelete()}
                    className="btn-delete-dashboard"
                  >
                    <span class="material-symbols-outlined">delete</span>
                  </Link>
                </Td>
              </Tr>
            </Tbody>
          </Table>
        </div>
      </div>
    </React.Fragment>
  );
};

export default ReadFloatCTA;
