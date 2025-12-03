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
            text="文档交换平台"
          />
          <vant-button-component
            id="vant_button_1"
            class="vant_button_1"
            ref="vant_button_1"
            size="small"
            buttonText="上传"
            icon="plus"
          />
        </vant-flex-component>
        <vant-search-component
          id="vant_search_1"
          class="vant_search_1"
          shape="square"
          placeholder="搜索文件名称"
          background="#fff"
          actionText="取消"
        />
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_3"
        ref="vant_normal_3"
        class="vant_normal_3"
      >
        <!-- 选项卡 -->
        <van-tabs
          id="vant_tabs_1"
          class="vant_tabs_1 vant_tabs_render-box"
          v-model:active="vantTabs1ActiveName"
          :lazy-render="false"
          color="#1989fa"
        >
          <van-tab title="我的文件" name="Nneqjp" label="我的文件">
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
                        id="vant_normal_4"
                        ref="vant_normal_4"
                        class="vant_normal_4"
                      >
                        <vant-text-component
                          id="vant_text_2"
                          class="vant_text_2"
                          ref="vant_text_2"
                          text="产品说明书.pdf"
                        />
                        <vant-flex-component
                          id="vant_flex_3"
                          ref="vant_flex_3"
                          class="vant_flex_3"
                        >
                          <vant-text-component
                            id="vant_text_3"
                            class="vant_text_3"
                            ref="vant_text_3"
                            text="PDF文档 · 2.5MB"
                          />
                          <vant-tag-component
                            id="vant_tag_1"
                            class="vant_tag_1"
                            ref="vant_tag_1"
                            size="small"
                            tagName="已共享"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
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
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_5"
                        ref="vant_normal_5"
                        class="vant_normal_5"
                      >
                        <vant-text-component
                          id="vant_text_4"
                          class="vant_text_4"
                          ref="vant_text_4"
                          text="技术方案.docx"
                        />
                        <vant-flex-component
                          id="vant_flex_5"
                          ref="vant_flex_5"
                          class="vant_flex_5"
                        >
                          <vant-text-component
                            id="vant_text_5"
                            class="vant_text_5"
                            ref="vant_text_5"
                            text="Word文档 · 1.8MB"
                          />
                          <vant-tag-component
                            id="vant_tag_2"
                            class="vant_tag_2"
                            ref="vant_tag_2"
                            size="small"
                            :plain="true"
                            tagName="私密"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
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
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_6"
                        ref="vant_normal_6"
                        class="vant_normal_6"
                      >
                        <vant-text-component
                          id="vant_text_6"
                          class="vant_text_6"
                          ref="vant_text_6"
                          text="合同模板.docx"
                        />
                        <vant-flex-component
                          id="vant_flex_7"
                          ref="vant_flex_7"
                          class="vant_flex_7"
                        >
                          <vant-text-component
                            id="vant_text_7"
                            class="vant_text_7"
                            ref="vant_text_7"
                            text="Word文档 · 3.2MB"
                          />
                          <vant-tag-component
                            id="vant_tag_3"
                            class="vant_tag_3"
                            ref="vant_tag_3"
                            size="small"
                            type="success"
                            tagName="已审核"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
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
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_7"
                        ref="vant_normal_7"
                        class="vant_normal_7"
                      >
                        <vant-text-component
                          id="vant_text_8"
                          class="vant_text_8"
                          ref="vant_text_8"
                          text="项目进度表.xlsx"
                        />
                        <vant-flex-component
                          id="vant_flex_9"
                          ref="vant_flex_9"
                          class="vant_flex_9"
                        >
                          <vant-text-component
                            id="vant_text_9"
                            class="vant_text_9"
                            ref="vant_text_9"
                            text="Excel表格 · 1.1MB"
                          />
                          <vant-tag-component
                            id="vant_tag_4"
                            class="vant_tag_4"
                            ref="vant_tag_4"
                            size="small"
                            type="warning"
                            tagName="待审核"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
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
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_8"
                        ref="vant_normal_8"
                        class="vant_normal_8"
                      >
                        <vant-text-component
                          id="vant_text_10"
                          class="vant_text_10"
                          ref="vant_text_10"
                          text="会议纪要.pdf"
                        />
                        <vant-flex-component
                          id="vant_flex_11"
                          ref="vant_flex_11"
                          class="vant_flex_11"
                        >
                          <vant-text-component
                            id="vant_text_11"
                            class="vant_text_11"
                            ref="vant_text_11"
                            text="PDF文档 · 0.8MB"
                          />
                          <vant-tag-component
                            id="vant_tag_5"
                            class="vant_tag_5"
                            ref="vant_tag_5"
                            size="small"
                            :plain="true"
                            tagName="私密"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
                    </vant-flex-component>
                  </van-cell>
                </van-list>
              </van-pull-refresh>
            </div>
          </van-tab>
          <van-tab title="共享给我的" name="Qleaxx" label="共享给我的">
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
                    <vant-flex-component
                      id="vant_flex_12"
                      ref="vant_flex_12"
                      class="vant_flex_12"
                    >
                      <vant-image-component
                        id="vant_image_6"
                        class="vant_image_6"
                        ref="vant_image_6"
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_9"
                        ref="vant_normal_9"
                        class="vant_normal_9"
                      >
                        <vant-text-component
                          id="vant_text_12"
                          class="vant_text_12"
                          ref="vant_text_12"
                          text="销售合同.pdf"
                        />
                        <vant-flex-component
                          id="vant_flex_13"
                          ref="vant_flex_13"
                          class="vant_flex_13"
                        >
                          <vant-text-component
                            id="vant_text_13"
                            class="vant_text_13"
                            ref="vant_text_13"
                            text="PDF文档 · 3.5MB"
                          />
                          <vant-text-component
                            id="vant_text_14"
                            class="vant_text_14"
                            ref="vant_text_14"
                            text="来自：张经理"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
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
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_10"
                        ref="vant_normal_10"
                        class="vant_normal_10"
                      >
                        <vant-text-component
                          id="vant_text_15"
                          class="vant_text_15"
                          ref="vant_text_15"
                          text="技术规范.docx"
                        />
                        <vant-flex-component
                          id="vant_flex_15"
                          ref="vant_flex_15"
                          class="vant_flex_15"
                        >
                          <vant-text-component
                            id="vant_text_16"
                            class="vant_text_16"
                            ref="vant_text_16"
                            text="Word文档 · 2.1MB"
                          />
                          <vant-text-component
                            id="vant_text_17"
                            class="vant_text_17"
                            ref="vant_text_17"
                            text="来自：李工程师"
                          />
                        </vant-flex-component>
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
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_11"
                        ref="vant_normal_11"
                        class="vant_normal_11"
                      >
                        <vant-text-component
                          id="vant_text_18"
                          class="vant_text_18"
                          ref="vant_text_18"
                          text="项目计划书.pptx"
                        />
                        <vant-flex-component
                          id="vant_flex_17"
                          ref="vant_flex_17"
                          class="vant_flex_17"
                        >
                          <vant-text-component
                            id="vant_text_19"
                            class="vant_text_19"
                            ref="vant_text_19"
                            text="PPT演示文稿 · 5.2MB"
                          />
                          <vant-text-component
                            id="vant_text_20"
                            class="vant_text_20"
                            ref="vant_text_20"
                            text="来自：王总监"
                          />
                        </vant-flex-component>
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
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_12"
                        ref="vant_normal_12"
                        class="vant_normal_12"
                      >
                        <vant-text-component
                          id="vant_text_21"
                          class="vant_text_21"
                          ref="vant_text_21"
                          text="财务报表.xlsx"
                        />
                        <vant-flex-component
                          id="vant_flex_19"
                          ref="vant_flex_19"
                          class="vant_flex_19"
                        >
                          <vant-text-component
                            id="vant_text_22"
                            class="vant_text_22"
                            ref="vant_text_22"
                            text="Excel表格 · 1.7MB"
                          />
                          <vant-text-component
                            id="vant_text_23"
                            class="vant_text_23"
                            ref="vant_text_23"
                            text="来自：财务部"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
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
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_13"
                        ref="vant_normal_13"
                        class="vant_normal_13"
                      >
                        <vant-text-component
                          id="vant_text_24"
                          class="vant_text_24"
                          ref="vant_text_24"
                          text="市场调研报告.pdf"
                        />
                        <vant-flex-component
                          id="vant_flex_21"
                          ref="vant_flex_21"
                          class="vant_flex_21"
                        >
                          <vant-text-component
                            id="vant_text_25"
                            class="vant_text_25"
                            ref="vant_text_25"
                            text="PDF文档 · 4.3MB"
                          />
                          <vant-text-component
                            id="vant_text_26"
                            class="vant_text_26"
                            ref="vant_text_26"
                            text="来自：市场部"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
                    </vant-flex-component>
                  </van-cell>
                </van-list>
              </van-pull-refresh>
            </div>
          </van-tab>
          <van-tab title="最近查看" name="Wklbqz" label="最近查看">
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
                    <vant-flex-component
                      id="vant_flex_22"
                      ref="vant_flex_22"
                      class="vant_flex_22"
                    >
                      <vant-image-component
                        id="vant_image_11"
                        class="vant_image_11"
                        ref="vant_image_11"
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_14"
                        ref="vant_normal_14"
                        class="vant_normal_14"
                      >
                        <vant-text-component
                          id="vant_text_27"
                          class="vant_text_27"
                          ref="vant_text_27"
                          text="产品说明书.pdf"
                        />
                        <vant-flex-component
                          id="vant_flex_23"
                          ref="vant_flex_23"
                          class="vant_flex_23"
                        >
                          <vant-text-component
                            id="vant_text_28"
                            class="vant_text_28"
                            ref="vant_text_28"
                            text="PDF文档 · 2.5MB"
                          />
                          <vant-text-component
                            id="vant_text_29"
                            class="vant_text_29"
                            ref="vant_text_29"
                            text="10分钟前"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
                    </vant-flex-component>
                    <vant-flex-component
                      id="vant_flex_24"
                      ref="vant_flex_24"
                      class="vant_flex_24"
                    >
                      <vant-image-component
                        id="vant_image_12"
                        class="vant_image_12"
                        ref="vant_image_12"
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_15"
                        ref="vant_normal_15"
                        class="vant_normal_15"
                      >
                        <vant-text-component
                          id="vant_text_30"
                          class="vant_text_30"
                          ref="vant_text_30"
                          text="销售合同.pdf"
                        />
                        <vant-flex-component
                          id="vant_flex_25"
                          ref="vant_flex_25"
                          class="vant_flex_25"
                        >
                          <vant-text-component
                            id="vant_text_31"
                            class="vant_text_31"
                            ref="vant_text_31"
                            text="PDF文档 · 3.5MB"
                          />
                          <vant-text-component
                            id="vant_text_32"
                            class="vant_text_32"
                            ref="vant_text_32"
                            text="1小时前"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
                    </vant-flex-component>
                    <vant-flex-component
                      id="vant_flex_26"
                      ref="vant_flex_26"
                      class="vant_flex_26"
                    >
                      <vant-image-component
                        id="vant_image_13"
                        class="vant_image_13"
                        ref="vant_image_13"
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_16"
                        ref="vant_normal_16"
                        class="vant_normal_16"
                      >
                        <vant-text-component
                          id="vant_text_33"
                          class="vant_text_33"
                          ref="vant_text_33"
                          text="项目计划书.pptx"
                        />
                        <vant-flex-component
                          id="vant_flex_27"
                          ref="vant_flex_27"
                          class="vant_flex_27"
                        >
                          <vant-text-component
                            id="vant_text_34"
                            class="vant_text_34"
                            ref="vant_text_34"
                            text="PPT演示文稿 · 5.2MB"
                          />
                          <vant-text-component
                            id="vant_text_35"
                            class="vant_text_35"
                            ref="vant_text_35"
                            text="昨天"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
                    </vant-flex-component>
                    <vant-flex-component
                      id="vant_flex_28"
                      ref="vant_flex_28"
                      class="vant_flex_28"
                    >
                      <vant-image-component
                        id="vant_image_14"
                        class="vant_image_14"
                        ref="vant_image_14"
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_17"
                        ref="vant_normal_17"
                        class="vant_normal_17"
                      >
                        <vant-text-component
                          id="vant_text_36"
                          class="vant_text_36"
                          ref="vant_text_36"
                          text="技术规范.docx"
                        />
                        <vant-flex-component
                          id="vant_flex_29"
                          ref="vant_flex_29"
                          class="vant_flex_29"
                        >
                          <vant-text-component
                            id="vant_text_37"
                            class="vant_text_37"
                            ref="vant_text_37"
                            text="Word文档 · 2.1MB"
                          />
                          <vant-text-component
                            id="vant_text_38"
                            class="vant_text_38"
                            ref="vant_text_38"
                            text="前天"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
                    </vant-flex-component>
                    <vant-flex-component
                      id="vant_flex_30"
                      ref="vant_flex_30"
                      class="vant_flex_30"
                    >
                      <vant-image-component
                        id="vant_image_15"
                        class="vant_image_15"
                        ref="vant_image_15"
                        src="8305631756812323.png"
                      />
                      <vant-normal-component
                        id="vant_normal_18"
                        ref="vant_normal_18"
                        class="vant_normal_18"
                      >
                        <vant-text-component
                          id="vant_text_39"
                          class="vant_text_39"
                          ref="vant_text_39"
                          text="会议纪要.pdf"
                        />
                        <vant-flex-component
                          id="vant_flex_31"
                          ref="vant_flex_31"
                          class="vant_flex_31"
                        >
                          <vant-text-component
                            id="vant_text_40"
                            class="vant_text_40"
                            ref="vant_text_40"
                            text="PDF文档 · 0.8MB"
                          />
                          <vant-text-component
                            id="vant_text_41"
                            class="vant_text_41"
                            ref="vant_text_41"
                            text="上周"
                          />
                        </vant-flex-component>
                      </vant-normal-component>
                    </vant-flex-component>
                  </van-cell>
                </van-list>
              </van-pull-refresh>
            </div>
          </van-tab>
        </van-tabs>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_19"
        ref="vant_normal_19"
        class="vant_normal_19"
      >
        <vant-text-component
          id="vant_text_42"
          class="vant_text_42"
          ref="vant_text_42"
          text="存储空间"
        />
        <vant-flex-component
          id="vant_flex_32"
          ref="vant_flex_32"
          class="vant_flex_32"
        >
          <vant-normal-component
            id="vant_normal_20"
            ref="vant_normal_20"
            class="vant_normal_20"
          >
            <vant-progress-component
              id="vant_progress_1"
              class="vant_progress_1"
              :percentage="68"
              :showPivot="false"
            />
          </vant-normal-component>
          <vant-text-component
            id="vant_text_43"
            class="vant_text_43"
            ref="vant_text_43"
            text="6.8GB/10GB"
          />
        </vant-flex-component>
        <vant-flex-component
          id="vant_flex_33"
          ref="vant_flex_33"
          class="vant_flex_33"
        >
          <vant-flex-component
            id="vant_flex_34"
            ref="vant_flex_34"
            class="vant_flex_34"
          >
            <vant-normal-component
              id="vant_normal_21"
              ref="vant_normal_21"
              class="vant_normal_21"
            >
            </vant-normal-component>
            <vant-text-component
              id="vant_text_44"
              class="vant_text_44"
              ref="vant_text_44"
              text="文档 (3.2GB)"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_35"
            ref="vant_flex_35"
            class="vant_flex_35"
          >
            <vant-normal-component
              id="vant_normal_22"
              ref="vant_normal_22"
              class="vant_normal_22"
            >
            </vant-normal-component>
            <vant-text-component
              id="vant_text_45"
              class="vant_text_45"
              ref="vant_text_45"
              text="图片 (1.5GB)"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_36"
            ref="vant_flex_36"
            class="vant_flex_36"
          >
            <vant-normal-component
              id="vant_normal_23"
              ref="vant_normal_23"
              class="vant_normal_23"
            >
            </vant-normal-component>
            <vant-text-component
              id="vant_text_46"
              class="vant_text_46"
              ref="vant_text_46"
              text="其他 (2.1GB)"
            />
          </vant-flex-component>
        </vant-flex-component>
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./FileSharing";
import mixinConfig from "./FileSharingConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "FileSharing",
  components: {},
  data() {
    return {
      modelOption: {},
      vantTabs1ActiveName: "Qleaxx",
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
      background-color: #ffffff;
      margin: 0px 0px 12px 0px;
      box-sizing: border-box;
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
      .vant_search_1 {
        width: 100%;
        padding: 0;
        box-sizing: border-box;
      }
    }
    .vant_normal_3 {
      width: 100%;
      padding: 0 16px;
      background-color: #ffffff;
      box-sizing: border-box;
      .vant_tabs_1 {
        width: 100%;
        box-sizing: border-box;
        .vant_list_1 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_flex_2 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_1 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_4 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_2 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_3 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_3 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_tag_1 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
            }
          }
          .vant_flex_4 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_2 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_5 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_4 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_5 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_5 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_tag_2 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
            }
          }
          .vant_flex_6 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_3 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_6 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_6 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_7 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_7 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_tag_3 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
            }
          }
          .vant_flex_8 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_4 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_7 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_8 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_9 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_9 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_tag_4 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
            }
          }
          .vant_flex_10 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_5 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_8 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_10 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_11 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_11 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_tag_5 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
            }
          }
        }
        .vant_list_2 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_flex_12 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_6 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_9 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_12 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_13 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_13 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_text_14 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
              }
            }
          }
          .vant_flex_14 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_7 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_10 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_15 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_15 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_16 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_text_17 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
              }
            }
          }
          .vant_flex_16 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_8 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_11 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_18 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_17 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_19 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_text_20 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
              }
            }
          }
          .vant_flex_18 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_9 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_12 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_21 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_19 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_22 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_text_23 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
              }
            }
          }
          .vant_flex_20 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_10 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_13 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_24 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_21 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_25 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_text_26 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
              }
            }
          }
        }
        .vant_list_3 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_flex_22 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_11 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_14 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_27 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_23 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_28 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_text_29 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
              }
            }
          }
          .vant_flex_24 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_12 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_15 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_30 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_25 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_31 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_text_32 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
              }
            }
          }
          .vant_flex_26 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_13 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_16 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_33 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_27 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_34 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_text_35 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
              }
            }
          }
          .vant_flex_28 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_14 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_17 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_36 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_29 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_37 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_text_38 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
              }
            }
          }
          .vant_flex_30 {
            padding: 12px 0;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            border-bottom: 1px solid #f2f2f2;
            justify-content: flex-start;
            .vant_image_15 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_18 {
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              overflow: hidden;
              flex: 1;
              .vant_text_39 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
              .vant_flex_31 {
                margin: 4px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                margin-top: 4px;
                .vant_text_40 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
                .vant_text_41 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #999;
                  display: flex;
                }
              }
            }
          }
        }
      }
    }
    .vant_normal_19 {
      padding: 16px;
      background-color: #ffffff;
      margin: 10px 0px 0px 0px;
      width: 100%;
      box-sizing: border-box;
      margin-top: 10px;
      .vant_text_42 {
        margin: 0px 0px 8px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 14px;
        margin-bottom: 8px;
        font-weight: bold;
      }
      .vant_flex_32 {
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        justify-content: flex-start;
        .vant_normal_20 {
          flex: 1;
          box-sizing: border-box;
          .vant_progress_1 {
            box-sizing: border-box;
          }
        }
        .vant_text_43 {
          margin: 0px 0px 0px 12px;
          color: #666;
          display: flex;
          font-size: 14px;
          box-sizing: border-box;
          margin-left: 12px;
        }
      }
      .vant_flex_33 {
        margin: 12px 0px 0px 0px;
        flex-wrap: nowrap;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        justify-content: space-between;
        margin-top: 12px;
        .vant_flex_34 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .vant_normal_21 {
            margin-right: 4px;
            background-color: #1989fa;
            margin: 0px 4px 0px 0px;
            border-radius: 2px;
            width: 12px;
            box-sizing: border-box;
            height: 12px;
          }
          .vant_text_44 {
            font-size: 12px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
        }
        .vant_flex_35 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .vant_normal_22 {
            margin-right: 4px;
            background-color: #07c160;
            margin: 0px 4px 0px 0px;
            border-radius: 2px;
            width: 12px;
            box-sizing: border-box;
            height: 12px;
          }
          .vant_text_45 {
            font-size: 12px;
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
          .vant_normal_23 {
            margin-right: 4px;
            background-color: #ff976a;
            margin: 0px 4px 0px 0px;
            border-radius: 2px;
            width: 12px;
            box-sizing: border-box;
            height: 12px;
          }
          .vant_text_46 {
            font-size: 12px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
        }
      }
    }
  }
}
</style>
