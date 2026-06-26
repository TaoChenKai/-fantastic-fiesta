<script>
export default {
  onLaunch: function() {
    console.log('亚克力定制工厂 App Launch')
  },
  onShow: function() {
    console.log('App Show')
  },
  onHide: function() {
    console.log('App Hide')
  }
}
</script>

<style lang="scss">
/* 全局样式 — 二次元暖色风格 */
page {
  background: linear-gradient(135deg, #F3C0C0 0%, #E8B8D0 35%, #C9BBD8 65%, #A8C4E0 100%);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
}

/* 全局浮动气泡背景动画 */
@keyframes floatBubble {
  0% { transform: translateY(0) scale(1); opacity: 0.3; }
  50% { transform: translateY(-30rpx) scale(1.1); opacity: 0.6; }
  100% { transform: translateY(0) scale(1); opacity: 0.3; }
}

@keyframes sparkleStar {
  0%, 100% { opacity: 0.3; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}

@keyframes gentlePulse {
  0%, 100% { box-shadow: 0 4rpx 16rpx rgba(243, 138, 136, 0.15); }
  50% { box-shadow: 0 4rpx 28rpx rgba(243, 138, 136, 0.35); }
}

@keyframes shimmerGlow {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}

/* 通用装饰性波浪顶部 */
.decorative-wave-top {
  position: relative;
  overflow: hidden;
}
.decorative-wave-top::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 20rpx;
  background: linear-gradient(90deg,
    #F38A88 0%, #F4A9A5 20%, #F3C0C0 40%, #C9BBD8 60%, #4FACCD 80%, #F38A88 100%);
  border-radius: 0 0 50% 50%;
  z-index: 1;
}
</style>
