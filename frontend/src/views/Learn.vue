<template>
    <div class="learn-page">
        <div class="learn-container">
            <!-- 学习导航 -->
            <div class="learn-nav">
                <el-menu :default-active="activeNav" class="nav-menu" @select="handleNavSelect">
                    <el-menu-item index="dashboard"><i class="el-icon-data-line"></i>学习仪表盘</el-menu-item>
                    <el-menu-item index="courses"><i class="el-icon-notebook-2"></i>课程学习</el-menu-item>
                    <el-menu-item index="poems"><i class="el-icon-reading"></i>诗词鉴赏</el-menu-item>
                    <el-menu-item index="practice"><i class="el-icon-edit"></i>练习测试</el-menu-item>
                    <el-menu-item index="progress"><i class="el-icon-trophy"></i>学习进度</el-menu-item>
                </el-menu>
            </div>

            <!-- 学习内容区域 -->
            <div class="learn-content">
                <!-- 学习仪表盘 -->
                <div v-if="activeNav === 'dashboard'" class="dashboard-section">
                    <h2>个性化学习仪表盘</h2>
                    <el-row :gutter="20" class="stats-row">
                        <el-col :span="6"><div class="stat-card"><div class="stat-icon" style="background: #409eff;"><i class="el-icon-notebook-2"></i></div><div class="stat-info"><div class="stat-value">5</div><div class="stat-label">已完成课程</div></div></div></el-col>
                        <el-col :span="6"><div class="stat-card"><div class="stat-icon" style="background: #67c23a;"><i class="el-icon-reading"></i></div><div class="stat-info"><div class="stat-value">32</div><div class="stat-label">已学诗词</div></div></div></el-col>
                        <el-col :span="6"><div class="stat-card"><div class="stat-icon" style="background: #e6a23c;"><i class="el-icon-trophy"></i></div><div class="stat-info"><div class="stat-value">8</div><div class="stat-label">学习成就</div></div></div></el-col>
                        <el-col :span="6"><div class="stat-card"><div class="stat-icon" style="background: #f56c6c;"><i class="el-icon-time"></i></div><div class="stat-info"><div class="stat-value">24h</div><div class="stat-label">学习时长</div></div></div></el-col>
                    </el-row>
                </div>

                <!-- 课程学习 -->
                <div v-if="activeNav === 'courses'" class="courses-section">
                    <h2>诗词课程学习</h2>
                    <div class="course-categories">
                        <el-radio-group v-model="courseCategory">
                            <el-radio-button label="all">全部课程</el-radio-button>
                            <el-radio-button label="beginner">入门课程</el-radio-button>
                            <el-radio-button label="intermediate">进阶课程</el-radio-button>
                            <el-radio-button label="advanced">高级课程</el-radio-button>
                        </el-radio-group>
                    </div>
                    <div class="courses-grid">
                        <el-card v-for="course in filteredCourses" :key="course.id" class="course-card" shadow="hover">
                            <div class="course-content">
                                <h3>{{ course.title }}</h3>
                                <p>{{ course.description }}</p>
                                <el-button type="primary" @click="startCourse(course)">开始学习</el-button>
                            </div>
                        </el-card>
                    </div>
                </div>

                <!-- 诗词鉴赏 -->
                <div v-if="activeNav === 'poems'" class="poems-section">
                    <h2>经典诗词鉴赏</h2>
                    <div class="poems-list">
                        <div v-for="poem in poems" :key="poem.id" class="poem-item" @click="viewPoemDetail(poem)">
                            <h3>{{ poem.title }}</h3>
                            <p class="author">{{ poem.author }} · {{ poem.dynasty }}</p>
                            <div class="poem-preview">
                                <p v-for="line in poem.preview" :key="line">{{ line }}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 练习测试 -->
                <div v-if="activeNav === 'practice'" class="practice-section">
                    <h2>诗词练习与测试</h2>
                    <div class="practice-types">
                        <el-row :gutter="20">
                            <el-col :span="8"><div class="practice-card" @click="startRhythmPractice"><i class="el-icon-magic-stick"></i><h3>韵律练习</h3><p>学习诗词的平仄、押韵规则</p></div></el-col>
                            <el-col :span="8"><div class="practice-card" @click="startComprehensionTest"><i class="el-icon-chat-dot-round"></i><h3>理解测试</h3><p>检验对诗词意境的理解程度</p></div></el-col>
                            <el-col :span="8"><div class="practice-card" @click="startRecitationPractice"><i class="el-icon-microphone"></i><h3>朗诵练习</h3><p>AI评测诗词朗诵的韵律情感</p></div></el-col>
                        </el-row>
                    </div>
                </div>

                <!-- 学习进度 -->
                <div v-if="activeNav === 'progress'" class="progress-section">
                    <h2>学习进度与成就</h2>
                    <div class="achievements">
                        <h3>已获得成就</h3>
                        <div class="achievements-grid">
                            <div v-for="achievement in achievements" :key="achievement.id" class="achievement-item">
                                <div class="achievement-icon"><i :class="achievement.icon"></i></div>
                                <div class="achievement-info">
                                    <h4>{{ achievement.title }}</h4>
                                    <p>{{ achievement.description }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Learn',
    data() {
        return {
            activeNav: 'dashboard',
            courseCategory: 'all',
            courses: [
                { id: 1, title: '古典诗词入门', description: '从零开始学习古典诗词的基本知识和鉴赏方法', level: 'beginner' },
                { id: 2, title: '唐诗鉴赏进阶', description: '深入解析唐代诗歌的艺术特色和文学价值', level: 'intermediate' }
            ],
            poems: [
                { id: 1, title: '静夜思', author: '李白', dynasty: '唐代', preview: ['床前明月光', '疑是地上霜', '举头望明月', '低头思故乡'] }
            ],
            achievements: [
                { id: 1, title: '诗词入门', description: '完成第一首诗词的学习', icon: 'el-icon-reading' }
            ]
        }
    },
    computed: {
        filteredCourses() {
            if (this.courseCategory === 'all') return this.courses
            return this.courses.filter(course => course.level === this.courseCategory)
        }
    },
    methods: {
        handleNavSelect(index) { this.activeNav = index },
        startCourse(course) { this.$message.info(`开始课程: ${course.title}`) },
        viewPoemDetail(poem) { this.$message.info(`查看诗词详情: ${poem.title}`) },
        startRhythmPractice() { this.$message.info('开始韵律练习') },
        startComprehensionTest() { this.$message.info('开始理解测试') },
        startRecitationPractice() { this.$message.info('开始朗诵练习') }
    }
}
</script>

<style scoped>
.learn-page { min-height: 100vh; background: linear-gradient(135deg, #f5f7fa 0%, #e4efe9 100%); }
.learn-container { display: grid; grid-template-columns: 220px 1fr; gap: 0; max-width: 1200px; margin: 0 auto; background: white; min-height: 100vh; box-shadow: 0 0 30px rgba(0,0,0,0.1); border-radius: 0 0 12px 12px; }
.learn-nav { background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%); border-radius: 0 0 0 12px; }
.nav-menu { border-right: none; background: transparent; }
.nav-menu .el-menu-item { color: #ecf0f1; border-bottom: 1px solid rgba(255,255,255,0.1); height: 60px; line-height: 60px; font-size: 14px; transition: all 0.3s ease; }
.nav-menu .el-menu-item:hover { background: rgba(255,255,255,0.1); color: #fff; }
.nav-menu .el-menu-item.is-active { background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%); color: #fff; box-shadow: 0 4px 15px rgba(64, 158, 255, 0.4); }
.learn-content { padding: 20px; overflow-y: auto; background: #f8f9fa; }

h2 { color: #2c3e50; font-size: 1.8rem; margin-bottom: 1.5rem; font-weight: 600; border-left: 4px solid #409eff; padding-left: 1rem; }

.stat-card { display: flex; align-items: center; padding: 15px; background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.08); margin-bottom: 15px; border: 1px solid rgba(64, 158, 255, 0.1); transition: all 0.3s ease; }
.stat-card:hover { transform: translateY(-3px); box-shadow: 0 8px 25px rgba(0,0,0,0.15); }
.stat-icon { width: 50px; height: 50px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 15px; color: white; font-size: 20px; box-shadow: 0 4px 8px rgba(0,0,0,0.2); }
.stat-value { font-size: 22px; font-weight: bold; color: #2c3e50; }
.stat-label { color: #7f8c8d; font-size: 13px; }

.courses-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 15px; margin-top: 15px; }
.course-card { padding: 15px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.08); transition: all 0.3s ease; border: 1px solid rgba(64, 158, 255, 0.1); }
.course-card:hover { transform: translateY(-3px); box-shadow: 0 8px 25px rgba(0,0,0,0.15); }
.practice-card { text-align: center; padding: 20px; background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); border-radius: 10px; cursor: pointer; transition: all 0.3s ease; border: 1px solid rgba(64, 158, 255, 0.1); box-shadow: 0 4px 15px rgba(0,0,0,0.08); }
.practice-card:hover { transform: translateY(-3px); box-shadow: 0 8px 25px rgba(0,0,0,0.15); background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%); color: white; }
.practice-card:hover i, .practice-card:hover h3, .practice-card:hover p { color: white; }
.practice-card i { font-size: 40px; color: #409eff; margin-bottom: 10px; transition: color 0.3s ease; }
.practice-card h3 { color: #2c3e50; margin-bottom: 8px; font-size: 16px; }
.practice-card p { color: #7f8c8d; font-size: 13px; line-height: 1.4; }

.poems-list { display: grid; gap: 15px; margin-top: 15px; }
.poem-item { padding: 15px; background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); border-radius: 8px; cursor: pointer; border-left: 4px solid #409eff; transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(0,0,0,0.08); }
.poem-item:hover { transform: translateX(5px); box-shadow: 0 8px 25px rgba(0,0,0,0.15); }
.achievements-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 15px; margin-top: 15px; }
.achievement-item { display: flex; align-items: center; padding: 12px; background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.08); transition: all 0.3s ease; border: 1px solid rgba(64, 158, 255, 0.1); }
.achievement-item:hover { transform: translateY(-3px); box-shadow: 0 8px 25px rgba(0,0,0,0.15); }
.achievement-icon { font-size: 28px; color: #e6a23c; margin-right: 12px; }

.stats-row { margin-bottom: 20px; }
.course-categories { margin-bottom: 15px; }
.practice-types { margin-top: 15px; }
.achievements h3 { color: #2c3e50; margin-bottom: 1rem; font-size: 1.3rem; }
</style>