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
import { deleteKeunggulanRequest } from "../request/Keunggulan/deleteKeunggulan.request";
import { getAllKeunggulanRequest } from "../request/Keunggulan/getAllKeunggulan.request";
import ExpandableText from "../Helper/ExpandableText/ExpandableText";

const ReadKeunggulan = () => {
  const [dataKeunggulan, setDataKeunggulan] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [keunggulanToDelete, setKeunggulanToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllKeunggulanRequest(
          pagination.currentPage,
          10,
          searchQuery
        );
        setDataKeunggulan(result.data.keunggulan);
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
    setKeunggulanToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteKeunggulanRequest(keunggulanToDelete);
      Swal.fire("Deleted!", "Data berhasil dihapus.", "success");
      setDataKeunggulan((prevData) =>
        prevData.filter((slide) => slide.id !== keunggulanToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire("Error!", "Gagal menghapus data.", "error");
    }
  };

  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Keunggulan - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link to="/keunggulan/tambah-data" className="btn-add-dashboard">
              <span className="material-symbols-outlined">add</span>Tambah Data
            </Link>
          </div>

          <SearchQuery onSearch={handleSearch} />
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Deskripsi</Th>
                <Th>Image</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataKeunggulan.map((testimoni) => (
                <Tr key={testimoni.id}>
                  <Td>{testimoni.title}</Td>
                  <Td>
                    <ExpandableText
                      text={testimoni.description}
                      maxLength={60}
                    />
                  </Td>
                  <Td>
                    {testimoni.url_image ? (
                      <img
                        loading="lazy"
                        className="icon-statistik"
                        src={testimoni.url_image}
                        alt="Logo Sekolah"
                      />
                    ) : (
                      "No Image"
                    )}
                  </Td>
                  <Td>
                    <Link
                      to={`/keunggulan/edit-data/${testimoni.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      onClick={() => handleDelete(testimoni.id)}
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

export default ReadKeunggulan;
