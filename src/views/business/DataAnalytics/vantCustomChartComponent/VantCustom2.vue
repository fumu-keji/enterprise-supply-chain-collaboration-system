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
        text: "准时交付率 (%)",
      },
      min: 80,
    },
    series: [
      {
        name: "准时交付率",
        data: [88.7, 89.2, 88.5, 87.8, 86.9, 87.5, 87.2],
        color: "#ff976a",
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
