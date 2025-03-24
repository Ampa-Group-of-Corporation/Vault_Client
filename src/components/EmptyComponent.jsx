import React from "react";
import { Button, Empty, Typography } from "antd";
const EmptyComponent = () => {
  return (
    <div style={{ position: "relative" }}>
      <Empty
        image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
        imageStyle={{ height: 60 }}
        description={
          <Typography.Text style={{ color: "white" }}>
            No data found..!
          </Typography.Text>
        }
      ></Empty>
    </div>
  );
};

export default EmptyComponent;
