<template>
  <div id="vant_page_1" class="vant_page_1">
    <vant-normal-component
      id="vant_normal_1"
      ref="vant_normal_1"
      class="vant_normal_1"
    >
      <vant-normal-component
        id="vant_normal_12"
        ref="vant_normal_12"
        class="vant_normal_12"
      >
        <vant-flex-component
          id="vant_flex_28"
          ref="vant_flex_28"
          class="vant_flex_28"
        >
          <vant-text-component
            id="vant_text_33"
            class="vant_text_33"
            ref="vant_text_33"
            text="物流监控"
          />
          <vant-button-component
            id="vant_button_10"
            class="vant_button_10"
            ref="vant_button_10"
            size="normal"
            type="default"
            buttonText="筛选"
            icon="filter-o"
          />
        </vant-flex-component>
        <vant-search-component
          id="vant_search_2"
          class="vant_search_2"
          shape="square"
          placeholder="请输入订单号查询"
          background="#fff"
          actionText="取消"
        />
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
            id="vant_text_23"
            class="vant_text_23"
            ref="vant_text_23"
            text="订单号: WL20230615001"
          />
          <vant-tag-component
            id="vant_tag_6"
            class="vant_tag_6"
            ref="vant_tag_6"
            tagName="运输中"
          />
        </vant-flex-component>
        <vant-normal-component
          id="vant_normal_10"
          ref="vant_normal_10"
          class="vant_normal_10"
        >
          <vant-map-component
            id="vant_map_1"
            class="vant_map_1"
            ref="vant_map_1"
            :mapAttribute="vantMap1VantMapAttribute"
            :baseLayer="vantMap1VantBaseLayer"
          />
        </vant-normal-component>
        <vant-normal-component
          id="vant_normal_11"
          ref="vant_normal_11"
          class="vant_normal_11"
        >
          <vant-flex-component
            id="vant_flex_23"
            ref="vant_flex_23"
            class="vant_flex_23"
          >
            <vant-text-component
              id="vant_text_24"
              class="vant_text_24"
              ref="vant_text_24"
              text="发货地点:"
            />
            <vant-text-component
              id="vant_text_25"
              class="vant_text_25"
              ref="vant_text_25"
              text="上海市浦东新区张江高科技园区"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_24"
            ref="vant_flex_24"
            class="vant_flex_24"
          >
            <vant-text-component
              id="vant_text_26"
              class="vant_text_26"
              ref="vant_text_26"
              text="收货地点:"
            />
            <vant-text-component
              id="vant_text_27"
              class="vant_text_27"
              ref="vant_text_27"
              text="北京市海淀区中关村科技园"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_25"
            ref="vant_flex_25"
            class="vant_flex_25"
          >
            <vant-text-component
              id="vant_text_28"
              class="vant_text_28"
              ref="vant_text_28"
              text="当前位置:"
            />
            <vant-text-component
              id="vant_text_29"
              class="vant_text_29"
              ref="vant_text_29"
              text="河北省保定市"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_26"
            ref="vant_flex_26"
            class="vant_flex_26"
          >
            <vant-text-component
              id="vant_text_30"
              class="vant_text_30"
              ref="vant_text_30"
              text="预计到达:"
            />
            <vant-text-component
              id="vant_text_31"
              class="vant_text_31"
              ref="vant_text_31"
              text="2023-06-18 14:30"
            />
          </vant-flex-component>
        </vant-normal-component>
        <vant-text-component
          id="vant_text_32"
          class="vant_text_32"
          ref="vant_text_32"
          text="物流状态"
        />
        <vant-steps-component
          id="vant_steps_1"
          class="vant_steps_1"
          activeColor="#1989fa"
          activeIcon="checked"
          inactiveColor="#969799"
          inactiveIcon=""
          finishIcon=""
          :stepsItem="[
            { name: '已发货', id: 'jpLeni' },
            { name: '运输中', id: 'fMJYAz' },
            { name: '即将到达', id: 'WxrnUp' },
            { name: '已送达', id: 'IeXgfk' },
          ]"
        />
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_2"
        ref="vant_normal_2"
        class="vant_normal_2"
      >
        <vant-text-component
          id="vant_text_1"
          class="vant_text_1"
          ref="vant_text_1"
          text="物流订单列表"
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
                    <vant-text-component
                      id="vant_text_2"
                      class="vant_text_2"
                      ref="vant_text_2"
                      text="订单号: WL20230615001"
                    />
                    <vant-tag-component
                      id="vant_tag_1"
                      class="vant_tag_1"
                      ref="vant_tag_1"
                      tagName="运输中"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_3"
                    ref="vant_flex_3"
                    class="vant_flex_3"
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
                      text="上海市浦东新区张江高科技园区"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_4"
                    ref="vant_flex_4"
                    class="vant_flex_4"
                  >
                    <vant-image-component
                      id="vant_image_2"
                      class="vant_image_2"
                      ref="vant_image_2"
                      src="8307991545643042.png"
                    />
                    <vant-text-component
                      id="vant_text_4"
                      class="vant_text_4"
                      ref="vant_text_4"
                      text="北京市海淀区中关村科技园"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_5"
                    ref="vant_flex_5"
                    class="vant_flex_5"
                  >
                    <vant-text-component
                      id="vant_text_5"
                      class="vant_text_5"
                      ref="vant_text_5"
                      text="预计到达: 2023-06-18"
                    />
                    <vant-button-component
                      id="vant_button_2"
                      class="vant_button_2"
                      ref="vant_button_2"
                      size="small"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_4"
                  ref="vant_normal_4"
                  class="vant_normal_4"
                >
                  <vant-flex-component
                    id="vant_flex_6"
                    ref="vant_flex_6"
                    class="vant_flex_6"
                  >
                    <vant-text-component
                      id="vant_text_6"
                      class="vant_text_6"
                      ref="vant_text_6"
                      text="订单号: WL20230614002"
                    />
                    <vant-tag-component
                      id="vant_tag_2"
                      class="vant_tag_2"
                      ref="vant_tag_2"
                      type="warning"
                      tagName="配送延迟"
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
                      src="8307991570808866.png"
                    />
                    <vant-text-component
                      id="vant_text_7"
                      class="vant_text_7"
                      ref="vant_text_7"
                      text="广州市天河区珠江新城"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_8"
                    ref="vant_flex_8"
                    class="vant_flex_8"
                  >
                    <vant-image-component
                      id="vant_image_4"
                      class="vant_image_4"
                      ref="vant_image_4"
                      src="8307991545643042.png"
                    />
                    <vant-text-component
                      id="vant_text_8"
                      class="vant_text_8"
                      ref="vant_text_8"
                      text="深圳市南山区科技园"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_9"
                    ref="vant_flex_9"
                    class="vant_flex_9"
                  >
                    <vant-text-component
                      id="vant_text_9"
                      class="vant_text_9"
                      ref="vant_text_9"
                      text="预计到达: 2023-06-16"
                    />
                    <vant-button-component
                      id="vant_button_3"
                      class="vant_button_3"
                      ref="vant_button_3"
                      size="small"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_5"
                  ref="vant_normal_5"
                  class="vant_normal_5"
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
                      text="订单号: WL20230613003"
                    />
                    <vant-tag-component
                      id="vant_tag_3"
                      class="vant_tag_3"
                      ref="vant_tag_3"
                      tagName="运输中"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_11"
                    ref="vant_flex_11"
                    class="vant_flex_11"
                  >
                    <vant-image-component
                      id="vant_image_5"
                      class="vant_image_5"
                      ref="vant_image_5"
                      src="8307991570808866.png"
                    />
                    <vant-text-component
                      id="vant_text_11"
                      class="vant_text_11"
                      ref="vant_text_11"
                      text="成都市高新区天府软件园"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_12"
                    ref="vant_flex_12"
                    class="vant_flex_12"
                  >
                    <vant-image-component
                      id="vant_image_6"
                      class="vant_image_6"
                      ref="vant_image_6"
                      src="8307991545643042.png"
                    />
                    <vant-text-component
                      id="vant_text_12"
                      class="vant_text_12"
                      ref="vant_text_12"
                      text="重庆市渝北区两江新区"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_13"
                    ref="vant_flex_13"
                    class="vant_flex_13"
                  >
                    <vant-text-component
                      id="vant_text_13"
                      class="vant_text_13"
                      ref="vant_text_13"
                      text="预计到达: 2023-06-17"
                    />
                    <vant-button-component
                      id="vant_button_4"
                      class="vant_button_4"
                      ref="vant_button_4"
                      size="small"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_6"
                  ref="vant_normal_6"
                  class="vant_normal_6"
                >
                  <vant-flex-component
                    id="vant_flex_14"
                    ref="vant_flex_14"
                    class="vant_flex_14"
                  >
                    <vant-text-component
                      id="vant_text_14"
                      class="vant_text_14"
                      ref="vant_text_14"
                      text="订单号: WL20230612004"
                    />
                    <vant-tag-component
                      id="vant_tag_4"
                      class="vant_tag_4"
                      ref="vant_tag_4"
                      type="danger"
                      tagName="异常"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_15"
                    ref="vant_flex_15"
                    class="vant_flex_15"
                  >
                    <vant-image-component
                      id="vant_image_7"
                      class="vant_image_7"
                      ref="vant_image_7"
                      src="8307991570808866.png"
                    />
                    <vant-text-component
                      id="vant_text_15"
                      class="vant_text_15"
                      ref="vant_text_15"
                      text="武汉市洪山区光谷软件园"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_16"
                    ref="vant_flex_16"
                    class="vant_flex_16"
                  >
                    <vant-image-component
                      id="vant_image_8"
                      class="vant_image_8"
                      ref="vant_image_8"
                      src="8307991545643042.png"
                    />
                    <vant-text-component
                      id="vant_text_16"
                      class="vant_text_16"
                      ref="vant_text_16"
                      text="长沙市岳麓区麓谷科技园"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_17"
                    ref="vant_flex_17"
                    class="vant_flex_17"
                  >
                    <vant-text-component
                      id="vant_text_17"
                      class="vant_text_17"
                      ref="vant_text_17"
                      text="预计到达: 未知"
                    />
                    <vant-button-component
                      id="vant_button_5"
                      class="vant_button_5"
                      ref="vant_button_5"
                      size="small"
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
                    id="vant_flex_18"
                    ref="vant_flex_18"
                    class="vant_flex_18"
                  >
                    <vant-text-component
                      id="vant_text_18"
                      class="vant_text_18"
                      ref="vant_text_18"
                      text="订单号: WL20230611005"
                    />
                    <vant-tag-component
                      id="vant_tag_5"
                      class="vant_tag_5"
                      ref="vant_tag_5"
                      tagName="运输中"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_19"
                    ref="vant_flex_19"
                    class="vant_flex_19"
                  >
                    <vant-image-component
                      id="vant_image_9"
                      class="vant_image_9"
                      ref="vant_image_9"
                      src="8307991570808866.png"
                    />
                    <vant-text-component
                      id="vant_text_19"
                      class="vant_text_19"
                      ref="vant_text_19"
                      text="杭州市西湖区西溪谷"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_20"
                    ref="vant_flex_20"
                    class="vant_flex_20"
                  >
                    <vant-image-component
                      id="vant_image_10"
                      class="vant_image_10"
                      ref="vant_image_10"
                      src="8307991545643042.png"
                    />
                    <vant-text-component
                      id="vant_text_20"
                      class="vant_text_20"
                      ref="vant_text_20"
                      text="南京市江宁区南京软件园"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_21"
                    ref="vant_flex_21"
                    class="vant_flex_21"
                  >
                    <vant-text-component
                      id="vant_text_21"
                      class="vant_text_21"
                      ref="vant_text_21"
                      text="预计到达: 2023-06-19"
                    />
                    <vant-button-component
                      id="vant_button_6"
                      class="vant_button_6"
                      ref="vant_button_6"
                      size="small"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
              </van-cell>
            </van-list>
          </van-pull-refresh>
        </div>
        <vant-flex-component
          id="vant_flex_27"
          ref="vant_flex_27"
          class="vant_flex_27"
        >
          <vant-button-component
            id="vant_button_7"
            class="vant_button_7"
            ref="vant_button_7"
            size="normal"
            buttonText="联系物流"
            icon="phone-o"
          />
          <vant-button-component
            id="vant_button_8"
            class="vant_button_8"
            ref="vant_button_8"
            size="normal"
            type="danger"
            buttonText="报告问题"
            icon="warning-o"
          />
        </vant-flex-component>
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./LogisticsTracking";
import mixinConfig from "./LogisticsTrackingConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "LogisticsTracking",
  components: {},
  data() {
    return {
      modelOption: {},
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
    .vant_normal_12 {
      padding: 15px 15px 15px 15px;
      background-color: #ffffff;
      margin: 0px 0px 12px 0px;
      width: 100%;
      box-sizing: border-box;
      height: 130px;
      .vant_flex_28 {
        margin: 0px 0px 15px 0px;
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        justify-content: space-between;
        .vant_text_33 {
          font-size: 18px;
          box-sizing: border-box;
          color: #333333;
          font-weight: bold;
          display: flex;
        }
        .vant_button_10 {
          box-sizing: border-box;
          position: relative;
          height: 36px;
        }
      }
      .vant_search_2 {
        width: 100%;
        padding: 0;
        box-sizing: border-box;
      }
    }
    .vant_normal_9 {
      padding: 15px;
      background-color: #ffffff;
      margin: 0px 0px 10px 0px;
      border-radius: 8px;
      box-sizing: border-box;
      margin-bottom: 10px;
      .vant_flex_22 {
        margin: 0px 0px 10px 0px;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 10px;
        justify-content: space-between;
        .vant_text_23 {
          font-size: 14px;
          box-sizing: border-box;
          color: #333333;
          font-weight: bold;
          display: flex;
        }
        .vant_tag_6 {
          box-sizing: border-box;
          display: inline-flex;
        }
      }
      .vant_normal_10 {
        width: 100%;
        margin: 0px 0px 15px 0px;
        box-sizing: border-box;
        margin-bottom: 15px;
        position: relative;
        .vant_map_1 {
          width: 100%;
          box-sizing: border-box;
          position: relative;
          border-radius: 8px;
          height: 200px;
        }
      }
      .vant_normal_11 {
        margin: 0px 0px 15px 0px;
        box-sizing: border-box;
        margin-bottom: 15px;
        .vant_flex_23 {
          margin: 0px 0px 8px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 8px;
          justify-content: flex-start;
          .vant_text_24 {
            width: 30%;
            font-size: 14px;
            box-sizing: border-box;
            color: #999;
            display: flex;
          }
          .vant_text_25 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            flex: 1;
            display: flex;
          }
        }
        .vant_flex_24 {
          margin: 0px 0px 8px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 8px;
          justify-content: flex-start;
          .vant_text_26 {
            width: 30%;
            font-size: 14px;
            box-sizing: border-box;
            color: #999;
            display: flex;
          }
          .vant_text_27 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            flex: 1;
            display: flex;
          }
        }
        .vant_flex_25 {
          margin: 0px 0px 8px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 8px;
          justify-content: flex-start;
          .vant_text_28 {
            width: 30%;
            font-size: 14px;
            box-sizing: border-box;
            color: #999;
            display: flex;
          }
          .vant_text_29 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            flex: 1;
            display: flex;
          }
        }
        .vant_flex_26 {
          margin: 0px 0px 8px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 8px;
          justify-content: flex-start;
          .vant_text_30 {
            width: 30%;
            font-size: 14px;
            box-sizing: border-box;
            color: #999;
            display: flex;
          }
          .vant_text_31 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            flex: 1;
            display: flex;
          }
        }
      }
      .vant_text_32 {
        margin: 0px 0px 10px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 14px;
        margin-bottom: 10px;
        font-weight: bold;
      }
      .vant_steps_1 {
        box-sizing: border-box;
      }
    }
    .vant_normal_2 {
      padding: 0 15px;
      margin: 0px 0px 10px 0px;
      box-sizing: border-box;
      margin-bottom: 10px;
      .vant_text_1 {
        margin: 0px 0px 10px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 14px;
        margin-bottom: 10px;
        font-weight: bold;
      }
      .vant_list_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        .vant_normal_3 {
          padding: 15px;
          background-color: #ffffff;
          margin: 0px 0px 10px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 10px;
          .vant_flex_2 {
            margin: 0px 0px 10px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: space-between;
            .vant_text_2 {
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
          .vant_flex_3 {
            margin: 0px 0px 8px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_1 {
              margin-right: 10px;
              width: 20px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 20px;
            }
            .vant_text_3 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              display: flex;
            }
          }
          .vant_flex_4 {
            margin: 0px 0px 8px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_2 {
              margin-right: 10px;
              width: 20px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 20px;
            }
            .vant_text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              display: flex;
            }
          }
          .vant_flex_5 {
            margin: 10px 0px 0px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            justify-content: space-between;
            margin-top: 10px;
            .vant_text_5 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              display: flex;
            }
            .vant_button_2 {
              box-sizing: border-box;
              position: relative;
            }
          }
        }
        .vant_normal_4 {
          padding: 15px;
          background-color: #ffffff;
          margin: 0px 0px 10px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 10px;
          .vant_flex_6 {
            margin: 0px 0px 10px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: space-between;
            .vant_text_6 {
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
          .vant_flex_7 {
            margin: 0px 0px 8px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_3 {
              margin-right: 10px;
              width: 20px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 20px;
            }
            .vant_text_7 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              display: flex;
            }
          }
          .vant_flex_8 {
            margin: 0px 0px 8px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_4 {
              margin-right: 10px;
              width: 20px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 20px;
            }
            .vant_text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              display: flex;
            }
          }
          .vant_flex_9 {
            margin: 10px 0px 0px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            justify-content: space-between;
            margin-top: 10px;
            .vant_text_9 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              display: flex;
            }
            .vant_button_3 {
              box-sizing: border-box;
              position: relative;
            }
          }
        }
        .vant_normal_5 {
          padding: 15px;
          background-color: #ffffff;
          margin: 0px 0px 10px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 10px;
          .vant_flex_10 {
            margin: 0px 0px 10px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: space-between;
            .vant_text_10 {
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
          .vant_flex_11 {
            margin: 0px 0px 8px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_5 {
              margin-right: 10px;
              width: 20px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 20px;
            }
            .vant_text_11 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              display: flex;
            }
          }
          .vant_flex_12 {
            margin: 0px 0px 8px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_6 {
              margin-right: 10px;
              width: 20px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 20px;
            }
            .vant_text_12 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              display: flex;
            }
          }
          .vant_flex_13 {
            margin: 10px 0px 0px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            justify-content: space-between;
            margin-top: 10px;
            .vant_text_13 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              display: flex;
            }
            .vant_button_4 {
              box-sizing: border-box;
              position: relative;
            }
          }
        }
        .vant_normal_6 {
          padding: 15px;
          background-color: #ffffff;
          margin: 0px 0px 10px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 10px;
          .vant_flex_14 {
            margin: 0px 0px 10px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: space-between;
            .vant_text_14 {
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
          .vant_flex_15 {
            margin: 0px 0px 8px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_7 {
              margin-right: 10px;
              width: 20px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 20px;
            }
            .vant_text_15 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              display: flex;
            }
          }
          .vant_flex_16 {
            margin: 0px 0px 8px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_8 {
              margin-right: 10px;
              width: 20px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 20px;
            }
            .vant_text_16 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              display: flex;
            }
          }
          .vant_flex_17 {
            margin: 10px 0px 0px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            justify-content: space-between;
            margin-top: 10px;
            .vant_text_17 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              display: flex;
            }
            .vant_button_5 {
              box-sizing: border-box;
              position: relative;
            }
          }
        }
        .vant_normal_7 {
          padding: 15px;
          background-color: #ffffff;
          margin: 0px 0px 10px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 10px;
          .vant_flex_18 {
            margin: 0px 0px 10px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: space-between;
            .vant_text_18 {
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
          .vant_flex_19 {
            margin: 0px 0px 8px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_9 {
              margin-right: 10px;
              width: 20px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 20px;
            }
            .vant_text_19 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              display: flex;
            }
          }
          .vant_flex_20 {
            margin: 0px 0px 8px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_10 {
              margin-right: 10px;
              width: 20px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 20px;
            }
            .vant_text_20 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              display: flex;
            }
          }
          .vant_flex_21 {
            margin: 10px 0px 0px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            justify-content: space-between;
            margin-top: 10px;
            .vant_text_21 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              display: flex;
            }
            .vant_button_6 {
              box-sizing: border-box;
              position: relative;
            }
          }
        }
      }
      .vant_flex_27 {
        padding: 15px;
        margin: 0px 0px 20px 0px;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: space-between;
        .vant_button_7 {
          margin-right: 10px;
          margin: 0px 10px 0px 0px;
          box-sizing: border-box;
          position: relative;
          flex: 1;
        }
        .vant_button_8 {
          box-sizing: border-box;
          position: relative;
          flex: 1;
        }
      }
    }
  }
}
</style>
