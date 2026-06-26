<template>
  <view class="home-page">
    <!-- Banner -->
    <view class="banner">
      <image class="banner-img" src="/static/images/banner.png" mode="aspectFill" />
      <view class="banner-overlay">
        <text class="banner-title">亚克力 UV 定制印刷</text>
        <text class="banner-sub">上传设计图 · 实时预览效果 · 一键下单生产</text>
      </view>
    </view>

    <!-- 快速入口 -->
    <view class="quick-actions">
      <view class="quick-card primary" @click="goUpload">
        <text class="quick-icon">+</text>
        <text class="quick-title">开始定制</text>
        <text class="quick-desc">上传图片立即预览</text>
      </view>
      <view class="quick-card" @click="goOrderList">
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
.home-page { padding-bottom: 40rpx; background: linear-gradient(180deg, #FFF0F5 0%, #F8E8FF 30%, #FFF5F7 100%); }

/* ===== Banner — 粉紫渐变 + 漂浮星星动画 ===== */
.banner {
  height: 400rpx; position: relative; overflow: hidden;
  background: linear-gradient(135deg, #FF6B9D 0%, #C9B1FF 50%, #87CEEB 100%);
}
/* 漂浮星星 */
.banner::before,
.banner::after {
  content: '⭐';
  position: absolute; color: rgba(255,255,255,0.6); font-size: 24rpx;
  animation: floatStar1 4s ease-in-out infinite;
  pointer-events: none;
}
.banner::before { top: 20%; left: 10%; animation-delay: 0s; }
.banner::after { top: 30%; right: 15%; animation-delay: 1.5s; content: '💫'; font-size: 36rpx; }
@keyframes floatStar1 {
  0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.5; }
  50% { transform: translateY(-30rpx) rotate(20deg); opacity: 1; }
}
.banner-overlay {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  display: flex; flex-direction: column; justify-content: center;
  padding: 60rpx; z-index: 1;
}
.banner-title { color: #fff; font-size: 48rpx; font-weight: bold; margin-bottom: 16rpx; text-shadow: 0 2rpx 8rpx rgba(255,107,157,0.5); }
.banner-sub { color: rgba(255,255,255,0.9); font-size: 28rpx; text-shadow: 0 1rpx 4rpx rgba(0,0,0,0.1); }

/* ===== 快速入口 ===== */
.quick-actions { display: flex; padding: 30rpx; gap: 20rpx; margin-top: -60rpx; position: relative; z-index: 10; }
.quick-card {
  flex: 1; background: rgba(255,255,255,0.85); border-radius: 20rpx; padding: 30rpx;
  box-shadow: 0 6rpx 24rpx rgba(255,107,157,0.15); text-align: center;
  backdrop-filter: blur(10rpx); position: relative; overflow: hidden;
  /* 贴纸角标 */
  &::after {
    content: '🌸';
    position: absolute; top: -10rpx; right: -10rpx; font-size: 32rpx;
    opacity: 0.6; pointer-events: none;
  }
  &.primary {
    background: linear-gradient(135deg, #FF6B9D, #FF8C69);
    box-shadow: 0 6rpx 24rpx rgba(255,107,157,0.35);
    .quick-title, .quick-icon, .quick-desc { color: #fff; }
    &::after { content: '🎀'; }
  }
}
.quick-icon { font-size: 48rpx; display: block; margin-bottom: 10rpx; }
.quick-title { font-size: 30rpx; font-weight: bold; color: #333; display: block; }
.quick-desc { font-size: 22rpx; color: #999; margin-top: 6rpx; display: block; }

/* ===== 区块 ===== */
.section { padding: 30rpx; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20rpx; }
.section-title {
  font-size: 34rpx; font-weight: bold; color: #FF6B9D;
  border-left: 6rpx solid #FF6B9D; padding-left: 20rpx;
}
.section-more { font-size: 26rpx; color: #FF8C69; }

/* ===== 产品模板卡片 ===== */
.template-scroll { white-space: nowrap; }
.template-card {
  display: inline-block; width: 260rpx; margin-right: 20rpx;
  background: rgba(255,255,255,0.9); border-radius: 16rpx; overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(255,107,157,0.1);
  position: relative;
  /* 彩色标签贴纸 */
  &::before {
    content: ''; position: absolute; top: 8rpx; right: 8rpx;
    width: 48rpx; height: 32rpx; background: linear-gradient(135deg, #FF6B9D, #FF8C69);
    border-radius: 6rpx; z-index: 2; opacity: 0.9;
    clip-path: polygon(20% 0%, 80% 0%, 100% 50%, 80% 100%, 20% 100%, 0% 50%);
    transform: rotate(15deg);
  }
}
.template-img { width: 260rpx; height: 260rpx; background: #FFE4EC; }
.template-info { padding: 16rpx; }
.template-name { font-size: 26rpx; color: #333; display: block; }
.template-price { font-size: 28rpx; color: #FF4081; font-weight: bold; }

/* ===== 工艺优势 — 粉色圆点列表 ===== */
.feature-grid { display: flex; flex-wrap: wrap; gap: 16rpx; }
.feature-item { display: flex; align-items: center; width: 100%; padding: 14rpx 0; }
.feature-dot {
  width: 16rpx; height: 16rpx; border-radius: 50%;
  background: linear-gradient(135deg, #FF6B9D, #FF8C69);
  margin-right: 16rpx; flex-shrink: 0;
  box-shadow: 0 0 8rpx rgba(255,107,157,0.4);
}
.feature-text { font-size: 26rpx; color: #555; }

/* ===== 客户案例 — 圆角发光边框 ===== */
.case-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16rpx; }
.case-card {
  background: rgba(255,255,255,0.9); border-radius: 16rpx; overflow: hidden;
  border: 3rpx solid transparent;
  background-clip: padding-box;
  box-shadow: 0 0 0 3rpx rgba(255,107,157,0.15), 0 4rpx 16rpx rgba(255,107,157,0.1);
  transition: all 0.3s;
}
.case-img { width: 100%; height: 200rpx; background: #FFE4EC; }
.case-label { font-size: 22rpx; color: #666; padding: 12rpx; display: block; text-align: center; }
</style>
