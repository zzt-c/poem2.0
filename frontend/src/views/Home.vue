<template>
    <div class="home-page">
        <!-- 英雄区域 -->
        <section class="hero-section">
            <div class="hero-content">
                <h1 class="hero-title">探索诗词的无限可能</h1>
                <p class="hero-subtitle">AI赋能的智能诗词创作与鉴赏平台，让传统诗词焕发新生</p>
                <div class="hero-actions">
                    <el-button type="primary" size="large" @click="$router.push('/create')">
                        <i class="el-icon-edit"></i>
                        开始创作
                    </el-button>
                    <el-button size="large" @click="$router.push('/learn')">
                        <i class="el-icon-reading"></i>
                        学习诗词
                    </el-button>
                </div>
            </div>
            <div class="hero-background">
                <div class="floating-elements">
                    <div class="poem-card" v-for="(poem, index) in featuredPoems" :key="index" 
                         :style="{ animationDelay: `${index * 0.5}s` }">
                        <h4>{{ poem.title }}</h4>
                        <p>{{ poem.content }}</p>
                        <span class="author">{{ poem.author }}</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- 功能特色 -->
        <section class="features-section">
            <div class="container">
                <h2 class="section-title">平台特色功能</h2>
                <div class="features-grid">
                    <div class="feature-card" v-for="feature in features" :key="feature.title">
                        <div class="feature-icon">
                            <i :class="feature.icon"></i>
                        </div>
                        <h3>{{ feature.title }}</h3>
                        <p>{{ feature.description }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- AI智能体介绍 -->
        <section class="ai-agents-section">
            <div class="container">
                <h2 class="section-title">三级AI智能体协同</h2>
                <div class="agents-timeline">
                    <div class="agent-item" v-for="agent in aiAgents" :key="agent.level">
                        <div class="agent-level">{{ agent.level }}</div>
                        <div class="agent-content">
                            <h3>{{ agent.title }}</h3>
                            <p>{{ agent.description }}</p>
                            <ul>
                                <li v-for="responsibility in agent.responsibilities" :key="responsibility">
                                    {{ responsibility }}
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 快速创作预览 -->
        <section class="quick-create-section">
            <div class="container">
                <h2 class="section-title">智能创作体验</h2>
                <div class="create-preview">
                    <div class="preview-left">
                        <h3>输入主题，AI为您创作</h3>
                        <el-input 
                            v-model="quickCreateTheme" 
                            placeholder="请输入创作主题，如：春天、离别、山水..."
                            size="large">
                        </el-input>
                        <div class="theme-suggestions">
                            <el-tag 
                                v-for="theme in popularThemes" 
                                :key="theme"
                                type="info"
                                class="theme-tag"
                                @click="quickCreateTheme = theme">
                                {{ theme }}
                            </el-tag>
                        </div>
                        <el-button type="primary" size="large" @click="quickCreate" :loading="creating" class="create-btn">
                            <i class="el-icon-magic-stick"></i>
                            AI智能创作
                        </el-button>
                    </div>
                    <div class="preview-right">
                        <div class="poem-preview" v-if="generatedPoem">
                            <div class="poem-header">
                                <h4>{{ generatedPoem.title }}</h4>
                                <div class="poem-meta">
                                    <span class="ai-badge">AI创作</span>
                                    <span class="time">{{ generatedPoem.time }}</span>
                                </div>
                            </div>
                            <p class="poem-content">{{ generatedPoem.content }}</p>
                            <div class="poem-analysis">
                                <div class="analysis-item">
                                    <span class="label">韵律评分</span>
                                    <el-rate v-model="generatedPoem.rhythmScore" disabled show-score></el-rate>
                                </div>
                                <div class="analysis-item">
                                    <span class="label">意境深度</span>
                                    <el-progress :percentage="generatedPoem.moodScore" :show-text="false"></el-progress>
                                </div>
                            </div>
                            <div class="poem-actions">
                                <el-button type="text" size="small">
                                    <i class="el-icon-star-off"></i> 收藏
                                </el-button>
                                <el-button type="text" size="small">
                                    <i class="el-icon-share"></i> 分享
                                </el-button>
                                <el-button type="text" size="small" @click="regeneratePoem">
                                    <i class="el-icon-refresh"></i> 重新生成
                                </el-button>
                            </div>
                        </div>
                        <div class="placeholder" v-else>
                            <div class="placeholder-icon">
                                <i class="el-icon-magic-stick"></i>
                            </div>
                            <h4>等待创作</h4>
                            <p>输入主题后，AI将为您创作优美的诗词</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 实时数据统计 -->
        <section class="live-stats-section">
            <div class="container">
                <h2 class="section-title">平台实时数据</h2>
                <div class="stats-grid">
                    <div class="stat-card" v-for="stat in liveStats" :key="stat.label">
                        <div class="stat-icon" :style="{ background: stat.color }">
                            <i :class="stat.icon"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-value">{{ stat.value }}</div>
                            <div class="stat-label">{{ stat.label }}</div>
                            <div class="stat-trend" :class="stat.trend">
                                <i :class="stat.trend === 'up' ? 'el-icon-top' : 'el-icon-bottom'"></i>
                                {{ stat.change }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script>
export default {
    name: 'Home',
    data() {
        return {
            quickCreateTheme: '',
            creating: false,
            generatedPoem: null,
            featuredPoems: [
                {
                    title: '春晓',
                    content: '春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。',
                    author: '孟浩然'
                },
                {
                    title: '静夜思',
                    content: '床前明月光，疑是地上霜。举头望明月，低头思故乡。',
                    author: '李白'
                },
                {
                    title: '相思',
                    content: '红豆生南国，春来发几枝。愿君多采撷，此物最相思。',
                    author: '王维'
                }
            ],
            features: [
                {
                    icon: 'el-icon-magic-stick',
                    title: '智能创作辅助',
                    description: 'AI实时韵律检查、意境建议、典故推荐，让创作更轻松'
                },
                {
                    icon: 'el-icon-notebook-2',
                    title: '个性化学习路径',
                    description: '基于用户水平定制学习计划，循序渐进提升鉴赏能力'
                },
                {
                    icon: 'el-icon-user',
                    title: '诗友智能匹配',
                    description: '基于创作风格匹配志同道合的诗友，促进交流碰撞'
                },
                {
                    icon: 'el-icon-data-analysis',
                    title: '多维度鉴赏分析',
                    description: '从格律、意境、历史背景等多角度深度解析诗词'
                }
            ],
            aiAgents: [
                {
                    level: '平台级AI',
                    title: '智能诗词主编',
                    description: '全局内容态势感知与质量监控',
                    responsibilities: [
                        '监控各诗词流派创作热度',
                        '实时评估诗词作品质量',
                        '智能推荐策略优化',
                        '文化合规审核检查'
                    ]
                },
                {
                    level: '创作者级AI',
                    title: '智能创作顾问',
                    description: '个性化创作指导与优化建议',
                    responsibilities: [
                        '智能创作辅助与词牌推荐',
                        '实时格律检查与修正',
                        '意境深化与典故推荐',
                        '风格优化与发布建议'
                    ]
                },
                {
                    level: '学习者级AI',
                    title: '专属学习导师',
                    description: '个性化学习路径规划',
                    responsibilities: [
                        '定制个性化学习计划',
                        '动态调整学习难度',
                        '知识点关联教学',
                        '学习效果智能评估'
                    ]
                }
            ],
            popularThemes: ['春天', '离别', '山水', '思念', '秋意', '故乡', '友情', '爱情'],
            liveStats: [
                { icon: 'el-icon-edit', label: '今日创作', value: '156', change: '+12%', trend: 'up', color: '#409eff' },
                { icon: 'el-icon-user', label: '在线用户', value: '892', change: '+5%', trend: 'up', color: '#67c23a' },
                { icon: 'el-icon-chat-dot-round', label: '实时互动', value: '2.3k', change: '+18%', trend: 'up', color: '#e6a23c' },
                { icon: 'el-icon-star-off', label: '作品收藏', value: '4.7k', change: '+8%', trend: 'up', color: '#f56c6c' }
            ]
        }
    },
    methods: {
        async quickCreate() {
            if (!this.quickCreateTheme.trim()) {
                this.$message.warning('请输入创作主题')
                return
            }

            this.creating = true
            // 模拟AI创作过程
            setTimeout(() => {
                this.generatedPoem = {
                    title: `${this.quickCreateTheme}·感怀`,
                    content: `AI正在为您创作关于"${this.quickCreateTheme}"的诗词...\n（实际功能需要连接AI服务）`,
                    rhythmScore: '优秀',
                    moodScore: '深刻'
                }
                this.creating = false
            }, 2000)
        }
    }
}
</script>

<style scoped>
.home-page {
    min-height: 100vh;
    position: relative;
    overflow: hidden;
}

.home-page::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
        radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 40% 40%, rgba(120, 219, 226, 0.08) 0%, transparent 50%);
    pointer-events: none;
    z-index: 1;
}

.hero-section {
    position: relative;
    height: 70vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    text-align: center;
    overflow: hidden;
}

.hero-content {
    z-index: 2;
    position: relative;
}

.hero-title {
    font-size: 3.5rem;
    font-weight: bold;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

.hero-subtitle {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
}

.hero-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
}

.hero-background {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
}

.floating-elements {
    position: relative;
    width: 100%;
    height: 100%;
}

.poem-card {
    position: absolute;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 10px;
    padding: 1rem;
    width: 200px;
    animation: float 6s ease-in-out infinite;
}

.poem-card:nth-child(1) { top: 20%; left: 10%; }
.poem-card:nth-child(2) { top: 60%; right: 15%; }
.poem-card:nth-child(3) { bottom: 20%; left: 20%; }

@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
}

.features-section, .ai-agents-section, .quick-create-section, .live-stats-section {
    padding: 2.5rem 0;
    background: rgba(255, 255, 255, 0.98);
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
}

.section-title {
    text-align: center;
    font-size: 2.2rem;
    margin-bottom: 2rem;
    color: #2c3e50;
    font-weight: 600;
    position: relative;
}

.section-title::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: linear-gradient(90deg, #409eff, #67c23a);
    border-radius: 2px;
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
}

.feature-card {
    text-align: center;
    padding: 1.5rem;
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    border: 1px solid rgba(64, 158, 255, 0.1);
}

.feature-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    border-color: rgba(64, 158, 255, 0.3);
}

.feature-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, #409eff, #67c23a);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.feature-card h3 {
    font-size: 1.2rem;
    margin-bottom: 0.8rem;
    color: #2c3e50;
}

.feature-card p {
    color: #666;
    line-height: 1.6;
    font-size: 0.95rem;
}

.agents-timeline {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.agent-item {
    display: flex;
    align-items: flex-start;
    gap: 1.5rem;
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    padding: 1.5rem;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(64, 158, 255, 0.1);
}

.agent-level {
    background: linear-gradient(135deg, #409eff, #67c23a);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-weight: bold;
    min-width: 100px;
    text-align: center;
    flex-shrink: 0;
}

.create-preview {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    align-items: start;
}

.preview-left h3 {
    margin-bottom: 1rem;
    color: #2c3e50;
    font-size: 1.3rem;
}

.poem-preview {
    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
    padding: 1.5rem;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    border-left: 4px solid #409eff;
}

.poem-content {
    white-space: pre-line;
    line-height: 1.8;
    margin: 1rem 0;
    color: #2c3e50;
    font-size: 1.1rem;
}

.poem-analysis {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    margin-top: 1rem;
}

.analysis-item {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.analysis-item .label {
    font-weight: 500;
    color: #666;
    min-width: 80px;
}

.placeholder {
    text-align: center;
    color: #999;
    padding: 2rem;
}

.placeholder i {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: #409eff;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
}

.stat-card {
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    padding: 1.5rem;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    text-align: center;
    transition: transform 0.3s ease;
}

.stat-card:hover {
    transform: translateY(-3px);
}

.stat-icon {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    font-size: 1.8rem;
    color: white;
}

.stat-value {
    font-size: 2rem;
    font-weight: bold;
    color: #2c3e50;
    margin-bottom: 0.5rem;
}

.stat-label {
    color: #666;
    margin-bottom: 0.5rem;
}

.stat-trend {
    font-size: 0.9rem;
    font-weight: 500;
}

.stat-trend.up {
    color: #67c23a;
}

.stat-trend.down {
    color: #f56c6c;
}

@media (max-width: 768px) {
    .hero-title {
        font-size: 2rem;
    }
    
    .create-preview {
        grid-template-columns: 1fr;
    }
    
    .agent-item {
        flex-direction: column;
        text-align: center;
    }
}
</style>