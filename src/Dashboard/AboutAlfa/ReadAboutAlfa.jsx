import React, { useEffect, useState } from "react";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"; // Mengimpor gaya default

import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { Helmet } from "react-helmet-async";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import ExpandableText from "../Helper/ExpandableText/ExpandableText";
import { deleteAboutUsAlfa } from "../request/aboutUs/deleteAboutUs.request";
import { getAllAboutUs } from "../request/aboutUs/getAllAboutUsRequest";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";

const ReadAboutAlfa = () => {
  const [dataAboutUs, setAboutUs] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });

  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [aboutToDelete, setAboutToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllAboutUs(
          pagination.currentPage,
          10,
          searchQuery
        );
        setAboutUs(result.data.aboutUsAlfa);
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
    setAboutToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteAboutUsAlfa(aboutToDelete);
      Swal.fire("Deleted!", "About berhasil dihapus.", "success");
      setAboutUs((prevData) =>
        prevData.filter((about) => about.id !== aboutToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire("Error!", "Gagal menghapus data.", "error");
    }
  };

  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>About Alfa - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link to="/about-alfa/tambah-data" className="btn-add-dashboard">
              <span className="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>

          <SearchQuery onSearch={handleSearch} />
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Judul</Th>
                <Th>Deskripsi</Th>
                <Th>Gambar</Th>
                <Th>Visi</Th>
                <Th>Misi</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataAboutUs.map((about) => (
                <Tr key={about.id}>
                  <Td>{about.title}</Td>
                  <Td>
                    <ExpandableText text={about.description} maxLength={60} />
                  </Td>
                  <Td>
                    {about.url_image ? (
                      <img
                        loading="lazy"
                        className="icon-statistik"
                        src={about.url_image}
                        alt={about.title}
                      />
                    ) : (
                      "No Image"
                    )}
                  </Td>
                  <Td>{about.vision}</Td>
                  <Td>{about.mission}</Td>
                  <Td>
                    <Link
                      to={`/about-alfa/edit-data/${about.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      className="btn-delete-dashboard"
                      onClick={() => handleDelete(about.id)}>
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

export default ReadAboutAlfa;
