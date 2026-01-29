import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";

import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import { deleteCategoryBelajar } from "../request/LearnhingSystem/deleteCategoryBelajar.request";
import { getAllCategoryBelajar } from "../request/LearnhingSystem/getAllCategoryBelajar.request";

const ReadCategorySistemBelajar = () => {
  const [dataCategoryBelajar, setDataCategoryBelajar] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });

  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [categoryBelajarToDelete, setcategoryBelajarToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllCategoryBelajar(
          pagination.currentPage,
          10,
          searchQuery
        );

        setDataCategoryBelajar(result.data.categoryBelajar);
        setPagination(result.data.pagination);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [pagination.currentPage, searchQuery]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleDelete = (id) => {
    setcategoryBelajarToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteCategoryBelajar(categoryBelajarToDelete);
      Swal.fire("Deleted!", "Data berhasil dihapus.", "success");
      setDataCategoryBelajar((prevData) =>
        prevData.filter((item) => item.id !== categoryBelajarToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire("Error!", "Gagal menghapus data.", "error");
    }
  };

  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Sistem Belajar - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link
              to={"/category-sistem-belajar/tambah-data"}
              className="btn-add-dashboard">
              <span className="material-symbols-outlined">add</span>Tambah Data
            </Link>
          </div>
          <SearchQuery onSearch={handleSearch} />
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Name</Th>
                <Th>Slug</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataCategoryBelajar.map((learnhing) => (
                <Tr key={learnhing.id}>
                  <Td>{learnhing.name}</Td>
                  <Td>{learnhing.slug}</Td>
                  <Td>
                    <Link
                      to={`/category-sistem-belajar/edit-data/${learnhing.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      onClick={() => handleDelete(learnhing.id)}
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

export default ReadCategorySistemBelajar;
