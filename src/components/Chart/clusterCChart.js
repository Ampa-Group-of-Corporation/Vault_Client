import React, { useEffect, useRef } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5xy from "@amcharts/amcharts5/xy";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";

const BarChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    let root = am5.Root.new(chartRef.current);
    root.setThemes([am5themes_Animated.new(root)]);
    root._logo.dispose();

    let chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        panX: false,
        panY: false,
        paddingLeft: 0,
        layout: root.verticalLayout,
      })
    );

    let legend = chart.children.push(
      am5.Legend.new(root, {
        centerX: am5.p50,
        x: am5.p50,
      })
    );

    legend.labels.template.setAll({
        fontSize: 14, 
        fontWeight: "400", 
        fontFamily:"Garet",
        fill: am5.color("#FFF"), 
    });

    let data = [
        { district: "Chennai", dues: 12000, collection: 8500 },
        { district: "Coimbatore", dues: 9500, collection: 7200 },
        { district: "Madurai", dues: 8700, collection: 6800 },
        { district: "Tiruchirappalli", dues: 7600, collection: 5300 },
        { district: "Salem", dues: 6800, collection: 4900 },
        { district: "Erode", dues: 6400, collection: 4600 },
        { district: "Tirunelveli", dues: 7200, collection: 5400 },
        { district: "Vellore", dues: 7500, collection: 5700 },
        { district: "Thoothukudi", dues: 6100, collection: 4500 },
        { district: "Dindigul", dues: 5800, collection: 4300 },
        { district: "Thanjavur", dues: 6900, collection: 5100 },
        { district: "Virudhunagar", dues: 5200, collection: 3900 },
        { district: "Karur", dues: 4900, collection: 3500 },
        { district: "Krishnagiri", dues: 5300, collection: 3800 },
        { district: "Namakkal", dues: 5500, collection: 4000 },
        { district: "Kanchipuram", dues: 6000, collection: 4400 },
        { district: "Tiruppur", dues: 7100, collection: 5200 },
        { district: "Cuddalore", dues: 5900, collection: 4200 },
        { district: "Villupuram", dues: 5600, collection: 4100 },
        { district: "Ramanathapuram", dues: 4800, collection: 3400 },
        { district: "Sivaganga", dues: 5000, collection: 3600 },
        { district: "Theni", dues: 4700, collection: 3300 },
        { district: "Ariyalur", dues: 4500, collection: 3200 },
        { district: "Perambalur", dues: 4600, collection: 3100 },
        { district: "Pudukkottai", dues: 5100, collection: 3700 },
        { district: "Nagapattinam", dues: 5400, collection: 3900 },
        { district: "Tiruvarur", dues: 4400, collection: 3000 },
        { district: "Nilgiris", dues: 4300, collection: 2900 },
        { district: "Dharmapuri", dues: 5700, collection: 4250 },
        { district: "Ranipet", dues: 6200, collection: 4550 }
      ];

    let xRenderer = am5xy.AxisRendererX.new(root, {
      cellStartLocation: 0.1,
      cellEndLocation: 0.9,
      minorGridEnabled: true,
      minGridDistance:10
 
    });

    let xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: "district",
        renderer: xRenderer,
        tooltip: am5.Tooltip.new(root, {}),
       
      })
    );

    xAxis.get("renderer").labels.template.setAll({
      fontSize: 14,
      fontWeight: "400", 
      fontFamily:"Garet",
      fill: am5.color("#FFF"), 
      rotation:-60,
      centerX:am5.percent(100)

    });

    xRenderer.grid.template.setAll({
      location: 1,
    });

    xAxis.data.setAll(data);

    let yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        min: 0,
        renderer: am5xy.AxisRendererY.new(root, {
          strokeOpacity: 1,
          opposite: true,
          stroke: am5.color("#FFFFFF")
        }),
      })
    );

    // Customize Y-axis labels
    yAxis.get("renderer").labels.template.setAll({
        fontSize: 14, 
        fontWeight: "400", 
        fill: am5.color("#FFF")
    });

    function makeSeries(name, fieldName, color,cornerRadius = 0) {
      let series = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          stacked: true,
          name: name,
          xAxis: xAxis,
          yAxis: yAxis,
          valueYField: fieldName,
          categoryXField: "district",
        })
      );

      series.columns.template.setAll({
        tooltipText: "{name}, {categoryX}: {valueY}",
        width: am5.percent(60),
        tooltipY: am5.percent(10),
        fill: am5.color(color),
        stroke: am5.color(color),
        cornerRadiusBL: am5.percent(cornerRadius), // Apply radius if provided
        cornerRadiusBR: am5.percent(cornerRadius),
      });

      series.data.setAll(data);

      series.bullets.push(() =>
        am5.Bullet.new(root, {
          locationY: 0.5,
          sprite: am5.Label.new(root, {
            // text: "{valueY}",
            fill: root.interfaceColors.get("alternativeText"),
            centerY: am5.percent(50),
            centerX: am5.percent(50),
            populateText: false,
          }),
        })
      );

      legend.data.push(series);
    }

    xAxis.get("renderer").grid.template.setAll({ visible: false });
    yAxis.get("renderer").grid.template.setAll({ visible: false });

    makeSeries("Dues", "dues", "#9389FF",100);
    makeSeries("Collection", "collection", "#E2DFD2",0);

    chart.appear(1000, 100);

    return () => {
      root.dispose();
    };
  }, []);

  return <div  ref={chartRef} style={{ width: "100%", height: "100%" }} />;
};


export default BarChart;
