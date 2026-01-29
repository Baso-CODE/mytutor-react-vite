import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";

import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import { deleteLearnhingSystemRequest } from "../request/LearnhingSystem/deleteLearnhingSystem.request";
import { getAllLearnhingSystem } from "../request/LearnhingSystem/getAllLearnhingSystem.request";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";

const ReadSistemBelajar = () => {
  const [dataLearnhingSystem, setDataLearnhingSystem] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });

  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [learnhingSystemToDelete, setLearnhingSystemToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllLearnhingSystem(
          pagination.currentPage,
          10,
          searchQuery
        );

        setDataLearnhingSystem(result.data.learningSystem);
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
    setLearnhingSystemToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteLearnhingSystemRequest(learnhingSystemToDelete);
      Swal.fire("Deleted!", "Data berhasil dihapus.", "success");
      setDataLearnhingSystem((prevData) =>
        prevData.filter((item) => item.id !== learnhingSystemToDelete)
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
              to={"/sistem-belajar/tambah-data"}
              className="btn-add-dashboard">
              <span className="material-symbols-outlined">add</span>Tambah Data
            </Link>
          </div>
          <SearchQuery onSearch={handleSearch} />
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Description</Th>
                <Th>Image</Th>
                <Th>Duration /Month</Th>
                <Th>Level</Th>
                <Th>Category</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataLearnhingSystem.map((learnhing) => (
                <Tr key={learnhing.id}>
                  <Td>{learnhing.title}</Td>
                  <Td>{learnhing.description}</Td>
                  <Td>
                    {learnhing.url_image ? (
                      <img
                        loading="lazy"
                        className="icon-statistik"
                        src={learnhing.url_image}
                        alt="Learning System"
                      />
                    ) : (
                      "No Image"
                    )}
                  </Td>
                  <Td>{learnhing.duration}</Td>
                  <Td>{learnhing.level}</Td>
                  <Td>{learnhing.category.name}</Td>
                  <Td>
                    <Link
                      to={`/sistem-belajar/edit-data/${learnhing.id}`}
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

export default ReadSistemBelajar;
