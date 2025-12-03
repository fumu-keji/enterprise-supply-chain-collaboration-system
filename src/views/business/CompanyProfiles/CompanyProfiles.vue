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
        <vant-text-component
          id="vant_text_1"
          class="vant_text_1"
          ref="vant_text_1"
          text="企业管理"
        />
        <vant-flex-component
          id="vant_flex_1"
          ref="vant_flex_1"
          class="vant_flex_1"
        >
          <vant-search-component
            id="vant_search_1"
            class="vant_search_1"
            shape="square"
            placeholder="搜索企业名称"
            background="#fff"
            actionText="取消"
          />
          <vant-button-component
            id="vant_button_1"
            class="vant_button_1"
            ref="vant_button_1"
            size="normal"
            type="default"
            buttonText="筛选"
            icon="filter-o"
          />
        </vant-flex-component>
      </vant-normal-component>
      <!-- 选项卡 -->
      <van-tabs
        id="vant_tabs_1"
        class="vant_tabs_1 vant_tabs_render-box"
        v-model:active="vantTabs1ActiveName"
        :lazy-render="false"
        color="#1989fa"
      >
        <van-tab title="上游企业" name="Iehpxc" label="上游企业">
          <vant-normal-component
            id="vant_normal_3"
            ref="vant_normal_3"
            class="vant_normal_3"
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
                      id="vant_normal_4"
                      ref="vant_normal_4"
                      class="vant_normal_4"
                    >
                      <vant-flex-component
                        id="vant_flex_2"
                        ref="vant_flex_2"
                        class="vant_flex_2"
                      >
                        <vant-image-component
                          id="vant_image_1"
                          class="vant_image_1"
                          ref="vant_image_1"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_5"
                          ref="vant_normal_5"
                          class="vant_normal_5"
                        >
                          <vant-text-component
                            id="vant_text_2"
                            class="vant_text_2"
                            ref="vant_text_2"
                            text="华为技术有限公司"
                          />
                          <vant-flex-component
                            id="vant_flex_3"
                            ref="vant_flex_3"
                            class="vant_flex_3"
                          >
                            <vant-tag-component
                              id="vant_tag_1"
                              class="vant_tag_1"
                              ref="vant_tag_1"
                              tagName="电子科技"
                            />
                            <vant-tag-component
                              id="vant_tag_2"
                              class="vant_tag_2"
                              ref="vant_tag_2"
                              type="success"
                              tagName="活跃合作"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_2"
                          class="vant_button_2"
                          ref="vant_button_2"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_1"
                        class="vant_divider_1"
                        contentPosition="center"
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
                            id="vant_image_2"
                            class="vant_image_2"
                            ref="vant_image_2"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_3"
                            class="vant_text_3"
                            ref="vant_text_3"
                            text="合作时长: 3年"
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
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_4"
                            class="vant_text_4"
                            ref="vant_text_4"
                            text="订单数: 128"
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
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_5"
                            class="vant_text_5"
                            ref="vant_text_5"
                            text="评分: 4.8"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_6"
                      ref="vant_normal_6"
                      class="vant_normal_6"
                    >
                      <vant-flex-component
                        id="vant_flex_8"
                        ref="vant_flex_8"
                        class="vant_flex_8"
                      >
                        <vant-image-component
                          id="vant_image_5"
                          class="vant_image_5"
                          ref="vant_image_5"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_7"
                          ref="vant_normal_7"
                          class="vant_normal_7"
                        >
                          <vant-text-component
                            id="vant_text_6"
                            class="vant_text_6"
                            ref="vant_text_6"
                            text="腾讯科技有限公司"
                          />
                          <vant-flex-component
                            id="vant_flex_9"
                            ref="vant_flex_9"
                            class="vant_flex_9"
                          >
                            <vant-tag-component
                              id="vant_tag_3"
                              class="vant_tag_3"
                              ref="vant_tag_3"
                              tagName="互联网"
                            />
                            <vant-tag-component
                              id="vant_tag_4"
                              class="vant_tag_4"
                              ref="vant_tag_4"
                              type="success"
                              tagName="活跃合作"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_3"
                          class="vant_button_3"
                          ref="vant_button_3"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_2"
                        class="vant_divider_2"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_10"
                        ref="vant_flex_10"
                        class="vant_flex_10"
                      >
                        <vant-flex-component
                          id="vant_flex_11"
                          ref="vant_flex_11"
                          class="vant_flex_11"
                        >
                          <vant-image-component
                            id="vant_image_6"
                            class="vant_image_6"
                            ref="vant_image_6"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_7"
                            class="vant_text_7"
                            ref="vant_text_7"
                            text="合作时长: 2年"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_12"
                          ref="vant_flex_12"
                          class="vant_flex_12"
                        >
                          <vant-image-component
                            id="vant_image_7"
                            class="vant_image_7"
                            ref="vant_image_7"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_8"
                            class="vant_text_8"
                            ref="vant_text_8"
                            text="订单数: 86"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_13"
                          ref="vant_flex_13"
                          class="vant_flex_13"
                        >
                          <vant-image-component
                            id="vant_image_8"
                            class="vant_image_8"
                            ref="vant_image_8"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_9"
                            class="vant_text_9"
                            ref="vant_text_9"
                            text="评分: 4.6"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_8"
                      ref="vant_normal_8"
                      class="vant_normal_8"
                    >
                      <vant-flex-component
                        id="vant_flex_14"
                        ref="vant_flex_14"
                        class="vant_flex_14"
                      >
                        <vant-image-component
                          id="vant_image_9"
                          class="vant_image_9"
                          ref="vant_image_9"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_9"
                          ref="vant_normal_9"
                          class="vant_normal_9"
                        >
                          <vant-text-component
                            id="vant_text_10"
                            class="vant_text_10"
                            ref="vant_text_10"
                            text="阿里巴巴集团"
                          />
                          <vant-flex-component
                            id="vant_flex_15"
                            ref="vant_flex_15"
                            class="vant_flex_15"
                          >
                            <vant-tag-component
                              id="vant_tag_5"
                              class="vant_tag_5"
                              ref="vant_tag_5"
                              tagName="电子商务"
                            />
                            <vant-tag-component
                              id="vant_tag_6"
                              class="vant_tag_6"
                              ref="vant_tag_6"
                              type="warning"
                              tagName="暂停合作"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_4"
                          class="vant_button_4"
                          ref="vant_button_4"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_3"
                        class="vant_divider_3"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_16"
                        ref="vant_flex_16"
                        class="vant_flex_16"
                      >
                        <vant-flex-component
                          id="vant_flex_17"
                          ref="vant_flex_17"
                          class="vant_flex_17"
                        >
                          <vant-image-component
                            id="vant_image_10"
                            class="vant_image_10"
                            ref="vant_image_10"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_11"
                            class="vant_text_11"
                            ref="vant_text_11"
                            text="合作时长: 4年"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_18"
                          ref="vant_flex_18"
                          class="vant_flex_18"
                        >
                          <vant-image-component
                            id="vant_image_11"
                            class="vant_image_11"
                            ref="vant_image_11"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_12"
                            class="vant_text_12"
                            ref="vant_text_12"
                            text="订单数: 215"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_19"
                          ref="vant_flex_19"
                          class="vant_flex_19"
                        >
                          <vant-image-component
                            id="vant_image_12"
                            class="vant_image_12"
                            ref="vant_image_12"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_13"
                            class="vant_text_13"
                            ref="vant_text_13"
                            text="评分: 4.2"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_10"
                      ref="vant_normal_10"
                      class="vant_normal_10"
                    >
                      <vant-flex-component
                        id="vant_flex_20"
                        ref="vant_flex_20"
                        class="vant_flex_20"
                      >
                        <vant-image-component
                          id="vant_image_13"
                          class="vant_image_13"
                          ref="vant_image_13"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_11"
                          ref="vant_normal_11"
                          class="vant_normal_11"
                        >
                          <vant-text-component
                            id="vant_text_14"
                            class="vant_text_14"
                            ref="vant_text_14"
                            text="小米科技有限公司"
                          />
                          <vant-flex-component
                            id="vant_flex_21"
                            ref="vant_flex_21"
                            class="vant_flex_21"
                          >
                            <vant-tag-component
                              id="vant_tag_7"
                              class="vant_tag_7"
                              ref="vant_tag_7"
                              tagName="电子科技"
                            />
                            <vant-tag-component
                              id="vant_tag_8"
                              class="vant_tag_8"
                              ref="vant_tag_8"
                              type="success"
                              tagName="活跃合作"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_5"
                          class="vant_button_5"
                          ref="vant_button_5"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_4"
                        class="vant_divider_4"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_22"
                        ref="vant_flex_22"
                        class="vant_flex_22"
                      >
                        <vant-flex-component
                          id="vant_flex_23"
                          ref="vant_flex_23"
                          class="vant_flex_23"
                        >
                          <vant-image-component
                            id="vant_image_14"
                            class="vant_image_14"
                            ref="vant_image_14"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_15"
                            class="vant_text_15"
                            ref="vant_text_15"
                            text="合作时长: 1年"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_24"
                          ref="vant_flex_24"
                          class="vant_flex_24"
                        >
                          <vant-image-component
                            id="vant_image_15"
                            class="vant_image_15"
                            ref="vant_image_15"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_16"
                            class="vant_text_16"
                            ref="vant_text_16"
                            text="订单数: 42"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_25"
                          ref="vant_flex_25"
                          class="vant_flex_25"
                        >
                          <vant-image-component
                            id="vant_image_16"
                            class="vant_image_16"
                            ref="vant_image_16"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_17"
                            class="vant_text_17"
                            ref="vant_text_17"
                            text="评分: 4.5"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_12"
                      ref="vant_normal_12"
                      class="vant_normal_12"
                    >
                      <vant-flex-component
                        id="vant_flex_26"
                        ref="vant_flex_26"
                        class="vant_flex_26"
                      >
                        <vant-image-component
                          id="vant_image_17"
                          class="vant_image_17"
                          ref="vant_image_17"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_13"
                          ref="vant_normal_13"
                          class="vant_normal_13"
                        >
                          <vant-text-component
                            id="vant_text_18"
                            class="vant_text_18"
                            ref="vant_text_18"
                            text="百度在线网络技术有限公司"
                          />
                          <vant-flex-component
                            id="vant_flex_27"
                            ref="vant_flex_27"
                            class="vant_flex_27"
                          >
                            <vant-tag-component
                              id="vant_tag_9"
                              class="vant_tag_9"
                              ref="vant_tag_9"
                              tagName="互联网"
                            />
                            <vant-tag-component
                              id="vant_tag_10"
                              class="vant_tag_10"
                              ref="vant_tag_10"
                              type="danger"
                              tagName="终止合作"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_6"
                          class="vant_button_6"
                          ref="vant_button_6"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_5"
                        class="vant_divider_5"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_28"
                        ref="vant_flex_28"
                        class="vant_flex_28"
                      >
                        <vant-flex-component
                          id="vant_flex_29"
                          ref="vant_flex_29"
                          class="vant_flex_29"
                        >
                          <vant-image-component
                            id="vant_image_18"
                            class="vant_image_18"
                            ref="vant_image_18"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_19"
                            class="vant_text_19"
                            ref="vant_text_19"
                            text="合作时长: 2年"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_30"
                          ref="vant_flex_30"
                          class="vant_flex_30"
                        >
                          <vant-image-component
                            id="vant_image_19"
                            class="vant_image_19"
                            ref="vant_image_19"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_20"
                            class="vant_text_20"
                            ref="vant_text_20"
                            text="订单数: 56"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_31"
                          ref="vant_flex_31"
                          class="vant_flex_31"
                        >
                          <vant-image-component
                            id="vant_image_20"
                            class="vant_image_20"
                            ref="vant_image_20"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_21"
                            class="vant_text_21"
                            ref="vant_text_21"
                            text="评分: 3.8"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                  </van-cell>
                </van-list>
              </van-pull-refresh>
            </div>
          </vant-normal-component>
        </van-tab>
        <van-tab title="下游企业" name="Echqnk" label="下游企业">
          <vant-normal-component
            id="vant_normal_14"
            ref="vant_normal_14"
            class="vant_normal_14"
          >
            <div id="vant_list_2" class="vant_list_2 list-render-box">
              <van-pull-refresh
                v-model="vantList2Refreshing"
                @refresh="vantList2OnRefresh"
              >
                <van-list
                  v-model:loading="vantList2Loading"
                  :finished="vantList2Finished"
                  :immediate-check="false"
                  :offset="0"
                  finished-text="没有更多了"
                  @load="vantList2OnLoad"
                >
                  <van-cell>
                    <vant-normal-component
                      id="vant_normal_15"
                      ref="vant_normal_15"
                      class="vant_normal_15"
                    >
                      <vant-flex-component
                        id="vant_flex_32"
                        ref="vant_flex_32"
                        class="vant_flex_32"
                      >
                        <vant-image-component
                          id="vant_image_21"
                          class="vant_image_21"
                          ref="vant_image_21"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_16"
                          ref="vant_normal_16"
                          class="vant_normal_16"
                        >
                          <vant-text-component
                            id="vant_text_22"
                            class="vant_text_22"
                            ref="vant_text_22"
                            text="京东商城"
                          />
                          <vant-flex-component
                            id="vant_flex_33"
                            ref="vant_flex_33"
                            class="vant_flex_33"
                          >
                            <vant-tag-component
                              id="vant_tag_11"
                              class="vant_tag_11"
                              ref="vant_tag_11"
                              tagName="电子商务"
                            />
                            <vant-tag-component
                              id="vant_tag_12"
                              class="vant_tag_12"
                              ref="vant_tag_12"
                              type="success"
                              tagName="活跃合作"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_7"
                          class="vant_button_7"
                          ref="vant_button_7"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_6"
                        class="vant_divider_6"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_34"
                        ref="vant_flex_34"
                        class="vant_flex_34"
                      >
                        <vant-flex-component
                          id="vant_flex_35"
                          ref="vant_flex_35"
                          class="vant_flex_35"
                        >
                          <vant-image-component
                            id="vant_image_22"
                            class="vant_image_22"
                            ref="vant_image_22"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_23"
                            class="vant_text_23"
                            ref="vant_text_23"
                            text="合作时长: 5年"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_36"
                          ref="vant_flex_36"
                          class="vant_flex_36"
                        >
                          <vant-image-component
                            id="vant_image_23"
                            class="vant_image_23"
                            ref="vant_image_23"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_24"
                            class="vant_text_24"
                            ref="vant_text_24"
                            text="订单数: 320"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_37"
                          ref="vant_flex_37"
                          class="vant_flex_37"
                        >
                          <vant-image-component
                            id="vant_image_24"
                            class="vant_image_24"
                            ref="vant_image_24"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_25"
                            class="vant_text_25"
                            ref="vant_text_25"
                            text="评分: 4.9"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_17"
                      ref="vant_normal_17"
                      class="vant_normal_17"
                    >
                      <vant-flex-component
                        id="vant_flex_38"
                        ref="vant_flex_38"
                        class="vant_flex_38"
                      >
                        <vant-image-component
                          id="vant_image_25"
                          class="vant_image_25"
                          ref="vant_image_25"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_18"
                          ref="vant_normal_18"
                          class="vant_normal_18"
                        >
                          <vant-text-component
                            id="vant_text_26"
                            class="vant_text_26"
                            ref="vant_text_26"
                            text="苏宁易购"
                          />
                          <vant-flex-component
                            id="vant_flex_39"
                            ref="vant_flex_39"
                            class="vant_flex_39"
                          >
                            <vant-tag-component
                              id="vant_tag_13"
                              class="vant_tag_13"
                              ref="vant_tag_13"
                              tagName="零售"
                            />
                            <vant-tag-component
                              id="vant_tag_14"
                              class="vant_tag_14"
                              ref="vant_tag_14"
                              type="warning"
                              tagName="暂停合作"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_8"
                          class="vant_button_8"
                          ref="vant_button_8"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_7"
                        class="vant_divider_7"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_40"
                        ref="vant_flex_40"
                        class="vant_flex_40"
                      >
                        <vant-flex-component
                          id="vant_flex_41"
                          ref="vant_flex_41"
                          class="vant_flex_41"
                        >
                          <vant-image-component
                            id="vant_image_26"
                            class="vant_image_26"
                            ref="vant_image_26"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_27"
                            class="vant_text_27"
                            ref="vant_text_27"
                            text="合作时长: 3年"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_42"
                          ref="vant_flex_42"
                          class="vant_flex_42"
                        >
                          <vant-image-component
                            id="vant_image_27"
                            class="vant_image_27"
                            ref="vant_image_27"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_28"
                            class="vant_text_28"
                            ref="vant_text_28"
                            text="订单数: 156"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_43"
                          ref="vant_flex_43"
                          class="vant_flex_43"
                        >
                          <vant-image-component
                            id="vant_image_28"
                            class="vant_image_28"
                            ref="vant_image_28"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_29"
                            class="vant_text_29"
                            ref="vant_text_29"
                            text="评分: 4.1"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_19"
                      ref="vant_normal_19"
                      class="vant_normal_19"
                    >
                      <vant-flex-component
                        id="vant_flex_44"
                        ref="vant_flex_44"
                        class="vant_flex_44"
                      >
                        <vant-image-component
                          id="vant_image_29"
                          class="vant_image_29"
                          ref="vant_image_29"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_20"
                          ref="vant_normal_20"
                          class="vant_normal_20"
                        >
                          <vant-text-component
                            id="vant_text_30"
                            class="vant_text_30"
                            ref="vant_text_30"
                            text="国美电器"
                          />
                          <vant-flex-component
                            id="vant_flex_45"
                            ref="vant_flex_45"
                            class="vant_flex_45"
                          >
                            <vant-tag-component
                              id="vant_tag_15"
                              class="vant_tag_15"
                              ref="vant_tag_15"
                              tagName="零售"
                            />
                            <vant-tag-component
                              id="vant_tag_16"
                              class="vant_tag_16"
                              ref="vant_tag_16"
                              type="success"
                              tagName="活跃合作"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_9"
                          class="vant_button_9"
                          ref="vant_button_9"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_8"
                        class="vant_divider_8"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_46"
                        ref="vant_flex_46"
                        class="vant_flex_46"
                      >
                        <vant-flex-component
                          id="vant_flex_47"
                          ref="vant_flex_47"
                          class="vant_flex_47"
                        >
                          <vant-image-component
                            id="vant_image_30"
                            class="vant_image_30"
                            ref="vant_image_30"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_31"
                            class="vant_text_31"
                            ref="vant_text_31"
                            text="合作时长: 2年"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_48"
                          ref="vant_flex_48"
                          class="vant_flex_48"
                        >
                          <vant-image-component
                            id="vant_image_31"
                            class="vant_image_31"
                            ref="vant_image_31"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_32"
                            class="vant_text_32"
                            ref="vant_text_32"
                            text="订单数: 98"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_49"
                          ref="vant_flex_49"
                          class="vant_flex_49"
                        >
                          <vant-image-component
                            id="vant_image_32"
                            class="vant_image_32"
                            ref="vant_image_32"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_33"
                            class="vant_text_33"
                            ref="vant_text_33"
                            text="评分: 4.3"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_21"
                      ref="vant_normal_21"
                      class="vant_normal_21"
                    >
                      <vant-flex-component
                        id="vant_flex_50"
                        ref="vant_flex_50"
                        class="vant_flex_50"
                      >
                        <vant-image-component
                          id="vant_image_33"
                          class="vant_image_33"
                          ref="vant_image_33"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_22"
                          ref="vant_normal_22"
                          class="vant_normal_22"
                        >
                          <vant-text-component
                            id="vant_text_34"
                            class="vant_text_34"
                            ref="vant_text_34"
                            text="唯品会"
                          />
                          <vant-flex-component
                            id="vant_flex_51"
                            ref="vant_flex_51"
                            class="vant_flex_51"
                          >
                            <vant-tag-component
                              id="vant_tag_17"
                              class="vant_tag_17"
                              ref="vant_tag_17"
                              tagName="电子商务"
                            />
                            <vant-tag-component
                              id="vant_tag_18"
                              class="vant_tag_18"
                              ref="vant_tag_18"
                              type="success"
                              tagName="活跃合作"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_10"
                          class="vant_button_10"
                          ref="vant_button_10"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_9"
                        class="vant_divider_9"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_52"
                        ref="vant_flex_52"
                        class="vant_flex_52"
                      >
                        <vant-flex-component
                          id="vant_flex_53"
                          ref="vant_flex_53"
                          class="vant_flex_53"
                        >
                          <vant-image-component
                            id="vant_image_34"
                            class="vant_image_34"
                            ref="vant_image_34"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_35"
                            class="vant_text_35"
                            ref="vant_text_35"
                            text="合作时长: 1年"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_54"
                          ref="vant_flex_54"
                          class="vant_flex_54"
                        >
                          <vant-image-component
                            id="vant_image_35"
                            class="vant_image_35"
                            ref="vant_image_35"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_36"
                            class="vant_text_36"
                            ref="vant_text_36"
                            text="订单数: 76"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_55"
                          ref="vant_flex_55"
                          class="vant_flex_55"
                        >
                          <vant-image-component
                            id="vant_image_36"
                            class="vant_image_36"
                            ref="vant_image_36"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_37"
                            class="vant_text_37"
                            ref="vant_text_37"
                            text="评分: 4.7"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_23"
                      ref="vant_normal_23"
                      class="vant_normal_23"
                    >
                      <vant-flex-component
                        id="vant_flex_56"
                        ref="vant_flex_56"
                        class="vant_flex_56"
                      >
                        <vant-image-component
                          id="vant_image_37"
                          class="vant_image_37"
                          ref="vant_image_37"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_24"
                          ref="vant_normal_24"
                          class="vant_normal_24"
                        >
                          <vant-text-component
                            id="vant_text_38"
                            class="vant_text_38"
                            ref="vant_text_38"
                            text="拼多多"
                          />
                          <vant-flex-component
                            id="vant_flex_57"
                            ref="vant_flex_57"
                            class="vant_flex_57"
                          >
                            <vant-tag-component
                              id="vant_tag_19"
                              class="vant_tag_19"
                              ref="vant_tag_19"
                              tagName="电子商务"
                            />
                            <vant-tag-component
                              id="vant_tag_20"
                              class="vant_tag_20"
                              ref="vant_tag_20"
                              type="danger"
                              tagName="终止合作"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_11"
                          class="vant_button_11"
                          ref="vant_button_11"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_10"
                        class="vant_divider_10"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_58"
                        ref="vant_flex_58"
                        class="vant_flex_58"
                      >
                        <vant-flex-component
                          id="vant_flex_59"
                          ref="vant_flex_59"
                          class="vant_flex_59"
                        >
                          <vant-image-component
                            id="vant_image_38"
                            class="vant_image_38"
                            ref="vant_image_38"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_39"
                            class="vant_text_39"
                            ref="vant_text_39"
                            text="合作时长: 1年"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_60"
                          ref="vant_flex_60"
                          class="vant_flex_60"
                        >
                          <vant-image-component
                            id="vant_image_39"
                            class="vant_image_39"
                            ref="vant_image_39"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_40"
                            class="vant_text_40"
                            ref="vant_text_40"
                            text="订单数: 32"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_61"
                          ref="vant_flex_61"
                          class="vant_flex_61"
                        >
                          <vant-image-component
                            id="vant_image_40"
                            class="vant_image_40"
                            ref="vant_image_40"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_41"
                            class="vant_text_41"
                            ref="vant_text_41"
                            text="评分: 3.5"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                  </van-cell>
                </van-list>
              </van-pull-refresh>
            </div>
          </vant-normal-component>
        </van-tab>
        <van-tab title="潜在合作方" name="Pnblwx" label="潜在合作方">
          <vant-normal-component
            id="vant_normal_25"
            ref="vant_normal_25"
            class="vant_normal_25"
          >
            <div id="vant_list_3" class="vant_list_3 list-render-box">
              <van-pull-refresh
                v-model="vantList3Refreshing"
                @refresh="vantList3OnRefresh"
              >
                <van-list
                  v-model:loading="vantList3Loading"
                  :finished="vantList3Finished"
                  :immediate-check="false"
                  :offset="0"
                  finished-text="没有更多了"
                  @load="vantList3OnLoad"
                >
                  <van-cell>
                    <vant-normal-component
                      id="vant_normal_26"
                      ref="vant_normal_26"
                      class="vant_normal_26"
                    >
                      <vant-flex-component
                        id="vant_flex_62"
                        ref="vant_flex_62"
                        class="vant_flex_62"
                      >
                        <vant-image-component
                          id="vant_image_41"
                          class="vant_image_41"
                          ref="vant_image_41"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_27"
                          ref="vant_normal_27"
                          class="vant_normal_27"
                        >
                          <vant-text-component
                            id="vant_text_42"
                            class="vant_text_42"
                            ref="vant_text_42"
                            text="字节跳动"
                          />
                          <vant-flex-component
                            id="vant_flex_63"
                            ref="vant_flex_63"
                            class="vant_flex_63"
                          >
                            <vant-tag-component
                              id="vant_tag_21"
                              class="vant_tag_21"
                              ref="vant_tag_21"
                              tagName="互联网"
                            />
                            <vant-tag-component
                              id="vant_tag_22"
                              class="vant_tag_22"
                              ref="vant_tag_22"
                              tagName="潜在客户"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_12"
                          class="vant_button_12"
                          ref="vant_button_12"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_11"
                        class="vant_divider_11"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_64"
                        ref="vant_flex_64"
                        class="vant_flex_64"
                      >
                        <vant-flex-component
                          id="vant_flex_65"
                          ref="vant_flex_65"
                          class="vant_flex_65"
                        >
                          <vant-image-component
                            id="vant_image_42"
                            class="vant_image_42"
                            ref="vant_image_42"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_43"
                            class="vant_text_43"
                            ref="vant_text_43"
                            text="接洽时间: 2个月"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_66"
                          ref="vant_flex_66"
                          class="vant_flex_66"
                        >
                          <vant-image-component
                            id="vant_image_43"
                            class="vant_image_43"
                            ref="vant_image_43"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_44"
                            class="vant_text_44"
                            ref="vant_text_44"
                            text="跟进次数: 5"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_67"
                          ref="vant_flex_67"
                          class="vant_flex_67"
                        >
                          <vant-image-component
                            id="vant_image_44"
                            class="vant_image_44"
                            ref="vant_image_44"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_45"
                            class="vant_text_45"
                            ref="vant_text_45"
                            text="意向度: 高"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_28"
                      ref="vant_normal_28"
                      class="vant_normal_28"
                    >
                      <vant-flex-component
                        id="vant_flex_68"
                        ref="vant_flex_68"
                        class="vant_flex_68"
                      >
                        <vant-image-component
                          id="vant_image_45"
                          class="vant_image_45"
                          ref="vant_image_45"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_29"
                          ref="vant_normal_29"
                          class="vant_normal_29"
                        >
                          <vant-text-component
                            id="vant_text_46"
                            class="vant_text_46"
                            ref="vant_text_46"
                            text="美团点评"
                          />
                          <vant-flex-component
                            id="vant_flex_69"
                            ref="vant_flex_69"
                            class="vant_flex_69"
                          >
                            <vant-tag-component
                              id="vant_tag_23"
                              class="vant_tag_23"
                              ref="vant_tag_23"
                              tagName="互联网"
                            />
                            <vant-tag-component
                              id="vant_tag_24"
                              class="vant_tag_24"
                              ref="vant_tag_24"
                              tagName="潜在客户"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_13"
                          class="vant_button_13"
                          ref="vant_button_13"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_12"
                        class="vant_divider_12"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_70"
                        ref="vant_flex_70"
                        class="vant_flex_70"
                      >
                        <vant-flex-component
                          id="vant_flex_71"
                          ref="vant_flex_71"
                          class="vant_flex_71"
                        >
                          <vant-image-component
                            id="vant_image_46"
                            class="vant_image_46"
                            ref="vant_image_46"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_47"
                            class="vant_text_47"
                            ref="vant_text_47"
                            text="接洽时间: 1个月"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_72"
                          ref="vant_flex_72"
                          class="vant_flex_72"
                        >
                          <vant-image-component
                            id="vant_image_47"
                            class="vant_image_47"
                            ref="vant_image_47"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_48"
                            class="vant_text_48"
                            ref="vant_text_48"
                            text="跟进次数: 3"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_73"
                          ref="vant_flex_73"
                          class="vant_flex_73"
                        >
                          <vant-image-component
                            id="vant_image_48"
                            class="vant_image_48"
                            ref="vant_image_48"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_49"
                            class="vant_text_49"
                            ref="vant_text_49"
                            text="意向度: 中"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_30"
                      ref="vant_normal_30"
                      class="vant_normal_30"
                    >
                      <vant-flex-component
                        id="vant_flex_74"
                        ref="vant_flex_74"
                        class="vant_flex_74"
                      >
                        <vant-image-component
                          id="vant_image_49"
                          class="vant_image_49"
                          ref="vant_image_49"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_31"
                          ref="vant_normal_31"
                          class="vant_normal_31"
                        >
                          <vant-text-component
                            id="vant_text_50"
                            class="vant_text_50"
                            ref="vant_text_50"
                            text="滴滴出行"
                          />
                          <vant-flex-component
                            id="vant_flex_75"
                            ref="vant_flex_75"
                            class="vant_flex_75"
                          >
                            <vant-tag-component
                              id="vant_tag_25"
                              class="vant_tag_25"
                              ref="vant_tag_25"
                              tagName="互联网"
                            />
                            <vant-tag-component
                              id="vant_tag_26"
                              class="vant_tag_26"
                              ref="vant_tag_26"
                              tagName="潜在客户"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_14"
                          class="vant_button_14"
                          ref="vant_button_14"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_13"
                        class="vant_divider_13"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_76"
                        ref="vant_flex_76"
                        class="vant_flex_76"
                      >
                        <vant-flex-component
                          id="vant_flex_77"
                          ref="vant_flex_77"
                          class="vant_flex_77"
                        >
                          <vant-image-component
                            id="vant_image_50"
                            class="vant_image_50"
                            ref="vant_image_50"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_51"
                            class="vant_text_51"
                            ref="vant_text_51"
                            text="接洽时间: 3个月"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_78"
                          ref="vant_flex_78"
                          class="vant_flex_78"
                        >
                          <vant-image-component
                            id="vant_image_51"
                            class="vant_image_51"
                            ref="vant_image_51"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_52"
                            class="vant_text_52"
                            ref="vant_text_52"
                            text="跟进次数: 8"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_79"
                          ref="vant_flex_79"
                          class="vant_flex_79"
                        >
                          <vant-image-component
                            id="vant_image_52"
                            class="vant_image_52"
                            ref="vant_image_52"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_53"
                            class="vant_text_53"
                            ref="vant_text_53"
                            text="意向度: 高"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_32"
                      ref="vant_normal_32"
                      class="vant_normal_32"
                    >
                      <vant-flex-component
                        id="vant_flex_80"
                        ref="vant_flex_80"
                        class="vant_flex_80"
                      >
                        <vant-image-component
                          id="vant_image_53"
                          class="vant_image_53"
                          ref="vant_image_53"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_33"
                          ref="vant_normal_33"
                          class="vant_normal_33"
                        >
                          <vant-text-component
                            id="vant_text_54"
                            class="vant_text_54"
                            ref="vant_text_54"
                            text="网易"
                          />
                          <vant-flex-component
                            id="vant_flex_81"
                            ref="vant_flex_81"
                            class="vant_flex_81"
                          >
                            <vant-tag-component
                              id="vant_tag_27"
                              class="vant_tag_27"
                              ref="vant_tag_27"
                              tagName="互联网"
                            />
                            <vant-tag-component
                              id="vant_tag_28"
                              class="vant_tag_28"
                              ref="vant_tag_28"
                              tagName="潜在客户"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_15"
                          class="vant_button_15"
                          ref="vant_button_15"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_14"
                        class="vant_divider_14"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_82"
                        ref="vant_flex_82"
                        class="vant_flex_82"
                      >
                        <vant-flex-component
                          id="vant_flex_83"
                          ref="vant_flex_83"
                          class="vant_flex_83"
                        >
                          <vant-image-component
                            id="vant_image_54"
                            class="vant_image_54"
                            ref="vant_image_54"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_55"
                            class="vant_text_55"
                            ref="vant_text_55"
                            text="接洽时间: 2周"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_84"
                          ref="vant_flex_84"
                          class="vant_flex_84"
                        >
                          <vant-image-component
                            id="vant_image_55"
                            class="vant_image_55"
                            ref="vant_image_55"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_56"
                            class="vant_text_56"
                            ref="vant_text_56"
                            text="跟进次数: 2"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_85"
                          ref="vant_flex_85"
                          class="vant_flex_85"
                        >
                          <vant-image-component
                            id="vant_image_56"
                            class="vant_image_56"
                            ref="vant_image_56"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_57"
                            class="vant_text_57"
                            ref="vant_text_57"
                            text="意向度: 低"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                    <vant-normal-component
                      id="vant_normal_34"
                      ref="vant_normal_34"
                      class="vant_normal_34"
                    >
                      <vant-flex-component
                        id="vant_flex_86"
                        ref="vant_flex_86"
                        class="vant_flex_86"
                      >
                        <vant-image-component
                          id="vant_image_57"
                          class="vant_image_57"
                          ref="vant_image_57"
                          src="8305631756812323.png"
                        />
                        <vant-normal-component
                          id="vant_normal_35"
                          ref="vant_normal_35"
                          class="vant_normal_35"
                        >
                          <vant-text-component
                            id="vant_text_58"
                            class="vant_text_58"
                            ref="vant_text_58"
                            text="快手科技"
                          />
                          <vant-flex-component
                            id="vant_flex_87"
                            ref="vant_flex_87"
                            class="vant_flex_87"
                          >
                            <vant-tag-component
                              id="vant_tag_29"
                              class="vant_tag_29"
                              ref="vant_tag_29"
                              tagName="互联网"
                            />
                            <vant-tag-component
                              id="vant_tag_30"
                              class="vant_tag_30"
                              ref="vant_tag_30"
                              tagName="潜在客户"
                            />
                          </vant-flex-component>
                        </vant-normal-component>
                        <vant-button-component
                          id="vant_button_16"
                          class="vant_button_16"
                          ref="vant_button_16"
                          size="small"
                          buttonText="联系"
                          icon="phone-o"
                        />
                      </vant-flex-component>
                      <vant-divider-component
                        id="vant_divider_15"
                        class="vant_divider_15"
                        contentPosition="center"
                      />
                      <vant-flex-component
                        id="vant_flex_88"
                        ref="vant_flex_88"
                        class="vant_flex_88"
                      >
                        <vant-flex-component
                          id="vant_flex_89"
                          ref="vant_flex_89"
                          class="vant_flex_89"
                        >
                          <vant-image-component
                            id="vant_image_58"
                            class="vant_image_58"
                            ref="vant_image_58"
                            src="8307991570808866.png"
                          />
                          <vant-text-component
                            id="vant_text_59"
                            class="vant_text_59"
                            ref="vant_text_59"
                            text="接洽时间: 1周"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_90"
                          ref="vant_flex_90"
                          class="vant_flex_90"
                        >
                          <vant-image-component
                            id="vant_image_59"
                            class="vant_image_59"
                            ref="vant_image_59"
                            src="8307991545643042.png"
                          />
                          <vant-text-component
                            id="vant_text_60"
                            class="vant_text_60"
                            ref="vant_text_60"
                            text="跟进次数: 1"
                          />
                        </vant-flex-component>
                        <vant-flex-component
                          id="vant_flex_91"
                          ref="vant_flex_91"
                          class="vant_flex_91"
                        >
                          <vant-image-component
                            id="vant_image_60"
                            class="vant_image_60"
                            ref="vant_image_60"
                            src="8307990874554402.png"
                          />
                          <vant-text-component
                            id="vant_text_61"
                            class="vant_text_61"
                            ref="vant_text_61"
                            text="意向度: 中"
                          />
                        </vant-flex-component>
                      </vant-flex-component>
                    </vant-normal-component>
                  </van-cell>
                </van-list>
              </van-pull-refresh>
            </div>
          </vant-normal-component>
        </van-tab>
      </van-tabs>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./CompanyProfiles";
import mixinConfig from "./CompanyProfilesConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "CompanyProfiles",
  components: {},
  data() {
    return {
      modelOption: {},
      vantTabs1ActiveName: "Iehpxc",
      vantList3Refreshing: false,
      vantList3Loading: false,
      vantList3Finished: false,
      vantList3ListData: [],
      vantList3PageNumber: 1,
      vantList3PageSize: 5,
      vantList3TotalPages: 0,
      vantList2Refreshing: false,
      vantList2Loading: false,
      vantList2Finished: false,
      vantList2ListData: [],
      vantList2PageNumber: 1,
      vantList2PageSize: 5,
      vantList2TotalPages: 0,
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
      this.vantList3OnRefresh();
      this.vantList2OnRefresh();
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
    vantList2OnLoad() {
      if (this.vantList2Refreshing) {
        this.vantList2Refreshing = false;
      }
      this.vantList2Loading = false;
      this.vantList2Finished = true;
    },
    vantList2OnRefresh() {
      this.vantList2Finished = false;
      this.vantList2Loading = true;
      this.vantList2OnLoad();
    },
    vantList3OnLoad() {
      if (this.vantList3Refreshing) {
        this.vantList3Refreshing = false;
      }
      this.vantList3Loading = false;
      this.vantList3Finished = true;
    },
    vantList3OnRefresh() {
      this.vantList3Finished = false;
      this.vantList3Loading = true;
      this.vantList3OnLoad();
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
      background-color: #fff;
      margin: 0px 0px 12px 0px;
      box-sizing: border-box;
      .vant_text_1 {
        margin: 0px 0px 12px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 18px;
        margin-bottom: 12px;
        font-weight: bold;
      }
      .vant_flex_1 {
        margin: 10px 0px 0px 0px;
        flex-wrap: nowrap;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        justify-content: flex-start;
        margin-top: 10px;
        .vant_search_1 {
          margin-right: 8px;
          margin: 0px 8px 0px 0px;
          box-sizing: border-box;
          flex: 1;
        }
        .vant_button_1 {
          margin: 11px 0px 0px 0px;
          box-sizing: border-box;
          position: relative;
          height: 36px;
        }
      }
    }
    .vant_tabs_1 {
      width: 100%;
      box-sizing: border-box;
      .vant_normal_3 {
        width: 100%;
        padding: 0 16px;
        box-sizing: border-box;
        .vant_list_1 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_normal_4 {
            padding: 16px;
            background-color: #fff;
            margin: 10px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_2 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_1 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_5 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_2 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_3 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_1 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_2 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_2 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_1 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_4 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_5 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_2 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_3 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_6 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_3 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_4 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_7 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_4 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_5 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_6 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_8 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_5 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_7 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_6 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_9 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_3 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_4 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_3 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_2 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_10 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_11 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_6 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_7 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_12 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_7 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_8 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_13 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_8 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_9 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_8 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_14 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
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
                flex: 1;
                box-sizing: border-box;
                .vant_text_10 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_15 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_5 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_6 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_4 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_3 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_16 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_17 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_10 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_11 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_18 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_11 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_12 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_19 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_12 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_13 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_10 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_20 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_13 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_11 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_14 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_21 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_7 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_8 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_5 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_4 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_22 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_23 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_14 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_15 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_24 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_15 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_16 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_25 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_16 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_17 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_12 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_26 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_17 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_13 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_18 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_27 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_9 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_10 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_6 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_5 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_28 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_29 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_18 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_19 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_30 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_19 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_20 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_31 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_20 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_21 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
        }
      }
      .vant_normal_14 {
        width: 100%;
        padding: 0 16px;
        box-sizing: border-box;
        .vant_list_2 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_normal_15 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_32 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_21 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_16 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_22 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_33 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_11 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_12 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_7 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_6 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_34 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_35 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_22 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_23 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_36 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_23 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_24 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_37 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_24 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_25 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_17 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_38 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_25 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_18 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_26 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_39 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_13 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_14 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_8 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_7 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_40 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_41 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_26 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_27 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_42 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_27 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_28 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_43 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_28 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_29 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_19 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_44 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_29 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_20 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_30 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_45 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_15 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_16 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_9 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_8 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_46 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_47 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_30 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_31 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_48 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_31 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_32 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_49 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_32 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_33 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_21 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_50 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_33 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_22 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_34 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_51 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_17 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_18 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_10 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_9 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_52 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_53 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_34 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_35 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_54 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_35 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_36 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_55 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_36 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_37 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_23 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_56 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_37 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_24 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_38 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_57 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_19 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_20 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_11 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_10 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_58 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_59 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_38 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_39 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_60 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_39 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_40 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_61 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_40 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_41 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
        }
      }
      .vant_normal_25 {
        width: 100%;
        padding: 0 16px;
        box-sizing: border-box;
        .vant_list_3 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_normal_26 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_62 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_41 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_27 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_42 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_63 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_21 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_22 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_12 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_11 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_64 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_65 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_42 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_43 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_66 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_43 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_44 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_67 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_44 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_45 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_28 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_68 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_45 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_29 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_46 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_69 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_23 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_24 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_13 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_12 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_70 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_71 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_46 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_47 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_72 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_47 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_48 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_73 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_48 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_49 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_30 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_74 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_49 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_31 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_50 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_75 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_25 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_26 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_14 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_13 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_76 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_77 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_50 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_51 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_78 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_51 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_52 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_79 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_52 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_53 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_32 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_80 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_53 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_33 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_54 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_81 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_27 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_28 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_15 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_14 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_82 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_83 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_54 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_55 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_84 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_55 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_56 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_85 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_56 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_57 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
          .vant_normal_34 {
            padding: 16px;
            background-color: #fff;
            margin: 0px 0px 10px 0px;
            border-radius: 8px;
            width: 100%;
            box-sizing: border-box;
            margin-bottom: 10px;
            .vant_flex_86 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              .vant_image_57 {
                margin-right: 12px;
                margin: 0px 12px 0px 0px;
                border-radius: 4px;
                width: 50px;
                box-sizing: border-box;
                height: 50px;
              }
              .vant_normal_35 {
                flex: 1;
                box-sizing: border-box;
                .vant_text_58 {
                  font-size: 16px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .vant_flex_87 {
                  margin: 4px 0px 0px 0px;
                  align-items: center;
                  flex-wrap: nowrap;
                  display: flex;
                  box-sizing: border-box;
                  justify-content: flex-start;
                  margin-top: 4px;
                  .vant_tag_29 {
                    margin-right: 8px;
                    margin: 0px 8px 0px 0px;
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                  .vant_tag_30 {
                    box-sizing: border-box;
                    display: inline-flex;
                  }
                }
              }
              .vant_button_16 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                position: relative;
                margin-left: 8px;
              }
            }
            .vant_divider_15 {
              margin: 12px 0;
              box-sizing: border-box;
            }
            .vant_flex_88 {
              width: 100%;
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_flex_89 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_58 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_59 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_90 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_59 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_60 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
              .vant_flex_91 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .vant_image_60 {
                  margin-right: 4px;
                  width: 16px;
                  margin: 0px 4px 0px 0px;
                  box-sizing: border-box;
                  height: 16px;
                }
                .vant_text_61 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #666;
                  display: flex;
                }
              }
            }
          }
        }
      }
    }
  }
}
</style>
