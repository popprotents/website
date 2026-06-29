import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Apply from "../pages/apply/page";
import GalleryPage from "../pages/gallery/page";
import StandardStretchTents from "../pages/products/standard-stretch-tents/page";
import CustomStretchTents from "../pages/products/custom-stretch-tents/page";
import PrintedStretchTents from "../pages/products/printed-stretch-tents/page";
import BespokeDecor from "../pages/products/bespoke-decor/page";
import ProductsPage from "../pages/products/page";
import BlogPage from "../pages/blog/page";
import ContactPage from "../pages/contact/page";
import FabricAndColoursPage from "../pages/products/fabric-and-colours/page";
import RiggingEquipmentPage from "../pages/products/rigging-equipment/page";
import StretchTentSizesPage from "../pages/blog/stretch-tent-sizes/page";
import StretchTentRentalGuidePage from "../pages/blog/stretch-tent-rental-guide/page";
import LightningInABottlePage from "../pages/blog/lightning-in-a-bottle/page";
import EnhanceFestivalAppealPage from "../pages/blog/enhance-festival-appeal/page";
import LuxuryBedouinTentsPage from "../pages/blog/luxury-bedouin-tents/page";
import BehindScenePopProTentsPage from "../pages/blog/behind-scenes-pop-pro-tents/page";
import FestivalStretchTentPage from "../pages/blog/festival-stretch-tent/page";
import TenReasonsStretchTentPage from "../pages/blog/10-reasons-stretch-tent/page";
import StretchTentFabricsPage from "../pages/blog/stretch-tent-fabrics/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/apply",
    element: <Apply />,
  },
  {
    path: "/gallery",
    element: <GalleryPage />,
  },
  {
    path: "/products",
    element: <ProductsPage />,
  },
  {
    path: "/products/standard-stretch-tents",
    element: <StandardStretchTents />,
  },
  {
    path: "/products/custom-stretch-tents",
    element: <CustomStretchTents />,
  },
  {
    path: "/products/printed-stretch-tents",
    element: <PrintedStretchTents />,
  },
  {
    path: "/products/bespoke-decor",
    element: <BespokeDecor />,
  },
  {
    path: "/products/fabric-and-colours",
    element: <FabricAndColoursPage />,
  },
  {
    path: "/products/rigging-equipment",
    element: <RiggingEquipmentPage />,
  },
  {
    path: "/blog",
    element: <BlogPage />,
  },
  {
    path: "/blog/suitable-stretch-tent-sizes-for-your-outdoor-event",
    element: <StretchTentSizesPage />,
  },
  {
    path: "/blog/stretch-tent-rentals-guide-tips-considerations",
    element: <StretchTentRentalGuidePage />,
  },
  {
    path: "/blog/lightning-in-a-bottle-festival",
    element: <LightningInABottlePage />,
  },
  {
    path: "/blog/enhance-festival-appeal-stretch-tents",
    element: <EnhanceFestivalAppealPage />,
  },
  {
    path: "/blog/luxury-bedouin-tents-exclusive-events",
    element: <LuxuryBedouinTentsPage />,
  },
  {
    path: "/blog/behind-the-scenes-pop-pro-tents",
    element: <BehindScenePopProTentsPage />,
  },
  {
    path: "/blog/festival-stretch-tent-outdoor-music-festival",
    element: <FestivalStretchTentPage />,
  },
  {
    path: "/blog/10-reasons-choose-stretch-tent-next-event",
    element: <TenReasonsStretchTentPage />,
  },
  {
    path: "/blog/our-stretch-tent-fabrics-outperform-other-fabrics",
    element: <StretchTentFabricsPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
