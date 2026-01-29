import React, { useEffect, useState } from "react";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"; // Mengimpor gaya default

import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { Helmet } from "react-helmet-async";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import ExpandableText from "../Helper/ExpandableText/ExpandableText";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";
import { getAllKurikulumRequest } from "../request/Kurikulum/getAllKurikulum.request";
import { deleteKurikulumRequest } from "../request/Kurikulum/deleteKurikulum.request";

const ReadKurikulum = () => {
  const [dataKurikulum, setDataKurikulum] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });

  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [kurikulumToDelete, setKurikulumToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllKurikulumRequest(
          pagination.currentPage,
          10,
          searchQuery
        );
        setDataKurikulum(result.data.kurikulum);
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
    setKurikulumToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteKurikulumRequest(kurikulumToDelete);
      Swal.fire("Deleted!", "About berhasil dihapus.", "success");
      setDataKurikulum((prevData) =>
        prevData.filter((about) => about.id !== kurikulumToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire("Error!", "Gagal menghapus data.", "error");
    }
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Kurikulum - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link to="/kurikulum/tambah-data" className="btn-add-dashboard">
              <span className="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>

          <SearchQuery onSearch={handleSearch} />
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Slug</Th>
                <Th>Deskripsi</Th>
                <Th>Logo</Th>
                <Th>List Image</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataKurikulum.map((kurikulum) => (
                <Tr key={kurikulum.id}>
                  <Td>{kurikulum.titleComponentKurikulum}</Td>
                  <Td>{kurikulum.slug}</Td>
                  <Td>
                    <ExpandableText
                      text={kurikulum.descriptionComponent}
                      maxLength={60}
                    />
                  </Td>
                  <Td>
                    {kurikulum.url_logoImage ? (
                      <img
                        loading="lazy"
                        className="icon-statistik"
                        src={kurikulum.url_logoImage}
                        alt={kurikulum.title}
                      />
                    ) : (
                      "No Image"
                    )}
                  </Td>
                  <Td>
                    {kurikulum.url_listImage ? (
                      <img
                        loading="lazy"
                        className="icon-statistik"
                        src={kurikulum.url_listImage}
                        alt={kurikulum.title}
                      />
                    ) : (
                      "No Image"
                    )}
                  </Td>

                  <Td>
                    <Link
                      to={`/kurikulum/edit-data/${kurikulum.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      className="btn-delete-dashboard"
                      onClick={() => handleDelete(kurikulum.id)}>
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

export default ReadKurikulum;
