import React, { useEffect, useRef } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5xy from "@amcharts/amcharts5/xy";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import am5themes_Responsive from "@amcharts/amcharts5/themes/Responsive";

const LineChart = () => {
  const chartRef = useRef(null);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;

    let root = am5.Root.new(chartRef.current);
    rootRef.current = root;

    root.setThemes([
      am5themes_Animated.new(root),
      am5themes_Responsive.new(root),
    ]);
    if (root._logo) root._logo.dispose();

    let chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        pinchZoomX: true,
        paddingLeft: 0,
      })
    );

    let cursor = chart.set(
      "cursor",
      am5xy.XYCursor.new(root, { behavior: "none" })
    );
    cursor.lineY.setAll({ visible: false });
    cursor.lineX.setAll({
      visible: true,
      stroke: am5.color("#FFFFFF"),
      strokeWidth: 2,
    });

    let data = [
      { district: "Chennai", values: 12000 },
      { district: "Coimbatore", values: 9500 },
      { district: "Madurai", values: 8700 },
      { district: "Tiruchirappalli", values: 7600 },
      { district: "Salem", values: 6800 },
      { district: "Erode", values: 6400 },
      { district: "Tirunelveli", values: 7200 },
      { district: "Vellore", values: 7500 },
      { district: "Thoothukudi", values: 6100 },
      { district: "Dindigul", values: 5800 },
      { district: "Thanjavur", values: 6900 },
      { district: "Virudhunagar", values: 5200 },
      { district: "Karur", values: 4900 },
      { district: "Krishnagiri", values: 5300 },
      { district: "Namakkal", values: 5500 },
      { district: "Kanchipuram", values: 6000 },
      { district: "Tiruppur", values: 7100 },
      { district: "Cuddalore", values: 5900 },
      { district: "Villupuram", values: 5600 },
      { district: "Ramanathapuram", values: 4800 },
      { district: "Sivaganga", values: 5000 },
      { district: "Theni", values: 4700 },
      { district: "Ariyalur", values: 4500 },
      { district: "Perambalur", values: 4600 },
      { district: "Pudukkottai", values: 5100 },
      { district: "Nagapattinam", values: 5400 },
      { district: "Tiruvarur", values: 4400 },
      { district: "Nilgiris", values: 4300 },
      { district: "Dharmapuri", values: 5700 },
      { district: "Ranipet", values: 6200 },
    ];

    let xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: "district",
        renderer: am5xy.AxisRendererX.new(root, { minGridDistance: 10 }),
      })
    );

    xAxis.data.setAll(data);
    xAxis.get("renderer").labels.template.setAll({
      fontSize: 14,
      fontWeight: "400",
      fill: am5.color("#FFF"),
      rotation: -60,
      centerX: am5.percent(100),
    });

    let yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: am5xy.AxisRendererY.new(root, {
          pan: "zoom",
          opposite: true,
          stroke: "#FFFF",
          strokeOpacity: 0.1,
        }),
      })
    );

    yAxis.get("renderer").labels.template.setAll({
      fontSize: 14,
      fontWeight: "400",
      fill: am5.color("#FFF"),
      centerX: am5.percent(100),
    });

    xAxis.get("renderer").grid.template.setAll({ visible: false });
    yAxis.get("renderer").grid.template.setAll({ visible: false });

    let series = chart.series.push(
      am5xy.LineSeries.new(root, {
        name: "Values",
        xAxis: xAxis,
        yAxis: yAxis,
        valueYField: "values",
        categoryXField: "district",
        tooltip: am5.Tooltip.new(root, { labelText: "{categoryX} : {valueY}" }),
      })
    );

    series.bullets.push(() =>
      am5.Bullet.new(root, {
        sprite: am5.Circle.new(root, {
          radius: 5,
          fill: am5.color(0xffffff),
        }),
      })
    );

    series.data.setAll(data);

    series.appear(1000);
    chart.appear(1000, 100);

    return () => {
      if (rootRef.current) {
        rootRef.current.dispose();
        rootRef.current = null;
      }
    };
  }, []);

  return <div ref={chartRef} style={{ width: "100%", height: "100%" }} />;
};

export default LineChart;
