import React, { useEffect } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5xy from "@amcharts/amcharts5/xy";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";

const ChartComponent = () => {
  useEffect(() => {
    let root = am5.Root.new("chartdiv");

    root._logo.dispose();

    root.setThemes([am5themes_Animated.new(root)]);

    let chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        panX: false,
        panY: false,
        wheelX: "panX",
        layout: root.verticalLayout,
      })
    );

    let data = [
      {
        name: "Ananth",
        pending: 10,
        cancel: 3,
        total_application: 50,
        transferred: 15,
        collected: 30,
        distributed: 25,
      },
      {
        name: "Kalai",
        pending: 8,
        cancel: 2,
        total_application: 40,
        transferred: 12,
        collected: 28,
        distributed: 20,
      },
      {
        name: "Vasan",
        pending: 12,
        cancel: 4,
        total_application: 55,
        transferred: 18,
        collected: 35,
        distributed: 28,
      },
      {
        name: "Gowtham",
        pending: 9,
        cancel: 5,
        total_application: 45,
        transferred: 10,
        collected: 32,
        distributed: 22,
      },
      {
        name: "Nizaara",
        pending: 7,
        cancel: 3,
        total_application: 38,
        transferred: 14,
        collected: 25,
        distributed: 18,
      },
    ];

    let yAxis = chart.yAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: "name",
        renderer: am5xy.AxisRendererY.new(root, {
          inversed: true,
          cellStartLocation: 0.1,
          cellEndLocation: 0.9,
          minGridDistance: 40,
        }),
      })
    );

    yAxis.data.setAll(data);
    yAxis.get("renderer").labels.template.setAll({
        fill: am5.color("#FFFFFF"), 
        fontSize:"14px",
        fontWeight:400
      });

    // Create X-Axis (Numeric Values)
    // let xAxis = chart.xAxes.push(
    //   am5xy.ValueAxis.new(root, {
    //     renderer: am5xy.AxisRendererX.new(root, {
    //       strokeOpacity: 0.1,
    //     }),
    //     min: 0,
    //   })
    // );

    let xAxis = chart.xAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: am5xy.AxisRendererX.new(root, {
          strokeOpacity: 0,
          minGridDistance: 30,
          visible: false, 
        }),
        min: 0,
        visible: false, 
      })
    );

    xAxis.get("renderer").grid.template.setAll({ visible: false });
    yAxis.get("renderer").grid.template.setAll({ visible: false });
    xAxis.get("renderer").labels.template.setAll({ visible: false });

    function createSeries(field, name, color) {
      let series = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name: name,
          xAxis: xAxis,
          yAxis: yAxis,
          valueXField: field,
          categoryYField: "name",
          sequencedInterpolation: true,
          
        })
      );



      series.columns.template.setAll({
        height: am5.percent(100),
        fill: am5.color(color),
        strokeOpacity: 0,
        cornerRadiusBR: 8,
        cornerRadiusTR: 8,
        cornerRadiusBL: 0,
        cornerRadiusTL: 0,
        tooltipText: "{categoryY}: {valueX}", 
        tooltipY: am5.percent(10),
      });

   

      series.columns.template.adapters.add("fill", function (fill, target) {
        let value = target.dataItem?.get("valueX") || 0;
        return value > 0 ? am5.color(color) : fill; 
      });
      
    
     
      series.bullets.push(function () {
        return am5.Bullet.new(root, {
          locationX: 1,
          locationY: 0.5,
          sprite: am5.Label.new(root, {
            centerX: am5.percent(5),
            centerY: am5.p50,
            text: "{valueX}%", 
            fill: am5.color("#FFFFFF"),
            populateText: true,
            
          }),
        });
      }); 

      series.data.setAll(data);
      series.appear();

      return series;
    }
    
    // createSeries("total_application", "Total Application", "#B59882");
    createSeries("pending", "Pending", "#E4BB6D");
    createSeries("cancel", "Cancel", "#9389FF");
    createSeries("transferred", "Transferred", "#FEF7FF");
    createSeries("collected", "Collected", "#190BB0");
    createSeries("distributed", "Distributed", "#C2C7DB");

    let legend = chart.children.push(
      am5.Legend.new(root, {
        centerX: am5.p50,
        x: am5.p50,
        paddingTop: 20,
      })
    );
    legend.data.setAll(chart.series.values);
    legend.labels.template.setAll({
        fill: am5.color("#fff"), 
        fontSize: 14,               
        fontWeight: "400",
      });
    return () => {
      root.dispose();
    };
  }, []);

  return <div id="chartdiv" style={{ width: "100%", height: "100%"}}></div>;
};

export default ChartComponent;


