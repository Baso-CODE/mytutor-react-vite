import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import SidebarNav from "../../Components/Sidebar/SidebarNav";
import { getAllListSekolahRequest } from "../request/listSekolah/getAllListSekolah.request";
import { deleteListSekolahRequest } from "../request/listSekolah/deleteListSekolah.request";
import DateRangePicker from "../Helper/DateRange/DateRange";
import SearchQuery from "../Helper/SearchQeury/SearchQeury";
import ExpandableText from "../Helper/ExpandableText/ExpandableText";
import { PaginationContainer } from "../Helper/Pagination/Pagination";
import ConfirmDeleteModal from "../Helper/ConfirmDelete/ConfirmDelete";

const ReadListSekolah = () => {
  const [dataListSekolah, setDataListSekolah] = useState([]);

  const [dateRange, setDateRange] = useState({ startDate: "", endDate: "" });
  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [listSekolah, setListSekolah] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllListSekolahRequest(
          pagination.currentPage,
          10,
          searchQuery,
          dateRange.startDate,
          dateRange.endDate
        );

        setDataListSekolah(result.data.listSekolah);
        setPagination(result.data.pagination);
      } catch (error) {
        console.error("Error fetching:", error);
      }
    };
    fetchData();
  }, [pagination.currentPage, searchQuery, dateRange]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleDateRangeChange = (startDate, endDate) => {
    setDateRange({ startDate, endDate });
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleDelete = (id) => {
    setListSekolah(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      await deleteListSekolahRequest(listSekolah);
      Swal.fire("Deleted!", "List berhasil dihapus.", "success");
      setDataListSekolah((prevData) =>
        prevData.filter((list) => list.id !== listSekolah)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire("Error!", "Gagal menghapus data.", "error");
    }
  };

  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>List Sekolah - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link to="/list-sekolah/tambah-data" className="btn-add-dashboard">
              <span className="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>
          <div className="search-filter-container">
            <DateRangePicker onDateRangeChange={handleDateRangeChange} />
            <SearchQuery onSearch={handleSearch} />
          </div>
          <table className="responsive-table">
            <thead>
              <tr>
                <th>Judul</th>
                <th>Slug</th>
                <th>Deskripsi</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {dataListSekolah.map((list) => (
                <tr key={list.id}>
                  <td>{list.title}</td>
                  <td>{list.slug}</td>
                  <td>
                    <ExpandableText text={list.description} maxLength={70} />
                  </td>
                  <td>
                    <Link
                      to={`/list-sekolah/edit-data/${list.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(list.id)}
                      className="btn-delete-dashboard">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
        message="Apakah anda yakin ingin menghapus list sekolah ini?"
      />
    </React.Fragment>
  );
};

export default ReadListSekolah;
