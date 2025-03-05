import React, { useEffect } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5xy from "@amcharts/amcharts5/xy";
import * as am5radar from "@amcharts/amcharts5/radar";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";

const RadarChart = () => {
  useEffect(() => {
    let root = am5.Root.new("chartdiv");
    root._logo.dispose();
    root.setThemes([am5themes_Animated.new(root)]);

    let chart = root.container.children.push(
      am5radar.RadarChart.new(root, {
        panX: false,
        panY: false,
        innerRadius: am5.percent(20),
        startAngle: -90,
        endAngle: 180,

      })
    );

    let data = [
      { category: "Research", value: 80, full: 100, color: "#FF5733" },
      { category: "Marketing", value: 35, full: 100, color: "#33FF57" },
      { category: "Distribution", value: 92, full: 100, color: "#3357FF" },
      { category: "Human Resources", value: 78, full: 100, color: "#F4C430" },
      { category: "IT", value: 90, full: 100, color: "#8E44AD" },
      { category: "Business", value: 15, full: 100, color: "#1ABC9C" },
      { category: "Non_IT", value: 42, full: 100, color: "#E74C3C" },
      { category: "Govt", value: 68, full: 100, color: "#3498DB" },
    ];

    // let cursor = chart.set(
    //   "cursor",
    //   am5radar.RadarCursor.new(root, { behavior: "zoomX" })
    // );
    // cursor.lineY.set("visible", false);
      
    let xRenderer = am5radar.AxisRendererCircular.new(root, {});
    xRenderer.labels.template.setAll({
      radius: 5,
      fontWeight: "400",
      fontSize: 14,
      fill: am5.color("#fff"),
    });
    xRenderer.grid.template.setAll({ forceHidden: true });

    let xAxis = chart.xAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: xRenderer,
        min: 0,
        max: 100,
        strictMinMax: true,
        numberFormat: "#'%'",
        tooltip: am5.Tooltip.new(root, {}),
      })
    );

    let yRenderer = am5radar.AxisRendererRadial.new(root, {
      minGridDistance: 10,
    });
    yRenderer.labels.template.setAll({
      centerX: am5.p100,
      fontWeight: "400",
      fontSize: 14,
      fill: am5.color("#fff"),
    });
    yRenderer.grid.template.setAll({ forceHidden: true });

    let yAxis = chart.yAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: "category",
        renderer: yRenderer,
      })
    );
    yAxis.data.setAll(data);

    // Add colored circle before category labels
    yAxis
      .get("renderer")
      .labels.template.adapters.add("text", (text, target) => {
        let dataItem = target.dataItem;
        if (dataItem && dataItem.dataContext) {
          let color = dataItem.dataContext.color;
          return `${text}   [#${color}] ⬤ [/]`;
        }
        return text;
      });



    let series1 = chart.series.push(
      am5radar.RadarColumnSeries.new(root, {
        xAxis: xAxis,
        yAxis: yAxis,
        clustered: false,
        valueXField: "full",
        categoryYField: "category",
        fill: am5.color("#fff"),
      })
    );
    series1.columns.template.setAll({
      width: am5.p100,
      fillOpacity: 0.08,
      strokeOpacity: 0,
      cornerRadius: 20,
    });
    series1.data.setAll(data);

    let series2 = chart.series.push(
      am5radar.RadarColumnSeries.new(root, {
        xAxis: xAxis,
        yAxis: yAxis,
        clustered: false,
        valueXField: "value",
        categoryYField: "category",
      })
    );

    series2.columns.template.adapters.add("fill", (fill, target) => {
      let dataItem = target.dataItem;
      if (dataItem && dataItem.dataContext && dataItem.dataContext.color) {
        return am5.color(dataItem.dataContext.color);
      }
      return fill;
    });

    series2.columns.template.adapters.add("stroke", (stroke, target) => {
      let dataItem = target.dataItem;
      if (dataItem && dataItem.dataContext && dataItem.dataContext.color) {
        return am5.color(dataItem.dataContext.color);
      }
      return stroke;
    });

    series2.columns.template.setAll({
      width: am5.p100,
      strokeOpacity: 1,
      tooltipText: "{category}: {valueX}%",
      cornerRadius: 20,
    });
    series2.data.setAll(data);

    series1.appear(1000);
    series2.appear(1000);
    chart.appear(1000, 100);
    // Add center label

// let centerLabel = chart.plotContainer.children.push(
//     am5.Label.new(root, {
//       text: "Chit Prize Payable", // Title Text
//       fontSize: 16,
//       fontWeight: "bold",
//       fill: am5.color("#3498DB"), // White color for visibility
//       textAlign: "center",
//       x: am5.percent(38), // Center X
//       y: am5.p50, // Center Y
//       centerX: am5.percent(45),
//       centerY: am5.p50,
//     })
//   );
  
    return () => {
      root.dispose();
    };
  }, []);

  return <div id="chartdiv" style={{ width: "100%", height: "100%" }}></div>;
};

export default RadarChart;


