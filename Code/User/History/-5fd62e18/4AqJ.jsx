import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import FamiliesRegistryPage from "../pages/FamiliesRegistryPage";
import FamilyProfilePage from "../pages/FamilyProfilePage";
import ProfileLauout from "../layouts/ProfileLauout";
import FamilyProfieMemers from "../pages/FamilyProfieMemers";
import FamilyProfileDoctors from "../pages/FamilyProfileDoctors";
import FamilyMedicalHistory from "../pages/FamilyMedicalHistory";
import MedicalHistory from "../pages/MedicalHistory";
import LoginPage from "../pages/LoginPage";
import MedicalLauyout from "../layouts/MedicalLauyout";
import FamilyProfileDeaths from "../pages/FamilyProfileDeaths";
import FamilyProfileHousingStatus from "../pages/FamilyProfileHousingStatus";
import FamilyProfileSocialResearch from "../pages/FamilyProfileSocialResearch";
import FamilyProfilePageSSS from "../pages/FamilyProfilePageSSS";

export default function RouterApp() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<MainLayout />}>
            <Route path="family" element={<FamilyProfilePageSSS />} />
          <Route path="families-registry" element={<FamiliesRegistryPage />} />
          <Route path="family-profile" element={<ProfileLauout />}>
            <Route index element={<FamilyProfilePage />} />
            <Route path="member" element={<FamilyProfieMemers />} />
            <Route path="doctors" element={<FamilyProfileDoctors />} />
            <Route path="medical_history" element={<FamilyMedicalHistory />} />
            <Route path="deaths" element={<FamilyProfileDeaths />} />
            <Route
              path="housing-status"
              element={<FamilyProfileHousingStatus />}
            />
            <Route
              path="social-research"
              element={<FamilyProfileSocialResearch />}
            />
          </Route>
          <Route path="medical-history" element={<MedicalLauyout />}>
            <Route index element={<MedicalHistory />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}
