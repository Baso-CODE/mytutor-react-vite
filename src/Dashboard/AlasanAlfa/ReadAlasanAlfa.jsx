import React, { useEffect, useState } from "react";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"; // Mengimpor gaya default
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { Helmet } from "react-helmet-async";
import { getAllAlasanMemilihAlfaRequest } from "../request/AlasanMemilihAlfa/getAllAlasanMemilihAlfa.request";
import { deleteAlasanMemilihAlfaRequest } from "../request/AlasanMemilihAlfa/deleteAlasanMemilihAlfa.request";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import ExpandableText from "../Helper/ExpandableText/ExpandableText";

const ReadAlasanAlfa = () => {
  const [dataAlasanMemilihAlfa, setDataAlasanMemilihAlfa] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });

  // state konfirmasi delete
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [learnhingSystemToDelete, setlearnhingSystemToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllAlasanMemilihAlfaRequest(
          pagination.currentPage,
          10,
          searchQuery
        );

        setTimeout(() => {
          setDataAlasanMemilihAlfa(result.data.alasanMemilih);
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
    setlearnhingSystemToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteAlasanMemilihAlfaRequest(learnhingSystemToDelete);
      Swal.fire("Deleted!", "Data berhasil dihapus.", "success");
      setDataAlasanMemilihAlfa((prevData) =>
        prevData.filter((alasan) => alasan.id !== learnhingSystemToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire(error.message, "Gagal menghapus data.", "error");
    }
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Alasan - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link to={"/alasan/tambah-data"} className="btn-add-dashboard">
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
                <Th>Gambar</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataAlasanMemilihAlfa.map((data) => (
                <Tr key={data.id}>
                  <Td>{data.title}</Td>
                  <Td>{data.slug}</Td>
                  <td>
                    <ExpandableText text={data.description} maxLength={70} />
                  </td>
                  <Td>
                    {data.url_image ? (
                      <img
                        loading="lazy"
                        className="existing-image"
                        src={data.url_image}
                        alt="Learning System"
                      />
                    ) : (
                      "No Image"
                    )}
                  </Td>
                  <Td>
                    <Link
                      to={`/alasan/edit-data/${data.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      onClick={() => handleDelete(data.id)}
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
        message="Apakah Anda yakin ingin menghapus data ini?"
      />
    </React.Fragment>
  );
};

export default ReadAlasanAlfa;
