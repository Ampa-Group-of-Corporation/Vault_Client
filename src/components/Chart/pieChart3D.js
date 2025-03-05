import React, { useEffect } from "react";
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";

const PieChart3D = () => {
  useEffect(() => {
    am4core.useTheme(am4themes_animated);
    let chart = am4core.create("chartdiv", am4charts.PieChart3D);
    chart.hiddenState.properties.opacity = 0;

    chart.logo.disabled = true;

    chart.innerRadius = am4core.percent(35); // Creates center gap

    chart.depth = 40; // Increase 3D depth
    chart.angle = 20; // Tilt chart for better 3D effect

    chart.data = [
      { country: "Lithuania", litres: 501.9, color: "#CA9E9E" },
      { country: "Czech Republic", litres: 301.9, color: "#1F2F6C" },
      { country: "Ireland", litres: 201.1, color: "#E4BB6D" },
      { country: "Germany", litres: 165.8, color: "#4F378B" },
      { country: "Australia", litres: 139.9, color: "#D9D9D91C" },
      { country: "Austria", litres: 128.3, color: "#D9D9D9" },
      { country: "UK", litres: 299, color: "#5B514D" },
      { country: "Belgium", litres: 60, color: "#E4BB6D" },
      { country: "The Netherlands", litres: 50, color: "#9389FF9C" },
    ];

    let series = chart.series.push(new am4charts.PieSeries3D());
    series.dataFields.value = "litres";
    series.dataFields.category = "country";
    series.dataFields.color = "color";

    // Set custom colors
    series.slices.template.propertyFields.fill = "color";
    series.slices.template.propertyFields.stroke = "color";

    // Set depth dynamically based on value
    series.slices.template.adapter.add("depth", (depth, target) => {
      if (target.dataItem && target.dataItem.value) {
        return (target.dataItem.value / 500) * 40; // Increase max depth
      }
      return 10; // Minimum depth to ensure 3D effect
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
      chart.dispose();
    };
  }, []);

  return <div id="chartdiv" style={{ width: "100%", height: "100%" }}></div>;
};

export default PieChart3D;