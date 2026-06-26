<template>
  <view class="home-page">
    <!-- 猫耳装饰 -->
    <image class="deco-nekomimi" src="/static/images/deco-nekomimi.svg" mode="aspectFit" />

    <!-- Banner -->
    <view class="banner">
      <image class="banner-img" src="/static/images/banner.png" mode="aspectFill" />
      <view class="banner-overlay">
        <text class="banner-title">亚克力 UV 定制印刷</text>
        <text class="banner-sub">上传设计图 · 实时预览效果 · 一键下单生产</text>
      </view>
      <!-- 星星排装饰 -->
      <image class="deco-stars-row" src="/static/images/deco-stars-row.svg" mode="aspectFit" />
      <!-- 樱花装饰 -->
      <image class="deco-sakura-1" src="/static/images/deco-sakura.svg" mode="aspectFit" />
      <image class="deco-sakura-2" src="/static/images/deco-sakura.svg" mode="aspectFit" />
    </view>

    <!-- 快速入口 -->
    <view class="quick-actions">
      <view class="quick-card primary" @click="goUpload">
        <image class="deco-tag-quick" src="/static/images/deco-tag.svg" mode="aspectFit" />
        <text class="quick-icon">+</text>
        <text class="quick-title">开始定制</text>
        <text class="quick-desc">上传图片立即预览</text>
      </view>
      <view class="quick-card" @click="goOrderList">
        <image class="deco-tag-quick" src="/static/images/deco-tag.svg" mode="aspectFit" />
        <text class="quick-icon">&#128230;</text>
        <text class="quick-title">我的订单</text>
        <text class="quick-desc">查看生产进度</text>
      </view>
    </view>

    <!-- 产品模板展示 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">产品规格模板</text>
        <text class="section-more" @click="viewAll">查看全部 →</text>
      </view>
      <scroll-view scroll-x class="template-scroll">
        <view
          v-for="(item, index) in templates"
          :key="index"
          class="template-card"
          @click="selectTemplate(item)"
        >
          <image class="template-img" :src="item.image" mode="aspectFill" />
          <image class="deco-diamond-tpl" src="/static/images/deco-diamond.svg" mode="aspectFit" />
          <view class="template-info">
            <text class="template-name">{{ item.name }}</text>
            <text class="template-price">¥{{ item.price }} 起</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 工艺优势 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">UV 印刷工艺优势</text>
      </view>
      <view class="feature-grid">
        <view v-for="(f, i) in features" :key="i" class="feature-item">
          <image class="deco-heart-feat" src="/static/images/deco-heart.svg" mode="aspectFit" />
          <view class="feature-dot"></view>
          <text class="feature-text">{{ f }}</text>
        </view>
      </view>
    </view>

    <!-- 客户案例 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">客户案例</text>
      </view>
      <view class="case-grid">
        <view v-for="(c, i) in cases" :key="i" class="case-card">
          <image class="case-img" :src="c.image" mode="aspectFill" />
          <image class="deco-corner-case" src="/static/images/deco-corner.svg" mode="aspectFit" />
          <text class="case-label">{{ c.label }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const templates = ref([
  { id: 1, name: '圆形立牌', image: '/static/images/template-round.png', price: '15' },
  { id: 2, name: '方形标牌', image: '/static/images/template-square.png', price: '20' },
  { id: 3, name: '异形装饰板', image: '/static/images/template-custom.png', price: '30' },
  { id: 4, name: '潮玩底座', image: '/static/images/template-base.png', price: '25' },
  { id: 5, name: '纪念牌', image: '/static/images/template-memorial.png', price: '35' }
])

const features = ref([
  '高精度 UV 平板打印，色彩鲜艳不褪色',
  '支持 1mm-20mm 多种厚度亚克力板',
  '白墨打底工艺，深色板材色彩依然饱满',
  '耐磨耐刮，户外使用可达 3-5 年',
  '小批量也接单，1 件起订无最低量限制',
  '打样 1-3 天出样，大货 5-10 天交付'
])

const cases = ref([
  { image: '/static/images/case-1.png', label: '潮玩品牌定制立牌' },
  { image: '/static/images/case-2.png', label: '企业纪念标牌' },
  { image: '/static/images/case-3.png', label: '活动主题装饰板' },
  { image: '/static/images/case-4.png', label: '个人定制纪念品' }
])

function goUpload() {
  uni.navigateTo({ url: '/pages/upload/upload' })
}
function goOrderList() {
  uni.navigateTo({ url: '/pages/user/user' })
}
function selectTemplate(item) {
  uni.navigateTo({ url: `/pages/upload/upload?templateId=${item.id}` })
}
function viewAll() {
  uni.showToast({ title: '更多模板开发中', icon: 'none' })
}
</script>

<style lang="scss" scoped>
.home-page { padding-bottom: 40rpx; background: linear-gradient(135deg, #F3C0C0 0%, #E8B8D0 30%, #C9BBD8 60%, #A8C4E0 100%); }

/* ===== 猫耳装饰 ===== */
.deco-nekomimi {
  position: absolute; top: 0; left: 50%; transform: translateX(-50%);
  width: 200rpx; height: 80rpx; z-index: 20; opacity: 0.85; pointer-events: none;
}

/* ===== Banner — 粉→紫→蓝渐变 + 漂浮SVG装饰 ===== */
.banner {
  height: 400rpx; position: relative; overflow: hidden;
  background: linear-gradient(135deg, #F38A88 0%, #E8B8D0 50%, #4FACCD 100%);
}
.deco-stars-row {
  position: absolute; top: 16rpx; left: 0; right: 0;
  height: 40rpx; z-index: 2; opacity: 0.7; pointer-events: none;
}
.deco-sakura-1 {
  position: absolute; top: 12%; right: 10%;
  width: 60rpx; height: 60rpx; z-index: 2; opacity: 0.7;
  animation: floatSakura 5s ease-in-out infinite; pointer-events: none;
}
.deco-sakura-2 {
  position: absolute; bottom: 15%; left: 8%;
  width: 50rpx; height: 50rpx; z-index: 2; opacity: 0.55;
  animation: floatSakura 4.5s ease-in-out 1.2s infinite; pointer-events: none;
}
@keyframes floatSakura {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-24rpx) rotate(12deg); }
}
.banner-overlay {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  display: flex; flex-direction: column; justify-content: center;
  padding: 60rpx; z-index: 1;
}
.banner-title { color: #fff; font-size: 48rpx; font-weight: bold; margin-bottom: 16rpx; text-shadow: 0 2rpx 8rpx rgba(243,138,136,0.5); }
.banner-sub { color: rgba(255,255,255,0.9); font-size: 28rpx; text-shadow: 0 1rpx 4rpx rgba(0,0,0,0.1); }

/* ===== 快速入口 — 毛玻璃+角标 ===== */
.quick-actions { display: flex; padding: 30rpx; gap: 20rpx; margin-top: -60rpx; position: relative; z-index: 10; }
.quick-card {
  flex: 1; background: rgba(255,255,255,0.85); border-radius: 20rpx; padding: 30rpx;
  box-shadow: 0 6rpx 24rpx rgba(243,138,136,0.15); text-align: center;
  backdrop-filter: blur(10rpx); position: relative; overflow: hidden;
  &.primary {
    background: linear-gradient(135deg, #F38A88, #F4A9A5);
    box-shadow: 0 6rpx 24rpx rgba(243,138,136,0.35);
    .quick-title, .quick-icon, .quick-desc { color: #fff; }
  }
}
.deco-tag-quick {
  position: absolute; top: -4rpx; right: -4rpx;
  width: 52rpx; height: 52rpx; opacity: 0.7; pointer-events: none; z-index: 2;
}
.quick-icon { font-size: 48rpx; display: block; margin-bottom: 10rpx; }
.quick-title { font-size: 30rpx; font-weight: bold; color: #333; display: block; }
.quick-desc { font-size: 22rpx; color: #999; margin-top: 6rpx; display: block; }

/* ===== 区块 ===== */
.section { padding: 30rpx; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20rpx; }
.section-title {
  font-size: 34rpx; font-weight: bold; color: #F38A88;
  border-left: 6rpx solid #F38A88; padding-left: 20rpx;
}
.section-more { font-size: 26rpx; color: #4FACCD; }

/* ===== 产品模板卡片 + 菱形贴纸 ===== */
.template-scroll { white-space: nowrap; }
.template-card {
  display: inline-block; width: 260rpx; margin-right: 20rpx;
  background: rgba(255,255,255,0.9); border-radius: 16rpx; overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(243,138,136,0.1);
  position: relative;
}
.deco-diamond-tpl {
  position: absolute; top: 8rpx; right: 8rpx;
  width: 40rpx; height: 40rpx; z-index: 2; opacity: 0.85; pointer-events: none;
}
.template-img { width: 260rpx; height: 260rpx; background: #FCE8EC; }
.template-info { padding: 16rpx; }
.template-name { font-size: 26rpx; color: #333; display: block; }
.template-price { font-size: 28rpx; color: #E67372; font-weight: bold; }

/* ===== 工艺优势 — 粉色渐变圆点 + 爱心点缀 ===== */
.feature-grid { display: flex; flex-wrap: wrap; gap: 16rpx; position: relative; }
.feature-item { display: flex; align-items: center; width: 100%; padding: 14rpx 0; position: relative; }
.deco-heart-feat {
  position: absolute; right: 0; top: 50%; transform: translateY(-50%);
  width: 36rpx; height: 36rpx; opacity: 0.25; pointer-events: none;
}
.feature-dot {
  width: 16rpx; height: 16rpx; border-radius: 50%;
  background: linear-gradient(135deg, #F38A88, #F4A9A5);
  margin-right: 16rpx; flex-shrink: 0;
  box-shadow: 0 0 8rpx rgba(243,138,136,0.4);
}
.feature-text { font-size: 26rpx; color: #555; }

/* ===== 客户案例 — 圆角+角标 ===== */
.case-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16rpx; }
.case-card {
  background: rgba(255,255,255,0.9); border-radius: 16rpx; overflow: hidden;
  border: 3rpx solid transparent;
  background-clip: padding-box;
  box-shadow: 0 0 0 3rpx rgba(243,138,136,0.15), 0 4rpx 16rpx rgba(243,138,136,0.1);
  transition: all 0.3s; position: relative;
}
.deco-corner-case {
  position: absolute; top: -2rpx; right: -2rpx;
  width: 40rpx; height: 40rpx; z-index: 3; opacity: 0.8; pointer-events: none;
}
.case-img { width: 100%; height: 200rpx; background: #FCE8EC; }
.case-label { font-size: 22rpx; color: #666; padding: 12rpx; display: block; text-align: center; }
</style>
