import React, { useEffect, useState } from "react";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"; // Mengimpor gaya default
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { Helmet } from "react-helmet-async";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";
import { getAllFaqRequest } from "../request/Faq/getAllFaq.request";
import { deleteFaqRequest } from "../request/Faq/deleteFaq.request";
import ExpandableText from "../Helper/ExpandableText/ExpandableText";

const ReadCrudFaq = () => {
  const [dataFaq, setDataFaq] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });

  // state konfirmasi delete
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [faqToDelete, setFaqToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllFaqRequest(
          pagination.currentPage,
          10,
          searchQuery
        );

        setTimeout(() => {
          setDataFaq(result.data.faq);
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
    setFaqToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteFaqRequest(faqToDelete);
      Swal.fire("Deleted!", "Data berhasil dihapus.", "success");
      setDataFaq((prevData) =>
        prevData.filter((alur) => alur.id !== faqToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire(error.message, "Gagal menghapus data.", "error");
    }
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>FAQ - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link to={"/faq/tambah-data"} className="btn-add-dashboard">
              <span class="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>
          <SearchQuery onSearch={handleSearch} />
          <h1 className="table-title">Table Induk</h1>
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Slug</Th>
                <Th>Published</Th>
                <Th>Sub Title</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataFaq.map((faq) => (
                <Tr key={faq.id}>
                  <Td>{faq.title}</Td>
                  <Td>{faq.slug}</Td>
                  <Td>{faq.isPublished ? "Aktif" : "Tidak Aktif"}</Td>
                  <Td>
                    <ExpandableText text={faq.description} maxLength={60} />
                  </Td>

                  <Td>
                    <Link
                      to={`/faq/edit-data/${faq.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      onClick={() => handleDelete(faq.id)}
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

export default ReadCrudFaq;
