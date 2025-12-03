<template>
  <high-chart-render ref="renderRef" :options="renderOptions" />
</template>

<script setup>
import { ref, onMounted } from "vue";
import Highcharts from "highcharts";
import exportingInit from "highcharts/modules/exporting";
import variablePie from "highcharts/modules/variable-pie";
import HighchartsMore from "highcharts/highcharts-more";
let renderRef = ref(null);
let renderOptions = ref(null);
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    chart: {
      type: "column",
      backgroundColor: "#ffffff",
    },
    title: {
      text: "",
    },
    credits: {
      enabled: false,
    },
    exporting: {
      enabled: false,
    },
    xAxis: {
      categories: ["供应商A", "供应商B", "供应商C", "供应商D", "供应商E"],
    },
    yAxis: {
      title: {
        text: "绩效指标 (%)",
      },
    },
    legend: {
      align: "center",
    },
    series: [
      {
        name: "订单履行率",
        data: [92.5, 88.7, 95.2, 90.1, 93.8],
        color: "#1989fa",
      },
      {
        name: "准时交付率",
        data: [87.2, 85.4, 92.1, 88.3, 90.5],
        color: "#ff976a",
      },
      {
        name: "质检合格率",
        data: [95.1, 92.3, 97.8, 94.2, 96.5],
        color: "#07c160",
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
