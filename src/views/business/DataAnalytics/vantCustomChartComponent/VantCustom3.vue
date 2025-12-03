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
        text: "库存周转率 (次)",
      },
      min: 4,
    },
    series: [
      {
        name: "库存周转率",
        data: [4.3, 4.4, 4.5, 4.6, 4.7, 4.7, 4.8],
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
