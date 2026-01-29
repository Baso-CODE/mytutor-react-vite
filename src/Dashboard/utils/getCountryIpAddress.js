const getGeoLocation = async (ip) => {
  try {
    const response = await fetch(`https://ipapi.co/${ip}/json/`);
    if (!response.ok) {
      throw new Error("Failed to fetch GeoLocation");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error in getGeoLocation:", error);
    return null;
  }
};

export default getGeoLocation;
