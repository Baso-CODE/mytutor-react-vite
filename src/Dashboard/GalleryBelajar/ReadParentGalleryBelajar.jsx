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
import { deleteParentGalleryBelajarRequest } from "../request/GalleryBelajar/deleteParentGalleryBelajar.request";
import { getAllParentGalleryBelajarRequest } from "../request/GalleryBelajar/getAllParentGalleryBelajar.request";

const ReadParentGalleryBelajar = () => {
  const [dataParentTestimoni, setDataTestimoni] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [listParentGalleryBelajar, setListParentGalleryBelajar] =
    useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllParentGalleryBelajarRequest(
          pagination.currentPage,
          10,
          searchQuery
        );
        setDataTestimoni(result.data.parentGalleryBelajar);
        setPagination(result.data.pagination);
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
    setListParentGalleryBelajar(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteParentGalleryBelajarRequest(listParentGalleryBelajar);
      Swal.fire("Deleted!", "List berhasil dihapus.", "success");
      setDataTestimoni((prevData) =>
        prevData.filter((list) => list.id !== listParentGalleryBelajar)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire("Error!", "Gagal menghapus data.", "error");
    }
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title> Gallery Belajar - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link
              to={"/parent-gallery-belajar/tambah-data"}
              className="btn-add-dashboard">
              <span class="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>
          <div className="search-filter-container">
            <SearchQuery onSearch={handleSearch} />
          </div>

          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Sub Title</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataParentTestimoni.map((list) => (
                <Tr key={list.id}>
                  <Td>{list.title}</Td>
                  <Td>{list.subTitle}</Td>
                  <Td>
                    <Link
                      to={`/parent-gallery-belajar/edit-data/${list.id}`}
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
          <div className="pagination-container">
            <PaginationContainer
              pagination={pagination}
              setPagination={setPagination}
            />
          </div>
        </div>
      </div>
      <ConfirmDeleteModal
        isOpen={isConfirmDeleteModalOpen}
        onRequestClose={() => setIsConfirmDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        message="Apakah anda yakin ingin menghapus list sekolah ini?"
      />
    </React.Fragment>
  );
};

export default ReadParentGalleryBelajar;
