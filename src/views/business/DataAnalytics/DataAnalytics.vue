<template>
  <div id="vant_page_1" class="vant_page_1">
    <vant-normal-component
      id="vant_normal_1"
      ref="vant_normal_1"
      class="vant_normal_1"
    >
      <vant-normal-component
        id="vant_normal_2"
        ref="vant_normal_2"
        class="vant_normal_2"
      >
        <vant-flex-component
          id="vant_flex_1"
          ref="vant_flex_1"
          class="vant_flex_1"
        >
          <vant-text-component
            id="vant_text_1"
            class="vant_text_1"
            ref="vant_text_1"
            text="供应链绩效分析"
          />
          <vant-button-component
            id="vant_button_1"
            class="vant_button_1"
            ref="vant_button_1"
            size="small"
            :plain="true"
            buttonText="导出"
            icon="down"
          />
        </vant-flex-component>
        <vant-flex-component
          id="vant_flex_2"
          ref="vant_flex_2"
          class="vant_flex_2"
        >
          <vant-flex-component
            id="vant_flex_3"
            ref="vant_flex_3"
            class="vant_flex_3"
          >
            <!-- 日期选择 -->
            <vant-date-picker-component
              id="vant_date_picker_1"
              class="vant_date_picker_1"
              ref="vant_date_picker_1"
              label="时间范围"
              labelWidth="90px"
              title="选择日期范围"
              placeholder="请选择时间范围"
              maxYear="2099"
              v-model:value="modelOption.vant_date_picker_1"
            />
          </vant-flex-component>
        </vant-flex-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_3"
        ref="vant_normal_3"
        class="vant_normal_3"
      >
        <vant-text-component
          id="vant_text_2"
          class="vant_text_2"
          ref="vant_text_2"
          text="核心绩效指标"
        />
        <vant-flex-component
          id="vant_flex_4"
          ref="vant_flex_4"
          class="vant_flex_4"
        >
          <vant-flex-component
            id="vant_flex_5"
            ref="vant_flex_5"
            class="vant_flex_5"
          >
            <vant-image-component
              id="vant_image_1"
              class="vant_image_1"
              ref="vant_image_1"
              src="8307991570808866.png"
            />
            <vant-text-component
              id="vant_text_3"
              class="vant_text_3"
              ref="vant_text_3"
              text="订单履行率"
            />
            <vant-text-component
              id="vant_text_4"
              class="vant_text_4"
              ref="vant_text_4"
              text="92.5%"
            />
            <vant-tag-component
              id="vant_tag_1"
              class="vant_tag_1"
              ref="vant_tag_1"
              type="success"
              tagName="+2.3%"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_6"
            ref="vant_flex_6"
            class="vant_flex_6"
          >
            <vant-image-component
              id="vant_image_2"
              class="vant_image_2"
              ref="vant_image_2"
              src="8307991545643042.png"
            />
            <vant-text-component
              id="vant_text_5"
              class="vant_text_5"
              ref="vant_text_5"
              text="准时交付率"
            />
            <vant-text-component
              id="vant_text_6"
              class="vant_text_6"
              ref="vant_text_6"
              text="87.2%"
            />
            <vant-tag-component
              id="vant_tag_2"
              class="vant_tag_2"
              ref="vant_tag_2"
              type="danger"
              tagName="-1.5%"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_7"
            ref="vant_flex_7"
            class="vant_flex_7"
          >
            <vant-image-component
              id="vant_image_3"
              class="vant_image_3"
              ref="vant_image_3"
              src="8307990874554402.png"
            />
            <vant-text-component
              id="vant_text_7"
              class="vant_text_7"
              ref="vant_text_7"
              text="库存周转率"
            />
            <vant-text-component
              id="vant_text_8"
              class="vant_text_8"
              ref="vant_text_8"
              text="4.8次"
            />
            <vant-tag-component
              id="vant_tag_3"
              class="vant_tag_3"
              ref="vant_tag_3"
              type="success"
              tagName="+0.3次"
            />
          </vant-flex-component>
        </vant-flex-component>
        <vant-flex-component
          id="vant_flex_8"
          ref="vant_flex_8"
          class="vant_flex_8"
        >
          <vant-flex-component
            id="vant_flex_9"
            ref="vant_flex_9"
            class="vant_flex_9"
          >
            <vant-image-component
              id="vant_image_4"
              class="vant_image_4"
              ref="vant_image_4"
              src="8307991570808866.png"
            />
            <vant-text-component
              id="vant_text_9"
              class="vant_text_9"
              ref="vant_text_9"
              text="供应商合格率"
            />
            <vant-text-component
              id="vant_text_10"
              class="vant_text_10"
              ref="vant_text_10"
              text="95.1%"
            />
            <vant-tag-component
              id="vant_tag_4"
              class="vant_tag_4"
              ref="vant_tag_4"
              type="success"
              tagName="+1.2%"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_10"
            ref="vant_flex_10"
            class="vant_flex_10"
          >
            <vant-image-component
              id="vant_image_5"
              class="vant_image_5"
              ref="vant_image_5"
              src="8307991545643042.png"
            />
            <vant-text-component
              id="vant_text_11"
              class="vant_text_11"
              ref="vant_text_11"
              text="物流成本率"
            />
            <vant-text-component
              id="vant_text_12"
              class="vant_text_12"
              ref="vant_text_12"
              text="5.2%"
            />
            <vant-tag-component
              id="vant_tag_5"
              class="vant_tag_5"
              ref="vant_tag_5"
              type="success"
              tagName="-0.4%"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_11"
            ref="vant_flex_11"
            class="vant_flex_11"
          >
            <vant-image-component
              id="vant_image_6"
              class="vant_image_6"
              ref="vant_image_6"
              src="8307990874554402.png"
            />
            <vant-text-component
              id="vant_text_13"
              class="vant_text_13"
              ref="vant_text_13"
              text="客户满意度"
            />
            <vant-text-component
              id="vant_text_14"
              class="vant_text_14"
              ref="vant_text_14"
              text="4.7分"
            />
            <vant-tag-component
              id="vant_tag_6"
              class="vant_tag_6"
              ref="vant_tag_6"
              type="success"
              tagName="+0.2分"
            />
          </vant-flex-component>
        </vant-flex-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_4"
        ref="vant_normal_4"
        class="vant_normal_4"
      >
        <vant-text-component
          id="vant_text_15"
          class="vant_text_15"
          ref="vant_text_15"
          text="趋势分析"
        />
        <!-- 选项卡 -->
        <van-tabs
          id="vant_tabs_1"
          class="vant_tabs_1 vant_tabs_render-box"
          v-model:active="vantTabs1ActiveName"
          :lazy-render="false"
          color="#1989fa"
        >
          <van-tab title="订单履行率" name="Fxtzos" label="订单履行率">
            <vant-custom-1 class="vant_custom_1" />
          </van-tab>
          <van-tab title="准时交付率" name="Grxvcs" label="准时交付率">
            <vant-custom-2 class="vant_custom_2" />
          </van-tab>
          <van-tab title="库存周转率" name="Uvqlyz" label="库存周转率">
            <vant-custom-3 class="vant_custom_3" />
          </van-tab>
        </van-tabs>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_5"
        ref="vant_normal_5"
        class="vant_normal_5"
      >
        <vant-text-component
          id="vant_text_16"
          class="vant_text_16"
          ref="vant_text_16"
          text="对比分析"
        />
        <vant-flex-component
          id="vant_flex_12"
          ref="vant_flex_12"
          class="vant_flex_12"
        >
          <van-dropdown-menu
            active-color="#1989fa"
            z-index="10"
            duration="0.2"
            :overlay="true"
            :style="{
              width: '100%',
              '--boxShadow': '0 2px 12px rgb(100 101 102 / 12%)',
              '--backgroundColor': '#fff',
              '--iconBackgroundColor': '#dcdee0',
            }"
          >
            <vant-dropdown-item-component
              :optionItem="dropdownItemOptionUYLJsP"
              v-model="modelOption.vantDropdownMenu1UYLJsP"
              modelTitle="对比维度"
            />
            <vant-dropdown-item-component
              :optionItem="dropdownItemOptionAFCObg"
              v-model="modelOption.vantDropdownMenu1AFCObg"
              modelTitle="时间范围"
            />
          </van-dropdown-menu>
        </vant-flex-component>
        <vant-custom-4 class="vant_custom_4" />
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_6"
        ref="vant_normal_6"
        class="vant_normal_6"
      >
        <vant-text-component
          id="vant_text_17"
          class="vant_text_17"
          ref="vant_text_17"
          text="异常预警"
        />
        <div id="vant_list_1" class="vant_list_1 list-render-box">
          <van-pull-refresh
            v-model="vantList1Refreshing"
            @refresh="vantList1OnRefresh"
          >
            <van-list
              v-model:loading="vantList1Loading"
              :finished="vantList1Finished"
              :immediate-check="false"
              :offset="0"
              finished-text="没有更多了"
              @load="vantList1OnLoad"
            >
              <van-cell>
                <vant-flex-component
                  id="vant_flex_13"
                  ref="vant_flex_13"
                  class="vant_flex_13"
                >
                  <vant-tag-component
                    id="vant_tag_7"
                    class="vant_tag_7"
                    ref="vant_tag_7"
                    type="danger"
                    tagName="高"
                  />
                  <vant-normal-component
                    id="vant_normal_7"
                    ref="vant_normal_7"
                    class="vant_normal_7"
                  >
                    <vant-text-component
                      id="vant_text_18"
                      class="vant_text_18"
                      ref="vant_text_18"
                      text="供应商A交付延迟超过48小时"
                    />
                    <vant-text-component
                      id="vant_text_19"
                      class="vant_text_19"
                      ref="vant_text_19"
                      text="影响订单数: 12个 | 预计损失: ¥24,500"
                    />
                  </vant-normal-component>
                  <vant-button-component
                    id="vant_button_2"
                    class="vant_button_2"
                    ref="vant_button_2"
                    size="small"
                    type="danger"
                    :plain="true"
                    buttonText="处理"
                  />
                </vant-flex-component>
                <vant-flex-component
                  id="vant_flex_14"
                  ref="vant_flex_14"
                  class="vant_flex_14"
                >
                  <vant-tag-component
                    id="vant_tag_8"
                    class="vant_tag_8"
                    ref="vant_tag_8"
                    type="warning"
                    tagName="中"
                  />
                  <vant-normal-component
                    id="vant_normal_8"
                    ref="vant_normal_8"
                    class="vant_normal_8"
                  >
                    <vant-text-component
                      id="vant_text_20"
                      class="vant_text_20"
                      ref="vant_text_20"
                      text="B区域库存周转率低于行业平均20%"
                    />
                    <vant-text-component
                      id="vant_text_21"
                      class="vant_text_21"
                      ref="vant_text_21"
                      text="影响SKU数: 8个 | 建议优化库存"
                    />
                  </vant-normal-component>
                  <vant-button-component
                    id="vant_button_3"
                    class="vant_button_3"
                    ref="vant_button_3"
                    size="small"
                    type="warning"
                    :plain="true"
                    buttonText="处理"
                  />
                </vant-flex-component>
                <vant-flex-component
                  id="vant_flex_15"
                  ref="vant_flex_15"
                  class="vant_flex_15"
                >
                  <vant-tag-component
                    id="vant_tag_9"
                    class="vant_tag_9"
                    ref="vant_tag_9"
                    type="warning"
                    tagName="中"
                  />
                  <vant-normal-component
                    id="vant_normal_9"
                    ref="vant_normal_9"
                    class="vant_normal_9"
                  >
                    <vant-text-component
                      id="vant_text_22"
                      class="vant_text_22"
                      ref="vant_text_22"
                      text="C产品线质检不合格率上升15%"
                    />
                    <vant-text-component
                      id="vant_text_23"
                      class="vant_text_23"
                      ref="vant_text_23"
                      text="影响批次: 3个 | 建议排查供应商"
                    />
                  </vant-normal-component>
                  <vant-button-component
                    id="vant_button_4"
                    class="vant_button_4"
                    ref="vant_button_4"
                    size="small"
                    type="warning"
                    :plain="true"
                    buttonText="处理"
                  />
                </vant-flex-component>
                <vant-flex-component
                  id="vant_flex_16"
                  ref="vant_flex_16"
                  class="vant_flex_16"
                >
                  <vant-tag-component
                    id="vant_tag_10"
                    class="vant_tag_10"
                    ref="vant_tag_10"
                    tagName="低"
                  />
                  <vant-normal-component
                    id="vant_normal_10"
                    ref="vant_normal_10"
                    class="vant_normal_10"
                  >
                    <vant-text-component
                      id="vant_text_24"
                      class="vant_text_24"
                      ref="vant_text_24"
                      text="D仓库库存预警，即将不足"
                    />
                    <vant-text-component
                      id="vant_text_25"
                      class="vant_text_25"
                      ref="vant_text_25"
                      text="影响SKU数: 5个 | 建议补货"
                    />
                  </vant-normal-component>
                  <vant-button-component
                    id="vant_button_5"
                    class="vant_button_5"
                    ref="vant_button_5"
                    size="small"
                    :plain="true"
                    buttonText="处理"
                  />
                </vant-flex-component>
                <vant-flex-component
                  id="vant_flex_17"
                  ref="vant_flex_17"
                  class="vant_flex_17"
                >
                  <vant-tag-component
                    id="vant_tag_11"
                    class="vant_tag_11"
                    ref="vant_tag_11"
                    tagName="低"
                  />
                  <vant-normal-component
                    id="vant_normal_11"
                    ref="vant_normal_11"
                    class="vant_normal_11"
                  >
                    <vant-text-component
                      id="vant_text_26"
                      class="vant_text_26"
                      ref="vant_text_26"
                      text="物流成本环比上升8%"
                    />
                    <vant-text-component
                      id="vant_text_27"
                      class="vant_text_27"
                      ref="vant_text_27"
                      text="影响路线: 2条 | 建议优化路线"
                    />
                  </vant-normal-component>
                  <vant-button-component
                    id="vant_button_6"
                    class="vant_button_6"
                    ref="vant_button_6"
                    size="small"
                    :plain="true"
                    buttonText="处理"
                  />
                </vant-flex-component>
              </van-cell>
            </van-list>
          </van-pull-refresh>
        </div>
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./DataAnalytics";
import mixinConfig from "./DataAnalyticsConfig";
import VantCustom4 from "./vantCustomChartComponent/VantCustom4.vue";
import VantCustom3 from "./vantCustomChartComponent/VantCustom3.vue";
import VantCustom2 from "./vantCustomChartComponent/VantCustom2.vue";
import VantCustom1 from "./vantCustomChartComponent/VantCustom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "DataAnalytics",
  components: {
    VantCustom4,
    VantCustom3,
    VantCustom2,
    VantCustom1,
  },
  data() {
    return {
      modelOption: {
        vant_date_picker_1: "",
        vantDropdownMenu1AFCObg: "",
        vantDropdownMenu1UYLJsP: "",
      },
      vantList1Refreshing: false,
      vantList1Loading: false,
      vantList1Finished: false,
      vantList1ListData: [],
      vantList1PageNumber: 1,
      vantList1PageSize: 5,
      vantList1TotalPages: 0,
      vantTabs1ActiveName: "Fxtzos",
    };
  },
  created() {},
  watch: {},
  mounted() {
    this.initData();
  },
  methods: {
    async initData() {
      this.vantList1OnRefresh();
    },
    vantList1OnLoad() {
      if (this.vantList1Refreshing) {
        this.vantList1Refreshing = false;
      }
      this.vantList1Loading = false;
      this.vantList1Finished = true;
    },
    vantList1OnRefresh() {
      this.vantList1Finished = false;
      this.vantList1Loading = true;
      this.vantList1OnLoad();
    },
  },
};
</script>
<style lang="less" scoped>
.vant_page_1 {
  position: relative;
  overflow: auto;
  background-color: rgba(244, 245, 247, 1);
  box-sizing: border-box;
  overflow: auto;
  .vant_normal_1 {
    background-color: rgba(244, 245, 247, 1);
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .vant_normal_2 {
      padding: 15px 15px 15px 15px;
      background-color: #fff;
      margin: 0px 0px 12px 0px;
      box-sizing: border-box;
      margin-bottom: 12px;
      .vant_flex_1 {
        margin: 0px 0px 16px 0px;
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 16px;
        justify-content: space-between;
        .vant_text_1 {
          font-size: 18px;
          box-sizing: border-box;
          color: #333333;
          font-weight: bold;
          display: flex;
        }
        .vant_button_1 {
          box-sizing: border-box;
          position: relative;
        }
      }
      .vant_flex_2 {
        box-sizing: border-box;
        align-items: center;
        flex-wrap: nowrap;
        justify-content: space-between;
        display: flex;
        .vant_flex_3 {
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          width: 100%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_date_picker_1 {
            margin-right: 10px;
            padding: 0;
            margin: 0px 10px 0px 0px;
            box-sizing: border-box;
            flex: 1;
          }
        }
      }
    }
    .vant_normal_3 {
      padding: 16px;
      background-color: #fff;
      margin: 0px 0px 12px 0px;
      box-sizing: border-box;
      margin-bottom: 12px;
      .vant_text_2 {
        margin: 0px 0px 12px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 12px;
        font-weight: bold;
      }
      .vant_flex_4 {
        margin: 0px 0px 16px 0px;
        flex-wrap: nowrap;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 16px;
        justify-content: space-between;
        .vant_flex_5 {
          padding: 12px;
          background-color: #f7f8fa;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex-direction: column;
          display: flex;
          width: 33%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_1 {
            width: 32px;
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            height: 32px;
          }
          .vant_text_3 {
            font-size: 12px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
          .vant_text_4 {
            margin: 4px 0;
            color: #333333;
            display: flex;
            box-sizing: border-box;
            font-size: 18px;
            font-weight: bold;
          }
          .vant_tag_1 {
            box-sizing: border-box;
            display: inline-flex;
          }
        }
        .vant_flex_6 {
          padding: 12px;
          background-color: #f7f8fa;
          margin: 0 8px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex-direction: column;
          display: flex;
          width: 33%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_2 {
            width: 32px;
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            height: 32px;
          }
          .vant_text_5 {
            font-size: 12px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
          .vant_text_6 {
            margin: 4px 0;
            color: #333333;
            display: flex;
            box-sizing: border-box;
            font-size: 18px;
            font-weight: bold;
          }
          .vant_tag_2 {
            box-sizing: border-box;
            display: inline-flex;
          }
        }
        .vant_flex_7 {
          padding: 12px;
          background-color: #f7f8fa;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex-direction: column;
          display: flex;
          width: 33%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_3 {
            width: 32px;
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            height: 32px;
          }
          .vant_text_7 {
            font-size: 12px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
          .vant_text_8 {
            margin: 4px 0;
            color: #333333;
            display: flex;
            box-sizing: border-box;
            font-size: 18px;
            font-weight: bold;
          }
          .vant_tag_3 {
            box-sizing: border-box;
            display: inline-flex;
          }
        }
      }
      .vant_flex_8 {
        width: 100%;
        box-sizing: border-box;
        flex-wrap: nowrap;
        justify-content: space-between;
        display: flex;
        .vant_flex_9 {
          padding: 12px;
          background-color: #f7f8fa;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex-direction: column;
          display: flex;
          width: 33%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_4 {
            width: 32px;
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            height: 32px;
          }
          .vant_text_9 {
            font-size: 12px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
          .vant_text_10 {
            margin: 4px 0;
            color: #333333;
            display: flex;
            box-sizing: border-box;
            font-size: 18px;
            font-weight: bold;
          }
          .vant_tag_4 {
            box-sizing: border-box;
            display: inline-flex;
          }
        }
        .vant_flex_10 {
          padding: 12px;
          background-color: #f7f8fa;
          margin: 0 8px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex-direction: column;
          display: flex;
          width: 33%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_5 {
            width: 32px;
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            height: 32px;
          }
          .vant_text_11 {
            font-size: 12px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
          .vant_text_12 {
            margin: 4px 0;
            color: #333333;
            display: flex;
            box-sizing: border-box;
            font-size: 18px;
            font-weight: bold;
          }
          .vant_tag_5 {
            box-sizing: border-box;
            display: inline-flex;
          }
        }
        .vant_flex_11 {
          padding: 12px;
          background-color: #f7f8fa;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex-direction: column;
          display: flex;
          width: 33%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_6 {
            width: 32px;
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            height: 32px;
          }
          .vant_text_13 {
            font-size: 12px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
          .vant_text_14 {
            margin: 4px 0;
            color: #333333;
            display: flex;
            box-sizing: border-box;
            font-size: 18px;
            font-weight: bold;
          }
          .vant_tag_6 {
            box-sizing: border-box;
            display: inline-flex;
          }
        }
      }
    }
    .vant_normal_4 {
      padding: 16px;
      background-color: #fff;
      margin: 0px 0px 12px 0px;
      box-sizing: border-box;
      margin-bottom: 12px;
      .vant_text_15 {
        margin: 0px 0px 12px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 12px;
        font-weight: bold;
      }
      .vant_tabs_1 {
        width: 100%;
        box-sizing: border-box;
        .vant_custom_1 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          height: 300px;
        }
        .vant_custom_2 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          height: 300px;
        }
        .vant_custom_3 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          height: 300px;
        }
      }
    }
    .vant_normal_5 {
      padding: 16px;
      background-color: #fff;
      margin: 0px 0px 12px 0px;
      box-sizing: border-box;
      margin-bottom: 12px;
      .vant_text_16 {
        margin: 0px 0px 12px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 12px;
        font-weight: bold;
      }
      .vant_flex_12 {
        margin: 0px 0px 16px 0px;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 16px;
        justify-content: space-between;
        .vant_dropdown_menu_1 {
          width: 100%;
          box-sizing: border-box;
          position: relative;
        }
      }
      .vant_custom_4 {
        width: 100%;
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        height: 300px;
      }
    }
    .vant_normal_6 {
      padding: 16px;
      background-color: #fff;
      margin: 0px 0px 12px 0px;
      box-sizing: border-box;
      margin-bottom: 12px;
      .vant_text_17 {
        margin: 0px 0px 12px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 12px;
        font-weight: bold;
      }
      .vant_list_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        .vant_flex_13 {
          padding: 12px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          border-bottom: 1px solid #eee;
          justify-content: flex-start;
          .vant_tag_7 {
            margin-right: 12px;
            margin: 0px 12px 0px 0px;
            box-sizing: border-box;
            display: inline-flex;
          }
          .vant_normal_7 {
            flex: 1;
            box-sizing: border-box;
            .vant_text_18 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              font-weight: bold;
              display: flex;
            }
            .vant_text_19 {
              margin: 4px 0px 0px 0px;
              color: #999;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 4px;
            }
          }
          .vant_button_2 {
            box-sizing: border-box;
            position: relative;
          }
        }
        .vant_flex_14 {
          padding: 12px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          border-bottom: 1px solid #eee;
          justify-content: flex-start;
          .vant_tag_8 {
            margin-right: 12px;
            margin: 0px 12px 0px 0px;
            box-sizing: border-box;
            display: inline-flex;
          }
          .vant_normal_8 {
            flex: 1;
            box-sizing: border-box;
            .vant_text_20 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              font-weight: bold;
              display: flex;
            }
            .vant_text_21 {
              margin: 4px 0px 0px 0px;
              color: #999;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 4px;
            }
          }
          .vant_button_3 {
            box-sizing: border-box;
            position: relative;
          }
        }
        .vant_flex_15 {
          padding: 12px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          border-bottom: 1px solid #eee;
          justify-content: flex-start;
          .vant_tag_9 {
            margin-right: 12px;
            margin: 0px 12px 0px 0px;
            box-sizing: border-box;
            display: inline-flex;
          }
          .vant_normal_9 {
            flex: 1;
            box-sizing: border-box;
            .vant_text_22 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              font-weight: bold;
              display: flex;
            }
            .vant_text_23 {
              margin: 4px 0px 0px 0px;
              color: #999;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 4px;
            }
          }
          .vant_button_4 {
            box-sizing: border-box;
            position: relative;
          }
        }
        .vant_flex_16 {
          padding: 12px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          border-bottom: 1px solid #eee;
          justify-content: flex-start;
          .vant_tag_10 {
            margin-right: 12px;
            margin: 0px 12px 0px 0px;
            box-sizing: border-box;
            display: inline-flex;
          }
          .vant_normal_10 {
            flex: 1;
            box-sizing: border-box;
            .vant_text_24 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              font-weight: bold;
              display: flex;
            }
            .vant_text_25 {
              margin: 4px 0px 0px 0px;
              color: #999;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 4px;
            }
          }
          .vant_button_5 {
            box-sizing: border-box;
            position: relative;
          }
        }
        .vant_flex_17 {
          padding: 12px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          border-bottom: 1px solid #eee;
          justify-content: flex-start;
          .vant_tag_11 {
            margin-right: 12px;
            margin: 0px 12px 0px 0px;
            box-sizing: border-box;
            display: inline-flex;
          }
          .vant_normal_11 {
            flex: 1;
            box-sizing: border-box;
            .vant_text_26 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              font-weight: bold;
              display: flex;
            }
            .vant_text_27 {
              margin: 4px 0px 0px 0px;
              color: #999;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 4px;
            }
          }
          .vant_button_6 {
            box-sizing: border-box;
            position: relative;
          }
        }
      }
    }
  }
}
</style>
