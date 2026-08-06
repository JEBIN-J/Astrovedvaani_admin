import {
  CalendarOutlined,
  DashboardOutlined,
  InsertRowRightOutlined,
  SolutionOutlined,
} from "@ant-design/icons";
import util from "../../utils/util";
import Dashboard from "../pages/dashboard/index";
import User from "../pages/user-management/User";
import Astrologer from "../pages/Astrology-management/astrologer";
import Category from "../pages/category";
import Product from "../pages/product";
import Services from "../pages/services";
import Pooja from "../pages/pooja";
import BlogCategory from "../pages/Blog-management/blogCategory";
import Blogs from "../pages/Blog-management/blogs";
import PoojaBooking from "../pages/poojaBooking-management/poojaBooking";
import ProductBooking from "../pages/productBooking-management/product-booking";
import AllSession from "../pages/session-management/session";
import Banner from "../pages/banner";
import Application from "../pages/Settings/applications";
import Feedbacks from "../pages/Settings/feedbacks";
import AllLedger from "../pages/ledger-management/ledger";
import Analytics from "../pages/ledger-management/analytics";
import Gift from "../pages/Gift-management/gift";
import SessionSetting from "../pages/Settings/sessionSetting";
import UiValidation from "../pages/Settings/uiValidation";
import WithDraw from "../pages/ledger-management/withDraw";
import ZodiacSign from "../pages/Settings/zodiacSign";
import TaxSlab from "../pages/Settings/taxSlab";
import UserAdmin from "../pages/Admin & Vendor Management/userAdmin";
import UserVendor from "../pages/Admin & Vendor Management/userVendor";
import Specialization from "../pages/Astrology-management/specializtion";
import Vrat from "../pages/tradition-management/vrat";
import Festival from "../pages/tradition-management/festival";
import Language from "../pages/Astrology-management/language";
import Testimonials from "../pages/Settings/testimonial";
import Faq from "../pages/Settings/faq";
import Coupon from "../pages/coupon";
import HomeAstrologer from "../pages/Astrology-management/homeAstrologer";
import GstSetting from "../pages/Settings/gstSetting";
import AstrologyService from "../pages/Astrology-service/astrologyservice";
import RechargeCard from "../pages/card-management/rechargeCard";
import RateRequest from "../pages/Astrology-management/raterequest";
import PromotionManagement from "../pages/Promotion-Management/astrologer-promotion"

import Support from "../pages/Settings/support";
import { Rate } from "antd";
import AppVersion from "../pages/Settings/app-ver";

const roles = util.constants()?.USER?.ROLE || {};

console.log("roles", roles?.SUPER_ADMIN);

const routes = [
  {
    title: "Dashboard",
    icon: DashboardOutlined,
    url: "/",
    component: Dashboard,
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
  }, // Both can see },
  {
    title: "User Management",
    icon: CalendarOutlined,
    url: "/user",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "User",
        icon: InsertRowRightOutlined,
        url: "/",
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
        component: User,
      },
    ],
  },

  {
    title: "Admin and Vendor Management",
    icon: CalendarOutlined,
    url: "/user-admin",
    roles: [roles.SUPER_ADMIN, roles?.ADMIN],
    children: [
      {
        title: "Admin",
        icon: InsertRowRightOutlined,
        url: "/",
        roles: [roles.SUPER_ADMIN],
        component: UserAdmin,
      },
      {
        title: "Vendor",
        icon: InsertRowRightOutlined,
        url: "/user-vendor",
        roles: [roles.SUPER_ADMIN, roles?.ADMIN],
        component: UserVendor,
      },
    ],
  },

  {
    title: "Astrologer Management",
    icon: CalendarOutlined,
    url: "/specialization",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "Specialization",
        icon: InsertRowRightOutlined,
        url: "/",
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
        component: Specialization,
      },
      {
        title: "Language",
        icon: InsertRowRightOutlined,
        url: "/language",
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
        component: Language,
      },
      {
        title: "Astrologer Detail",
        icon: InsertRowRightOutlined,
        url: "/astrologer-detail",
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
        component: Astrologer,
      },
      {
        title: "Home Astrologer",
        icon: InsertRowRightOutlined,
        url: "/home-astrologer",
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
        component: HomeAstrologer,
      },
      {
        title: "Rate Request",
        icon: InsertRowRightOutlined,
        url: "/rate-request",
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
        component: RateRequest,
      }
    ],
  },

  {
    title: "Finance  Management",
    icon: CalendarOutlined,
    url: "/transactions",
    roles: [roles.SUPER_ADMIN],
    children: [
      {
        title: "Transactions",
        icon: InsertRowRightOutlined,
        url: "/",
        component: AllLedger,
        roles: [roles.SUPER_ADMIN],
      },
      {
        title: "Analytics",
        icon: InsertRowRightOutlined,
        url: "/analytics",
        component: Analytics,
        roles: [roles.SUPER_ADMIN],
      },
      {
        title: "Withdraw Request",
        icon: InsertRowRightOutlined,
        url: "/withDraw-request",
        component: WithDraw,
        roles: [roles.SUPER_ADMIN],
      },
    ],
  },

  {
    title: "E-com Management",
    icon: CalendarOutlined,
    url: "/category",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "Category",
        icon: InsertRowRightOutlined,
        url: "/",
        component: Category,
        roles: [roles.SUPER_ADMIN, roles.ADMIN, roles.VENDOR],
      },
      {
        title: "Product",
        icon: InsertRowRightOutlined,
        url: "/product",
        component: Product,
        roles: [roles.SUPER_ADMIN, roles.ADMIN, roles.VENDOR],
      },
      {
        title: "Pooja",
        icon: InsertRowRightOutlined,
        url: "/pooja",
        component: Pooja,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
      {
        title: "Coupons",
        icon: InsertRowRightOutlined,
        url: "/coupons",
        component: Coupon,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
    ],
  },

  {
    title: "Astrology Service",
    icon: CalendarOutlined,
    url: "/astrology-service",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "Astrology Service",
        icon: InsertRowRightOutlined,
        url: "/",
        component: AstrologyService,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
    ],
  },
   {
    title: "Promotional Management",
    icon: CalendarOutlined,
    url: "/promotional-management",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "Promotional Management",
        icon: InsertRowRightOutlined,
        url: "/",
        component: PromotionManagement,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
    ],
  },

  {
    title: "Services Management",
    icon: CalendarOutlined,
    url: "/services",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "Services",
        icon: InsertRowRightOutlined,
        url: "/",
        component: Services,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
    ],
  },

  {
    title: "Blog Management",
    icon: CalendarOutlined,
    url: "/blog-category",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "Blog Category",
        icon: InsertRowRightOutlined,
        url: "/",
        component: BlogCategory,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
      {
        title: "Blog ",
        icon: InsertRowRightOutlined,
        url: "/blog",
        component: Blogs,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
    ],
  },

  {
    title: "Booking Management",
    icon: CalendarOutlined,
    url: "/product-booking",
    roles: [roles.SUPER_ADMIN, roles.ADMIN, roles.VENDOR],
    children: [
      {
        title: "Product Booking",
        icon: InsertRowRightOutlined,
        url: "/",
        component: ProductBooking,
        roles: [roles.SUPER_ADMIN, roles.ADMIN, roles.VENDOR],
      },
      {
        title: "Pooja Booking",
        icon: InsertRowRightOutlined,
        url: "/pooja-booking",
        component: PoojaBooking,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
    ],
  },
    {
    title: "Tradition Management",
    icon: CalendarOutlined,
    url: "/tradition",
    children: [
      {
        title: "Festival",
        icon: InsertRowRightOutlined,
        url: "/",
        component: Festival,
      },
      // {
      //   title: "Vrat",
      //   icon: InsertRowRightOutlined,
      //   url: "/vrat",
      //   component: Vrat,
      // },
    ],
  },

  {
    title: "Session Management",
    icon: CalendarOutlined,
    url: "/session",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "All Session ",
        icon: InsertRowRightOutlined,
        url: "/",
        component: AllSession,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
    ],
  },

  {
    title: "Banner Management",
    icon: CalendarOutlined,
    url: "/banner",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "Banner",
        icon: InsertRowRightOutlined,
        url: "/",
        component: Banner,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
    ],
  },

  {
    title: "Gift Management",
    icon: CalendarOutlined,
    url: "/gift",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "Gifts",
        icon: InsertRowRightOutlined,
        url: "/",
        component: Gift,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
    ],
  },

   {
    title: "Recharge Card Management",
    icon: CalendarOutlined,
    url: "/recharge-card",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "Recharge Cards",
        icon: InsertRowRightOutlined,
        url: "/",
        component: RechargeCard,
         roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
    ],
  },

  {
    title: "Setting",
    icon: CalendarOutlined,
    url: "/application",
    roles: [roles.SUPER_ADMIN, roles.ADMIN],
    children: [
      {
        title: "Application",
        icon: InsertRowRightOutlined,
        url: "/",
        component: Application,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
      {
        title: "Testimonials",
        icon: InsertRowRightOutlined,
        url: "/testimonials",
        component: Testimonials,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
      {
        title: "Faq",
        icon: InsertRowRightOutlined,
        url: "/faq",
        component: Faq,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
      {
        title: "Feedbacks",
        icon: InsertRowRightOutlined,
        url: "/feedbacks",
        component: Feedbacks,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
      {
        title: "Session Setting",
        icon: InsertRowRightOutlined,
        url: "/session-setting",
        component: SessionSetting,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
      {
        title: "Ui Validation",
        icon: InsertRowRightOutlined,
        url: "/ui-validation",
        component: UiValidation,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
      // { title: 'Zodiac Sign', icon: InsertRowRightOutlined, url: '/zodiac-sign', component: ZodiacSign, roles: [roles.SUPER_ADMIN,roles.ADMIN], },
      {
        title: "Support",
        icon: InsertRowRightOutlined,
        url: "/support",
        component: Support,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
      {
        title: "Wallet Gst",
        icon: InsertRowRightOutlined,
        url: "/wallet-gst",
        component: TaxSlab,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
      {
        title: "Gst Setting",
        icon: InsertRowRightOutlined,
        url: "/gst-setting",
        component: GstSetting,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
        {
        title: "App Version",
        icon: InsertRowRightOutlined,
        url: "/app-version",
        component: AppVersion,
        roles: [roles.SUPER_ADMIN, roles.ADMIN],
      },
    ],
  },
];

const filteredRoutes = routes
  .map((r) => ({
    ...r,
    children: r.children?.filter((c) => util.hasAccess(c.roles)) || undefined,
  }))
  .filter(
    (r) => util.hasAccess(r.roles) || (r.children && r.children.length > 0),
  );

export default filteredRoutes;
