import React from "react";
import Tier0 from "./Tier0";
import Tier1 from "./Tier1";
import Tier2 from "./Tier2";
import { tier_header_type } from "@/types/components_types/widget_type";

const Tier_Header = ({ tier, completed }: tier_header_type) => {
  switch (tier) {
    case 0:
      return <Tier0 completed={completed} />;
    case 1:
      return <Tier1 completed={completed} />;
    default:
      return <Tier2 completed={completed} />;
  }
};

export default Tier_Header;
