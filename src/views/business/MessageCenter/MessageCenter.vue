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
            text="企业消息"
          />
          <vant-flex-component
            id="vant_flex_2"
            ref="vant_flex_2"
            class="vant_flex_2"
          >
            <vant-button-component
              id="vant_button_1"
              class="vant_button_1"
              ref="vant_button_1"
              size="normal"
              type="default"
              buttonText=""
              icon="search"
            />
            <vant-button-component
              id="vant_button_2"
              class="vant_button_2"
              ref="vant_button_2"
              size="normal"
              type="default"
              buttonText=""
              icon="plus"
            />
          </vant-flex-component>
        </vant-flex-component>
        <vant-search-component
          id="vant_search_1"
          class="vant_search_1"
          shape="square"
          placeholder="搜索企业或消息内容"
          background="#fff"
          actionText="取消"
        />
      </vant-normal-component>
      <vant-notice-bar-component
        id="vant_notice_bar_1"
        class="vant_notice_bar_1"
        text="系统将于今晚22:00-23:00进行维护升级，请及时保存重要信息"
      />
      <vant-normal-component
        id="vant_normal_3"
        ref="vant_normal_3"
        class="vant_normal_3"
      >
        <vant-flex-component
          id="vant_flex_3"
          ref="vant_flex_3"
          class="vant_flex_3"
        >
          <vant-flex-component
            id="vant_flex_4"
            ref="vant_flex_4"
            class="vant_flex_4"
          >
            <vant-image-component
              id="vant_image_1"
              class="vant_image_1"
              ref="vant_image_1"
              src="8307991570808866.png"
            />
            <vant-text-component
              id="vant_text_2"
              class="vant_text_2"
              ref="vant_text_2"
              text="全部会话"
              rowAlign="center"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_5"
            ref="vant_flex_5"
            class="vant_flex_5"
          >
            <vant-image-component
              id="vant_image_2"
              class="vant_image_2"
              ref="vant_image_2"
              src="8307991545643042.png"
            />
            <vant-text-component
              id="vant_text_3"
              class="vant_text_3"
              ref="vant_text_3"
              text="未读消息"
              rowAlign="center"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_6"
            ref="vant_flex_6"
            class="vant_flex_6"
          >
            <vant-image-component
              id="vant_image_3"
              class="vant_image_3"
              ref="vant_image_3"
              src="8307990874554402.png"
            />
            <vant-text-component
              id="vant_text_4"
              class="vant_text_4"
              ref="vant_text_4"
              text="群组会话"
              rowAlign="center"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_7"
            ref="vant_flex_7"
            class="vant_flex_7"
          >
            <vant-image-component
              id="vant_image_4"
              class="vant_image_4"
              ref="vant_image_4"
              src="8307991570808866.png"
            />
            <vant-text-component
              id="vant_text_5"
              class="vant_text_5"
              ref="vant_text_5"
              text="系统消息"
              rowAlign="center"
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
          id="vant_text_6"
          class="vant_text_6"
          ref="vant_text_6"
          text="最近会话"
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
                  id="vant_flex_8"
                  ref="vant_flex_8"
                  class="vant_flex_8"
                >
                  <vant-image-component
                    id="vant_image_5"
                    class="vant_image_5"
                    ref="vant_image_5"
                    src="8290554823573539.png"
                  />
                  <vant-normal-component
                    id="vant_normal_5"
                    ref="vant_normal_5"
                    class="vant_normal_5"
                  >
                    <vant-flex-component
                      id="vant_flex_9"
                      ref="vant_flex_9"
                      class="vant_flex_9"
                    >
                      <vant-text-component
                        id="vant_text_7"
                        class="vant_text_7"
                        ref="vant_text_7"
                        text="广州科技有限公司"
                      />
                      <vant-text-component
                        id="vant_text_8"
                        class="vant_text_8"
                        ref="vant_text_8"
                        text="10:30"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_9"
                      class="vant_text_9"
                      ref="vant_text_9"
                      text="您好，关于上次讨论的合作方案，我们已经准备好了详细文档"
                    />
                  </vant-normal-component>
                  <vant-flex-component
                    id="vant_flex_10"
                    ref="vant_flex_10"
                    class="vant_flex_10"
                  >
                    <vant-text-component
                      id="vant_text_10"
                      class="vant_text_10"
                      ref="vant_text_10"
                      text="3"
                      rowAlign="center"
                    />
                  </vant-flex-component>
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
                    src="8290554823573539.png"
                  />
                  <vant-normal-component
                    id="vant_normal_6"
                    ref="vant_normal_6"
                    class="vant_normal_6"
                  >
                    <vant-flex-component
                      id="vant_flex_12"
                      ref="vant_flex_12"
                      class="vant_flex_12"
                    >
                      <vant-text-component
                        id="vant_text_11"
                        class="vant_text_11"
                        ref="vant_text_11"
                        text="上海贸易集团"
                      />
                      <vant-text-component
                        id="vant_text_12"
                        class="vant_text_12"
                        ref="vant_text_12"
                        text="昨天"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_13"
                      class="vant_text_13"
                      ref="vant_text_13"
                      text="[图片]"
                    />
                  </vant-normal-component>
                  <vant-flex-component
                    id="vant_flex_13"
                    ref="vant_flex_13"
                    class="vant_flex_13"
                  >
                    <vant-text-component
                      id="vant_text_14"
                      class="vant_text_14"
                      ref="vant_text_14"
                      text="1"
                      rowAlign="center"
                    />
                  </vant-flex-component>
                </vant-flex-component>
                <vant-flex-component
                  id="vant_flex_14"
                  ref="vant_flex_14"
                  class="vant_flex_14"
                >
                  <vant-image-component
                    id="vant_image_7"
                    class="vant_image_7"
                    ref="vant_image_7"
                    src="8290554823573539.png"
                  />
                  <vant-normal-component
                    id="vant_normal_7"
                    ref="vant_normal_7"
                    class="vant_normal_7"
                  >
                    <vant-flex-component
                      id="vant_flex_15"
                      ref="vant_flex_15"
                      class="vant_flex_15"
                    >
                      <vant-text-component
                        id="vant_text_15"
                        class="vant_text_15"
                        ref="vant_text_15"
                        text="北京科技创新中心"
                      />
                      <vant-text-component
                        id="vant_text_16"
                        class="vant_text_16"
                        ref="vant_text_16"
                        text="昨天"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_17"
                      class="vant_text_17"
                      ref="vant_text_17"
                      text="好的，我们会尽快安排发货，请注意查收"
                    />
                  </vant-normal-component>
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
                    src="8290554823573539.png"
                  />
                  <vant-normal-component
                    id="vant_normal_8"
                    ref="vant_normal_8"
                    class="vant_normal_8"
                  >
                    <vant-flex-component
                      id="vant_flex_17"
                      ref="vant_flex_17"
                      class="vant_flex_17"
                    >
                      <vant-text-component
                        id="vant_text_18"
                        class="vant_text_18"
                        ref="vant_text_18"
                        text="供应链协作群(10)"
                      />
                      <vant-text-component
                        id="vant_text_19"
                        class="vant_text_19"
                        ref="vant_text_19"
                        text="周一"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_20"
                      class="vant_text_20"
                      ref="vant_text_20"
                      text="李经理: 各位，本周的供应计划已经上传到共享文档"
                    />
                  </vant-normal-component>
                </vant-flex-component>
                <vant-flex-component
                  id="vant_flex_18"
                  ref="vant_flex_18"
                  class="vant_flex_18"
                >
                  <vant-image-component
                    id="vant_image_9"
                    class="vant_image_9"
                    ref="vant_image_9"
                    src="8290554823573539.png"
                  />
                  <vant-normal-component
                    id="vant_normal_9"
                    ref="vant_normal_9"
                    class="vant_normal_9"
                  >
                    <vant-flex-component
                      id="vant_flex_19"
                      ref="vant_flex_19"
                      class="vant_flex_19"
                    >
                      <vant-text-component
                        id="vant_text_21"
                        class="vant_text_21"
                        ref="vant_text_21"
                        text="系统通知"
                      />
                      <vant-text-component
                        id="vant_text_22"
                        class="vant_text_22"
                        ref="vant_text_22"
                        text="周日"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_23"
                      class="vant_text_23"
                      ref="vant_text_23"
                      text="您有一条新的订单待确认，请及时处理"
                    />
                  </vant-normal-component>
                  <vant-flex-component
                    id="vant_flex_20"
                    ref="vant_flex_20"
                    class="vant_flex_20"
                  >
                    <vant-text-component
                      id="vant_text_24"
                      class="vant_text_24"
                      ref="vant_text_24"
                      text="5"
                      rowAlign="center"
                    />
                  </vant-flex-component>
                </vant-flex-component>
              </van-cell>
            </van-list>
          </van-pull-refresh>
        </div>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_10"
        ref="vant_normal_10"
        class="vant_normal_10"
      >
        <vant-navbar-component
          id="vant_navbar_1"
          class="vant_navbar_1"
          title="广州科技有限公司"
          leftText=""
          rightText=""
          :border="true"
        />
        <vant-normal-component
          id="vant_normal_11"
          ref="vant_normal_11"
          class="vant_normal_11"
        >
          <vant-flex-component
            id="vant_flex_21"
            ref="vant_flex_21"
            class="vant_flex_21"
          >
            <vant-image-component
              id="vant_image_10"
              class="vant_image_10"
              ref="vant_image_10"
              src="8290554823573539.png"
            />
            <vant-normal-component
              id="vant_normal_12"
              ref="vant_normal_12"
              class="vant_normal_12"
            >
              <vant-text-component
                id="vant_text_25"
                class="vant_text_25"
                ref="vant_text_25"
                text="您好，关于上次讨论的合作方案，我们已经准备好了详细文档，请查收"
                :isMultLine="true"
                :lineClamp="2"
              />
            </vant-normal-component>
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_22"
            ref="vant_flex_22"
            class="vant_flex_22"
          >
            <vant-normal-component
              id="vant_normal_13"
              ref="vant_normal_13"
              class="vant_normal_13"
            >
              <vant-text-component
                id="vant_text_26"
                class="vant_text_26"
                ref="vant_text_26"
                text="好的，我马上查看"
              />
            </vant-normal-component>
            <vant-image-component
              id="vant_image_11"
              class="vant_image_11"
              ref="vant_image_11"
              src="8290554823573539.png"
            />
          </vant-flex-component>
        </vant-normal-component>
        <vant-normal-component
          id="vant_normal_14"
          ref="vant_normal_14"
          class="vant_normal_14"
        >
          <vant-flex-component
            id="vant_flex_23"
            ref="vant_flex_23"
            class="vant_flex_23"
          >
            <vant-button-component
              id="vant_button_3"
              class="vant_button_3"
              ref="vant_button_3"
              size="normal"
              type="default"
              buttonText=""
              icon="photo-o"
            />
            <vant-button-component
              id="vant_button_4"
              class="vant_button_4"
              ref="vant_button_4"
              size="normal"
              type="default"
              buttonText=""
              icon="smile-o"
            />
            <vant-button-component
              id="vant_button_5"
              class="vant_button_5"
              ref="vant_button_5"
              size="normal"
              type="default"
              buttonText=""
              icon="records"
            />
          </vant-flex-component>
          <vant-field-component
            id="vant_field_1"
            class="vant_field_1"
            ref="vant_field_1"
            label=""
            labelWidth="90px"
            placeholder="请输入消息"
            :clearable="false"
            v-model="modelOption.vant_field_1"
          />
          <vant-flex-component
            id="vant_flex_24"
            ref="vant_flex_24"
            class="vant_flex_24"
          >
            <vant-button-component
              id="vant_button_6"
              class="vant_button_6"
              ref="vant_button_6"
              size="normal"
              buttonText="发送"
            />
          </vant-flex-component>
        </vant-normal-component>
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./MessageCenter";
import mixinConfig from "./MessageCenterConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "MessageCenter",
  components: {},
  data() {
    return {
      modelOption: {
        vant_field_1: "",
      },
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
      padding: 15px;
      background-color: #ffffff;
      box-sizing: border-box;
      height: 130px;
      .vant_flex_1 {
        margin: 0px 0px 15px 0px;
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 15px;
        justify-content: space-between;
        .vant_text_1 {
          font-size: 18px;
          box-sizing: border-box;
          color: #333333;
          font-weight: bold;
          display: flex;
        }
        .vant_flex_2 {
          box-sizing: border-box;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .vant_button_1 {
            border: none;
            margin-right: 10px;
            padding: 0 5px;
            margin: 0px 10px 0px 0px;
            background: transparent;
            box-sizing: border-box;
            position: relative;
          }
          .vant_button_2 {
            border: none;
            padding: 0 5px;
            box-sizing: border-box;
            position: relative;
            background: transparent;
          }
        }
      }
      .vant_search_1 {
        width: 100%;
        padding: 0;
        box-sizing: border-box;
      }
    }
    .vant_notice_bar_1 {
      margin: 0px 0px 12px 0px;
      box-sizing: border-box;
    }
    .vant_normal_3 {
      width: 100%;
      padding: 0 15px;
      margin: 0px 0px 10px 0px;
      box-sizing: border-box;
      margin-bottom: 10px;
      .vant_flex_3 {
        padding: 12px 15px;
        background-color: #ffffff;
        border-radius: 8px;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        justify-content: space-between;
        .vant_flex_4 {
          align-items: center;
          flex-wrap: nowrap;
          flex-direction: column;
          display: flex;
          width: 25%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_1 {
            width: 40px;
            margin: 0px 0px 5px 0px;
            box-sizing: border-box;
            margin-bottom: 5px;
            height: 40px;
          }
          .vant_text_2 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
        .vant_flex_5 {
          align-items: center;
          flex-wrap: nowrap;
          flex-direction: column;
          display: flex;
          width: 25%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_2 {
            width: 40px;
            margin: 0px 0px 5px 0px;
            box-sizing: border-box;
            margin-bottom: 5px;
            height: 40px;
          }
          .vant_text_3 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
        .vant_flex_6 {
          align-items: center;
          flex-wrap: nowrap;
          flex-direction: column;
          display: flex;
          width: 25%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_3 {
            width: 40px;
            margin: 0px 0px 5px 0px;
            box-sizing: border-box;
            margin-bottom: 5px;
            height: 40px;
          }
          .vant_text_4 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
        .vant_flex_7 {
          align-items: center;
          flex-wrap: nowrap;
          flex-direction: column;
          display: flex;
          width: 25%;
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_4 {
            width: 40px;
            margin: 0px 0px 5px 0px;
            box-sizing: border-box;
            margin-bottom: 5px;
            height: 40px;
          }
          .vant_text_5 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
      }
    }
    .vant_normal_4 {
      width: 100%;
      padding: 0 15px;
      box-sizing: border-box;
      .vant_text_6 {
        margin: 0px 0px 10px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 10px;
        font-weight: bold;
      }
      .vant_list_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        .vant_flex_8 {
          padding: 15px;
          background-color: #ffffff;
          margin: 0px 0px 10px 0px;
          border-radius: 8px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          position: relative;
          justify-content: flex-start;
          .vant_image_5 {
            margin-right: 12px;
            margin: 0px 12px 0px 0px;
            border-radius: 4px;
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
          .vant_normal_5 {
            overflow-x: hidden;
            box-sizing: border-box;
            overflow-y: hidden;
            overflow: hidden;
            flex: 1;
            .vant_flex_9 {
              margin: 0px 0px 5px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 5px;
              justify-content: space-between;
              .vant_text_7 {
                color: #333333;
                display: flex;
                box-sizing: border-box;
                font-size: 14px;
                font-weight: bold;
                max-width: 70%;
              }
              .vant_text_8 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
            }
            .vant_text_9 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
              display: flex;
            }
          }
          .vant_flex_10 {
            background-color: #ff4d4f;
            color: #fff;
            align-items: center;
            display: flex;
            box-sizing: border-box;
            right: 10px;
            justify-content: center;
            top: 10px;
            border-radius: 50%;
            flex-wrap: nowrap;
            width: 18px;
            position: absolute;
            height: 18px;
            .vant_text_10 {
              font-size: 12px;
              box-sizing: border-box;
              color: #fff;
              display: flex;
            }
          }
        }
        .vant_flex_11 {
          padding: 15px;
          background-color: #ffffff;
          margin: 0px 0px 10px 0px;
          border-radius: 8px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          position: relative;
          justify-content: flex-start;
          .vant_image_6 {
            margin-right: 12px;
            margin: 0px 12px 0px 0px;
            border-radius: 4px;
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
          .vant_normal_6 {
            overflow-x: hidden;
            box-sizing: border-box;
            overflow-y: hidden;
            overflow: hidden;
            flex: 1;
            .vant_flex_12 {
              margin: 0px 0px 5px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 5px;
              justify-content: space-between;
              .vant_text_11 {
                color: #333333;
                display: flex;
                box-sizing: border-box;
                font-size: 14px;
                font-weight: bold;
                max-width: 70%;
              }
              .vant_text_12 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
            }
            .vant_text_13 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
              display: flex;
            }
          }
          .vant_flex_13 {
            background-color: #ff4d4f;
            color: #fff;
            align-items: center;
            display: flex;
            box-sizing: border-box;
            right: 10px;
            justify-content: center;
            top: 10px;
            border-radius: 50%;
            flex-wrap: nowrap;
            width: 18px;
            position: absolute;
            height: 18px;
            .vant_text_14 {
              font-size: 12px;
              box-sizing: border-box;
              color: #fff;
              display: flex;
            }
          }
        }
        .vant_flex_14 {
          padding: 15px;
          background-color: #ffffff;
          margin: 0px 0px 10px 0px;
          border-radius: 8px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .vant_image_7 {
            margin-right: 12px;
            margin: 0px 12px 0px 0px;
            border-radius: 4px;
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
          .vant_normal_7 {
            overflow-x: hidden;
            box-sizing: border-box;
            overflow-y: hidden;
            overflow: hidden;
            flex: 1;
            .vant_flex_15 {
              margin: 0px 0px 5px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 5px;
              justify-content: space-between;
              .vant_text_15 {
                color: #333333;
                display: flex;
                box-sizing: border-box;
                font-size: 14px;
                font-weight: bold;
                max-width: 70%;
              }
              .vant_text_16 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
            }
            .vant_text_17 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
              display: flex;
            }
          }
        }
        .vant_flex_16 {
          padding: 15px;
          background-color: #ffffff;
          margin: 0px 0px 10px 0px;
          border-radius: 8px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .vant_image_8 {
            margin-right: 12px;
            margin: 0px 12px 0px 0px;
            border-radius: 4px;
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
          .vant_normal_8 {
            overflow-x: hidden;
            box-sizing: border-box;
            overflow-y: hidden;
            overflow: hidden;
            flex: 1;
            .vant_flex_17 {
              margin: 0px 0px 5px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 5px;
              justify-content: space-between;
              .vant_text_18 {
                color: #333333;
                display: flex;
                box-sizing: border-box;
                font-size: 14px;
                font-weight: bold;
                max-width: 70%;
              }
              .vant_text_19 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
            }
            .vant_text_20 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
              display: flex;
            }
          }
        }
        .vant_flex_18 {
          padding: 15px;
          background-color: #ffffff;
          margin: 0px 0px 10px 0px;
          border-radius: 8px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          position: relative;
          justify-content: flex-start;
          .vant_image_9 {
            margin-right: 12px;
            margin: 0px 12px 0px 0px;
            border-radius: 4px;
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
          .vant_normal_9 {
            overflow-x: hidden;
            box-sizing: border-box;
            overflow-y: hidden;
            overflow: hidden;
            flex: 1;
            .vant_flex_19 {
              margin: 0px 0px 5px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 5px;
              justify-content: space-between;
              .vant_text_21 {
                color: #333333;
                display: flex;
                box-sizing: border-box;
                font-size: 14px;
                font-weight: bold;
                max-width: 70%;
              }
              .vant_text_22 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
            }
            .vant_text_23 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
              display: flex;
            }
          }
          .vant_flex_20 {
            background-color: #ff4d4f;
            color: #fff;
            align-items: center;
            display: flex;
            box-sizing: border-box;
            right: 10px;
            justify-content: center;
            top: 10px;
            border-radius: 50%;
            flex-wrap: nowrap;
            width: 18px;
            position: absolute;
            height: 18px;
            .vant_text_24 {
              font-size: 12px;
              box-sizing: border-box;
              color: #fff;
              display: flex;
            }
          }
        }
      }
    }
    .vant_normal_10 {
      background-color: #f7f8fa;
      display: none;
      width: 100%;
      box-sizing: border-box;
      position: relative;
      height: 100%;
      .vant_navbar_1 {
        box-sizing: border-box;
        height: 46px;
      }
      .vant_normal_11 {
        padding: 15px;
        box-sizing: border-box;
        overflow-y: auto;
        height: calc(100% - 150px);
        .vant_flex_21 {
          margin: 0px 0px 15px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 15px;
          justify-content: flex-start;
          .vant_image_10 {
            margin-right: 10px;
            margin: 0px 10px 0px 0px;
            border-radius: 4px;
            width: 40px;
            box-sizing: border-box;
            height: 40px;
          }
          .vant_normal_12 {
            padding: 10px;
            background-color: #ffffff;
            box-sizing: border-box;
            border-radius: 8px;
            max-width: 70%;
            .vant_text_25 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333;
              display: flex;
            }
          }
        }
        .vant_flex_22 {
          margin: 0px 0px 15px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 15px;
          justify-content: flex-end;
          .vant_normal_13 {
            padding: 10px;
            background-color: #07c160;
            box-sizing: border-box;
            border-radius: 8px;
            max-width: 70%;
            .vant_text_26 {
              font-size: 14px;
              box-sizing: border-box;
              color: #fff;
              display: flex;
            }
          }
          .vant_image_11 {
            margin: 0px 0px 0px 10px;
            border-radius: 4px;
            width: 40px;
            box-sizing: border-box;
            height: 40px;
            margin-left: 10px;
          }
        }
      }
      .vant_normal_14 {
        width: 100%;
        padding: 10px 15px;
        background-color: #ffffff;
        box-sizing: border-box;
        .vant_flex_23 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .vant_button_3 {
            border: none;
            padding: 0 5px;
            box-sizing: border-box;
            position: relative;
            background: transparent;
          }
          .vant_button_4 {
            border: none;
            padding: 0 5px;
            box-sizing: border-box;
            position: relative;
            background: transparent;
          }
          .vant_button_5 {
            border: none;
            padding: 0 5px;
            box-sizing: border-box;
            position: relative;
            background: transparent;
          }
        }
        .vant_field_1 {
          box-sizing: border-box;
        }
        .vant_flex_24 {
          margin: 10px 0px 0px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          justify-content: flex-end;
          margin-top: 10px;
          .vant_button_6 {
            width: 80px;
            box-sizing: border-box;
            position: relative;
          }
        }
      }
    }
  }
}
</style>
