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
import { deleteParentKeunggulanRequest } from "../request/Keunggulan/deleteParentKeunggulan.request";
import { getAllParentKeunggulanRequest } from "../request/Keunggulan/getAllParentKeunggulan.request";

const ReadParentKeunggulan = () => {
  const [dataParentKeunggulan, setDataKeunggulan] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [listParentKeunggulan, setListParentKeunggulan] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllParentKeunggulanRequest(
          pagination.currentPage,
          10,
          searchQuery
        );
        setDataKeunggulan(result.data.parentKeunggulan);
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
    setListParentKeunggulan(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteParentKeunggulanRequest(listParentKeunggulan);
      Swal.fire("Deleted!", "List berhasil dihapus.", "success");
      setDataKeunggulan((prevData) =>
        prevData.filter((list) => list.id !== listParentKeunggulan)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire("Error!", "Gagal menghapus data.", "error");
    }
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title> Keunggulan - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link
              to={"/parent-keunggulan/tambah-data"}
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
                <Th>Image</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataParentKeunggulan.map((list) => (
                <Tr key={list.id}>
                  <Td>{list.title}</Td>
                  <Td>{list.subTitle}</Td>
                  <Td>
                    {list.url_image ? (
                      <img
                        loading="lazy"
                        className="icon-statistik"
                        src={list.url_image}
                        alt="Logo Sekolah"
                      />
                    ) : (
                      "No Image"
                    )}
                  </Td>
                  <Td>
                    <Link
                      to={`/parent-keunggulan/edit-data/${list.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <td>
                    <button
                      onClick={() => handleDelete(list.id)}
                      className="btn-delete-dashboard">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </td>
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

export default ReadParentKeunggulan;
