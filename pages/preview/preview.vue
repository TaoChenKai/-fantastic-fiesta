<template>
  <view class="preview-page">
    <!-- 预览区 -->
    <view class="preview-area">
      <!-- 光点粒子浮动 -->
      <image class="deco-particles" src="/static/images/deco-particles.svg" mode="aspectFit" />
      <view class="preview-frame">
        <!-- 亚克力板底座模拟 -->
        <view class="acrylic-base">
          <view class="acrylic-shine"></view>
          <!-- 用户图片叠加到亚克力板上 -->
          <image
            v-if="userImage"
            class="user-design"
            :src="userImage"
            mode="aspectFit"
          />
          <text v-else class="no-image">请先上传设计图</text>
        </view>
        <text class="preview-label">UV 印刷效果预览（亚克力板）</text>
      </view>
    </view>

    <!-- 规格选择 -->
    <view class="spec-panel">
      <text class="spec-title">选择产品规格</text>

      <!-- 形状 -->
      <view class="spec-row">
        <text class="spec-label">形状</text>
        <view class="spec-options">
          <view
            v-for="(s, i) in shapes"
            :key="i"
            class="spec-option"
            :class="{ selected: selectedShape === s.value }"
            @click="selectedShape = s.value"
          >
            <text>{{ s.label }}</text>
          </view>
        </view>
      </view>

      <!-- 尺寸 -->
      <view class="spec-row">
        <text class="spec-label">尺寸</text>
        <view class="spec-options">
          <view
            v-for="(s, i) in sizes"
            :key="i"
            class="spec-option"
            :class="{ selected: selectedSize === s.value }"
            @click="selectedSize = s.value"
          >
            <text>{{ s.label }}</text>
          </view>
        </view>
      </view>

      <!-- 厚度 -->
      <view class="spec-row">
        <text class="spec-label">厚度</text>
        <view class="spec-options">
          <view
            v-for="(t, i) in thicknesses"
            :key="i"
            class="spec-option"
            :class="{ selected: selectedThickness === t.value }"
            @click="selectedThickness = t.value"
          >
            <text>{{ t.label }}</text>
          </view>
        </view>
      </view>

      <!-- 数量 -->
      <view class="spec-row">
        <text class="spec-label">数量</text>
        <view class="quantity-control">
          <button class="qty-btn" @click="qty > 1 && qty--">-</button>
          <text class="qty-value">{{ qty }}</text>
          <button class="qty-btn" @click="qty++">+</button>
        </view>
      </view>
      <!-- 对话气泡装饰 -->
      <image class="deco-speech-sp" src="/static/images/deco-speech.svg" mode="aspectFit" />
    </view>

    <!-- 报价 -->
    <view class="price-bar">
      <view class="price-info">
        <text class="price-label">预估总价</text>
        <text class="price-value">¥{{ totalPrice.toFixed(2) }}</text>
      </view>
      <button class="order-btn" @click="goOrder">立即下单</button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const userImage = ref('')
const selectedShape = ref('round')
const selectedSize = ref('10cm')
const selectedThickness = ref('3mm')
const qty = ref(1)

const shapes = [
  { label: '圆形', value: 'round' },
  { label: '方形', value: 'square' },
  { label: '异形', value: 'custom' }
]

const sizes = [
  { label: '10cm', value: '10cm' },
  { label: '15cm', value: '15cm' },
  { label: '20cm', value: '20cm' },
  { label: '30cm', value: '30cm' }
]

const thicknesses = [
  { label: '2mm', value: '2mm' },
  { label: '3mm', value: '3mm' },
  { label: '5mm', value: '5mm' },
  { label: '8mm', value: '8mm' },
  { label: '10mm', value: '10mm' }
]

const priceMap = {
  'round-10cm-2mm': 12, 'round-10cm-3mm': 15, 'round-10cm-5mm': 20,
  'round-15cm-2mm': 18, 'round-15cm-3mm': 22, 'round-15cm-5mm': 30,
  'round-20cm-2mm': 28, 'round-20cm-3mm': 35, 'round-20cm-5mm': 48,
  'square-10cm-2mm': 15, 'square-10cm-3mm': 18, 'square-10cm-5mm': 25,
  'square-15cm-2mm': 22, 'square-15cm-3mm': 28, 'square-15cm-5mm': 38,
  'square-20cm-2mm': 35, 'square-20cm-3mm': 45, 'square-20cm-5mm': 60,
  'custom-10cm-2mm': 20, 'custom-10cm-3mm': 25, 'custom-10cm-5mm': 35,
  'custom-15cm-2mm': 30, 'custom-15cm-3mm': 38, 'custom-15cm-5mm': 52,
  'custom-20cm-2mm': 48, 'custom-20cm-3mm': 60, 'custom-20cm-5mm': 80
}

const totalPrice = computed(() => {
  const key = `${selectedShape.value}-${selectedSize.value}-${selectedThickness.value}`
  const unitPrice = priceMap[key] || 25
  return unitPrice * qty.value
})

onMounted(() => {
  const pages = getCurrentPages()
  const prevPage = pages[pages.length - 2]
})

function goOrder() {
  uni.navigateTo({
    url: `/pages/order/order?shape=${selectedShape.value}&size=${selectedSize.value}&thickness=${selectedThickness.value}&qty=${qty.value}&price=${totalPrice.value}`
  })
}
</script>

<style lang="scss" scoped>
.preview-page { padding-bottom: 140rpx; background: linear-gradient(135deg, #F3C0C0 0%, #E8B8D0 35%, #C9BBD8 65%, #A8C4E0 100%); }

/* ===== 预览区 — 粉紫蓝渐变 + 光点浮动 ===== */
.preview-area {
  padding: 30rpx;
  background: linear-gradient(135deg, #F38A88 0%, #E8B8D0 40%, #C9BBD8 70%, #4FACCD 100%);
  position: relative; overflow: hidden;
}
.deco-particles {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  width: 100%; height: 100%; z-index: 0; opacity: 0.5; pointer-events: none;
}
.preview-frame { text-align: center; position: relative; z-index: 1; }
.acrylic-base {
  width: 500rpx; height: 500rpx; margin: 0 auto; position: relative;
  background: linear-gradient(135deg, rgba(243,192,192,0.25) 0%, rgba(232,184,208,0.15) 35%, rgba(201,187,216,0.2) 65%, rgba(243,192,192,0.25) 100%);
  border-radius: 16rpx; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  border: 2rpx solid rgba(255,255,255,0.15);
}
.acrylic-shine {
  position: absolute; top: -50%; left: -50%; width: 200%; height: 200%;
  background: linear-gradient(45deg, transparent 40%, rgba(243,138,136,0.15) 50%, transparent 60%);
  animation: shine 3s infinite;
}
@keyframes shine {
  0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
  100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
}
.user-design { width: 80%; height: 80%; z-index: 2; position: relative; border-radius: 8rpx; }
.no-image { color: rgba(255,255,255,0.5); font-size: 28rpx; z-index: 2; position: relative; }
.preview-label { color: rgba(255,255,255,0.7); font-size: 24rpx; margin-top: 20rpx; display: block; }

/* ===== 规格面板 ===== */
.spec-panel {
  background: rgba(255,255,255,0.9); margin: 20rpx 30rpx;
  border-radius: 20rpx; padding: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(243,138,136,0.1);
  backdrop-filter: blur(10rpx); position: relative;
}
.deco-speech-sp {
  position: absolute; bottom: 12rpx; right: 16rpx;
  width: 56rpx; height: 56rpx; opacity: 0.35; pointer-events: none;
}
.spec-title { font-size: 30rpx; font-weight: bold; color: #F38A88; display: block; margin-bottom: 24rpx; }
.spec-row { margin-bottom: 24rpx; }
.spec-label { font-size: 26rpx; color: #666; display: block; margin-bottom: 12rpx; }
.spec-options { display: flex; flex-wrap: wrap; gap: 16rpx; }
.spec-option {
  padding: 10rpx 28rpx; border-radius: 24rpx; border: 2rpx solid #F3C0C0;
  font-size: 24rpx; color: #F4A9A5; background: #FFF5F7;
  &.selected { border-color: #F38A88; background: #F38A88; color: #fff; box-shadow: 0 2rpx 12rpx rgba(243,138,136,0.3); }
}
.quantity-control { display: flex; align-items: center; gap: 20rpx; }
.qty-btn {
  width: 64rpx; height: 64rpx; border-radius: 50%; border: 2rpx solid #F3C0C0;
  background: #fff; font-size: 32rpx; line-height: 64rpx; text-align: center; padding: 0; color: #F38A88;
}
.qty-value { font-size: 36rpx; font-weight: bold; min-width: 60rpx; text-align: center; color: #E67372; }

/* ===== 报价栏 ===== */
.price-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: rgba(255,255,255,0.95);
  display: flex; align-items: center; justify-content: space-between;
  padding: 24rpx 30rpx;
  border-top: 1px solid #F3C0C0;
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  backdrop-filter: blur(10rpx);
}
.price-label { font-size: 24rpx; color: #999; display: block; }
.price-value { font-size: 40rpx; color: #E67372; font-weight: bold; }
.order-btn {
  background: linear-gradient(135deg, #F38A88, #4FACCD);
  color: #fff; border-radius: 40rpx;
  padding: 20rpx 50rpx; font-size: 30rpx; border: none;
  box-shadow: 0 6rpx 24rpx rgba(243,138,136,0.4);
}
</style>
