import React, { useEffect, useState } from "react";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"; // Mengimpor gaya default

import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { Helmet } from "react-helmet-async";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import { getAllTutorRequest } from "../request/Tutor/getAllTutor.request";
import { deleteTutoRequest } from "../request/Tutor/deleteTutor.request";

const ReadMasterTeacher = () => {
  const [dataTutor, setDataTutor] = useState([]);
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
        const result = await getAllTutorRequest(
          pagination.currentPage,
          10,
          searchQuery
        );

        setDataTutor(result.data.tutor);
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
      await deleteTutoRequest(gradeToDelete);
      Swal.fire("Deleted!", "About berhasil dihapus.", "success");
      setDataTutor((prevData) =>
        prevData.filter((about) => about.id !== gradeToDelete)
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
              to={"/master-teacher/tambah-data"}
              className="btn-add-dashboard">
              <span class="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>

          <div className="search-filter-container">
            <SearchQuery onSearch={handleSearch} />
          </div>
          <h1 className="table-title">Table Tutor</h1>
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Nama</Th>
                <Th>Universitas</Th>
                <Th>Jurusan</Th>
                <Th>Master</Th>
                <Th>Grades</Th>
                <Th>Mapel List</Th>
                <Th>Foto</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataTutor.map((tutor) => (
                <Tr key={tutor.id}>
                  <Td>{tutor.nama}</Td>
                  <Td>{tutor.universitas}</Td>
                  <Td>{tutor.jurusan}</Td>
                  <Td>{tutor.MasterMapel.title}</Td>
                  {/* Tampilkan daftar Grades */}
                  <Td>
                    {tutor.Grades.length > 0
                      ? tutor.Grades.map((grade) => grade.title).join(", ")
                      : "-"}
                  </Td>
                  {/* Tampilkan daftar Mapel List */}
                  <Td>
                    {tutor.MapelList.length > 0
                      ? tutor.MapelList.map((mapel) => mapel.title).join(", ")
                      : "-"}
                  </Td>
                  <Td>
                    {tutor.url_image ? (
                      <img
                        loading="lazy"
                        className="icon-statistik"
                        src={tutor.url_image}
                        alt={tutor.title}
                      />
                    ) : (
                      "No Image"
                    )}
                  </Td>
                  <Td>
                    <Link
                      to={`/master-teacher/edit-data/${tutor.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      className="btn-delete-dashboard"
                      onClick={() => handleDelete(tutor.id)}>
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

export default ReadMasterTeacher;
