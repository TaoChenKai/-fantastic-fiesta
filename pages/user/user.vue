<template>
  <view class="user-page">
    <view class="user-header">
      <image class="deco-stars-row" src="/static/images/deco-stars-row.svg" mode="aspectFit" />
      <view class="avatar-area">
        <view class="avatar">👤</view>
        <image class="deco-chibi" src="/static/images/deco-chibi.svg" mode="aspectFit" />
      </view>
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
.user-page { min-height: 100vh; background: linear-gradient(135deg, #F3C0C0 0%, #E8B8D0 35%, #C9BBD8 65%, #A8C4E0 100%); }

/* ===== 头像区域 — 粉紫蓝渐变 + 星星排 + 萌系角色 ===== */
.user-header {
  background: linear-gradient(135deg, #F38A88 0%, #E8B8D0 50%, #4FACCD 100%);
  padding: 60rpx 30rpx 40rpx; display: flex; flex-direction: column; align-items: center;
  position: relative; overflow: hidden;
}
.deco-stars-row {
  position: absolute; top: 12rpx; left: 0; right: 0;
  height: 36rpx; opacity: 0.4; pointer-events: none; z-index: 0;
}
.avatar-area {
  position: relative; z-index: 1; display: flex; align-items: flex-end; gap: -10rpx;
}
.avatar {
  font-size: 80rpx; margin-bottom: 16rpx;
  width: 130rpx; height: 130rpx; line-height: 130rpx; text-align: center;
  background: rgba(255,255,255,0.3); border-radius: 50%;
  border: 3rpx solid rgba(255,255,255,0.5);
}
.deco-chibi {
  position: absolute; bottom: 0; right: -50rpx;
  width: 80rpx; height: 80rpx; opacity: 0.85; pointer-events: none;
}
.user-name { font-size: 34rpx; color: #fff; font-weight: bold; position: relative; z-index: 1; }
.user-phone { font-size: 24rpx; color: rgba(255,255,255,0.75); margin-top: 8rpx; position: relative; z-index: 1; }

/* ===== 菜单 — 粉红分隔线 + 点击态 ===== */
.menu-section {
  background: rgba(255,255,255,0.9); margin: 20rpx 30rpx;
  border-radius: 20rpx; overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(243,138,136,0.1);
  backdrop-filter: blur(10rpx);
}
.menu-item {
  display: flex; justify-content: space-between; padding: 30rpx;
  border-bottom: 1rpx solid #F3C0C0; position: relative;
  transition: background 0.2s;
  &:last-child { border-bottom: none; }
  &:active { background: #FCE8EC; }
}
.menu-text { font-size: 28rpx; color: #333; }
.menu-arrow { font-size: 28rpx; color: #F4A9A5; }
</style>
