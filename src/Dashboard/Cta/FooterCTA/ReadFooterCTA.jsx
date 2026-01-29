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
import { deleteListCTABottomRequest } from "../../request/FooterCTA/deleteListCTAFooter.request";
import { getAllListCTABottomRequest } from "../../request/FooterCTA/getAllListCTAFooter.request";

const ReadFooterCTA = () => {
  const [dataFooterCTA, setDataFooterCTA] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] =
    useState(false);
  const [listFooterCTA, setListFooterCTA] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAllListCTABottomRequest(
          pagination.currentPage,
          10,
          searchQuery
        );
        setDataFooterCTA(result.data.listCTABottom);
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
    setListFooterCTA(id);
    setIsConfirmDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsConfirmDeleteModalOpen(false);
    try {
      const result = await deleteListCTABottomRequest(listFooterCTA);
      Swal.fire(result.message, "Data berhasil dihapus.", "success");
      setDataFooterCTA((prevData) =>
        prevData.filter((list) => list.id !== listFooterCTA)
      );
    } catch (error) {
      console.error("Error deleting:", error);
      Swal.fire(error.message, "Gagal menghapus data.", "error");
    }
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Footer CTA - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="container-read">
        <SidebarNav />
        <div className="table-container">
          <div className="parent-top-table">
            <Link to="/cta-footer/tambah-data" className="btn-add-dashboard">
              <span className="material-symbols-outlined">add</span>Add Data
            </Link>
          </div>

          <SearchQuery onSearch={handleSearch} />
          <Table className="responsive-table">
            <Thead>
              <Tr>
                <Th>Admin Name</Th>
                <Th>Slug</Th>
                <Th>Phone Number</Th>
                <Th>Link CTA</Th>
                <Th>KET</Th>
                <Th>Edit</Th>
                <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
              {dataFooterCTA.map((cta) => (
                <Tr key={cta.id}>
                  <Td>{cta.adminName}</Td>
                  <Td>{cta.slug}</Td>
                  <Td>{cta.phoneNumber}</Td>
                  <Td>
                    <ExpandableText text={cta.linkCTA} maxLength={60} />
                  </Td>
                  <Td>{cta.ket}</Td>
                  <Td>
                    <Link
                      to={`/cta-footer/edit-data/${cta.id}`}
                      className="btn-edit-dashboard">
                      <span className="material-symbols-outlined">
                        edit_square
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <button
                      className="btn-delete-dashboard"
                      onClick={() => handleDelete(cta.id)}>
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </div>
        <PaginationContainer
          pagination={pagination}
          setPagination={setPagination}
        />
      </div>
      <ConfirmDeleteModal
        isOpen={isConfirmDeleteModalOpen}
        onRequestClose={() => setIsConfirmDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        message="Apakah anda yakin ingin menghapus data ini?"
      />
    </React.Fragment>
  );
};

export default ReadFooterCTA;
