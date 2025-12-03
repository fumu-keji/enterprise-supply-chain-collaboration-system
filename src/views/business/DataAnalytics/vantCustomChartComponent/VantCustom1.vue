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
      type: "line",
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
      categories: ["7/1", "7/5", "7/10", "7/15", "7/20", "7/25", "7/31"],
    },
    yAxis: {
      title: {
        text: "订单履行率 (%)",
      },
      min: 80,
    },
    series: [
      {
        name: "订单履行率",
        data: [89.2, 90.1, 91.5, 90.8, 92.3, 91.7, 92.5],
        color: "#1989fa",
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
