import User_Layout_Config from "@/components/layouts/Dashboard_Layout_Config";
import Operational_Layout_Config from "@/components/layouts/Operation_Data_Layout_Config";
import { Cards_Provider } from "@/contexts/dashboard_context/cards_context";
import { Global_Modal_Provider } from "@/contexts/general_context/Use_State_Modal_Hook";
import Card_First_View_Modal from "@/views/dashobard_views/cards_view/card_first_view/Card_First_View_Modal";
import Card_Fund_Card_View from "@/views/dashobard_views/cards_view/card_fund_card/Card_Fund_Card_View";
import React, { Fragment } from "react";

const Withdraw_Card = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <User_Layout_Config>
          <Operational_Layout_Config>
            <Cards_Provider>
              <Card_First_View_Modal>
                <Card_Fund_Card_View />
              </Card_First_View_Modal>
            </Cards_Provider>
          </Operational_Layout_Config>
        </User_Layout_Config>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Withdraw_Card;
