import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/layout/RootLayout";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ServicesPage } from "./pages/ServicesPage";
import { ConditionsPage } from "./pages/ConditionsPage";
import { ConditionGuidePage } from "./pages/ConditionGuidePage";
import { ContactPage } from "./pages/ContactPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsAndConditionsPage } from "./pages/TermsAndConditionsPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { ProstheticsPage } from "./pages/services/ProstheticsPage";
import { CustomOrthoticsPage } from "./pages/services/CustomOrthoticsPage";
import { OffTheShelfOrthoticsPage } from "./pages/services/OffTheShelfOrthoticsPage";
import { CompressionPage } from "./pages/services/CompressionPage";
import { MobilityAidsPage } from "./pages/services/MobilityAidsPage";
import { BreastProstheticsPage } from "./pages/services/BreastProstheticsPage";
import { HomeVisitsPage } from "./pages/services/HomeVisitsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "services", Component: ServicesPage },
      { path: "conditions", Component: ConditionsPage },
      { path: "conditions/:slug", Component: ConditionGuidePage },
      { path: "contact", Component: ContactPage },
      { path: "blog", Component: BlogPage },
      { path: "blog/:slug", Component: BlogPostPage },
      { path: "services/prosthetics", Component: ProstheticsPage },
      { path: "services/custom-orthotics", Component: CustomOrthoticsPage },
      { path: "services/off-the-shelf-orthotics", Component: OffTheShelfOrthoticsPage },
      { path: "services/compression", Component: CompressionPage },
      { path: "services/mobility-aids", Component: MobilityAidsPage },
      { path: "services/breast-prosthetics", Component: BreastProstheticsPage },
      { path: "services/home-visits", Component: HomeVisitsPage },
      { path: "privacy-policy", Component: PrivacyPolicyPage },
      { path: "terms-and-conditions", Component: TermsAndConditionsPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);