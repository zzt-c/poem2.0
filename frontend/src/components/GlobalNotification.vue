<template>
    <div class="global-notification">
        <!-- 在线状态指示器 -->
        <div class="status-indicator" :class="{ online: isOnline }" @click="toggleStatusPanel">
            <i class="el-icon-connection"></i>
            <span>{{ isOnline ? '在线' : '离线' }}</span>
        </div>

        <!-- 快捷功能面板 -->
        <transition name="slide-down">
            <div v-if="showStatusPanel" class="status-panel">
                <div class="panel-header">
                    <h4>快捷功能</h4>
                    <el-button type="text" @click="toggleStatusPanel">
                        <i class="el-icon-close"></i>
                    </el-button>
                </div>
                
                <div class="panel-content">
                    <div class="quick-action" @click="toggleDarkMode">
                        <i class="el-icon-moon"></i>
                        <span>{{ isDarkMode ? '浅色模式' : '深色模式' }}</span>
                    </div>
                    
                    <div class="quick-action" @click="toggleFullscreen">
                        <i class="el-icon-full-screen"></i>
                        <span>全屏模式</span>
                    </div>
                    
                    <div class="quick-action" @click="showFeedbackDialog">
                        <i class="el-icon-chat-dot-round"></i>
                        <span>意见反馈</span>
                    </div>
                    
                    <div class="quick-action" @click="showSettings">
                        <i class="el-icon-setting"></i>
                        <span>系统设置</span>
                    </div>
                </div>
            </div>
        </transition>

        <!-- 反馈对话框 -->
        <el-dialog v-model="feedbackVisible" title="意见反馈" width="500px">
            <el-form :model="feedbackForm" label-width="80px">
                <el-form-item label="反馈类型">
                    <el-select v-model="feedbackForm.type" placeholder="请选择">
                        <el-option label="功能建议" value="suggestion"></el-option>
                        <el-option label="问题反馈" value="issue"></el-option>
                        <el-option label="其他" value="other"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="反馈内容">
                    <el-input v-model="feedbackForm.content" type="textarea" :rows="4" placeholder="请输入您的反馈内容..."></el-input>
                </el-form-item>
                <el-form-item label="联系方式">
                    <el-input v-model="feedbackForm.contact" placeholder="邮箱或手机号（可选）"></el-input>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="feedbackVisible = false">取消</el-button>
                <el-button type="primary" @click="submitFeedback">提交反馈</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script>
export default {
    name: 'GlobalNotification',
    data() {
        return {
            isOnline: navigator.onLine,
            showStatusPanel: false,
            isDarkMode: false,
            feedbackVisible: false,
            feedbackForm: {
                type: '',
                content: '',
                contact: ''
            }
        }
    },
    mounted() {
        // 监听网络状态
        window.addEventListener('online', this.handleOnline)
        window.addEventListener('offline', this.handleOffline)
        
        // 监听系统主题
        this.detectSystemTheme()
    },
    beforeUnmount() {
        window.removeEventListener('online', this.handleOnline)
        window.removeEventListener('offline', this.handleOffline)
    },
    methods: {
        handleOnline() {
            this.isOnline = true
            this.$message.success('网络连接已恢复')
        },
        
        handleOffline() {
            this.isOnline = false
            this.$message.warning('网络连接已断开')
        },
        
        toggleStatusPanel() {
            this.showStatusPanel = !this.showStatusPanel
        },
        
        toggleDarkMode() {
            this.isDarkMode = !this.isDarkMode
            document.documentElement.setAttribute('data-theme', this.isDarkMode ? 'dark' : 'light')
            this.$message.success(`已切换到${this.isDarkMode ? '深色' : '浅色'}模式`)
        },
        
        toggleFullscreen() {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen()
            } else {
                document.exitFullscreen()
            }
        },
        
        showFeedbackDialog() {
            this.feedbackVisible = true
            this.showStatusPanel = false
        },
        
        showSettings() {
            this.$message.info('系统设置功能开发中')
            this.showStatusPanel = false
        },
        
        submitFeedback() {
            if (!this.feedbackForm.content.trim()) {
                this.$message.warning('请输入反馈内容')
                return
            }
            
            // 模拟提交反馈
            this.$message.success('反馈提交成功！感谢您的宝贵意见')
            this.feedbackVisible = false
            this.feedbackForm = { type: '', content: '', contact: '' }
        },
        
        detectSystemTheme() {
            const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
            this.isDarkMode = isDark
            document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
        }
    }
}
</script>

<style scoped>
.global-notification {
    position: fixed;
    top: 100px;
    right: 20px;
    z-index: 1000;
}

.status-indicator {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    background: white;
    border-radius: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    transition: all 0.3s ease;
    border: 2px solid #e4e7ed;
}

.status-indicator:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.status-indicator.online {
    border-color: #67c23a;
    color: #67c23a;
}

.status-indicator.offline {
    border-color: #f56c6c;
    color: #f56c6c;
}

.status-panel {
    position: absolute;
    top: 100%;
    right: 0;
    width: 200px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    margin-top: 10px;
    overflow: hidden;
}

.panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
    border-bottom: 1px solid #e4e7ed;
    background: #f8f9fa;
}

.panel-header h4 {
    margin: 0;
    color: #303133;
}

.panel-content {
    padding: 10px 0;
}

.quick-action {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 15px;
    cursor: pointer;
    transition: background-color 0.3s;
}

.quick-action:hover {
    background: #f5f7fa;
}

.quick-action i {
    font-size: 16px;
    color: #409eff;
}

.quick-action span {
    color: #606266;
    font-size: 14px;
}

/* 动画效果 */
.slide-down-enter-active,
.slide-down-leave-active {
    transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}

/* 深色模式支持 */
[data-theme="dark"] .status-indicator,
[data-theme="dark"] .status-panel {
    background: #2d2d2d;
    color: #ffffff;
}

[data-theme="dark"] .status-panel {
    border: 1px solid #444;
}

[data-theme="dark"] .quick-action:hover {
    background: #3a3a3a;
}

[data-theme="dark"] .panel-header {
    background: #363636;
    border-bottom-color: #444;
}
</style>