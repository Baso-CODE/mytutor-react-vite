import React, { useEffect, useState } from "react";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"; // Mengimpor gaya default
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { Helmet } from "react-helmet-async";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";
import { deleteGradeRequest } from "../request/Tutor/deleteGrade.request";
import { getAllGradesRequest } from "../request/Tutor/getAllGrade.request";

const ReadGrade = () => {
  const [dataGrade, setDataGrade] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [gradeToDelete, setGradeToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllGradesRequest(
          pagination.currentPage,
          10,
          searchQuery
        );
        setDataGrade(result.data.gradeTutor);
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
    setGradeToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteGradeRequest(gradeToDelete);
      Swal.fire("Deleted!", "List berhasil dihapus.", "success");
      setDataGrade((prevData) =>
        prevData.filter((list) => list.id !== gradeToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire("Error!", "Gagal menghapus data.", "error");
    }
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Master Teacher - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link
              to={"/grades-master-teacher/tambah-data"}
              className="btn-add-dashboard">
              <span class="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>
          <div className="search-filter-container">
            <SearchQuery onSearch={handleSearch} />
          </div>
          <h1 className="table-title">Table Grades Tutor</h1>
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
              {dataGrade.map((grade) => (
                <Tr key={grade.id}>
                  <Td>{grade.title}</Td>
                  <Td>{grade.slug}</Td>
                  <Td>
                    <Link
                      to={`/grades-master-teacher/edit-data/${grade.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      onClick={() => handleDelete(grade.id)}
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
        message="Apakah anda yakin ingin menghapus about ini?"
      />
    </React.Fragment>
  );
};

export default ReadGrade;
