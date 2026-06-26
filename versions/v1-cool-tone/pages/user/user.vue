<template>
  <view class="user-page">
    <view class="user-header">
      <view class="avatar">👤</view>
      <text class="user-name">未登录</text>
      <text class="user-phone" @click="goLogin">点击登录 / 注册</text>
    </view>

    <view class="menu-section">
      <view class="menu-item" @click="showToast('开发中')">
        <text class="menu-text">我的订单</text>
        <text class="menu-arrow">→</text>
      </view>
      <view class="menu-item" @click="showToast('开发中')">
        <text class="menu-text">收货地址</text>
        <text class="menu-arrow">→</text>
      </view>
      <view class="menu-item" @click="showToast('开发中')">
        <text class="menu-text">设计历史</text>
        <text class="menu-arrow">→</text>
      </view>
      <view class="menu-item" @click="showToast('开发中')">
        <text class="menu-text">联系客服</text>
        <text class="menu-arrow">→</text>
      </view>
    </view>
  </view>
</template>

<script setup>
function goLogin() {
  uni.navigateTo({ url: '/pages/login/login' })
}
function showToast(msg) {
  uni.showToast({ title: msg, icon: 'none' })
}
</script>

<style lang="scss" scoped>
.user-page { min-height: 100vh; background: linear-gradient(180deg, #FFF0F5 0%, #F8E8FF 100%); }

/* ===== 头像区域 — 粉紫渐变背景 ===== */
.user-header {
  background: linear-gradient(135deg, #FF6B9D 0%, #C9B1FF 50%, #87CEEB 100%);
  padding: 60rpx 30rpx 40rpx; display: flex; flex-direction: column; align-items: center;
  position: relative; overflow: hidden;
}
/* 装饰星星 */
.user-header::before {
  content: '⭐💫✨';
  position: absolute; top: 20rpx; left: 0; right: 0;
  font-size: 20rpx; letter-spacing: 60rpx; opacity: 0.3;
  text-align: center; pointer-events: none;
}
.user-header::after {
  content: '🌸🎀💕';
  position: absolute; bottom: 10rpx; left: 0; right: 0;
  font-size: 24rpx; letter-spacing: 80rpx; opacity: 0.25;
  text-align: center; pointer-events: none;
}
.avatar {
  font-size: 80rpx; margin-bottom: 16rpx;
  width: 130rpx; height: 130rpx; line-height: 130rpx; text-align: center;
  background: rgba(255,255,255,0.3); border-radius: 50%;
  border: 3rpx solid rgba(255,255,255,0.5);
}
.user-name { font-size: 34rpx; color: #fff; font-weight: bold; position: relative; z-index: 1; }
.user-phone { font-size: 24rpx; color: rgba(255,255,255,0.75); margin-top: 8rpx; position: relative; z-index: 1; }

/* ===== 菜单 — 柔和分隔线 + hover 效果 ===== */
.menu-section {
  background: rgba(255,255,255,0.9); margin: 20rpx 30rpx;
  border-radius: 20rpx; overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(255,107,157,0.1);
  backdrop-filter: blur(10rpx);
}
.menu-item {
  display: flex; justify-content: space-between; padding: 30rpx;
  border-bottom: 1rpx solid #FFE4EC; position: relative;
  transition: background 0.2s;
  &:last-child { border-bottom: none; }
  /* hover 效果（点击态） */
  &:active { background: #FFF0F5; }
}
.menu-text { font-size: 28rpx; color: #333; }
.menu-arrow { font-size: 28rpx; color: #FFB6C1; }
</style>
