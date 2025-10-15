<template>
    <div class="create-poem-page">
        <div class="create-container">
            <!-- 左侧工具栏 -->
            <div class="toolbar">
                <div class="toolbar-section">
                    <h3>词牌选择</h3>
                    <el-select v-model="selectedForm" placeholder="选择词牌格式" style="width: 100%">
                        <el-option 
                            v-for="form in poetryForms" 
                            :key="form.value" 
                            :label="form.label" 
                            :value="form.value">
                        </el-option>
                    </el-select>
                </div>

                <div class="toolbar-section">
                    <h3>创作主题</h3>
                    <el-input 
                        v-model="theme" 
                        placeholder="输入创作主题"
                        @input="updateThemeSuggestions">
                    </el-input>
                </div>

                <div class="toolbar-section">
                    <h3>AI创作助手</h3>
                    <el-button 
                        type="primary" 
                        @click="generateWithAI" 
                        :loading="aiGenerating"
                        style="width: 100%">
                        AI智能创作
                    </el-button>
                    <el-button 
                        @click="checkRhythm" 
                        style="width: 100%; margin-top: 10px">
                        韵律检查
                    </el-button>
                </div>

                <div class="toolbar-section">
                    <h3>典故推荐</h3>
                    <div class="allusion-list">
                        <el-tag 
                            v-for="allusion in suggestedAllusions" 
                            :key="allusion"
                            type="info"
                            class="allusion-tag"
                            @click="insertAllusion(allusion)">
                            {{ allusion }}
                        </el-tag>
                    </div>
                </div>
            </div>

            <!-- 中部创作区域 -->
            <div class="creation-area">
                <div class="creation-header">
                    <el-input 
                        v-model="poemTitle" 
                        placeholder="诗词标题"
                        size="large"
                        style="width: 300px; margin-right: 20px">
                    </el-input>
                    <div class="creation-actions">
                        <el-button type="primary" @click="saveDraft">保存草稿</el-button>
                        <el-button @click="previewPoem">预览效果</el-button>
                        <el-button type="success" @click="publishPoem">发布作品</el-button>
                    </div>
                </div>

                <div class="editor-container">
                    <el-input
                        v-model="poemContent"
                        type="textarea"
                        :rows="8"
                        placeholder="开始创作您的诗词..."
                        @input="analyzeContent"
                        class="poem-editor">
                    </el-input>

                    <!-- 实时分析结果 -->
                    <div class="real-time-analysis">
                        <div class="analysis-item">
                            <span class="label">韵律评分:</span>
                            <el-rate
                                v-model="rhythmScore"
                                disabled
                                show-score
                                text-color="#ff9900"
                                score-template="{value} 分">
                            </el-rate>
                        </div>
                        <div class="analysis-item">
                            <span class="label">意境分析:</span>
                            <el-progress 
                                :percentage="moodScore" 
                                :format="formatMood">
                            </el-progress>
                        </div>
                        <div class="analysis-item">
                            <span class="label">格律提示:</span>
                            <el-tag 
                                v-for="tip in rhythmTips" 
                                :key="tip"
                                :type="getTipType(tip)"
                                size="small">
                                {{ tip }}
                            </el-tag>
                        </div>
                    </div>
                </div>

                <!-- AI建议区域 -->
                <div class="ai-suggestions" v-if="aiSuggestions.length > 0">
                    <h4>AI创作建议</h4>
                    <div class="suggestion-list">
                        <div 
                            v-for="suggestion in aiSuggestions" 
                            :key="suggestion.id"
                            class="suggestion-item"
                            @click="applySuggestion(suggestion)">
                            <p>{{ suggestion.content }}</p>
                            <span class="suggestion-type">{{ suggestion.type }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 右侧AI聊天助手 -->
            <div class="ai-assistant">
                <div class="assistant-header">
                    <h3>AI创作顾问</h3>
                    <el-button 
                        type="text" 
                        @click="clearChat"
                        size="small">
                        清空对话
                    </el-button>
                </div>
                
                <div class="chat-messages">
                    <div 
                        v-for="message in chatMessages" 
                        :key="message.id"
                        :class="['message', message.role]">
                        <div class="message-content">
                            {{ message.content }}
                        </div>
                    </div>
                </div>

                <div class="chat-input">
                    <el-input
                        v-model="chatInput"
                        placeholder="向AI顾问提问..."
                        @keyup.enter="sendMessage">
                        <template #append>
                            <el-button @click="sendMessage">
                                <i class="el-icon-s-promotion"></i>
                            </el-button>
                        </template>
                    </el-input>
                </div>
            </div>
        </div>

        <!-- 预览模态框 -->
        <el-dialog 
            v-model="previewVisible" 
            title="诗词预览" 
            width="60%">
            <div class="poem-preview">
                <h2>{{ poemTitle || '无题' }}</h2>
                <div class="poem-content">
                    <p v-for="line in formattedContent" :key="line">{{ line }}</p>
                </div>
                <div class="preview-analysis">
                    <el-row :gutter="20">
                        <el-col :span="8">
                            <div class="analysis-card">
                                <h4>韵律分析</h4>
                                <el-progress 
                                    :percentage="rhythmScore * 20" 
                                    :format="() => rhythmScore + '分'">
                                </el-progress>
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="analysis-card">
                                <h4>意境评分</h4>
                                <el-progress 
                                    :percentage="moodScore" 
                                    :format="() => moodScore + '%'">
                                </el-progress>
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="analysis-card">
                                <h4>创新指数</h4>
                                <el-progress 
                                    :percentage="innovationScore" 
                                    :format="() => innovationScore + '%'">
                                </el-progress>
                            </div>
                        </el-col>
                    </el-row>
                </div>
            </div>
        </el-dialog>
    </div>
</template>

<script>
export default {
    name: 'CreatePoem',
    data() {
        return {
            selectedForm: '',
            theme: '',
            poemTitle: '',
            poemContent: '',
            previewVisible: false,
            aiGenerating: false,
            rhythmScore: 0,
            moodScore: 0,
            innovationScore: 0,
            rhythmTips: [],
            aiSuggestions: [],
            chatInput: '',
            chatMessages: [],
            poetryForms: [
                { value: 'qijue', label: '七言绝句' },
                { value: 'wujue', label: '五言绝句' },
                { value: 'qilv', label: '七言律诗' },
                { value: 'wulv', label: '五言律诗' },
                { value: 'ci', label: '词牌' }
            ],
            suggestedAllusions: ['明月', '青山', '流水', '秋风', '相思', '离别'],
            chatMessages: [
                {
                    id: 1,
                    role: 'assistant',
                    content: '您好！我是您的AI创作顾问，可以为您提供韵律检查、意境建议和创作指导。'
                }
            ]
        }
    },
    computed: {
        formattedContent() {
            return this.poemContent.split('\n').filter(line => line.trim())
        }
    },
    methods: {
        analyzeContent() {
            // 模拟实时分析
            const content = this.poemContent
            if (content.length > 10) {
                this.rhythmScore = Math.min(5, Math.floor(content.length / 10))
                this.moodScore = Math.min(100, content.length * 2)
                this.rhythmTips = this.generateRhythmTips(content)
            } else {
                this.rhythmScore = 0
                this.moodScore = 0
                this.rhythmTips = []
            }
        },

        generateRhythmTips(content) {
            const tips = []
            if (content.includes('平仄')) tips.push('注意平仄搭配')
            if (content.length > 20) tips.push('建议控制诗句长度')
            if (!content.includes('。')) tips.push('添加标点符号')
            return tips
        },

        getTipType(tip) {
            if (tip.includes('注意')) return 'warning'
            if (tip.includes('建议')) return 'info'
            return 'success'
        },

        formatMood(percentage) {
            return `${percentage}% 意境完整度`
        },

        updateThemeSuggestions() {
            // 根据主题更新典故推荐
            if (this.theme.includes('春')) {
                this.suggestedAllusions = ['花开', '燕子', '春雨', '东风', '芳草']
            } else if (this.theme.includes('秋')) {
                this.suggestedAllusions = ['落叶', '秋风', '明月', '菊花', '寒蝉']
            }
        },

        insertAllusion(allusion) {
            this.poemContent += allusion
        },

        async generateWithAI() {
            this.aiGenerating = true
            // 模拟AI生成过程
            setTimeout(() => {
                this.poemContent = `AI正在为您创作关于"${this.theme}"的诗词...\n\n（实际功能需要连接AI服务）`
                this.aiGenerating = false
                
                this.aiSuggestions = [
                    {
                        id: 1,
                        type: '意境建议',
                        content: '可以加入更多自然意象来增强画面感'
                    },
                    {
                        id: 2,
                        type: '韵律优化',
                        content: '第二句的平仄可以调整得更和谐'
                    }
                ]
            }, 2000)
        },

        checkRhythm() {
            this.$message.success('韵律检查完成')
        },

        saveDraft() {
            this.$message.info('草稿已保存')
        },

        previewPoem() {
            this.previewVisible = true
        },

        publishPoem() {
            this.$message.success('作品发布成功！')
        },

        applySuggestion(suggestion) {
            this.poemContent += '\n' + suggestion.content
        },

        sendMessage() {
            if (!this.chatInput.trim()) return

            const userMessage = {
                id: Date.now(),
                role: 'user',
                content: this.chatInput
            }
            this.chatMessages.push(userMessage)

            // 模拟AI回复
            setTimeout(() => {
                const aiMessage = {
                    id: Date.now() + 1,
                    role: 'assistant',
                    content: `关于"${this.chatInput}"，我的建议是：可以尝试从${this.theme}的角度进行创作，注意平仄搭配和意象选择。`
                }
                this.chatMessages.push(aiMessage)
            }, 1000)

            this.chatInput = ''
        },

        clearChat() {
            this.chatMessages = [{
                id: 1,
                role: 'assistant',
                content: '您好！我是您的AI创作顾问，可以为您提供韵律检查、意境建议和创作指导。'
            }]
        }
    }
}
</script>

<style scoped>
.create-poem-page {
    min-height: 100vh;
    background: 
        linear-gradient(135deg, #f5f7fa 0%, #e8f4fd 100%),
        url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" opacity="0.03"><text x="50%" y="50%" font-family="SimSun" font-size="14" fill="%23409eff" text-anchor="middle" dominant-baseline="middle">诗</text></svg>');
    padding: 1.5rem;
    position: relative;
    overflow: hidden;
}

.create-poem-page::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
        radial-gradient(circle at 10% 20%, rgba(64, 158, 255, 0.05) 0%, transparent 40%),
        radial-gradient(circle at 90% 80%, rgba(102, 177, 255, 0.05) 0%, transparent 40%);
    pointer-events: none;
    z-index: 1;
}

.create-container {
    display: grid;
    grid-template-columns: 280px 1fr 320px;
    gap: 1.5rem;
    max-width: 1400px;
    margin: 0 auto;
    min-height: calc(100vh - 3rem);
}

.toolbar {
    background: 
        linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%),
        url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" opacity="0.02"><text x="50%" y="50%" font-family="SimSun" font-size="12" fill="%2367c23a" text-anchor="middle" dominant-baseline="middle">词</text></svg>');
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(64, 158, 255, 0.1);
    position: relative;
    overflow: hidden;
}

.toolbar::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent 0%, rgba(64, 158, 255, 0.03) 50%, transparent 100%);
    pointer-events: none;
}

.toolbar-section {
    margin-bottom: 1.5rem;
}

.toolbar-section h3 {
    margin-bottom: 0.8rem;
    color: #2c3e50;
    font-size: 1rem;
    font-weight: 600;
}

.allusion-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.allusion-tag {
    cursor: pointer;
    transition: all 0.3s ease;
}

.allusion-tag:hover {
    transform: translateY(-2px);
    box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
}

.creation-area {
    background: 
        linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%),
        url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" opacity="0.02"><text x="50%" y="50%" font-family="SimSun" font-size="12" fill="%23e6a23c" text-anchor="middle" dominant-baseline="middle">创</text></svg>');
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(64, 158, 255, 0.1);
    position: relative;
    overflow: hidden;
}

.creation-area::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
        radial-gradient(circle at 20% 80%, rgba(230, 162, 60, 0.05) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(64, 158, 255, 0.05) 0%, transparent 50%);
    pointer-events: none;
}

.creation-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid rgba(64, 158, 255, 0.2);
}

.poem-editor {
    font-size: 16px;
    line-height: 1.8;
}

.poem-editor :deep(.el-textarea__inner) {
    border-radius: 8px;
    border: 1px solid rgba(64, 158, 255, 0.2);
    transition: all 0.3s ease;
}

.poem-editor :deep(.el-textarea__inner):focus {
    border-color: #409eff;
    box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.real-time-analysis {
    margin-top: 1.5rem;
    padding: 1.2rem;
    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
    border-radius: 8px;
    border: 1px solid rgba(64, 158, 255, 0.1);
}

.analysis-item {
    display: flex;
    align-items: center;
    margin-bottom: 0.8rem;
}

.analysis-item .label {
    width: 70px;
    font-weight: 600;
    color: #666;
    font-size: 0.9rem;
}

.ai-suggestions {
    margin-top: 1.5rem;
    padding: 1.2rem;
    background: linear-gradient(135deg, #e8f4fd 0%, #f0f7ff 100%);
    border-radius: 8px;
    border-left: 4px solid #409eff;
}

.ai-suggestions h4 {
    margin-bottom: 0.8rem;
    color: #409eff;
    font-weight: 600;
}

.suggestion-item {
    padding: 0.8rem;
    margin: 0.4rem 0;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 1px solid rgba(64, 158, 255, 0.2);
}

.suggestion-item:hover {
    background: #ffffff;
    transform: translateX(5px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.suggestion-type {
    font-size: 0.8rem;
    color: #67c23a;
    float: right;
    font-weight: 500;
}

.ai-assistant {
    background: 
        linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%),
        url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" opacity="0.02"><text x="50%" y="50%" font-family="SimSun" font-size="12" fill="%23f56c6c" text-anchor="middle" dominant-baseline="middle">智</text></svg>');
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(64, 158, 255, 0.1);
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
}

.ai-assistant::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, transparent 0%, rgba(245, 108, 108, 0.03) 100%);
    pointer-events: none;
}

.assistant-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(64, 158, 255, 0.2);
}

.assistant-header h3 {
    color: #2c3e50;
    font-weight: 600;
    margin: 0;
}

.chat-messages {
    flex: 1;
    overflow-y: auto;
    max-height: 350px;
    margin-bottom: 1rem;
}

.message {
    margin-bottom: 1rem;
}

.message-content {
    padding: 0.8rem 1rem;
    border-radius: 12px;
    max-width: 85%;
    font-size: 0.9rem;
    line-height: 1.5;
}

.message.user .message-content {
    background: linear-gradient(135deg, #409eff, #67c23a);
    color: white;
    margin-left: auto;
    box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
}

.message.assistant .message-content {
    background: linear-gradient(135deg, #f0f2f5, #e8ecef);
    color: #2c3e50;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.chat-input {
    margin-top: auto;
}

.poem-preview {
    text-align: center;
}

.poem-content {
    font-size: 1.1rem;
    line-height: 2.2;
    margin: 1.5rem 0;
    color: #2c3e50;
}

.preview-analysis {
    margin-top: 1.5rem;
}

.analysis-card {
    text-align: center;
    padding: 1rem;
}

.analysis-card h4 {
    margin-bottom: 0.8rem;
    color: #666;
    font-size: 0.9rem;
}

@media (max-width: 1200px) {
    .create-container {
        grid-template-columns: 1fr;
        grid-template-rows: auto 1fr auto;
        gap: 1rem;
    }
    
    .toolbar, .ai-assistant {
        height: auto;
    }
}

@media (max-width: 768px) {
    .create-poem-page {
        padding: 1rem;
    }
    
    .creation-header {
        flex-direction: column;
        gap: 1rem;
        align-items: stretch;
    }
    
    .creation-actions {
        display: flex;
        gap: 0.5rem;
    }
    
    .creation-actions .el-button {
        flex: 1;
    }
}
</style>