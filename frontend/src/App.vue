<template>
    <div id="app">
        <!-- 全局加载动画 -->
        <div v-if="loading" class="global-loading">
            <div class="loading-content">
                <div class="loading-logo">
                    <i class="el-icon-reading"></i>
                </div>
                <h3>诗境寻踪</h3>
                <p>正在加载智能诗词平台...</p>
                <el-progress :percentage="loadingProgress" :show-text="false"></el-progress>
            </div>
        </div>

        <!-- 主应用内容 -->
        <el-container v-show="!loading">
            <el-header>
                <MainHeader />
            </el-header>
            <el-main>
                <router-view v-slot="{ Component }">
                    <transition name="page-fade" mode="out-in">
                        <component :is="Component" />
                    </transition>
                </router-view>
            </el-main>
            
            <!-- 全局通知 -->
            <GlobalNotification v-if="!loading" />
        </el-container>
    </div>
</template>

<script>
import MainHeader from '@/components/MainHeader.vue'
import GlobalNotification from '@/components/GlobalNotification.vue'

export default {
    name: 'App',
    components: {
        MainHeader,
        GlobalNotification
    },
    data() {
        return {
            loading: true,
            loadingProgress: 0
        }
    },
    mounted() {
        // 模拟应用加载过程
        const interval = setInterval(() => {
            this.loadingProgress += 10
            if (this.loadingProgress >= 100) {
                clearInterval(interval)
                setTimeout(() => {
                    this.loading = false
                }, 500)
            }
        }, 200)
    }
}
</script>

<style>
#app {
    min-height: 100vh;
    font-family: 'Microsoft YaHei', 'PingFang SC', sans-serif;
}

.el-header {
    padding: 0;
    height: auto;
}

.el-main {
    padding: 0;
    min-height: calc(100vh - 80px);
}

/* 页面切换动画 */
.page-fade-enter-active,
.page-fade-leave-active {
    transition: opacity 0.3s ease, transform 0.3s ease;
}

.page-fade-enter-from {
    opacity: 0;
    transform: translateY(20px);
}

.page-fade-leave-to {
    opacity: 0;
    transform: translateY(-20px);
}

/* 全局加载样式 */
.global-loading {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
}

.loading-content {
    text-align: center;
    color: white;
}

.loading-logo {
    font-size: 4rem;
    margin-bottom: 1rem;
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.1); opacity: 0.8; }
}

.loading-content h3 {
    font-size: 2rem;
    margin-bottom: 0.5rem;
}

.loading-content p {
    opacity: 0.8;
    margin-bottom: 2rem;
}
</style>