import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import { deleteSlideLogoSekolahRequest } from "../request/slideLogoSekolah/deleteSlideLogoSekolah.request";
import { getAllSlideLogoSekolahRequest } from "../request/slideLogoSekolah/getAllSlideLogoSekolah.request";
import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table";

const ReadLogoAsalSekolah = () => {
  const [dataSlideLogoSekolah, setDataSlideLogoSekolah] = useState([]);
  // const [dateRange, setDateRange] = useState({ startDate: "", endDate: "" });
  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [slideLogoSekolahToDelete, setSlideLogoSekolahToDelete] =
    useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllSlideLogoSekolahRequest(
          pagination.currentPage,
          10,
          searchQuery
          // dateRange.startDate,
          // dateRange.endDate
        );
        setDataSlideLogoSekolah(result.data.slideLogoSekolah);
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
    setSlideLogoSekolahToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      const result = await deleteSlideLogoSekolahRequest(
        slideLogoSekolahToDelete
      );
      Swal.fire(result.message, "Data berhasil dihapus.", "success");
      setDataSlideLogoSekolah((prevData) =>
        prevData.filter((slide) => slide.id !== slideLogoSekolahToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire(error.message, "Gagal menghapus data.", "error");
    }
  };

  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Asal Sekolah Siswa - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link
              to="/asal-sekolah-siswa/tambah-data"
              className="btn-add-dashboard">
              <span className="material-symbols-outlined">add</span>Tambah Data
            </Link>
          </div>
          {/* <DateRangePicker onDateRangeChange={handleDateRangeChange} /> */}
          <SearchQuery onSearch={handleSearch} />
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Nama Sekolah</Th>
                <Th>Slug</Th>
                <Th>Deskripsi</Th>
                <Th>Logo</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataSlideLogoSekolah.map((slide) => (
                <Tr key={slide.id}>
                  <Td>{slide.name_sekolah}</Td>
                  <Td>{slide.slug}</Td>
                  <Td>{slide.description}</Td>
                  <Td>
                    {slide.url_image ? (
                      <img
                        loading="lazy"
                        className="icon-statistik"
                        src={slide.url_image}
                        alt="Logo Sekolah"
                      />
                    ) : (
                      "No Image"
                    )}
                  </Td>
                  <Td>
                    <Link
                      to={`/asal-sekolah-siswa/edit-data/${slide.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      onClick={() => handleDelete(slide.id)}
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

export default ReadLogoAsalSekolah;
