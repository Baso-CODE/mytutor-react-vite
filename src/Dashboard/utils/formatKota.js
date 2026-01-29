// eslint-disable-next-line no-unused-vars
export const formatKota = (kotaList) => {
  if (kotaList.length === 0) {
    return "unknown";
  }
  let formattedKota = [];
  for (let i = 0; i < kotaList.length; i += 3) {
    let kotaGroup = kotaList.slice(i, i + 3);
    formattedKota.push(kotaGroup.join(", "));
  }
  return formattedKota.join("\n");
};
