import React, { useEffect, useRef } from "react";
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";

const PieChart3D = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    am4core.useTheme(am4themes_animated);
    const chart = am4core.create("chartdiv", am4charts.PieChart3D);
    chartRef.current = chart;
    chart.hiddenState.properties.opacity = 0;
    chart.logo.disabled = true;
    chart.innerRadius = am4core.percent(35);
    chart.depth = 40;
    chart.angle = 20;

    chart.data = [
      { country: "Lithuania", litres: 5001.9, color: "#CA9E9E" },
      { country: "Czech Republic", litres: 3001.9, color: "#1F2F6C" },
      { country: "Ireland", litres: 2001.1, color: "#E4BB6D" },
      { country: "Germany", litres: 1650.8, color: "#4F378B" },
      { country: "Australia", litres: 1390.9, color: "#D9D9D91C" },
      { country: "Austria", litres: 1280.3, color: "#D9D9D9" },
      { country: "UK", litres: 2990, color: "#5B514D" },
      { country: "Belgium", litres: 600, color: "#E4BB6D" },
      { country: "The Netherlands", litres: 500, color: "#9389FF9C" },
    ];

    let series = chart.series.push(new am4charts.PieSeries3D());
    series.dataFields.value = "litres";
    series.dataFields.category = "country";
    series.dataFields.color = "color";
    series.slices.template.propertyFields.fill = "color";
    series.slices.template.propertyFields.stroke = "color";

    series.slices.template.adapter.add("depth", (depth, target) => {
      return target.dataItem?.value ? (target.dataItem.value / 4000) * 40 : 10;
    });

    let shadow = series.slices.template.filters.push(
      new am4core.DropShadowFilter()
    );
    shadow.opacity = 0.3;
    shadow.blur = 4;
    shadow.angle = 45;
    shadow.distance = 6;

    chart.legend = null;
    series.labels.template.disabled = true;

    let label = chart.seriesContainer.createChild(am4core.Label);
    label.text = "2024";
    label.horizontalCenter = "middle";
    label.verticalCenter = "middle";
    label.fontSize = 25;
    label.fontWeight = "bold";
    label.fill = am4core.color("#FFFFFF");

    return () => {
      if (chartRef.current) {
        chartRef.current.dispose();
        chartRef.current = null;
      }
    };
  }, []);

  return <div id="chartdiv" style={{ width: "100%", height: "100%" }}></div>;
};

export default PieChart3D;
