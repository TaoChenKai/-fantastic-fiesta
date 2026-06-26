<template>
  <view class="order-page">
    <!-- 收货信息 -->
    <view class="card">
      <text class="card-title">收货信息</text>
      <view class="form-item">
        <text class="form-label">联系人</text>
        <input class="form-input" v-model="contactName" placeholder="请输入姓名" />
      </view>
      <view class="form-item">
        <text class="form-label">手机号</text>
        <input class="form-input" v-model="contactPhone" type="number" placeholder="请输入手机号" />
      </view>
      <view class="form-item">
        <text class="form-label">收货地址</text>
        <textarea class="form-textarea" v-model="contactAddress" placeholder="请输入详细地址" />
      </view>
    </view>

    <!-- 订单明细 -->
    <view class="card">
      <text class="card-title">订单明细</text>
      <view class="order-detail">
        <view class="detail-row">
          <text class="detail-label">产品类型</text>
          <text class="detail-value">亚克力板 UV 定制印刷</text>
        </view>
        <view class="detail-row">
          <text class="detail-label">形状</text>
          <text class="detail-value">{{ shapeName }}</text>
        </view>
        <view class="detail-row">
          <text class="detail-label">尺寸</text>
          <text class="detail-value">{{ orderSize }}</text>
        </view>
        <view class="detail-row">
          <text class="detail-label">厚度</text>
          <text class="detail-value">{{ orderThickness }}</text>
        </view>
        <view class="detail-row">
          <text class="detail-label">数量</text>
          <text class="detail-value">{{ orderQty }} 件</text>
        </view>
      </view>
    </view>

    <!-- 价格明细 -->
    <view class="card">
      <text class="card-title">费用明细</text>
      <view class="price-rows">
        <view class="price-row">
          <text>产品单价</text>
          <text>¥{{ unitPrice.toFixed(2) }}</text>
        </view>
        <view class="price-row">
          <text>数量</text>
          <text>× {{ orderQty }}</text>
        </view>
        <view class="price-row">
          <text>运费</text>
          <text>¥15.00</text>
        </view>
        <view class="price-row total">
          <text>合计</text>
          <text>¥{{ (totalPrice + 15).toFixed(2) }}</text>
        </view>
      </view>
      <!-- 丝带分隔装饰 -->
      <image class="deco-ribbon" src="/static/images/deco-ribbon.svg" mode="aspectFit" />
    </view>

    <!-- 备注 -->
    <view class="card">
      <text class="card-title">备注</text>
      <textarea class="form-textarea" v-model="remark" placeholder="特殊要求请在此说明..." />
    </view>

    <!-- 底部提交 -->
    <view class="submit-bar">
      <view class="price-info">
        <text class="total-label">合计</text>
        <text class="total-value">¥{{ (totalPrice + 15).toFixed(2) }}</text>
      </view>
      <button class="submit-btn" @click="submitOrder">提交订单</button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const contactName = ref('')
const contactPhone = ref('')
const contactAddress = ref('')
const remark = ref('')

const orderShape = ref('round')
const orderSize = ref('10cm')
const orderThickness = ref('3mm')
const orderQty = ref(1)
const totalPrice = ref(0)

const unitPrice = computed(() => totalPrice.value / orderQty.value)
const shapeName = computed(() => {
  const map = { round: '圆形', square: '方形', custom: '异形' }
  return map[orderShape.value] || '圆形'
})

onMounted(() => {
  const pages = getCurrentPages()
  const prevPage = pages[pages.length - 2]
})

function submitOrder() {
  if (!contactName.value || !contactPhone.value || !contactAddress.value) {
    uni.showToast({ title: '请填写完整的收货信息', icon: 'none' })
    return
  }
  uni.showToast({ title: '订单已提交！', icon: 'success' })
  setTimeout(() => {
    uni.switchTab({ url: '/pages/user/user' })
  }, 1500)
}
</script>

<style lang="scss" scoped>
.order-page { padding: 30rpx; padding-bottom: 160rpx; background: linear-gradient(135deg, #F3C0C0 0%, #E8B8D0 35%, #C9BBD8 65%, #A8C4E0 100%); }

/* ===== 表单卡片 — 四色渐变装饰条 ===== */
.card {
  background: rgba(255,255,255,0.9); border-radius: 20rpx; padding: 30rpx;
  margin-bottom: 20rpx; position: relative; overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(243,138,136,0.1);
  backdrop-filter: blur(10rpx);
  /* 四色渐变顶部装饰条 */
  &::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 6rpx;
    background: linear-gradient(90deg, #F38A88, #F4A9A5, #E8B8D0, #4FACCD);
    border-radius: 20rpx 20rpx 0 0;
  }
}
.card-title {
  font-size: 30rpx; font-weight: bold; color: #F38A88; display: block;
  margin-bottom: 20rpx; border-left: 6rpx solid #F38A88; padding-left: 16rpx;
}
.form-item { margin-bottom: 20rpx; }
.form-label { font-size: 26rpx; color: #666; display: block; margin-bottom: 10rpx; }
.form-input {
  border: 2rpx solid #F3C0C0; border-radius: 12rpx; padding: 16rpx;
  font-size: 28rpx; width: 100%; box-sizing: border-box; background: #FCE8EC;
}
.form-textarea {
  border: 2rpx solid #F3C0C0; border-radius: 12rpx; padding: 16rpx;
  font-size: 28rpx; width: 100%; height: 120rpx; box-sizing: border-box; background: #FCE8EC;
}
.order-detail { padding: 0; }
.detail-row { display: flex; justify-content: space-between; padding: 16rpx 0; border-bottom: 1px solid #FCE8EC; }
.detail-label { font-size: 26rpx; color: #666; }
.detail-value { font-size: 26rpx; color: #333; }
.price-rows { padding: 0; }
.price-row { display: flex; justify-content: space-between; padding: 12rpx 0; font-size: 26rpx; color: #666; }
.price-row.total { font-weight: bold; color: #E67372; font-size: 30rpx; border-top: 2rpx solid #F3C0C0; margin-top: 10rpx; padding-top: 20rpx; }

/* 丝带分隔装饰 */
.deco-ribbon {
  display: block; margin: 16rpx auto 0; width: 100%; height: 24rpx; opacity: 0.4; pointer-events: none;
}

/* ===== 底部提交 — 粉蓝渐变 + 发光阴影 ===== */
.submit-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: rgba(255,255,255,0.95);
  display: flex; align-items: center; justify-content: space-between;
  padding: 24rpx 30rpx;
  border-top: 1px solid #F3C0C0;
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  backdrop-filter: blur(10rpx);
}
.total-label { font-size: 24rpx; color: #999; display: block; }
.total-value { font-size: 40rpx; color: #E67372; font-weight: bold; }
.submit-btn {
  background: linear-gradient(135deg, #F38A88, #4FACCD);
  color: #fff; border-radius: 40rpx; padding: 20rpx 50rpx; font-size: 30rpx; border: none;
  box-shadow: 0 6rpx 24rpx rgba(243,138,136,0.4);
}
</style>
