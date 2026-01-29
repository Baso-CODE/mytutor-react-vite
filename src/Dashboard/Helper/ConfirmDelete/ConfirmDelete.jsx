/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React from "react";
import Modal from "react-modal";
import { FaExclamationTriangle } from "react-icons/fa";
import "./ConfirmDelete.css"; // Import file CSS

const ConfirmDeleteModal = ({ isOpen, onRequestClose, onConfirm, message }) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="modal-container"
      overlayClassName="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <FaExclamationTriangle className="modal-icon" />
          <h2 className="modal-title">Konfirmasi Penghapusan</h2>
        </div>
        <p className="modal-message">{message}</p>
        <div className="modal-actions">
          <button onClick={onRequestClose} className="btn-cancel">
            Tidak
          </button>
          <button onClick={onConfirm} className="btn-confirm">
            Ya
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDeleteModal;
