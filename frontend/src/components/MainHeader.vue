<template>
    <el-header class="main-header">
        <div class="header-content">
            <!-- 左侧Logo和导航 -->
            <div class="header-left">
                <div class="logo-section" @click="$router.push('/')">
                    <div class="logo-icon">
                        <i class="el-icon-reading"></i>
                    </div>
                    <div class="logo-text">
                        <h1 class="logo">诗境寻踪</h1>
                        <span class="subtitle">AI智能诗词创作平台</span>
                    </div>
                </div>

                <el-menu 
                    :default-active="activeIndex" 
                    class="nav-menu" 
                    mode="horizontal"
                    @select="handleSelect"
                    background-color="transparent"
                    text-color="#fff"
                    active-text-color="#ffd04b">
                    <el-menu-item index="/">
                        <i class="el-icon-house"></i>
                        首页
                    </el-menu-item>
                    <el-menu-item index="/create">
                        <i class="el-icon-edit"></i>
                        创作中心
                    </el-menu-item>
                    <el-menu-item index="/learn">
                        <i class="el-icon-notebook-2"></i>
                        学习天地
                    </el-menu-item>
                    <el-menu-item index="/community">
                        <i class="el-icon-user"></i>
                        诗友社区
                    </el-menu-item>
                    <el-menu-item index="/analysis">
                        <i class="el-icon-data-analysis"></i>
                        数据分析
                    </el-menu-item>
                </el-menu>
            </div>

            <!-- 右侧功能区域 -->
            <div class="header-right">
                <!-- 搜索框 -->
                <div class="search-box" :class="{ active: searchActive }">
                    <el-input
                        v-model="searchKeyword"
                        placeholder="搜索诗词、诗人、话题..."
                        prefix-icon="el-icon-search"
                        @focus="searchActive = true"
                        @blur="searchActive = false"
                        @keyup.enter="handleSearch">
                    </el-input>
                    <transition name="slide-fade">
                        <div v-if="searchActive && searchKeyword" class="search-suggestions">
                            <div class="suggestion-item" v-for="suggestion in searchSuggestions" :key="suggestion.id"
                                 @click="selectSuggestion(suggestion)">
                                <i :class="suggestion.icon"></i>
                                <span>{{ suggestion.text }}</span>
                            </div>
                        </div>
                    </transition>
                </div>

                <!-- 用户功能区 -->
                <div class="user-actions">
                    <el-tooltip content="消息通知" placement="bottom">
                        <el-badge :value="unreadCount" :max="99" class="action-item">
                            <el-button type="text" @click="showNotifications">
                                <i class="el-icon-bell"></i>
                            </el-button>
                        </el-badge>
                    </el-tooltip>

                    <el-tooltip content="创作统计" placement="bottom">
                        <el-button type="text" class="action-item" @click="showStats">
                            <i class="el-icon-data-board"></i>
                        </el-button>
                    </el-tooltip>

                    <el-dropdown @command="handleUserCommand">
                        <span class="user-avatar">
                            <el-avatar :size="36" :src="userAvatar" icon="el-icon-user"></el-avatar>
                            <span class="user-name">{{ userName }}</span>
                            <i class="el-icon-arrow-down"></i>
                        </span>
                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item command="profile">
                                    <i class="el-icon-user"></i>个人中心
                                </el-dropdown-item>
                                <el-dropdown-item command="works">
                                    <i class="el-icon-collection"></i>我的作品
                                </el-dropdown-item>
                                <el-dropdown-item command="favorites">
                                    <i class="el-icon-star-off"></i>我的收藏
                                </el-dropdown-item>
                                <el-dropdown-item divided command="settings">
                                    <i class="el-icon-setting"></i>账户设置
                                </el-dropdown-item>
                                <el-dropdown-item command="logout">
                                    <i class="el-icon-switch-button"></i>退出登录
                                </el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </div>
            </div>
        </div>
    </el-header>
</template>

<script>
export default {
    name: 'MainHeader',
    data() {
        return {
            activeIndex: '/',
            searchActive: false,
            searchKeyword: '',
            unreadCount: 3,
            userName: '诗词爱好者',
            userAvatar: '',
            searchSuggestions: [
                { id: 1, icon: 'el-icon-reading', text: '李白《静夜思》', type: 'poem' },
                { id: 2, icon: 'el-icon-user', text: '杜甫', type: 'poet' },
                { id: 3, icon: 'el-icon-edit', text: '创作技巧', type: 'topic' },
                { id: 4, icon: 'el-icon-notebook-2', text: '唐诗三百首', type: 'collection' }
            ]
        }
    },
    methods: {
        handleSelect(index) {
            this.$router.push(index)
        },
        
        handleSearch() {
            if (this.searchKeyword.trim()) {
                this.$router.push(`/search?q=${encodeURIComponent(this.searchKeyword)}`)
                this.searchKeyword = ''
                this.searchActive = false
            }
        },
        
        selectSuggestion(suggestion) {
            this.$message.info(`搜索: ${suggestion.text}`)
            this.searchKeyword = ''
            this.searchActive = false
        },
        
        showNotifications() {
            this.$message.info('消息通知功能开发中')
        },
        
        showStats() {
            this.$message.info('创作统计功能开发中')
        },
        
        handleUserCommand(command) {
            switch (command) {
                case 'profile':
                    this.$router.push('/profile')
                    break
                case 'works':
                    this.$router.push('/my-works')
                    break
                case 'favorites':
                    this.$router.push('/favorites')
                    break
                case 'settings':
                    this.$router.push('/settings')
                    break
                case 'logout':
                    this.handleLogout()
                    break
            }
        },
        
        handleLogout() {
            this.$confirm('确定要退出登录吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                this.$message.success('已退出登录')
                this.$router.push('/')
            })
        }
    },
    watch: {
        '$route.path': {
            immediate: true,
            handler(path) {
                this.activeIndex = path
            }
        }
    }
}
</script>

<style scoped>
.main-header {
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    backdrop-filter: blur(15px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.4);
    position: sticky;
    top: 0;
    z-index: 1000;
    transition: all 0.3s ease;
}

.header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1600px;
    margin: 0 auto;
    padding: 0 20px;
    height: 80px;
    min-width: 1200px;
}

.header-left {
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0;
}

.logo-section {
    display: flex;
    align-items: center;
    color: #fff;
    cursor: pointer;
    transition: transform 0.3s ease;
    margin-right: 50px;
    flex-shrink: 0;
}

.logo-section:hover {
    transform: translateY(-2px);
}

.logo-icon {
    font-size: 32px;
    margin-right: 12px;
    color: #ffd04b;
    text-shadow: 0 0 10px rgba(255, 208, 75, 0.5);
}

.logo-text {
    display: flex;
    flex-direction: column;
}

.logo {
    font-size: 24px;
    font-weight: bold;
    margin: 0;
    line-height: 1.2;
    background: linear-gradient(45deg, #ffd04b, #ff6b6b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.subtitle {
    font-size: 12px;
    opacity: 0.9;
    margin-top: 2px;
    color: #e3f2fd;
    font-weight: 500;
}

.nav-menu {
    border-bottom: none;
    flex: 1;
    min-width: 0;
    display: flex;
    justify-content: center;
}

.nav-menu .el-menu-item {
    font-size: 16px;
    margin: 0 8px;
    border-bottom: 3px solid transparent;
    transition: all 0.3s ease;
    border-radius: 8px 8px 0 0;
    font-weight: 500;
    white-space: nowrap;
    flex-shrink: 0;
}

.nav-menu .el-menu-item:hover {
    background: rgba(255, 255, 255, 0.15) !important;
    border-bottom-color: #409eff;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
}

.nav-menu .el-menu-item.is-active {
    border-bottom-color: #ffd04b;
    background: linear-gradient(135deg, rgba(255, 208, 75, 0.2), rgba(255, 107, 107, 0.2));
    box-shadow: 0 4px 15px rgba(255, 208, 75, 0.3);
    transform: translateY(-1px);
}

.header-right {
    display: flex;
    align-items: center;
    gap: 15px;
    flex-shrink: 0;
    margin-left: 20px;
}

.search-box {
    position: relative;
    width: 180px;
    transition: all 0.3s ease;
    flex-shrink: 0;
}

.search-box.active {
    width: 220px;
}

.search-box :deep(.el-input__inner) {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #fff;
    border-radius: 20px;
    transition: all 0.3s ease;
}

.search-box :deep(.el-input__inner):focus {
    background: rgba(255, 255, 255, 0.15);
    border-color: #409eff;
    box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.search-box :deep(.el-input__inner)::placeholder {
    color: rgba(255, 255, 255, 0.6);
}

.search-suggestions {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    margin-top: 5px;
    overflow: hidden;
    z-index: 1001;
}

.suggestion-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 15px;
    cursor: pointer;
    transition: background-color 0.3s;
    border-bottom: 1px solid #f0f0f0;
}

.suggestion-item:hover {
    background: #f5f7fa;
}

.suggestion-item:last-child {
    border-bottom: none;
}

.suggestion-item i {
    color: #409eff;
    font-size: 16px;
}

.user-actions {
    display: flex;
    align-items: center;
    gap: 15px;
}

.action-item {
    color: #fff !important;
    font-size: 18px;
    transition: all 0.3s ease;
}

.action-item:hover {
    color: #ffd04b !important;
    transform: scale(1.1);
}

.user-avatar {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    padding: 8px 16px;
    border-radius: 25px;
    transition: all 0.3s ease;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.1));
    border: 1px solid rgba(255, 255, 255, 0.2);
}

.user-avatar:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-1px);
}

.user-name {
    color: #fff;
    font-size: 14px;
    font-weight: 500;
}

/* 动画效果 */
.slide-fade-enter-active {
    transition: all 0.3s ease;
}

.slide-fade-leave-active {
    transition: all 0.2s ease;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}

/* 响应式设计 */
@media (max-width: 1200px) {
    .header-content {
        max-width: 100%;
        min-width: auto;
        padding: 0 15px;
    }
    
    .logo-section {
        margin-right: 30px;
    }
    
    .nav-menu .el-menu-item {
        margin: 0 5px;
        font-size: 14px;
    }
    
    .search-box {
        width: 160px;
    }
    
    .search-box.active {
        width: 200px;
    }
}

@media (max-width: 768px) {
    .nav-menu {
        display: none;
    }
    
    .search-box {
        display: none;
    }
    
    .logo-text .subtitle {
        display: none;
    }
}
</style>