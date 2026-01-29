import React, { useEffect, useState } from "react";
import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"; // Mengimpor gaya default

import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";
import ExpandableText from "../Helper/ExpandableText/ExpandableText";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import { deleteListAlurPendaftaranRequest } from "../request/AlurPendaftaran/deleteListAlurPendaftaran.request";
import { getAllListAlurPendaftaranRequest } from "../request/AlurPendaftaran/getAllListAlurPendaftaran.request";

const ReadListAlurPendaftaran = () => {
  const [dataListAlurPendaftaran, setDataListAlurPendaftaran] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });

  // state konfirmasi delete
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [listAlurPendaftaranToDelete, setListAlurPendaftaranToDelete] =
    useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllListAlurPendaftaranRequest(
          pagination.currentPage,
          10,
          searchQuery
        );

        setTimeout(() => {
          setDataListAlurPendaftaran(result.data.listAlurPendaftaran);
          setPagination(result.data.pagination);
        }, 1000);
      } catch (error) {
        console.error("Error fetching:", error);
      }
    };

    fetchData();
  }, [pagination.currentPage, searchQuery]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleDelete = (id) => {
    setListAlurPendaftaranToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteListAlurPendaftaranRequest(listAlurPendaftaranToDelete);
      Swal.fire("Deleted!", "Data berhasil dihapus.", "success");
      setDataListAlurPendaftaran((prevData) =>
        prevData.filter((alur) => alur.id !== listAlurPendaftaranToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire(error.message, "Gagal menghapus data.", "error");
    }
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>List Alur Pendaftaran - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link
              to={"/list-pendaftaran/tambah-data"}
              className="btn-add-dashboard">
              <span class="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>
          <SearchQuery onSearch={handleSearch} />

          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Slug</Th>
                <Th>Description</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataListAlurPendaftaran.map((list) => (
                <Tr key={list.id}>
                  <Td>{list.title}</Td>
                  <Td>{list.slug}</Td>
                  <Td>
                    <ExpandableText text={list.description} maxLength={60} />
                  </Td>

                  <Td>
                    <Link
                      to={`/list-pendaftaran/edit-data/${list.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      onClick={() => handleDelete(list.id)}
                      className="btn-delete-dashboard">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
          <PaginationContainer
            pagination={pagination}
            setPagination={setPagination}
          />
        </div>
      </div>
      <ConfirmDeleteModal
        isOpen={isConfirmDeleteModalOpen}
        onRequestClose={() => setIsConfirmDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        message="Apakah anda yakin ingin menghapus about ini?"
      />
    </React.Fragment>
  );
};

export default ReadListAlurPendaftaran;
