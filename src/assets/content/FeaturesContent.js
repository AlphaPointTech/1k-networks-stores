import React from "react";

// - Images
import POS from "../../assets/images/POS";
import Backend from "../../assets/images/Backend";
import Inventory from "../../assets/images/Inventory";
import Consumer from "../../assets/images/Consumer";
import Store from "../../assets/images/Store";
import AiMl from "../../assets/images/aiMl";

import colors from "../../configs/colors";

const FeaturesContent = [
  {
    title: "Integrated Backend System",
    description:
      "To manage purchases, inventory, billing and warehousing including offloading, racking, picking, packing, delivering.",
    icon: <Backend fill={colors.primary} />
  },
  {
    title: "Automated Inventory Replenishment",
    description:
      "To seamlessly refill in-store inventory based on sales history and real time inventory levels",
    icon: <Inventory fill={colors.primary} />
  },
  {
    title: "Consumer Application",
    description:
      "Product Catalogs, Promotions and Offers, Loyalty Program, Ordering, Tracking, Recommendations",
    icon: <Consumer fill={colors.primary} />
  },
  {
    title: "In-Store POS Software",
    description:
      "Billing, real time inventory management, promotions and offers, pricing, business dashboard",
    icon: <POS fill={colors.primary} />
  },
  {
    title: "Store Upgrades",
    description:
      "Branding, store infrastructure upgrades, merchandising, pricing communication",
    icon: <Store fill={colors.primary} />
  },
  {
    title: "AI/ML Enabled Platform",
    description:
      "Decision making driven by historical sales data, consumer preferences and local micro-market level intelligence",
    icon: <AiMl fill={colors.primary} />
  }
];
export default FeaturesContent;
