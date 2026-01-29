const formatDate = (date) => {
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return new Date(date).toLocaleDateString("id-ID", options);
};

const formatDateRange = (startDate, endDate) => {
  const startMonth = startDate?.toLocaleDateString("en-US", { month: "short" });
  const endMonth = endDate?.toLocaleDateString("en-US", { month: "short" });

  const options = { day: "numeric" };

  const formattedStartDate = startDate?.toLocaleDateString("en-US", options);
  const formattedEndDate = endDate?.toLocaleDateString("en-US", options);

  if (startMonth === endMonth) {
    return `${startMonth} ${formattedStartDate}-${formattedEndDate}`;
  } else {
    return `${startMonth} ${formattedStartDate}-${endMonth} ${formattedEndDate}`;
  }
};

const formatDateNew = (startDate, endDate) => {
  if (!startDate || !endDate) return "";

  const startMonth = startDate.toLocaleDateString("en-US", { month: "short" });
  const endMonth = endDate.toLocaleDateString("en-US", { month: "short" });

  const options = { day: "numeric" };

  const formattedStartDate = startDate.toLocaleDateString("en-US", options);
  const formattedEndDate = endDate.toLocaleDateString("en-US", options);

  if (startMonth === endMonth) {
    return `${startMonth} ${formattedStartDate}-${formattedEndDate}`;
  } else {
    return `${startMonth} ${formattedStartDate}-${endMonth} ${formattedEndDate}`;
  }
};

const formatDateFull = (date) => {
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  // Format tanggal
  const formattedDate = new Date(date).toLocaleDateString("id-ID", options);

  // Format waktu (jam dan menit)
  const formattedTime = new Date(date).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return `pukul ${formattedTime}, ${formattedDate}`;
};

export { formatDate, formatDateRange, formatDateNew, formatDateFull };
