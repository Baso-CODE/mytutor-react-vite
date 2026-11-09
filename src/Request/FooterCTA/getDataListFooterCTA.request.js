import { ctaBottomListDummy } from "../../data/ctaBottomListDummy";

export async function getDataListCTAFooter() {
  return {
    success: true,
    message: "Berhasil mengambil daftar contact CS",
    data: ctaBottomListDummy,
  };
}
