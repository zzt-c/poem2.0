<template>
    <div class="theme-toggle" @click="toggleTheme">
        <div class="toggle-track" :class="{ dark: isDark }">
            <div class="toggle-thumb">
                <i :class="isDark ? 'el-icon-sunny' : 'el-icon-moon'"></i>
            </div>
        </div>
        <span class="toggle-label">{{ isDark ? '浅色模式' : '深色模式' }}</span>
    </div>
</template>

<script>
export default {
    name: 'ThemeToggle',
    data() {
        return {
            isDark: false
        }
    },
    mounted() {
        // 检查系统主题偏好
        const savedTheme = localStorage.getItem('theme')
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        
        this.isDark = savedTheme ? savedTheme === 'dark' : systemPrefersDark
        this.applyTheme()
    },
    methods: {
        toggleTheme() {
            this.isDark = !this.isDark
            this.applyTheme()
            localStorage.setItem('theme', this.isDark ? 'dark' : 'light')
        },
        applyTheme() {
            if (this.isDark) {
                document.documentElement.classList.add('dark-theme')
                document.documentElement.setAttribute('data-theme', 'dark')
            } else {
                document.documentElement.classList.remove('dark-theme')
                document.documentElement.setAttribute('data-theme', 'light')
            }
        }
    }
}
</script>

<style scoped>
.theme-toggle {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    padding: 8px 12px;
    border-radius: 20px;
    transition: all 0.3s ease;
    background: rgba(255, 255, 255, 0.1);
}

.theme-toggle:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-1px);
}

.toggle-track {
    position: relative;
    width: 50px;
    height: 24px;
    background: #dcdfe6;
    border-radius: 12px;
    transition: all 0.3s ease;
}

.toggle-track.dark {
    background: #409eff;
}

.toggle-thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 20px;
    height: 20px;
    background: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.toggle-track.dark .toggle-thumb {
    left: calc(100% - 22px);
}

.toggle-thumb i {
    font-size: 12px;
    color: #666;
}

.toggle-track.dark .toggle-thumb i {
    color: #409eff;
}

.toggle-label {
    color: #fff;
    font-size: 14px;
    font-weight: 500;
}

/* 深色主题样式 */
.dark-theme {
    --bg-primary: #1a1a1a;
    --bg-secondary: #2d2d2d;
    --text-primary: #ffffff;
    --text-secondary: #b0b0b0;
    --border-color: #444444;
}

.dark-theme .el-container {
    background: var(--bg-primary);
    color: var(--text-primary);
}

.dark-theme .el-main {
    background: var(--bg-primary);
}

.dark-theme .el-card {
    background: var(--bg-secondary);
    border-color: var(--border-color);
    color: var(--text-primary);
}

.dark-theme .el-menu {
    background: var(--bg-secondary);
}

.dark-theme .el-menu-item {
    color: var(--text-primary);
}

.dark-theme .el-menu-item:hover {
    background: rgba(255, 255, 255, 0.1);
}

.dark-theme .el-input__inner {
    background: var(--bg-secondary);
    border-color: var(--border-color);
    color: var(--text-primary);
}

.dark-theme .el-input__inner::placeholder {
    color: var(--text-secondary);
}
</style>