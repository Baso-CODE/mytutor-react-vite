import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table";
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";
import DateRangePicker from "../Helper/DateRange/DateRange";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import { deleteStatistikAlfaRequest } from "../request/statistikAlfa/deleteStatistikAlfa.request";
import { getAllStatistikAlfaRequest } from "../request/statistikAlfa/getAllStatistikAlfa.request";
import "./Statistik.css";

const ReadStatistik = () => {
  const [dataStatistikAlfa, setDataStatistikAlfa] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState({ startDate: "", endDate: "" });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [statistikToDelete, setStatistikToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllStatistikAlfaRequest(
          pagination.currentPage,
          10,
          searchQuery,
          dateRange.startDate,
          dateRange.endDate
        );
        setDataStatistikAlfa(result.data.statistikAlfa);
        setPagination(result.data.pagination);
      } catch (error) {
        console.error("Error fetching statistik:", error);
      }
    };
    fetchData();
  }, [pagination.currentPage, searchQuery, dateRange]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setPagination({ ...pagination, currentPage: 1 });
  };

  const handleDateRangeChange = (startDate, endDate) => {
    setDateRange({ startDate, endDate });
    setPagination({ ...pagination, currentPage: 1 });
  };

  const handleDelete = (id) => {
    setStatistikToDelete(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteStatistikAlfaRequest(statistikToDelete);
      Swal.fire("Deleted!", "List berhasil dihapus.", "success");
      setDataStatistikAlfa(
        dataStatistikAlfa.filter((item) => item.id !== statistikToDelete)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire("Error!", "Gagal menghapus data.", "error");
    }
  };

  return (
    <div className="container-read">
      <Helmet>
        <title>Statistik - Alfa Privat</title>
        <meta property="robots" content="noindex" />
      </Helmet>
      <SidebarNav />
      <div className="table-container">
        <div className="parent-top-table">
          <Link to={"/statistik/tambah-data"} className="btn-add-dashboard">
            <span className="material-symbols-outlined">add</span>Add Data
          </Link>
        </div>
        <div className="filter-container">
          <DateRangePicker onDateRangeChange={handleDateRangeChange} />
          <SearchQuery onSearch={handleSearch} />
        </div>
        <Table className="responsive-table">
          <Thead>
            <Tr>
              <Th>Judul</Th>
              <Th>Description</Th>
              <Th>Gambar</Th>
              <Th>Edit</Th>
              <Th>Delete</Th>
            </Tr>
          </Thead>
          <Tbody>
            {dataStatistikAlfa.length > 0 ? (
              dataStatistikAlfa.map((statistik) => (
                <Tr key={statistik.id}>
                  <Td>{statistik.title}</Td>
                  <Td>{statistik.description}</Td>
                  <Td>
                    {statistik.url_image ? (
                      <img
                        loading="lazy"
                        className="icon-statistik"
                        src={statistik.url_image}
                        alt={statistik.title}
                      />
                    ) : (
                      "No Image"
                    )}
                  </Td>
                  <Td>
                    <Link
                      to={`/statistik/edit-data/${statistik.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined crud-btn">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      onClick={() => handleDelete(statistik.id)}
                      className="btn-delete-dashboard">
                      <span className="material-symbols-outlined crud-btn">
                        delete
                      </span>
                    </button>
                  </Td>
                </Tr>
              ))
            ) : (
              <Tr>
                <Td colSpan="5" className="text-center">
                  Tidak ada data.
                </Td>
              </Tr>
            )}
          </Tbody>
        </Table>
        <PaginationContainer
          pagination={pagination}
          setPagination={setPagination}
        />
      </div>
      <ConfirmDeleteModal
        isOpen={isConfirmDeleteModalOpen}
        onRequestClose={() => setIsConfirmDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        message="Apakah Anda yakin ingin menghapus data ini?"
      />
    </div>
  );
};

export default ReadStatistik;
