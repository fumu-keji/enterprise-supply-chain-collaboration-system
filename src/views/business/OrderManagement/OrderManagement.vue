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
            text="企业订单管理"
          />
          <vant-button-component
            id="vant_button_1"
            class="vant_button_1"
            ref="vant_button_1"
            size="small"
            buttonText="新增订单"
            icon="plus"
          />
        </vant-flex-component>
        <vant-search-component
          id="vant_search_1"
          class="vant_search_1"
          shape="square"
          placeholder="搜索订单号/企业名称"
          background="#fff"
          actionText="取消"
        />
      </vant-normal-component>
      <!-- 选项卡 -->
      <van-tabs
        id="vant_tabs_1"
        class="vant_tabs_1 vant_tabs_render-box"
        v-model:active="vantTabs1ActiveName"
        :lazy-render="false"
        color="#1989fa"
      >
        <van-tab title="收到的订单" name="Gmxpsb" label="收到的订单">
          <vant-normal-component
            id="vant_normal_3"
            ref="vant_normal_3"
            class="vant_normal_3"
          >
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
                <vant-text-component
                  id="vant_text_2"
                  class="vant_text_2"
                  ref="vant_text_2"
                  text="状态:"
                />
                <vant-picker-component
                  id="vant_picker_1"
                  class="vant_picker_1"
                  ref="vant_picker_1"
                  labelWidth="90px"
                  :optionItem="vantPicker1OptionItemsList"
                  placeholder="全部"
                  v-model:value="modelOption.vant_picker_1"
                />
              </vant-flex-component>
              <vant-flex-component
                id="vant_flex_4"
                ref="vant_flex_4"
                class="vant_flex_4"
              >
                <vant-text-component
                  id="vant_text_3"
                  class="vant_text_3"
                  ref="vant_text_3"
                  text="日期:"
                />
                <!-- 日期选择 -->
                <vant-date-picker-component
                  id="vant_date_picker_1"
                  class="vant_date_picker_1"
                  ref="vant_date_picker_1"
                  labelWidth="90px"
                  title="选择日期"
                  placeholder="选择日期"
                  maxYear="2099"
                  v-model:value="modelOption.vant_date_picker_1"
                />
              </vant-flex-component>
            </vant-flex-component>
            <vant-flex-component
              id="vant_flex_5"
              ref="vant_flex_5"
              class="vant_flex_5"
            >
              <vant-text-component
                id="vant_text_4"
                class="vant_text_4"
                ref="vant_text_4"
                text="企业:"
              />
              <vant-picker-component
                id="vant_picker_2"
                class="vant_picker_2"
                ref="vant_picker_2"
                labelWidth="90px"
                :optionItem="vantPicker2OptionItemsList"
                placeholder="选择企业"
                v-model:value="modelOption.vant_picker_2"
              />
            </vant-flex-component>
          </vant-normal-component>
          <vant-notice-bar-component
            id="vant_notice_bar_1"
            class="vant_notice_bar_1"
            text="您有3个新订单待处理，请及时查看"
          />
          <vant-normal-component
            id="vant_normal_4"
            ref="vant_normal_4"
            class="vant_normal_4"
          >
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
                    <vant-normal-component
                      id="vant_normal_5"
                      ref="vant_normal_5"
                      class="vant_normal_5"
                    >
                      <vant-flex-component
                        id="vant_flex_6"
                        ref="vant_flex_6"
                        class="vant_flex_6"
                      >
                        <vant-text-component
                          id="vant_text_5"
                          class="vant_text_5"
                          ref="vant_text_5"
                          text="订单号: PO20230615001"
                        />
                        <vant-tag-component
                          id="vant_tag_1"
                          class="vant_tag_1"
                          ref="vant_tag_1"
                          tagName="待确认"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_7"
                        ref="vant_flex_7"
                        class="vant_flex_7"
                      >
                        <vant-text-component
                          id="vant_text_6"
                          class="vant_text_6"
                          ref="vant_text_6"
                          text="企业: 上海科技有限公司"
                        />
                        <vant-text-component
                          id="vant_text_7"
                          class="vant_text_7"
                          ref="vant_text_7"
                          text="2023-06-15"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_8"
                        ref="vant_flex_8"
                        class="vant_flex_8"
                      >
                        <vant-text-component
                          id="vant_text_8"
                          class="vant_text_8"
                          ref="vant_text_8"
                          text="产品: 工业传感器 x 50"
                        />
                        <vant-text-component
                          id="vant_text_9"
                          class="vant_text_9"
                          ref="vant_text_9"
                          text="¥25,000.00"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_9"
                        ref="vant_flex_9"
                        class="vant_flex_9"
                      >
                        <vant-button-component
                          id="vant_button_2"
                          class="vant_button_2"
                          ref="vant_button_2"
                          size="small"
                          :plain="true"
                          buttonText="查看详情"
                        />
                        <vant-button-component
                          id="vant_button_3"
                          class="vant_button_3"
                          ref="vant_button_3"
                          size="small"
                          buttonText="确认订单"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_6"
                      ref="vant_normal_6"
                      class="vant_normal_6"
                    >
                      <vant-flex-component
                        id="vant_flex_10"
                        ref="vant_flex_10"
                        class="vant_flex_10"
                      >
                        <vant-text-component
                          id="vant_text_10"
                          class="vant_text_10"
                          ref="vant_text_10"
                          text="订单号: PO20230610002"
                        />
                        <vant-tag-component
                          id="vant_tag_2"
                          class="vant_tag_2"
                          ref="vant_tag_2"
                          type="success"
                          tagName="已确认"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_11"
                        ref="vant_flex_11"
                        class="vant_flex_11"
                      >
                        <vant-text-component
                          id="vant_text_11"
                          class="vant_text_11"
                          ref="vant_text_11"
                          text="企业: 北京电子科技有限公司"
                        />
                        <vant-text-component
                          id="vant_text_12"
                          class="vant_text_12"
                          ref="vant_text_12"
                          text="2023-06-10"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_12"
                        ref="vant_flex_12"
                        class="vant_flex_12"
                      >
                        <vant-text-component
                          id="vant_text_13"
                          class="vant_text_13"
                          ref="vant_text_13"
                          text="产品: 电路板 x 200"
                        />
                        <vant-text-component
                          id="vant_text_14"
                          class="vant_text_14"
                          ref="vant_text_14"
                          text="¥18,600.00"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_13"
                        ref="vant_flex_13"
                        class="vant_flex_13"
                      >
                        <vant-button-component
                          id="vant_button_4"
                          class="vant_button_4"
                          ref="vant_button_4"
                          size="small"
                          :plain="true"
                          buttonText="查看详情"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_7"
                      ref="vant_normal_7"
                      class="vant_normal_7"
                    >
                      <vant-flex-component
                        id="vant_flex_14"
                        ref="vant_flex_14"
                        class="vant_flex_14"
                      >
                        <vant-text-component
                          id="vant_text_15"
                          class="vant_text_15"
                          ref="vant_text_15"
                          text="订单号: PO20230605003"
                        />
                        <vant-tag-component
                          id="vant_tag_3"
                          class="vant_tag_3"
                          ref="vant_tag_3"
                          type="warning"
                          tagName="协商中"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_15"
                        ref="vant_flex_15"
                        class="vant_flex_15"
                      >
                        <vant-text-component
                          id="vant_text_16"
                          class="vant_text_16"
                          ref="vant_text_16"
                          text="企业: 广州机械制造有限公司"
                        />
                        <vant-text-component
                          id="vant_text_17"
                          class="vant_text_17"
                          ref="vant_text_17"
                          text="2023-06-05"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_16"
                        ref="vant_flex_16"
                        class="vant_flex_16"
                      >
                        <vant-text-component
                          id="vant_text_18"
                          class="vant_text_18"
                          ref="vant_text_18"
                          text="产品: 液压阀门 x 30"
                        />
                        <vant-text-component
                          id="vant_text_19"
                          class="vant_text_19"
                          ref="vant_text_19"
                          text="¥36,000.00"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_17"
                        ref="vant_flex_17"
                        class="vant_flex_17"
                      >
                        <vant-button-component
                          id="vant_button_5"
                          class="vant_button_5"
                          ref="vant_button_5"
                          size="small"
                          :plain="true"
                          buttonText="查看详情"
                        />
                        <vant-button-component
                          id="vant_button_6"
                          class="vant_button_6"
                          ref="vant_button_6"
                          size="small"
                          type="warning"
                          buttonText="继续协商"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_8"
                      ref="vant_normal_8"
                      class="vant_normal_8"
                    >
                      <vant-flex-component
                        id="vant_flex_18"
                        ref="vant_flex_18"
                        class="vant_flex_18"
                      >
                        <vant-text-component
                          id="vant_text_20"
                          class="vant_text_20"
                          ref="vant_text_20"
                          text="订单号: PO20230601004"
                        />
                        <vant-tag-component
                          id="vant_tag_4"
                          class="vant_tag_4"
                          ref="vant_tag_4"
                          type="danger"
                          tagName="已取消"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_19"
                        ref="vant_flex_19"
                        class="vant_flex_19"
                      >
                        <vant-text-component
                          id="vant_text_21"
                          class="vant_text_21"
                          ref="vant_text_21"
                          text="企业: 深圳智能科技有限公司"
                        />
                        <vant-text-component
                          id="vant_text_22"
                          class="vant_text_22"
                          ref="vant_text_22"
                          text="2023-06-01"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_20"
                        ref="vant_flex_20"
                        class="vant_flex_20"
                      >
                        <vant-text-component
                          id="vant_text_23"
                          class="vant_text_23"
                          ref="vant_text_23"
                          text="产品: 智能控制器 x 100"
                        />
                        <vant-text-component
                          id="vant_text_24"
                          class="vant_text_24"
                          ref="vant_text_24"
                          text="¥42,000.00"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_21"
                        ref="vant_flex_21"
                        class="vant_flex_21"
                      >
                        <vant-button-component
                          id="vant_button_7"
                          class="vant_button_7"
                          ref="vant_button_7"
                          size="small"
                          :plain="true"
                          buttonText="查看详情"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_9"
                      ref="vant_normal_9"
                      class="vant_normal_9"
                    >
                      <vant-flex-component
                        id="vant_flex_22"
                        ref="vant_flex_22"
                        class="vant_flex_22"
                      >
                        <vant-text-component
                          id="vant_text_25"
                          class="vant_text_25"
                          ref="vant_text_25"
                          text="订单号: PO20230528005"
                        />
                        <vant-tag-component
                          id="vant_tag_5"
                          class="vant_tag_5"
                          ref="vant_tag_5"
                          :plain="true"
                          tagName="已发货"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_23"
                        ref="vant_flex_23"
                        class="vant_flex_23"
                      >
                        <vant-text-component
                          id="vant_text_26"
                          class="vant_text_26"
                          ref="vant_text_26"
                          text="企业: 武汉光电科技有限公司"
                        />
                        <vant-text-component
                          id="vant_text_27"
                          class="vant_text_27"
                          ref="vant_text_27"
                          text="2023-05-28"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_24"
                        ref="vant_flex_24"
                        class="vant_flex_24"
                      >
                        <vant-text-component
                          id="vant_text_28"
                          class="vant_text_28"
                          ref="vant_text_28"
                          text="产品: 光纤连接器 x 500"
                        />
                        <vant-text-component
                          id="vant_text_29"
                          class="vant_text_29"
                          ref="vant_text_29"
                          text="¥15,000.00"
                        />
                      </vant-flex-component>
                      <vant-flex-component
                        id="vant_flex_25"
                        ref="vant_flex_25"
                        class="vant_flex_25"
                      >
                        <vant-button-component
                          id="vant_button_8"
                          class="vant_button_8"
                          ref="vant_button_8"
                          size="small"
                          :plain="true"
                          buttonText="查看详情"
                        />
                        <vant-button-component
                          id="vant_button_9"
                          class="vant_button_9"
                          ref="vant_button_9"
                          size="small"
                          type="success"
                          buttonText="确认收货"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                  </van-cell>
                </van-list>
              </van-pull-refresh>
            </div>
          </vant-normal-component>
        </van-tab>
        <van-tab title="发出的订单" name="Yxdfxj" label="发出的订单"> </van-tab>
        <van-tab title="草稿" name="Sbaire" label="草稿"> </van-tab>
        <van-tab title="历史订单" name="Wkylub" label="历史订单"> </van-tab>
      </van-tabs>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./OrderManagement";
import mixinConfig from "./OrderManagementConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "OrderManagement",
  components: {},
  data() {
    return {
      modelOption: {
        vant_picker_2: "",
        vant_picker_1: "",
        vant_date_picker_1: "",
      },
      vantTabs1ActiveName: "Gmxpsb",
      vantList1Refreshing: false,
      vantList1Loading: false,
      vantList1Finished: false,
      vantList1ListData: [],
      vantList1PageNumber: 1,
      vantList1PageSize: 5,
      vantList1TotalPages: 0,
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
      width: 100%;
      padding: 15px 15px 15px 15px;
      background-color: #ffffff;
      box-sizing: border-box;
      .vant_flex_1 {
        margin: 0px 0px 12px 0px;
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 12px;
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
      .vant_search_1 {
        width: 100%;
        padding: 0;
        box-sizing: border-box;
      }
    }
    .vant_tabs_1 {
      width: 100%;
      box-sizing: border-box;
      .vant_normal_3 {
        padding: 12px 16px;
        background-color: #ffffff;
        margin: 8px 0px 0px 0px;
        width: 100%;
        box-sizing: border-box;
        margin-top: 8px;
        .vant_flex_2 {
          margin: 0px 0px 12px 0px;
          flex-wrap: nowrap;
          display: flex;
          width: 100%;
          box-sizing: border-box;
          margin-bottom: 12px;
          justify-content: space-between;
          .vant_flex_3 {
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            width: 48%;
            box-sizing: border-box;
            justify-content: flex-start;
            .vant_text_2 {
              margin-right: 8px;
              margin: 0px 8px 0px 0px;
              color: #666;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
            }
            .vant_picker_1 {
              width: 100%;
              padding: 0;
              margin: 0;
              box-sizing: border-box;
            }
          }
          .vant_flex_4 {
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            width: 48%;
            box-sizing: border-box;
            justify-content: flex-start;
            .vant_text_3 {
              margin-right: 8px;
              margin: 0px 8px 0px 0px;
              color: #666;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
            }
            .vant_date_picker_1 {
              width: 100%;
              padding: 0;
              margin: 0;
              box-sizing: border-box;
            }
          }
        }
        .vant_flex_5 {
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          width: 100%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_text_4 {
            margin-right: 8px;
            margin: 0px 8px 0px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
          }
          .vant_picker_2 {
            width: 100%;
            padding: 0;
            margin: 0;
            box-sizing: border-box;
          }
        }
      }
      .vant_notice_bar_1 {
        margin: 8px 0;
        box-sizing: border-box;
      }
      .vant_normal_4 {
        width: 100%;
        padding: 0 16px;
        box-sizing: border-box;
        .vant_list_1 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_normal_5 {
            padding: 16px;
            background-color: #ffffff;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_6 {
              margin: 0px 0px 12px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_5 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_tag_1 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_7 {
              margin: 0px 0px 8px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_6 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_text_7 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
            }
            .vant_flex_8 {
              margin: 0px 0px 8px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_8 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_text_9 {
                font-size: 14px;
                box-sizing: border-box;
                color: #ff6000;
                font-weight: bold;
                display: flex;
              }
            }
            .vant_flex_9 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: flex-end;
              display: flex;
              .vant_button_2 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
                position: relative;
              }
              .vant_button_3 {
                box-sizing: border-box;
                position: relative;
              }
            }
          }
          .vant_normal_6 {
            padding: 16px;
            background-color: #ffffff;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_10 {
              margin: 0px 0px 12px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_10 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_tag_2 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_11 {
              margin: 0px 0px 8px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_11 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_text_12 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
            }
            .vant_flex_12 {
              margin: 0px 0px 8px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_13 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_text_14 {
                font-size: 14px;
                box-sizing: border-box;
                color: #ff6000;
                font-weight: bold;
                display: flex;
              }
            }
            .vant_flex_13 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: flex-end;
              display: flex;
              .vant_button_4 {
                box-sizing: border-box;
                position: relative;
              }
            }
          }
          .vant_normal_7 {
            padding: 16px;
            background-color: #ffffff;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_14 {
              margin: 0px 0px 12px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_15 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_tag_3 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_15 {
              margin: 0px 0px 8px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_16 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_text_17 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
            }
            .vant_flex_16 {
              margin: 0px 0px 8px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_18 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_text_19 {
                font-size: 14px;
                box-sizing: border-box;
                color: #ff6000;
                font-weight: bold;
                display: flex;
              }
            }
            .vant_flex_17 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: flex-end;
              display: flex;
              .vant_button_5 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
                position: relative;
              }
              .vant_button_6 {
                box-sizing: border-box;
                position: relative;
              }
            }
          }
          .vant_normal_8 {
            padding: 16px;
            background-color: #ffffff;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_18 {
              margin: 0px 0px 12px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_20 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_tag_4 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_19 {
              margin: 0px 0px 8px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_21 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_text_22 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
            }
            .vant_flex_20 {
              margin: 0px 0px 8px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_23 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_text_24 {
                font-size: 14px;
                box-sizing: border-box;
                color: #ff6000;
                font-weight: bold;
                display: flex;
              }
            }
            .vant_flex_21 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: flex-end;
              display: flex;
              .vant_button_7 {
                box-sizing: border-box;
                position: relative;
              }
            }
          }
          .vant_normal_9 {
            padding: 16px;
            background-color: #ffffff;
            margin: 0px 0px 12px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_flex_22 {
              margin: 0px 0px 12px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 12px;
              justify-content: space-between;
              .vant_text_25 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_tag_5 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_flex_23 {
              margin: 0px 0px 8px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_26 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_text_27 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
            }
            .vant_flex_24 {
              margin: 0px 0px 8px 0px;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_28 {
                font-size: 14px;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_text_29 {
                font-size: 14px;
                box-sizing: border-box;
                color: #ff6000;
                font-weight: bold;
                display: flex;
              }
            }
            .vant_flex_25 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: flex-end;
              display: flex;
              .vant_button_8 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
                position: relative;
              }
              .vant_button_9 {
                box-sizing: border-box;
                position: relative;
              }
            }
          }
        }
      }
    }
  }
}
</style>
