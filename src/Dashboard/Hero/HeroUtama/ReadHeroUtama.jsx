import React, { useEffect, useState } from "react";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"; // Mengimpor gaya default

import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import SidebarNav from "../../../Components/Sidebar/SidebarNav";
import { Helmet } from "react-helmet-async";
import { PaginationContainer } from "../../Helper/Pagination/Pagination";
import ConfirmDeleteModal from "../../Helper/ConfirmDelete/ConfirmDelete";
import ExpandableText from "../../Helper/ExpandableText/ExpandableText";
import SearchQuery from "../../Helper/SearchQeury/SearchQeury";
import { getAllJumbotronRequest } from "../../request/jumbotron/getAllJumbotronRequest";
import { deleteJumbotronRequest } from "../../request/jumbotron/deleteJumbotron.request";

const ReadHeroUtama = () => {
  const [dataJumnbotron, setDataJumbotron] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });

  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [JumbotronToDelete, setJumbotronToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllJumbotronRequest(
          pagination.currentPage,
          10,
          searchQuery
        );
        console.log(result);

        setDataJumbotron(result.data.jumbotron);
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
    setJumbotronToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      const result = await deleteJumbotronRequest(JumbotronToDelete);
      Swal.fire(result.message, "Jumbotron berhasil dihapus.", "success");
      setDataJumbotron((prevData) =>
        prevData.filter((jumbotron) => jumbotron.id !== JumbotronToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire("Error!", "Gagal menghapus data.", "error");
    }
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Jumbotron Utama - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link
              to="/jumbotron-utama/tambah-data"
              className="btn-add-dashboard">
              <span className="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>

          <SearchQuery onSearch={handleSearch} />
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Deskripsi</Th>
                <Th>Button Text</Th>
                <Th>Url Button</Th>
                <Th>SEO</Th>
                <Th>Meta Deskripsi</Th>
                <Th>Image</Th>

                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataJumnbotron.map((jumbotron) => (
                <Tr key={jumbotron.id}>
                  <Td>{jumbotron.title}</Td>
                  <Td>
                    <ExpandableText
                      text={jumbotron.description}
                      maxLength={60}
                    />
                  </Td>
                  <Td>{jumbotron.button_text}</Td>
                  <Td>
                    <ExpandableText
                      text={jumbotron.url_button}
                      maxLength={60}
                    />
                  </Td>
                  <Td>{jumbotron.SEO}</Td>
                  <Td>{jumbotron.meta_desckripsi}</Td>

                  <Td>
                    {jumbotron.url_image ? (
                      <img
                        loading="lazy"
                        className="icon-statistik"
                        src={jumbotron.url_image}
                        alt={jumbotron.title}
                      />
                    ) : (
                      "No Image"
                    )}
                  </Td>

                  <Td>
                    <Link
                      to={`/jumbotron-utama/edit-data/${jumbotron.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      className="btn-delete-dashboard"
                      onClick={() => handleDelete(jumbotron.id)}>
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

export default ReadHeroUtama;
