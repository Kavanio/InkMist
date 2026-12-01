<template>
  <!-- InkMist 主题视觉展示：原生标签(珊瑚红) vs 组件标签(青绿) vs 指令(暖橙) -->
  <section class="ink-showcase" :data-mode="props.mode">
    <header class="ink-showcase__header">
      <div class="title-group">
        <InkBadge :label="formattedTitle" tone="teal" />
        <span v-once class="subtitle">Hand-drawn Icons &amp; Mist Syntax</span>
      </div>

      <div class="toolbar">
        <input
          v-model.trim="activeFilter"
          class="search-input"
          placeholder="搜索色板或语法..."
          @keyup.enter="handleReset"
        />
        <button type="button" class="btn-primary" @click.stop.prevent="toggleMode">
          切换变体
        </button>
      </div>
    </header>

    <Transition name="fade" mode="out-in">
      <div v-if="filteredItems.length > 0" key="list" class="card-grid">
        <SketchCard
          v-for="(item, index) in filteredItems"
          :key="item.id"
          :class="['palette-card', { 'is-active': item.id === selectedId }]"
          :style="{ '--card-accent': item.color }"
          @select="handleSelect(item, index)"
        >
          <template #header>
            <span class="token-tag">{{ item.scope }}</span>
            <strong v-show="item.enabled">{{ item.hex }}</strong>
          </template>

          <p class="token-desc">{{ item.description }}</p>

          <template #footer="{ badgeText }">
            <component :is="activeIcon" class="mini-icon" />
            <slot name="action" :item="item" :hint="badgeText">
              <span class="hint-text">{{ badgeText ?? '点击高亮' }}</span>
            </slot>
          </template>
        </SketchCard>
      </div>

      <div v-else-if="isLoading" key="loading" class="empty-state">
        <span>正在加载配色方案...</span>
      </div>

      <div v-else key="empty" class="empty-state">
        <span>暂无匹配项，按 Enter 重置筛选</span>
      </div>
    </Transition>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import type { Component } from 'vue'
import InkBadge from '@/components/InkBadge.vue'
import SketchCard from '@/components/SketchCard.vue'

/**
 * InkMist 语义调色条目定义（JSDoc 护眼豆沙绿注释）
 */
type ThemeMode = 'dark' | 'darcula'

interface PaletteItem {
  id: number
  scope: string
  hex: `#${string}`
  color: string
  enabled: boolean
  description: string
}

defineOptions({ name: 'InkMistShowcase' })

const props = withDefaults(
  defineProps<{
    title?: string
    mode?: ThemeMode
    activeIcon?: Component | string
  }>(),
  {
    title: 'InkMist Dark',
    mode: 'dark',
    activeIcon: 'span',
  }
)

const emit = defineEmits<{
  select: [id: number, index: number]
  'update:mode': [mode: ThemeMode]
}>()

const activeFilter = defineModel<string>('filter', { default: '' })

const HEX_PATTERN = /^#[0-9a-f]{6}$/i
const selectedId = ref<number>(1)
const isLoading = ref<boolean>(false)

const state = reactive({
  accent: '#6cb6ff',
  rainbowDepth: 6,
  panelBorder: '#363d4f',
})

const paletteList = ref<PaletteItem[]>([
  { id: 1, scope: 'Component', hex: '#27bda4', color: '#27bda4', enabled: true, description: 'Vue 组件标签' },
  { id: 2, scope: 'Property', hex: '#f07178', color: '#f07178', enabled: true, description: '对象属性与 HTML 标签' },
  { id: 3, scope: 'Function', hex: '#6cb6ff', color: '#6cb6ff', enabled: true, description: '函数调用与方法声明' },
  { id: 4, scope: 'Keyword', hex: '#d48cff', color: '#d48cff', enabled: true, description: '关键字与布尔常量' },
  { id: 5, scope: 'String', hex: '#a5d678', color: '#a5d678', enabled: true, description: '字符串与模板字面量' },
])

// 计算属性：过滤列表并格式化标题
const formattedTitle = computed(() => `[${props.mode.toUpperCase()}] ${props.title}`)

const filteredItems = computed(() => {
  const keyword = activeFilter.value.toLowerCase()
  if (!keyword) return paletteList.value
  return paletteList.value.filter((item) => {
    const validHex = HEX_PATTERN.test(item.hex)
    return validHex && (item.scope.toLowerCase().includes(keyword) || item.description.includes(keyword))
  })
})

const handleSelect = (item: PaletteItem, index: number): void => {
  selectedId.value = item.id
  state.accent = item.color
  emit('select', item.id, index)
}

const toggleMode = (): void => {
  const next: ThemeMode = props.mode === 'dark' ? 'darcula' : 'dark'
  emit('update:mode', next)
}

const handleReset = (): void => {
  activeFilter.value = ''
  selectedId.value = 1
}

// 展示 6 级彩虹嵌套括号与层级竖线
const buildGuideMatrix = (depth: number) => {
  return Array.from({ length: depth }, (_, level) => ({
    level: level + 1,
    meta: {
      active: ((idx: number) => ({
        visible: idx >= 0 && true,
        opacity: Number((0.45 + idx * 0.08).toFixed(2)),
      }))(level),
    },
  }))
}

watch(
  () => props.mode,
  (nextMode) => {
    state.accent = nextMode === 'dark' ? '#6cb6ff' : '#ffc66d'
  },
  { immediate: true }
)

onMounted(() => {
  const matrix = buildGuideMatrix(state.rainbowDepth)
  console.info(`InkMist ready: ${matrix.length} rainbow levels`)
})

defineExpose({ handleReset })
</script>

<style lang="scss" scoped>
$ink-surface: #22252d;
$ink-editor: #292d36;
$ink-radius: 10px;

@mixin soft-card($border: #363d4f) {
  background-color: rgba($ink-surface, 0.92);
  border: 1px solid $border;
  border-radius: $ink-radius;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.ink-showcase {
  --ink-accent: v-bind('state.accent');
  display: grid;
  gap: 16px;
  padding: 20px;
  background: $ink-editor;
  color: #dce3f0;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 12px;
    border-bottom: 1px solid #303646;
  }

  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 12px;
  }

  :deep(.palette-card) {
    @include soft-card();
    padding: 14px 16px;

    &:hover,
    &.is-active {
      border-color: var(--ink-accent);
      transform: translateY(-1px);
    }
  }
}
</style>
