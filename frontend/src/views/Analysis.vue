<template>
    <div class="analysis-page">
        <div class="analysis-container">
            <div class="analysis-header">
                <h1>诗词数据分析平台</h1>
                <p>基于AI技术的深度诗词分析与可视化展示</p>
                <div class="time-filter">
                    <el-date-picker v-model="timeRange" type="daterange" @change="updateAnalysis"></el-date-picker>
                </div>
            </div>

            <div class="overview-section">
                <el-row :gutter="20">
                    <el-col :span="6"><div class="overview-card"><div class="card-icon" style="background: #409eff;"><i class="el-icon-data-line"></i></div><div class="card-content"><div class="card-value">1,234</div><div class="card-label">总作品数</div></div></div></el-col>
                    <el-col :span="6"><div class="overview-card"><div class="card-icon" style="background: #67c23a;"><i class="el-icon-user"></i></div><div class="card-content"><div class="card-value">567</div><div class="card-label">活跃创作者</div></div></div></el-col>
                    <el-col :span="6"><div class="overview-card"><div class="card-icon" style="background: #e6a23c;"><i class="el-icon-chat-dot-round"></i></div><div class="card-content"><div class="card-value">8,901</div><div class="card-label">互动评论</div></div></div></el-col>
                    <el-col :span="6"><div class="overview-card"><div class="card-icon" style="background: #f56c6c;"><i class="el-icon-star-off"></i></div><div class="card-content"><div class="card-value">23.4k</div><div class="card-label">总点赞数</div></div></div></el-col>
                </el-row>
            </div>

            <div class="charts-section">
                <el-row :gutter="20">
                    <el-col :span="12">
                        <div class="chart-card">
                            <h3>诗词流派分布</h3>
                            <div class="chart-placeholder"><i class="el-icon-pie-chart"></i><p>流派分布饼图</p></div>
                        </div>
                    </el-col>
                    <el-col :span="12">
                        <div class="chart-card">
                            <h3>创作风格演变</h3>
                            <div class="chart-placeholder"><i class="el-icon-data-line"></i><p>风格演变趋势图</p></div>
                        </div>
                    </el-col>
                </el-row>
            </div>

            <div class="report-section">
                <h2>AI深度分析报告</h2>
                <div class="report-content">
                    <div class="report-card">
                        <h3>创作质量分析</h3>
                        <el-row :gutter="20">
                            <el-col :span="8"><div class="metric-item"><div class="metric-value">87.5%</div><div class="metric-label">平均韵律准确率</div><el-progress :percentage="87.5"></el-progress></div></el-col>
                            <el-col :span="8"><div class="metric-item"><div class="metric-value">92.3%</div><div class="metric-label">意境表达完整度</div><el-progress :percentage="92.3"></el-progress></div></el-col>
                            <el-col :span="8"><div class="metric-item"><div class="metric-value">78.9%</div><div class="metric-label">创新性评分</div><el-progress :percentage="78.9"></el-progress></div></el-col>
                        </el-row>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Analysis',
    data() {
        return {
            timeRange: []
        }
    },
    methods: {
        updateAnalysis() {
            this.$message.info('更新分析数据')
        }
    }
}
</script>

<style scoped>
.analysis-page { 
    min-height: 100vh; 
    background: linear-gradient(135deg, #f5f7fa 0%, #e4efe9 100%); 
    padding: 15px; 
}
.analysis-container { 
    max-width: 1200px; 
    margin: 0 auto; 
}
.analysis-header { 
    text-align: center; 
    margin-bottom: 20px; 
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.08);
    border: 1px solid rgba(64, 158, 255, 0.1);
}
.analysis-header h1 { 
    font-size: 2.2rem; 
    color: #2c3e50; 
    margin-bottom: 8px; 
    font-weight: 600;
}
.analysis-header p { 
    color: #7f8c8d; 
    font-size: 1rem; 
    margin-bottom: 15px;
}
.time-filter {
    display: inline-block;
}

.overview-card { 
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); 
    padding: 15px; 
    border-radius: 10px; 
    box-shadow: 0 4px 15px rgba(0,0,0,0.08); 
    display: flex; 
    align-items: center; 
    border: 1px solid rgba(64, 158, 255, 0.1);
    transition: all 0.3s ease;
    margin-bottom: 15px;
}
.overview-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}
.card-icon { 
    width: 50px; 
    height: 50px; 
    border-radius: 50%; 
    display: flex; 
    align-items: center; 
    justify-content: center; 
    margin-right: 12px; 
    color: white; 
    font-size: 20px; 
    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}
.card-value { 
    font-size: 1.8rem; 
    font-weight: bold; 
    color: #2c3e50; 
    margin-bottom: 4px;
}
.card-label { 
    color: #7f8c8d; 
    font-size: 0.85rem; 
}

.chart-card { 
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); 
    padding: 15px; 
    border-radius: 10px; 
    box-shadow: 0 4px 15px rgba(0,0,0,0.08); 
    margin-bottom: 15px; 
    border: 1px solid rgba(64, 158, 255, 0.1);
    transition: all 0.3s ease;
}
.chart-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}
.chart-card h3 {
    color: #2c3e50;
    font-size: 1.1rem;
    margin-bottom: 12px;
    font-weight: 600;
    border-left: 3px solid #409eff;
    padding-left: 8px;
}
.chart-placeholder { 
    height: 250px; 
    display: flex; 
    flex-direction: column; 
    align-items: center; 
    justify-content: center; 
    background: linear-gradient(135deg, #f8f9fa 0%, #ecf0f1 100%); 
    border-radius: 8px; 
    color: #7f8c8d; 
    border: 2px dashed rgba(64, 158, 255, 0.3);
}
.chart-placeholder i { 
    font-size: 40px; 
    margin-bottom: 8px; 
    color: #409eff;
}
.chart-placeholder p {
    font-size: 0.9rem;
}

.report-section { 
    margin-top: 20px; 
}
.report-card { 
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); 
    padding: 20px; 
    border-radius: 10px; 
    box-shadow: 0 4px 15px rgba(0,0,0,0.08); 
    margin-bottom: 15px; 
    border: 1px solid rgba(64, 158, 255, 0.1);
}
.report-card h3 {
    color: #2c3e50;
    font-size: 1.2rem;
    margin-bottom: 15px;
    font-weight: 600;
    border-left: 4px solid #409eff;
    padding-left: 10px;
}
.metric-item { 
    text-align: center; 
    padding: 12px;
    background: #f8f9fa;
    border-radius: 8px;
    border: 1px solid rgba(64, 158, 255, 0.1);
}
.metric-value { 
    font-size: 1.8rem; 
    font-weight: bold; 
    color: #409eff; 
    margin-bottom: 4px; 
    background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}
.metric-label { 
    color: #7f8c8d; 
    margin-bottom: 8px; 
    font-size: 0.85rem;
}

.overview-section {
    margin-bottom: 20px;
}
.charts-section {
    margin-bottom: 20px;
}

@media (max-width: 768px) {
    .analysis-page {
        padding: 10px;
    }
    .analysis-header h1 {
        font-size: 1.8rem;
    }
    .chart-placeholder {
        height: 200px;
    }
}
</style>