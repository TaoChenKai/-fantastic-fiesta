<template>
  <view class="login-page">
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
  background: linear-gradient(180deg, #FF6B9D 0%, #C9B1FF 40%, #87CEEB 70%, #FFF0F5 100%);
  padding: 0 60rpx; display: flex; flex-direction: column;
  position: relative; overflow: hidden;
}
/* 梦幻背景装饰泡泡 */
.login-page::before,
.login-page::after {
  content: ''; position: absolute; border-radius: 50%;
  pointer-events: none; opacity: 0.15;
}
.login-page::before {
  width: 300rpx; height: 300rpx; background: radial-gradient(circle, #fff, transparent);
  top: 10%; left: -60rpx; animation: floatBubble 6s ease-in-out infinite;
}
.login-page::after {
  width: 200rpx; height: 200rpx; background: radial-gradient(circle, rgba(255,255,255,0.8), transparent);
  bottom: 20%; right: -40rpx; animation: floatBubble 5s ease-in-out 2s infinite;
}

/* ☆ 装饰星星 */
.login-header { text-align: center; padding-top: 120rpx; margin-bottom: 60rpx; position: relative; z-index: 1; }
.login-header::before {
  content: '⭐ 💫 ✨'; font-size: 24rpx;
  display: block; letter-spacing: 30rpx; opacity: 0.6; margin-bottom: 20rpx;
}
.login-logo { font-size: 48rpx; color: #fff; font-weight: bold; display: block; text-shadow: 0 2rpx 12rpx rgba(0,0,0,0.1); }
.login-slogan { font-size: 26rpx; color: rgba(255,255,255,0.85); margin-top: 16rpx; display: block; }

/* 表单卡片 — 半透明磨砂效果 */
.login-form {
  background: rgba(255,255,255,0.75); border-radius: 24rpx; padding: 50rpx 40rpx;
  backdrop-filter: blur(20rpx); position: relative; z-index: 1;
  box-shadow: 0 8rpx 32rpx rgba(255,107,157,0.2);
}
.form-item { margin-bottom: 30rpx; }
.form-label { font-size: 28rpx; color: #FF6B9D; font-weight: bold; display: block; margin-bottom: 12rpx; }
.form-input {
  border: 2rpx solid #FFD1C1; border-radius: 14rpx; padding: 20rpx;
  font-size: 28rpx; width: 100%; box-sizing: border-box; background: #FFF5F7;
}
.code-row { display: flex; gap: 20rpx; }
.code-input { flex: 1; }
.code-btn {
  background: linear-gradient(135deg, #FF6B9D, #FF8C69);
  color: #fff; border-radius: 14rpx; padding: 20rpx 24rpx; font-size: 24rpx;
  white-space: nowrap; border: none; box-shadow: 0 4rpx 12rpx rgba(255,107,157,0.3);
}
.login-btn {
  background: linear-gradient(135deg, #FF6B9D, #FF8C69);
  color: #fff; border-radius: 14rpx; padding: 24rpx;
  font-size: 32rpx; font-weight: bold; width: 100%; margin-top: 40rpx; border: none;
  box-shadow: 0 6rpx 24rpx rgba(255,107,157,0.4);
}
.agreement { font-size: 22rpx; color: #999; text-align: center; margin-top: 24rpx; position: relative; z-index: 1; }
.link { color: #FF6B9D; }
</style>
