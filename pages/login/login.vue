<template>
  <view class="login-page">
    <!-- 樱花装饰 -->
    <image class="deco-sakura-l1" src="/static/images/deco-sakura.svg" mode="aspectFit" />
    <image class="deco-sakura-l2" src="/static/images/deco-sakura.svg" mode="aspectFit" />
    <!-- 星星装饰 -->
    <image class="deco-star-l1" src="/static/images/deco-star.svg" mode="aspectFit" />
    <image class="deco-star-l2" src="/static/images/deco-star.svg" mode="aspectFit" />
    <!-- 气泡装饰 -->
    <image class="deco-bubble-l" src="/static/images/deco-bubble.svg" mode="aspectFit" />

    <view class="login-header">
      <text class="login-logo">亚克力定制工厂</text>
      <text class="login-slogan">上传设计 · 预览效果 · 一键下单</text>
    </view>
    <view class="login-form">
      <view class="form-item">
        <text class="form-label">手机号</text>
        <input class="form-input" v-model="phone" type="number" placeholder="请输入手机号" maxlength="11" />
      </view>
      <view class="form-item">
        <text class="form-label">验证码</text>
        <view class="code-row">
          <input class="form-input code-input" v-model="code" type="number" placeholder="请输入验证码" maxlength="6" />
          <button class="code-btn" @click="sendCode" :disabled="countdown > 0">
            {{ countdown > 0 ? countdown + 's' : '获取验证码' }}
          </button>
        </view>
      </view>
      <button class="login-btn" @click="doLogin">登录 / 注册</button>
      <view class="agreement">
        <text>登录即表示同意</text>
        <text class="link">《用户协议》</text>
        <text>和</text>
        <text class="link">《隐私政策》</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const phone = ref('')
const code = ref('')
const countdown = ref(0)

function sendCode() {
  if (!/^1[3-9]\d{9}$/.test(phone.value)) {
    uni.showToast({ title: '请输入正确的手机号', icon: 'none' })
    return
  }
  countdown.value = 60
  const timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) clearInterval(timer)
  }, 1000)
  uni.showToast({ title: '验证码已发送', icon: 'success' })
}

function doLogin() {
  if (!phone.value || !code.value) {
    uni.showToast({ title: '请填写手机号和验证码', icon: 'none' })
    return
  }
  uni.showToast({ title: '登录成功', icon: 'success' })
  setTimeout(() => {
    uni.switchTab({ url: '/pages/index/index' })
  }, 1000)
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #F38A88 0%, #E8B8D0 30%, #C9BBD8 60%, #FFF5F7 100%);
  padding: 0 60rpx; display: flex; flex-direction: column;
  position: relative; overflow: hidden;
}

/* ===== SVG 装饰散布 ===== */
.deco-sakura-l1 {
  position: absolute; top: 8%; left: 6%;
  width: 50rpx; height: 50rpx; opacity: 0.5; pointer-events: none;
  animation: floatSakura 5s ease-in-out infinite;
}
.deco-sakura-l2 {
  position: absolute; top: 22%; right: 8%;
  width: 44rpx; height: 44rpx; opacity: 0.4; pointer-events: none;
  animation: floatSakura 4.5s ease-in-out 1.2s infinite;
}
.deco-star-l1 {
  position: absolute; top: 14%; right: 18%;
  width: 36rpx; height: 36rpx; opacity: 0.45; pointer-events: none;
  animation: sparkleStar 2.5s ease-in-out infinite;
}
.deco-star-l2 {
  position: absolute; bottom: 18%; left: 12%;
  width: 40rpx; height: 40rpx; opacity: 0.4; pointer-events: none;
  animation: sparkleStar 3s ease-in-out 1s infinite;
}
.deco-bubble-l {
  position: absolute; bottom: 12%; right: 6%;
  width: 52rpx; height: 52rpx; opacity: 0.3; pointer-events: none;
  animation: floatBubble 4s ease-in-out 0.8s infinite;
}

@keyframes floatSakura {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20rpx) rotate(10deg); }
}

/* ===== 页头 ===== */
.login-header { text-align: center; padding-top: 120rpx; margin-bottom: 60rpx; position: relative; z-index: 1; }
.login-logo { font-size: 48rpx; color: #fff; font-weight: bold; display: block; text-shadow: 0 2rpx 12rpx rgba(0,0,0,0.1); }
.login-slogan { font-size: 26rpx; color: rgba(255,255,255,0.85); margin-top: 16rpx; display: block; }

/* 表单卡片 — 毛玻璃磨砂效果 */
.login-form {
  background: rgba(255,255,255,0.75); border-radius: 24rpx; padding: 50rpx 40rpx;
  backdrop-filter: blur(20rpx); position: relative; z-index: 1;
  box-shadow: 0 8rpx 32rpx rgba(243,138,136,0.2);
}
.form-item { margin-bottom: 30rpx; }
.form-label { font-size: 28rpx; color: #F38A88; font-weight: bold; display: block; margin-bottom: 12rpx; }
.form-input {
  border: 2rpx solid #F3C0C0; border-radius: 14rpx; padding: 20rpx;
  font-size: 28rpx; width: 100%; box-sizing: border-box; background: #FCE8EC;
}
.code-row { display: flex; gap: 20rpx; }
.code-input { flex: 1; }
.code-btn {
  background: linear-gradient(135deg, #F38A88, #F4A9A5);
  color: #fff; border-radius: 14rpx; padding: 20rpx 24rpx; font-size: 24rpx;
  white-space: nowrap; border: none; box-shadow: 0 4rpx 12rpx rgba(243,138,136,0.3);
}
.login-btn {
  background: linear-gradient(135deg, #F38A88, #4FACCD);
  color: #fff; border-radius: 14rpx; padding: 24rpx;
  font-size: 32rpx; font-weight: bold; width: 100%; margin-top: 40rpx; border: none;
  box-shadow: 0 6rpx 24rpx rgba(243,138,136,0.4);
}
.agreement { font-size: 22rpx; color: #999; text-align: center; margin-top: 24rpx; position: relative; z-index: 1; }
.link { color: #F38A88; }
</style>