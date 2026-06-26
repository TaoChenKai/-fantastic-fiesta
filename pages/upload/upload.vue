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
        <!-- 星星装饰 -->
        <image class="deco-star-ul" src="/static/images/deco-star.svg" mode="aspectFit" />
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
      <!-- 气泡装饰 -->
      <image class="deco-bubble-tpl" src="/static/images/deco-bubble.svg" mode="aspectFit" />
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
  { name: '圆形', color: '#F4A9A5' },
  { name: '方形', color: '#E8B8D0' },
  { name: '异形', color: '#C9BBD8' },
  { name: '长条', color: '#A8C4E0' },
  { name: '椭圆', color: '#4FACCD' }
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
.upload-page { padding: 30rpx; min-height: 100vh; background: linear-gradient(135deg, #F3C0C0 0%, #E8B8D0 35%, #C9BBD8 65%, #A8C4E0 100%); }

/* ===== 步骤指示器 — 珊瑚粉渐变圆形数字 ===== */
.steps { display: flex; align-items: center; justify-content: center; margin-bottom: 40rpx; }
.step { display: flex; flex-direction: column; align-items: center; }
.step-num {
  width: 56rpx; height: 56rpx; border-radius: 50%; text-align: center; line-height: 56rpx;
  font-size: 26rpx; background: #FCE8EC; color: #F4A9A5; font-weight: bold;
  box-shadow: 0 2rpx 8rpx rgba(243,138,136,0.15);
}
.step.active .step-num {
  background: linear-gradient(135deg, #F38A88, #F4A9A5);
  color: #fff; box-shadow: 0 4rpx 16rpx rgba(243,138,136,0.35);
}
.step-text { font-size: 22rpx; color: #999; margin-top: 8rpx; }
.step.active .step-text { color: #F38A88; }
.step-line { width: 80rpx; height: 2rpx; background: #F3C0C0; margin: 0 10rpx; margin-bottom: 30rpx; }

/* ===== 上传区 — 粉红虚线边框 + 星星装饰 ===== */
.upload-area { margin-bottom: 30rpx; }
.upload-box {
  height: 500rpx; border: 3rpx dashed #F38A88; border-radius: 24rpx;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  background: rgba(255,255,255,0.6); position: relative;
  backdrop-filter: blur(10rpx);
}
.deco-star-ul {
  position: absolute; top: 24rpx; left: 32rpx;
  width: 44rpx; height: 44rpx; opacity: 0.35; pointer-events: none;
  animation: sparkleStar 2s ease-in-out infinite;
}
.upload-icon {
  font-size: 80rpx; color: #F38A88; margin-bottom: 20rpx;
  width: 100rpx; height: 100rpx; line-height: 100rpx; text-align: center;
  background: linear-gradient(135deg, #F3C0C0, #FCE8EC);
  border-radius: 50%; font-weight: 300;
}
.upload-hint { font-size: 30rpx; color: #333; margin-bottom: 10rpx; }
.upload-sub { font-size: 24rpx; color: #F38A88; }
.preview-box { background: rgba(255,255,255,0.95); border-radius: 20rpx; overflow: hidden; box-shadow: 0 4rpx 20rpx rgba(243,138,136,0.12); }
.preview-image { width: 100%; max-height: 600rpx; }
.preview-actions { display: flex; gap: 20rpx; padding: 20rpx; justify-content: center; }
.btn-outline {
  border: 2rpx solid #F38A88; color: #F38A88; background: rgba(255,255,255,0.8);
  border-radius: 24rpx; padding: 12rpx 30rpx; font-size: 26rpx;
}
.btn-primary {
  background: linear-gradient(135deg, #F38A88, #F4A9A5);
  color: #fff; border-radius: 24rpx; padding: 12rpx 30rpx; font-size: 26rpx; border: none;
  box-shadow: 0 4rpx 16rpx rgba(243,138,136,0.3);
}

/* ===== 模板选择 — 间色圆球 ===== */
.template-bar { margin-bottom: 30rpx; position: relative; }
.bar-title { font-size: 26rpx; color: #F38A88; margin-bottom: 16rpx; display: block; }
.bar-scroll { white-space: nowrap; }
.bar-item { display: inline-block; width: 140rpx; margin-right: 16rpx; text-align: center; }
.bar-thumb {
  width: 120rpx; height: 120rpx; border-radius: 50%; margin: 0 auto 10rpx;
  box-shadow: 0 4rpx 12rpx rgba(243,138,136,0.15);
  border: 3rpx solid rgba(255,255,255,0.8);
}
.bar-name { font-size: 22rpx; color: #E67372; }
.deco-bubble-tpl {
  position: absolute; bottom: -10rpx; right: 10rpx;
  width: 56rpx; height: 56rpx; opacity: 0.4; pointer-events: none;
}

/* ===== 上传说明 ===== */
.tips-card {
  background: rgba(255,255,255,0.85); border-radius: 16rpx; padding: 30rpx;
  box-shadow: 0 4rpx 16rpx rgba(243,138,136,0.08);
  backdrop-filter: blur(10rpx);
}
.tips-title { font-size: 28rpx; font-weight: bold; color: #F38A88; display: block; margin-bottom: 16rpx; }
.tips-item { font-size: 24rpx; color: #666; display: block; margin-bottom: 10rpx; }
</style>
