import { ctaBottomListDummy } from "../../data/ctaBottomListDummy";

let currentContactIndex = 0;

export async function getDataSingleLoopContactCS() {
  try {
    if (!ctaBottomListDummy.length) {
      throw new Error("Data contact CS tidak tersedia");
    }

    // Ambil CS berdasarkan index
    const selectedContact = ctaBottomListDummy[currentContactIndex];

    // Update index untuk pemanggilan berikutnya
    currentContactIndex = (currentContactIndex + 1) % ctaBottomListDummy.length;

    // Return dengan format yang sama seperti API sebelumnya
    return {
      success: true,
      message: "Berhasil mengambil data contact CS",
      data: selectedContact,
    };
  } catch (error) {
    console.error("❌ Error mendapatkan contact CS:", error);
    throw error;
  }
}
