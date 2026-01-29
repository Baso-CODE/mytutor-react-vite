import React, { useEffect, useState } from "react";
import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"; // Mengimpor gaya default

import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import { deleteListAlasanMemilihAlfaRequest } from "../request/AlasanMemilihAlfa/deleteListAlasanMemilihAlfa.request";
import { getAllListsAlasanMemilihAlfaRequest } from "../request/AlasanMemilihAlfa/getAllListAlasanMemilihAlfa.request";

const ReadListAlasanAlfa = () => {
  const [dataListAlasanMemilihAlfa, setDataListAlasanMemilihAlfa] = useState(
    []
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });

  // state konfirmasi delete
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [listAlasanMemilihALfaToDelete, setlistAlasanMemilihAlfaToDelete] =
    useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllListsAlasanMemilihAlfaRequest(
          pagination.currentPage,
          10,
          searchQuery
        );

        setTimeout(() => {
          setDataListAlasanMemilihAlfa(result.data.listAlasan);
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
    setlistAlasanMemilihAlfaToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteListAlasanMemilihAlfaRequest(listAlasanMemilihALfaToDelete);
      Swal.fire("Deleted!", "Data berhasil dihapus.", "success");
      setDataListAlasanMemilihAlfa((prevData) =>
        prevData.filter((list) => list.id !== listAlasanMemilihALfaToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire(error.message, "Gagal menghapus data.", "error");
    }
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>List Alasan - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link to={"/list-alasan/tambah-data"} className="btn-add-dashboard">
              <span class="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>
          <SearchQuery onSearch={handleSearch} />
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Slug</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataListAlasanMemilihAlfa.map((alasan) => (
                <Tr key={alasan.id}>
                  <Td>{alasan.title}</Td>
                  <Td>{alasan.slug}</Td>
                  <Td>
                    <Link
                      to={`/list-alasan/edit-data/${alasan.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      onClick={() => handleDelete(alasan.id)}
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
        message="Apakah Anda yakin ingin menghapus data ini?"
      />
    </React.Fragment>
  );
};

export default ReadListAlasanAlfa;
