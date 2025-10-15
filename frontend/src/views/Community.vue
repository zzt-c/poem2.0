<template>
    <div class="community-page">
        <div class="community-container">
            <!-- 社区头部 -->
            <div class="community-header">
                <h1>诗友社区</h1>
                <p>与志同道合的诗友交流创作心得，共同进步</p>
                <div class="header-stats">
                    <div class="stat-item">
                        <div class="stat-number">1,234</div>
                        <div class="stat-label">在线诗友</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">5,678</div>
                        <div class="stat-label">今日互动</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">9,012</div>
                        <div class="stat-label">原创作品</div>
                    </div>
                </div>
            </div>

            <!-- 主要内容区域 -->
            <div class="community-content">
                <!-- 左侧内容区 -->
                <div class="content-main">
                    <!-- 发布新作品 -->
                    <div class="post-creator">
                        <el-input
                            v-model="newPostContent"
                            type="textarea"
                            :rows="3"
                            placeholder="分享您的诗词创作或心得体会..."
                            maxlength="500"
                            show-word-limit>
                        </el-input>
                        <div class="post-actions">
                            <el-button type="primary" @click="createPost" :disabled="!newPostContent.trim()">
                                发布作品
                            </el-button>
                            <el-button @click="attachImage">
                                <i class="el-icon-picture"></i> 添加图片
                            </el-button>
                            <el-button @click="attachPoem">
                                <i class="el-icon-edit"></i> 关联诗词
                            </el-button>
                        </div>
                    </div>

                    <!-- 作品流 -->
                    <div class="posts-stream">
                        <div v-for="post in posts" :key="post.id" class="post-card">
                            <div class="post-header">
                                <div class="user-info">
                                    <el-avatar :size="40" :src="post.user.avatar"></el-avatar>
                                    <div class="user-details">
                                        <div class="username">{{ post.user.name }}</div>
                                        <div class="post-time">{{ post.time }}</div>
                                    </div>
                                </div>
                                <el-dropdown>
                                    <el-button type="text"><i class="el-icon-more"></i></el-button>
                                    <template #dropdown>
                                        <el-dropdown-menu>
                                            <el-dropdown-item>举报</el-dropdown-item>
                                            <el-dropdown-item>屏蔽</el-dropdown-item>
                                        </el-dropdown-menu>
                                    </template>
                                </el-dropdown>
                            </div>

                            <div class="post-content">
                                <p>{{ post.content }}</p>
                                <div v-if="post.poem" class="attached-poem">
                                    <h4>{{ post.poem.title }}</h4>
                                    <div class="poem-content">
                                        <p v-for="line in post.poem.lines" :key="line">{{ line }}</p>
                                    </div>
                                </div>
                                <div v-if="post.image" class="post-image">
                                    <img :src="post.image" alt="作品配图">
                                </div>
                            </div>

                            <div class="post-stats">
                                <div class="stat">
                                    <i class="el-icon-chat-dot-round"></i>
                                    <span>{{ post.comments.length }} 评论</span>
                                </div>
                                <div class="stat">
                                    <i class="el-icon-star-off"></i>
                                    <span>{{ post.likes }} 点赞</span>
                                </div>
                                <div class="stat">
                                    <i class="el-icon-share"></i>
                                    <span>{{ post.shares }} 分享</span>
                                </div>
                            </div>

                            <div class="post-actions">
                                <el-button type="text" @click="likePost(post)">
                                    <i class="el-icon-star-off"></i> 点赞
                                </el-button>
                                <el-button type="text" @click="toggleComments(post)">
                                    <i class="el-icon-chat-dot-round"></i> 评论
                                </el-button>
                                <el-button type="text">
                                    <i class="el-icon-share"></i> 分享
                                </el-button>
                            </div>

                            <!-- 评论区域 -->
                            <div v-if="post.showComments" class="comments-section">
                                <div class="comment-input">
                                    <el-input
                                        v-model="post.newComment"
                                        placeholder="写下您的评论..."
                                        @keyup.enter="addComment(post)">
                                        <template #append>
                                            <el-button @click="addComment(post)">发送</el-button>
                                        </template>
                                    </el-input>
                                </div>
                                <div class="comments-list">
                                    <div v-for="comment in post.comments" :key="comment.id" class="comment-item">
                                        <el-avatar :size="32" :src="comment.user.avatar"></el-avatar>
                                        <div class="comment-content">
                                            <div class="comment-header">
                                                <span class="comment-user">{{ comment.user.name }}</span>
                                                <span class="comment-time">{{ comment.time }}</span>
                                            </div>
                                            <p>{{ comment.content }}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 右侧边栏 -->
                <div class="sidebar">
                    <!-- 热门话题 -->
                    <div class="sidebar-section">
                        <h3>热门话题</h3>
                        <div class="topics-list">
                            <div v-for="topic in hotTopics" :key="topic.id" class="topic-item">
                                <span class="topic-tag">#{{ topic.name }}</span>
                                <span class="topic-count">{{ topic.count }} 讨论</span>
                            </div>
                        </div>
                    </div>

                    <!-- 推荐诗友 -->
                    <div class="sidebar-section">
                        <h3>推荐诗友</h3>
                        <div class="recommended-users">
                            <div v-for="user in recommendedUsers" :key="user.id" class="user-item">
                                <el-avatar :size="40" :src="user.avatar"></el-avatar>
                                <div class="user-info">
                                    <div class="username">{{ user.name }}</div>
                                    <div class="user-stats">{{ user.poems }} 作品 · {{ user.followers }} 粉丝</div>
                                </div>
                                <el-button size="small" type="primary">关注</el-button>
                            </div>
                        </div>
                    </div>

                    <!-- 创作挑战 -->
                    <div class="sidebar-section">
                        <h3>创作挑战</h3>
                        <div class="challenges-list">
                            <div v-for="challenge in challenges" :key="challenge.id" class="challenge-item">
                                <div class="challenge-theme">{{ challenge.theme }}</div>
                                <div class="challenge-info">
                                    <span>剩余: {{ challenge.daysLeft }}天</span>
                                    <span>{{ challenge.participants }}人参与</span>
                                </div>
                                <el-button type="primary" size="small" @click="joinChallenge(challenge)">
                                    参与挑战
                                </el-button>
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
    name: 'Community',
    data() {
        return {
            newPostContent: '',
            posts: [
                {
                    id: 1,
                    user: { name: '诗仙李白', avatar: '/avatars/libai.jpg' },
                    time: '2小时前',
                    content: '今日创作一首新诗，请各位诗友指教！',
                    poem: {
                        title: '春夜喜雨',
                        lines: ['好雨知时节', '当春乃发生', '随风潜入夜', '润物细无声']
                    },
                    image: null,
                    likes: 24,
                    comments: [
                        {
                            id: 1,
                            user: { name: '杜甫', avatar: '/avatars/dufu.jpg' },
                            time: '1小时前',
                            content: '意境深远，格律工整，好诗！'
                        }
                    ],
                    shares: 5,
                    showComments: false,
                    newComment: ''
                }
            ],
            hotTopics: [
                { id: 1, name: '唐诗三百首', count: 123 },
                { id: 2, name: '宋词鉴赏', count: 89 },
                { id: 3, name: '诗词创作', count: 67 }
            ],
            recommendedUsers: [
                { id: 1, name: '王维', avatar: '/avatars/wangwei.jpg', poems: 45, followers: 1234 },
                { id: 2, name: '苏轼', avatar: '/avatars/sushi.jpg', poems: 78, followers: 2567 }
            ],
            challenges: [
                { id: 1, theme: '春日即景', daysLeft: 3, participants: 45 },
                { id: 2, theme: '中秋怀古', daysLeft: 7, participants: 23 }
            ]
        }
    },
    methods: {
        createPost() {
            if (!this.newPostContent.trim()) return
            
            const newPost = {
                id: Date.now(),
                user: { name: '当前用户', avatar: '/avatars/current.jpg' },
                time: '刚刚',
                content: this.newPostContent,
                poem: null,
                image: null,
                likes: 0,
                comments: [],
                shares: 0,
                showComments: false,
                newComment: ''
            }
            this.posts.unshift(newPost)
            this.newPostContent = ''
            this.$message.success('作品发布成功！')
        },
        
        attachImage() {
            this.$message.info('图片上传功能开发中')
        },
        
        attachPoem() {
            this.$message.info('关联诗词功能开发中')
        },
        
        likePost(post) {
            post.likes++
            this.$message.success('点赞成功！')
        },
        
        toggleComments(post) {
            post.showComments = !post.showComments
        },
        
        addComment(post) {
            if (!post.newComment.trim()) return
            
            const newComment = {
                id: Date.now(),
                user: { name: '当前用户', avatar: '/avatars/current.jpg' },
                time: '刚刚',
                content: post.newComment
            }
            post.comments.push(newComment)
            post.newComment = ''
        },
        
        joinChallenge(challenge) {
            this.$message.info(`参与挑战: ${challenge.theme}`)
        }
    }
}
</script>

<style scoped>
.community-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #f5f7fa 0%, #e4efe9 100%);
}

.community-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 15px;
}

.community-header {
    text-align: center;
    padding: 30px 0;
    background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
    color: white;
    border-radius: 12px;
    margin-bottom: 20px;
    box-shadow: 0 8px 25px rgba(64, 158, 255, 0.3);
}

.community-header h1 {
    font-size: 2.2rem;
    margin-bottom: 8px;
    font-weight: 600;
}

.community-header p {
    font-size: 1rem;
    opacity: 0.9;
    margin-bottom: 0;
}

.header-stats {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin-top: 15px;
}

.stat-item {
    text-align: center;
}

.stat-number {
    font-size: 1.8rem;
    font-weight: bold;
    background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.8) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.stat-label {
    font-size: 0.85rem;
    opacity: 0.8;
    margin-top: 5px;
}

.community-content {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 20px;
}

.post-creator {
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    padding: 15px;
    border-radius: 10px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.08);
    margin-bottom: 15px;
    border: 1px solid rgba(64, 158, 255, 0.1);
}

.post-actions {
    display: flex;
    gap: 8px;
    margin-top: 12px;
}

.posts-stream {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.post-card {
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    border-radius: 10px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.08);
    padding: 15px;
    border: 1px solid rgba(64, 158, 255, 0.1);
    transition: all 0.3s ease;
}

.post-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.post-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}

.user-info {
    display: flex;
    align-items: center;
    gap: 8px;
}

.user-details .username {
    font-weight: 600;
    color: #2c3e50;
    font-size: 14px;
}

.user-details .post-time {
    font-size: 0.75rem;
    color: #7f8c8d;
}

.post-content {
    margin-bottom: 12px;
    line-height: 1.6;
    color: #34495e;
}

.attached-poem {
    background: linear-gradient(135deg, #f8f9fa 0%, #ecf0f1 100%);
    padding: 12px;
    border-radius: 8px;
    margin: 8px 0;
    border-left: 4px solid #409eff;
}

.poem-content {
    line-height: 1.8;
    color: #2c3e50;
    font-style: italic;
}

.post-image img {
    max-width: 100%;
    border-radius: 8px;
    margin-top: 8px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.post-stats {
    display: flex;
    gap: 15px;
    margin: 12px 0;
    color: #7f8c8d;
    font-size: 0.8rem;
}

.post-actions {
    display: flex;
    gap: 12px;
    border-top: 1px solid rgba(64, 158, 255, 0.1);
    padding-top: 12px;
}

.comments-section {
    margin-top: 12px;
    border-top: 1px solid rgba(64, 158, 255, 0.1);
    padding-top: 12px;
}

.comment-input {
    margin-bottom: 12px;
}

.comment-item {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
    padding: 8px;
    background: #f8f9fa;
    border-radius: 6px;
}

.comment-content {
    flex: 1;
}

.comment-header {
    margin-bottom: 4px;
}

.comment-user {
    font-weight: 600;
    color: #2c3e50;
    font-size: 13px;
}

.comment-time {
    font-size: 0.7rem;
    color: #7f8c8d;
    margin-left: 8px;
}

.sidebar-section {
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    padding: 15px;
    border-radius: 10px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.08);
    margin-bottom: 15px;
    border: 1px solid rgba(64, 158, 255, 0.1);
}

.sidebar-section h3 {
    margin-bottom: 12px;
    color: #2c3e50;
    font-size: 1.1rem;
    font-weight: 600;
    border-left: 3px solid #409eff;
    padding-left: 8px;
}

.topics-list, .recommended-users, .challenges-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.topic-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 0;
    border-bottom: 1px solid rgba(64, 158, 255, 0.1);
    transition: all 0.3s ease;
}

.topic-item:hover {
    background: #f8f9fa;
    padding: 6px 8px;
    border-radius: 4px;
}

.topic-tag {
    color: #409eff;
    font-weight: 500;
}

.topic-count {
    font-size: 0.75rem;
    color: #7f8c8d;
}

.user-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 0;
    transition: all 0.3s ease;
}

.user-item:hover {
    background: #f8f9fa;
    padding: 8px;
    border-radius: 6px;
}

.user-info {
    flex: 1;
}

.username {
    font-weight: 600;
    color: #2c3e50;
    font-size: 13px;
}

.user-stats {
    font-size: 0.75rem;
    color: #7f8c8d;
}

.challenge-item {
    padding: 12px;
    background: linear-gradient(135deg, #f8f9fa 0%, #ecf0f1 100%);
    border-radius: 8px;
    margin-bottom: 8px;
    border: 1px solid rgba(64, 158, 255, 0.1);
    transition: all 0.3s ease;
}

.challenge-item:hover {
    transform: translateX(3px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.challenge-theme {
    font-weight: 600;
    margin-bottom: 4px;
    color: #2c3e50;
    font-size: 14px;
}

.challenge-info {
    display: flex;
    justify-content: space-between;
    font-size: 0.75rem;
    color: #7f8c8d;
    margin-bottom: 8px;
}

@media (max-width: 768px) {
    .community-content {
        grid-template-columns: 1fr;
        gap: 15px;
    }
    
    .header-stats {
        flex-direction: column;
        gap: 12px;
    }
    
    .community-container {
        padding: 10px;
    }
}
</style>