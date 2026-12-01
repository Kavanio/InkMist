<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch">
      <el-form-item label="分类编码" prop="code">
        <el-input v-model="queryParams.code" placeholder="请输入分类编码" clearable />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleQuery">搜索</el-button>
        <el-button @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <Echart :option="option" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const showSearch = ref(true)
const queryParams = ref({ code: '' })
const option = ref({})
const aabb = ref([])

const handleQuery = () => {
  console.log('query:', queryParams.value.code)
}

const resetQuery = () => {
  queryParams.value.code = ''
}

onMounted(() => {
  const data = { dateList: ['Mon', 'Tue', 'Wed'] }

  option.value = {
    xAxis: {
      data: data.dateList,
      boundaryGap: false,
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(31, 99, 163, .2)',
          type: [4, 8],
        },
      },
      axisLabel: {
        color: '#72b7fd',
        fontWeight: 'bold',
      },
    },
  }
})
</script>

<style lang="scss" scoped>
  /* Mist Dark 主题预览样例（CSS） */
:root {
  --bg-editor: #1e222b;
  --fg-primary: #d8dee9;
  --accent-blue: #7aa2f7;
}

.card-container {
  display: grid;
  gap: 16px;
  padding: 20px 24px;
  background-color: var(--bg-editor);
  color: var(--fg-primary);
  border: 1px solid #2d3343;
  border-radius: 12px;
}

.card-container:hover {
  border-color: var(--accent-blue);
}

</style>
