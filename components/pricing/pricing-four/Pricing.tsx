import React, { useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import PricingMonthly from "./PricingMonthly.tsx";
import PricingYearly from "./PricingYearly.tsx";
import { Price } from "./types";

interface PricingProps {
  // Add any props if needed
}

const Pricing: React.FC<PricingProps> = () => {
  const [selectedTab, setSelectedTab] = useState<number>(0);

  const handleTabSelect = (index: number): void => {
    setSelectedTab(index);
  };

  const handleSliderChange = (value: { [key: number]: Price }): void => {
    console.log(value);
  };

  return (
    <div>
      <Tabs selectedIndex={selectedTab} onSelect={handleTabSelect}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            width: "100%",
            position: "relative",
          }}
        >
          <TabList className="react-tabs__tab-list flex justify-center space-x-4 w-full my-[60px]">
            <Tab
              key="monthly"
              className="react-tabs__tab"
              selectedClassName="react-tabs__tab--selected"
            >
              Monthly
            </Tab>
            <Tab
              key="yearly"
              className="react-tabs__tab"
              selectedClassName="react-tabs__tab--selected"
            >
              Yearly
            </Tab>
          </TabList>
        </div>

        <div className="pricing-table-area-four">
          <TabPanel>
            <PricingMonthly
              //@ts-ignore
              onSliderChange={(value: {
                [key: number]: import("./types").Price;
              }) => {
                handleSliderChange(value);
              }}
              globalSliderIndex={0}
            />
          </TabPanel>
          {/* End Pricing Month */}
          <TabPanel>
            <PricingYearly
              //@ts-ignore
              onSliderChange={(value: number) => {
                handleSliderChange({ [value]: {} as Price });
              }}
              globalSliderIndex={0}
            />
          </TabPanel>
          {/* End Pricing Year */}
        </div>
      </Tabs>
      {/* Enterprise plan contact us */}
      <div className="text-center mt-50">
        <h5>
          For Enterprise plan,{" "}
          <a href="https://bit.ly/3zeDfAr">request a quote here.</a>
        </h5>
      </div>
      {/* caption text */}
      {/* <div
        className="font-light text-center"
        style={{ fontSize: "12px" }}
      >
        <p>*Rollover is available upto 12 times equivalent of the monthly</p>
      </div> */}
    </div>
  );
};

export default Pricing;
