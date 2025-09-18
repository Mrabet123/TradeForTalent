import axios from 'axios';

const API_URL_CONSULTANT = 'http://localhost:8181/api/consultants';
const API_URL_PROFILE = 'http://localhost:8181/api/profile-views';
const API_URL_ENTREPRISE = 'http://localhost:8181/api/profile-views/entreprise';
const API_URL_ENTREPRISE_STATS = 'http://localhost:8181/api/entreprises';

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return { 
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}` 
  };
};

const createProfileViewConsultant = async (consultantId) => {
  try {
    const response = await axios.post(
      API_URL_PROFILE,
      { consultantId },
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la création de la vue de profil consultant :", error);
    throw error;
  }
};

const getProfileViewsConsultant = async (consultantId, periodDays) => {
  try {
    const response = await axios.get(
      `${API_URL_CONSULTANT}/${consultantId}/profile-views?periodDays=${periodDays}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la récupération des profile views consultant :", error);
    throw error;
  }
};

const createProfileViewEntreprise = async (entrepriseId) => {
  try {
    const response = await axios.post(
      API_URL_ENTREPRISE,
      { entrepriseId },
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la création de la vue de profil entreprise :", error);
    throw error;
  }
};

const getProfileViewsEntreprise = async (entrepriseId, periodDays) => {
  try {
    const response = await axios.get(
      `${API_URL_ENTREPRISE_STATS}/${entrepriseId}/profile-views?periodDays=${periodDays}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la récupération des profile views entreprise :", error);
    throw error;
  }
};

export default {
  createProfileViewConsultant,
  getProfileViewsConsultant,
  createProfileViewEntreprise,
  getProfileViewsEntreprise
};
