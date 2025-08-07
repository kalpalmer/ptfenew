import axios from "axios";

export async function getBankPartners() {
  try {
    const response = await axios.get(
      `${process.env.API_URL_}v2/master-data?category=bank-partner`
    );
    return response;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
}

export async function getPartners() {
  try {
    const response = await axios.get(
      `${process.env.API_URL_}v2/master-data?category=mitra`,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );
    return response;
  } catch (error) {
    return error.response;
  }
}

export async function getEkosistem() {
  try {
    const response = await axios.get(
      `${process.env.API_URL_}v2/master-data?category=ecosystem`,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );
    return response;
  } catch (error) {
    return error.response;
  }
}
