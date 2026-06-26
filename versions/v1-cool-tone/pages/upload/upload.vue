<template>
  <view class="upload-page">
    <!-- 步骤指示器 -->
    <view class="steps">
      <view class="step active">
        <view class="step-num">1</view>
        <text class="step-text">上传图片</text>
      </view>
      <view class="step-line"></view>
      <view class="step">
        <view class="step-num">2</view>
        <text class="step-text">选择规格</text>
      </view>
      <view class="step-line"></view>
      <view class="step">
        <view class="step-num">3</view>
        <text class="step-text">确认下单</text>
      </view>
    </view>

    <!-- 图片上传区 -->
    <view class="upload-area">
      <view class="upload-box" @click="chooseImage" v-if="!uploadedImage">
        <text class="upload-icon">+</text>
        <text class="upload-hint">点击上传设计图</text>
        <text class="upload-sub">支持 JPG / PNG / PSD / AI 格式</text>
      </view>
      <view class="preview-box" v-else>
        <image class="preview-image" :src="uploadedImage" mode="widthFix" />
        <view class="preview-actions">
          <button class="btn-outline" size="mini" @click="chooseImage">重新选择</button>
          <button class="btn-primary" size="mini" @click="goPreview">下一步 · 查看效果</button>
        </view>
      </view>
    </view>

    <!-- 快捷模板选择 -->
    <view class="template-bar" v-if="!uploadedImage">
      <text class="bar-title">或选择预设模板开始</text>
      <scroll-view scroll-x class="bar-scroll">
        <view v-for="(t, i) in quickTemplates" :key="i" class="bar-item" @click="useTemplate(t)">
          <view class="bar-thumb" :style="{ background: t.color }"></view>
          <text class="bar-name">{{ t.name }}</text>
        </view>
      </scroll-view>
    </view>

    <!-- 上传说明 -->
    <view class="tips-card">
      <text class="tips-title">上传须知</text>
      <text class="tips-item">• 建议分辨率不低于 300 DPI，确保印刷清晰</text>
      <text class="tips-item">• 支持透明背景 PNG，保留设计细节</text>
      <text class="tips-item">• 文件大小不超过 50MB</text>
      <text class="tips-item">• 上传后可在线预览 UV 打印效果</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const uploadedImage = ref('')
const quickTemplates = ref([
  { name: '圆形', color: '#FFD1C1' },
  { name: '方形', color: '#C9B1FF' },
  { name: '异形', color: '#87CEEB' },
  { name: '长条', color: '#FFE4EC' },
  { name: '椭圆', color: '#FFB6C1' }
])

function chooseImage() {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    success: (res) => {
      uploadedImage.value = res.tempFilePaths[0]
    },
    fail: () => {
      uni.showToast({ title: '请授予相册权限', icon: 'none' })
    }
  })
}

function useTemplate(tpl) {
  uni.showToast({ title: `已选择「${tpl.name}」模板`, icon: 'none' })
}

function goPreview() {
  uni.navigateTo({ url: `/pages/preview/preview?image=${encodeURIComponent(uploadedImage.value)}` })
}
</script>

<style lang="scss" scoped>
.upload-page { padding: 30rpx; min-height: 100vh; background: linear-gradient(180deg, #FFF0F5 0%, #F8E8FF 100%); }

/* ===== 步骤指示器 — 粉色渐变圆形数字 ===== */
.steps { display: flex; align-items: center; justify-content: center; margin-bottom: 40rpx; }
.step { display: flex; flex-direction: column; align-items: center; }
.step-num {
  width: 56rpx; height: 56rpx; border-radius: 50%; text-align: center; line-height: 56rpx;
  font-size: 26rpx; background: #FFE4EC; color: #FF8C69; font-weight: bold;
  box-shadow: 0 2rpx 8rpx rgba(255,107,157,0.15);
}
.step.active .step-num {
  background: linear-gradient(135deg, #FF6B9D, #FF8C69);
  color: #fff; box-shadow: 0 4rpx 16rpx rgba(255,107,157,0.35);
}
.step-text { font-size: 22rpx; color: #999; margin-top: 8rpx; }
.step.active .step-text { color: #FF6B9D; }
.step-line { width: 80rpx; height: 2rpx; background: #FFD1C1; margin: 0 10rpx; margin-bottom: 30rpx; }

/* ===== 上传区 — 粉色虚线边框 + 可爱风格 ===== */
.upload-area { margin-bottom: 30rpx; }
.upload-box {
  height: 500rpx; border: 3rpx dashed #FF8C69; border-radius: 24rpx;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  background: rgba(255,255,255,0.6); position: relative;
  backdrop-filter: blur(10rpx);
}
/* 装饰小星星 */
.upload-box::before {
  content: '🎨'; position: absolute; top: 30rpx; left: 40rpx;
  font-size: 36rpx; opacity: 0.3; pointer-events: none;
}
.upload-box::after {
  content: '✨'; position: absolute; bottom: 40rpx; right: 50rpx;
  font-size: 32rpx; opacity: 0.3; pointer-events: none;
  animation: sparkleStar 2s ease-in-out infinite;
}
.upload-icon {
  font-size: 80rpx; color: #FF6B9D; margin-bottom: 20rpx;
  width: 100rpx; height: 100rpx; line-height: 100rpx; text-align: center;
  background: linear-gradient(135deg, #FFD1C1, #FFE4EC);
  border-radius: 50%; font-weight: 300;
}
.upload-hint { font-size: 30rpx; color: #333; margin-bottom: 10rpx; }
.upload-sub { font-size: 24rpx; color: #FF8C69; }
.preview-box { background: rgba(255,255,255,0.95); border-radius: 20rpx; overflow: hidden; box-shadow: 0 4rpx 20rpx rgba(255,107,157,0.12); }
.preview-image { width: 100%; max-height: 600rpx; }
.preview-actions { display: flex; gap: 20rpx; padding: 20rpx; justify-content: center; }
.btn-outline {
  border: 2rpx solid #FF6B9D; color: #FF6B9D; background: rgba(255,255,255,0.8);
  border-radius: 24rpx; padding: 12rpx 30rpx; font-size: 26rpx;
}
.btn-primary {
  background: linear-gradient(135deg, #FF6B9D, #FF8C69);
  color: #fff; border-radius: 24rpx; padding: 12rpx 30rpx; font-size: 26rpx; border: none;
  box-shadow: 0 4rpx 16rpx rgba(255,107,157,0.3);
}

/* ===== 模板选择 — 糖果色圆角色块 ===== */
.template-bar { margin-bottom: 30rpx; }
.bar-title { font-size: 26rpx; color: #FF6B9D; margin-bottom: 16rpx; display: block; }
.bar-scroll { white-space: nowrap; }
.bar-item { display: inline-block; width: 140rpx; margin-right: 16rpx; text-align: center; }
.bar-thumb {
  width: 120rpx; height: 120rpx; border-radius: 50%; margin: 0 auto 10rpx;
  box-shadow: 0 4rpx 12rpx rgba(255,107,157,0.15);
  border: 3rpx solid rgba(255,255,255,0.8);
}
.bar-name { font-size: 22rpx; color: #FF8C69; }

/* ===== 上传说明 ===== */
.tips-card {
  background: rgba(255,255,255,0.85); border-radius: 16rpx; padding: 30rpx;
  box-shadow: 0 4rpx 16rpx rgba(255,107,157,0.08);
  backdrop-filter: blur(10rpx);
}
.tips-title { font-size: 28rpx; font-weight: bold; color: #FF6B9D; display: block; margin-bottom: 16rpx; }
.tips-item { font-size: 24rpx; color: #666; display: block; margin-bottom: 10rpx; }
</style>
