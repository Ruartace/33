<template>
  <div class="patentincoming-wrapper">
    <!-- 搜索模块 -->
    <div class="body-part-search">
      <div class="filter-form">
        <el-form :model="queryParams" ref="queryForm" label-width="120px">
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="项目编号" prop="projectNo">
                <el-input
                  v-model="queryParams.projectNo"
                  placeholder="请输入项目编号"
                  clearable
                  class="filter-item"
                  @keyup.enter="handleQuery"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="机构编号" prop="institutionNumber">
                <el-input
                  v-model="queryParams.institutionNumber"
                  placeholder="请输入机构编号"
                  clearable
                  class="filter-item"
                  @keyup.enter="handleQuery"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="申请号" prop="applicationNumber">
                <el-input
                  v-model="queryParams.applicationNumber"
                  placeholder="请输入申请号"
                  clearable
                  class="filter-item"
                  @keyup.enter="handleQuery"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="处理状态" prop="status">
                <el-select
                  v-model="queryParams.status"
                  placeholder="请选择处理状态"
                  clearable
                  class="filter-item"
                >
                  <el-option
                    v-for="item in STATUS_FILTER_OPTIONS"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="发文日">
                <el-date-picker
                  v-model="queryParams.issueTime"
                  type="daterange"
                  value-format="YYYY-MM-DD"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="申请日期">
                <el-date-picker
                  v-model="queryParams.applicationTime"
                  type="daterange"
                  value-format="YYYY-MM-DD"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="项目名称" prop="projectName">
                <el-input
                  v-model="queryParams.projectName"
                  placeholder="请输入项目名称"
                  clearable
                  class="filter-item"
                  @keyup.enter="handleQuery"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="客户名称" prop="customerName">
                <el-input
                  v-model="queryParams.customerName"
                  placeholder="请输入客户名称"
                  clearable
                  class="filter-item"
                  @keyup.enter="handleQuery"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="通知名称" prop="notificationName">
                <el-input
                  v-model="queryParams.notificationName"
                  placeholder="请输入通知名称"
                  clearable
                  class="filter-item"
                  @keyup.enter="handleQuery"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="申请类型" prop="applicationType">
                <el-select
                  v-model="queryParams.applicationType"
                  placeholder="请选择或搜索申请类型"
                  clearable
                  filterable
                  class="filter-item"
                >
                  <el-option
                    v-for="item in applicationTypeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="2">
              <el-form-item >
                <el-checkbox v-model="queryParams.PriorityReview">优审案</el-checkbox>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item >
                <el-checkbox v-model="queryParams.PreliminaryReview">预审案</el-checkbox>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>

        <!-- 按钮区域 -->
        <div class="part-search-buttons">
          <el-button type="primary" @click="handleSearch">
            <el-icon><SearchIcon /></el-icon>
            查询
          </el-button>
          <el-button @click="handleReset">
            <el-icon><RefreshIcon /></el-icon>
            重置
          </el-button>
        </div>
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="body-part-content">
      <div class="part-table-header">
        <div class="part-table-title">
          <span>专利电子来文</span>
        </div>
        <div class="part-table-actions">
          <el-button type="primary" @click="handleRestoreNotImported">
            恢复未导入
          </el-button>
          <el-button type="primary" @click="handleMoveToNoProcess">
            转入无需处理
          </el-button>
          <el-tooltip :content="importDisabledTip" placement="top" :disabled="!importDisabled">
            <span>
              <el-button type="primary" :disabled="importDisabled" @click="handleImportToSystem">
                导入系统
              </el-button>
            </span>
          </el-tooltip>
          <el-button type="primary" @click="handleMatchProject">
            匹配项目
          </el-button>
          <el-button type="primary" @click="handleExportTable">
            <el-icon><DownloadIcon /></el-icon>
            导出表格
          </el-button>
          <el-button type="primary" @click="handleUploadReceipt">
            <el-icon><DownloadIcon /></el-icon>
            上传回执
          </el-button>
          <el-button type="primary" @click="handleUploadCertificate">
            <el-icon><DownloadIcon /></el-icon>
            上传证书
          </el-button>
          <el-button type="primary" @click="handleUploadNotification">
            <el-icon><DownloadIcon /></el-icon>
            上传通知
          </el-button>
          <el-button type="primary" @click="handleOpenLogDialog">
            查看日志
          </el-button>
        </div>
      </div>

      <!-- 数据表格 -->
      <el-table
        v-loading="loading"
        :data="tableData"
        border
        row-key="id"
        @selection-change="handleSelectionChange"
        style="width: 100%"
      >
        <el-table-column type="selection" width="80" align="center" />
        <el-table-column label="序号" align="center" width="60">
          <template #default="scope">
            {{ scope.$index + 1 }}
          </template>
        </el-table-column>
        <el-table-column label="项目编号" min-width="160" align="center">
          <template #default="scope">
            <div>{{ scope.row.caseCode }}</div>
            <div
              v-if="showOfficialCaseCode(scope.row)"
              class="original-case-code"
              :title="`官方：${scope.row.originalCaseCode}`"
            >
              官方：{{ scope.row.originalCaseCode }}
            </div>
          </template>
        </el-table-column>
        <el-table-column label="申请号" prop="applicationNo" width="150" align="center" />
        <el-table-column label="项目名称" prop="caseName" min-width="200" align="center" />
        <el-table-column label="来文类型" prop="incomingDocType" width="120" align="center" />
        <el-table-column label="官方发文日" prop="officialDocumentDate" width="120" align="center" />
        <el-table-column label="通知书编码" prop="notificationCode" width="100" align="center" />
        <el-table-column label="内部代码" prop="internalCode" width="100" align="center" />
        <el-table-column label="发文序列号" prop="documentSequenceNumber" width="130" align="center" />
        <el-table-column label="通知名称" prop="notificationName" width="120" align="center" />
        <el-table-column label="申请类型" prop="applicationType" width="120" align="center" />
        <el-table-column label="优审案" prop="priorityExamination" width="140" align="center" />
        <el-table-column label="预审案" prop="preliminaryCase" width="100" align="center" />
        <el-table-column label="机构账号" prop="institutionNumber" width="120" align="center" />
        <el-table-column label="客户名称" prop="customerName" width="120" align="center" />
        <el-table-column label="状态" width="140" align="center">
          <template #default="scope">
            <el-tag
              v-if="resolveStatusLabel(scope.row)"
              :type="resolveStatusTagType(scope.row) || undefined"
              size="small"
              effect="light"
            >
              {{ resolveStatusLabel(scope.row) }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页 -->
      <el-pagination
        v-show="total > 0"
        :total="total"
        v-model:current-page="queryParams.pageNum"
        v-model:page-size="queryParams.pageSize"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 上传通知弹窗 -->
    <el-dialog
      v-model="uploadDialogVisible"
      :title="uploadType === 'certificate' ? '上传证书' : uploadType === 'receipt' ? '上传回执' : '上传通知'"
      width="500px"
      @close="handleDialogClose"
    >
      <el-form :model="uploadForm" label-width="100px">
        <el-form-item label="上传文件">
          <el-upload
            ref="uploadRef"
            :auto-upload="false"
            :limit="1"
            :on-change="handleFileChange"
            :on-remove="handleFileRemove"
            accept=".zip,.rar,.7z"
            drag
          >
            <el-icon><UploadFilled /></el-icon>
            <span>将文件拖到此处，或<em>点击上传</em></span>
            <template #tip>
              <div class="el-upload__tip">支持 .zip/.rar/.7z 格式文件</div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="uploadDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="uploadLoading" @click="handleConfirmUpload">确认上传</el-button>
      </template>
    </el-dialog>

    <ImportResultDialog
      v-model="importResultVisible"
      :summary="importResultSummary"
      :rows="importResultRows"
    />

    <!-- 实时日志弹窗 -->
    <el-dialog
      v-model="logDialogVisible"
      title="实时业务日志"
      width="720px"
      @close="handleLogDialogClose"
    >
      <div class="log-toolbar">
        <el-button size="small" type="primary" @click="handleRefreshLogs">刷新</el-button>
        <el-button size="small" @click="handleCopyLogs">复制日志</el-button>
        <el-button size="small" @click="handleClearLogs">清空显示</el-button>
        <el-button size="small" @click="paused = !paused">
          {{ paused ? '恢复滚动' : '暂停滚动' }}
        </el-button>
      </div>
      <div ref="logContainerRef" class="log-container">
        <div
          v-for="item in logs"
          :key="item.id"
          class="log-line"
          :class="`log-${item.level}`"
        >
          <span class="log-time">{{ item.time }}</span>
          <span class="log-level">{{ levelLabel(item.level) }}</span>
          <span class="log-message">{{ item.message }}</span>
        </div>
        <div v-if="logs.length === 0" class="log-empty">暂无日志</div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  Search as SearchIcon,
  Refresh as RefreshIcon,
  Download as DownloadIcon,
  UploadFilled,
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { PatentIncomingAPI } from '@/api/patentincoming'
import { readBlobErrorMessage, readErrorMessage } from '@/utils/apiError'
import { getId } from '@/utils/idStore'
import {
  STATUS_FILTER_OPTIONS,
  resolveStatusTagType,
  isImportable,
  formatReviewFlag,
  buildInternalCodeIssueMessages,
  extractInternalCodeIssues,
  extractFailedImportDetails,
  buildImportResultRows,
  resolveStatusLabel,
} from '@/utils/incomingStatus'
import ImportResultDialog from '@/components/ImportResultDialog.vue'

defineOptions({ name: 'PatentIncomingPage' })

const route = useRoute()

const loading = ref(false)
const ids = ref([])
const selectedRows = ref([])
const total = ref(0)
const tableData = ref([])
const uploadDialogVisible = ref(false)
const uploadLoading = ref(false)
const uploadRef = ref(null)
const uploadType = ref('notification')
const uploadForm = reactive({
  file: null,
})

const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  projectNo: '',
  institutionNumber: '',
  applicationNumber: '',
  // 默认按「未处理」分组过滤（后端 status 为空时也会兜底按未处理过滤，前端显式传更稳妥）
  status: '未处理',
  issueTime: [],
  applicationTime: [],
  projectName: '',
  customerName: '',
  notificationName: '',
  applicationType: '',
  PriorityReview: false,
  PreliminaryReview: false,
})

const applicationTypeOptions = ref([])

const fetchApplyTypeOptions = async () => {
  try {
    const res = await PatentIncomingAPI.getApplyTypeOptions()
    const list = Array.isArray(res?.data) ? res.data : []
    applicationTypeOptions.value = list.map((item) => ({
      label: item.applyTypeName,
      value: item.applyTypeName,
    }))
  } catch (error) {
    console.error('获取申请类型失败:', error)
    applicationTypeOptions.value = []
  }
}

/**
 * 将接口返回（蛇形 / 驼峰、parse-zip 等）规整为表格使用字段
 */
const normalizeIncomingItem = (item = {}) => {
  const major = item.fileCategoryMajor ?? item.file_category_major
  const minor = item.fileCategoryMinor ?? item.file_category_minor
  const categoryLabel = [major, minor]
    .filter((x) => x != null && String(x).trim() !== '')
    .join('/')
  const incomingDocType =
    item.notificationType ??
    item.notification_type ??
    item.sourceType ??
    item.source_type ??
    item.documentType ??
    item.document_type ??
    categoryLabel ??
    ''

  return {
    caseCode:
      item.caseCode ??
      item.case_code ??
      item.project_no ??
      item.projectNumber ??
      '',
    applicationNo:
      item.applicationNo ??
      item.application_no ??
      item.applicationNumber ??
      item.application_number ??
      '',
    caseName:
      item.caseName ?? item.case_name ?? item.projectName ?? item.project_name ?? '',
    incomingDocType,
    officialDocumentDate:
      item.officialDocumentDate ??
      item.official_document_date ??
      item.officialReleaseDate ??
      item.official_release_date ??
      item.issueDate ??
      item.issue_date ??
      '',
    notificationCode:
      item.notificationCode ??
      item.notification_code ??
      item.notification_number ??
      item.notificationNumber ??
      '',
    internalCode: item.internalCode ?? item.internal_code ?? '',
    documentSequenceNumber:
      item.documentSequenceNumber ?? item.document_sequence_number ?? '',
    notificationName: item.notificationName ?? item.notification_name ?? '',
    applicationType: item.applicationType ?? item.application_type ?? '',
    priorityExamination:
      item.priorityExamination ??
      item.priority_examination ??
      item.optimisticApprovalCase ??
      '',
    preliminaryCase:
      item.preliminaryCase ??
      item.preliminary_case ??
      item.preapprovalCase ??
      '',
    institutionNumber:
      item.institutionNumber ??
      item.institution_number ??
      item.organizationAccount ??
      item.organization_account ??
      '',
    customerName: item.customerName ?? item.customer_name ?? '',
    originalCaseCode: item.originalCaseCode ?? item.original_case_code ?? '',
    notificationBrief: item.notificationBrief ?? item.notification_brief ?? '',
    status: item.status ?? '',
    statusLabel: item.statusLabel ?? item.status_label ?? '',
    statusGroup: item.statusGroup ?? item.status_group ?? '',
    applicationDate: item.applicationDate ?? item.application_date ?? '',
  }
}

const mapFields = (row) => ({
  ...row,
  // statusLabel / statusGroup 直接使用后端接口返回的值，不再前端二次转换
  priorityExamination: formatReviewFlag(row.priorityExamination),
  preliminaryCase: formatReviewFlag(row.preliminaryCase),
})

const showOfficialCaseCode = (row) => {
  const official = String(row?.originalCaseCode ?? '').trim()
  const current = String(row?.caseCode ?? '').trim()
  return Boolean(official) && official !== current
}

const ensureSelection = () => {
  if (!ids.value || ids.value.length === 0) {
    ElMessage.warning('请先在表格中勾选要操作的来文')
    return false
  }
  return true
}

const buildListQuery = () => {
  // 日期区间拆成 Start/End，且空值用 null 过滤（避免发送空字符串导致后端判定为错误格式）
  const [issueStart, issueEnd] = queryParams.issueTime || []
  const [applyStart, applyEnd] = queryParams.applicationTime || []
  return {
    caseCode: queryParams.projectNo || null,
    institutionNumber: queryParams.institutionNumber || null,
    applicationNo: queryParams.applicationNumber || null,
    caseName: queryParams.projectName || null,
    customerName: queryParams.customerName || null,
    notificationName: queryParams.notificationName || null,
    applicationType: queryParams.applicationType || null,
    status: queryParams.status || null,
    preliminaryCase: queryParams.PreliminaryReview ? 'true' : null,
    priorityExamination: queryParams.PriorityReview ? 'true' : null,
    officialDocumentDateStart: issueStart || null,
    officialDocumentDateEnd: issueEnd || null,
    applicationDateStart: applyStart || null,
    applicationDateEnd: applyEnd || null,
  }
}

const getList = async () => {
  loading.value = true
  try {
    const params = buildListQuery()
    const res = await PatentIncomingAPI.getList(params)
    let payload = res?.data !== undefined ? res.data : res
    let rawList = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.data)
        ? payload.data
        : payload?.list ?? payload?.records ?? []
    if (!Array.isArray(rawList)) rawList = []
    const list = rawList.map((item, index) =>
      mapFields({
        ...normalizeIncomingItem(item),
        id: item.id != null ? item.id : index + 1,
      }),
    )
    total.value = payload?.total ?? payload?.count ?? list.length
    const start = (queryParams.pageNum - 1) * queryParams.pageSize
    const end = start + queryParams.pageSize
    tableData.value = list.slice(start, end)
  } catch (error) {
    console.error('获取列表失败:', error)
    ElMessage.error(readErrorMessage(error, '获取列表失败'))
    tableData.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

const handleQuery = () => {
  queryParams.pageNum = 1
  getList()
}

const handleSearch = () => {
  handleQuery()
}

const handleReset = () => {
  queryParams.pageNum = 1
  queryParams.pageSize = 10
  queryParams.projectNo = ''
  queryParams.institutionNumber = ''
  queryParams.applicationNumber = ''
  queryParams.status = '未处理'
  queryParams.issueTime = []
  queryParams.applicationTime = []
  queryParams.projectName = ''
  queryParams.customerName = ''
  queryParams.notificationName = ''
  queryParams.applicationType = ''
  queryParams.PriorityReview = false
  queryParams.PreliminaryReview = false
  handleSearch()
}

const handleSizeChange = (size) => {
  queryParams.pageSize = size
  getList()
}

const handleCurrentChange = (page) => {
  queryParams.pageNum = page
  getList()
}

const handleSelectionChange = (selection) => {
  ids.value = selection.map((item) => item.id)
  selectedRows.value = selection
}

// 只有「已匹配」（内部值「找到唯一项目」）允许导入系统，其它状态后端会直接跳过
const importableRows = computed(() => selectedRows.value.filter((row) => isImportable(row)))
const importDisabled = computed(() => importableRows.value.length === 0)
const importDisabledTip = computed(() => {
  if (!importDisabled.value) return ''
  return '所选记录中没有「已匹配」状态，无法导入系统，请先完成匹配项目'
})

const handleRestoreNotImported = async () => {
  if (!ensureSelection()) return
  loading.value = true
  try {
    await PatentIncomingAPI.restoreProcesses({ ids: ids.value })
    ElMessage.success(`已恢复未导入来文，共 ${ids.value.length} 条`)
    getList()
  } catch (error) {
    console.error('恢复失败:', error)
    ElMessage.error('恢复失败')
  } finally {
    loading.value = false
  }
}

const handleMoveToNoProcess = async () => {
  if (!ensureSelection()) return
  loading.value = true
  try {
    const res = await PatentIncomingAPI.moveNoNeed({ ids: ids.value })
    if (res.data?.success) {
      ElMessage.success(`已转入无需处理，共 ${res.data.updatedCount} 条`)
      getList()
    } else {
      ElMessage.error(res.data?.message || '转入失败')
    }
  } catch (error) {
    console.error('转入失败:', error)
    ElMessage.error('转入失败')
  } finally {
    loading.value = false
  }
}

/** 失败态 / 无需处理 → 内部代码唯一，以便重新匹配、导入 */
const handleTransStatus = async () => {
  if (!ensureSelection()) return
  const selectedIds = (ids.value || []).filter((id) => id != null && id !== '')
  if (selectedIds.length === 0) {
    ElMessage.warning('所选记录缺少有效 id，无法转状态')
    return
  }
  loading.value = true
  try {
    const res = await PatentIncomingAPI.transStatus({ ids: selectedIds })
    const data = res?.data ?? {}
    const updated = data.updatedCount ?? 0
    const skipped = data.skippedCount ?? 0
    const summary =
      res?.message ||
      data.message ||
      `转状态完成：已转 ${updated} 条为「内部代码唯一」，未转 ${skipped} 条`
    if (skipped > 0 && updated === 0) {
      const reasons = (Array.isArray(data.details) ? data.details : [])
        .filter((d) => d && d.updated === false)
        .map((d) => d.message)
        .filter(Boolean)
        .slice(0, 3)
      ElMessage.warning(reasons.length ? `${summary}（${reasons.join('；')}）` : summary)
    } else if (skipped > 0) {
      ElMessage.warning(summary)
    } else {
      ElMessage.success(summary)
    }
    getList()
  } catch (error) {
    console.error('转状态失败:', error)
    ElMessage.error(error?.response?.data?.message ?? error?.message ?? '转状态失败')
  } finally {
    loading.value = false
  }
}

const importResultVisible = ref(false)
const importResultSummary = ref('')
const importResultRows = ref([])

const openImportResult = (res, importedCount) => {
  const rows = buildImportResultRows(res)
  const failedCount = rows.filter((row) => row.failed).length
  if (rows.length === 0) {
    ElMessage.success(res?.message || `已导入系统，共 ${importedCount} 条`)
    return
  }
  const issueCount = failedCount || extractFailedImportDetails(res).length
  importResultRows.value = rows
  importResultSummary.value = issueCount
    ? `导入完成，共 ${rows.length} 条，其中 ${issueCount} 条未成功`
    : `导入完成，共 ${rows.length} 条`
  importResultVisible.value = true
}

const handleImportToSystem = async () => {
  if (importDisabled.value) return
  if (!ensureSelection()) return
  const importableIds = importableRows.value.map((row) => row.id)
  if (importableIds.length !== selectedRows.value.length) {
    ElMessage.warning('所选记录中存在非「已匹配」状态，已仅导入「已匹配」的记录')
  }
  loading.value = true
  try {
    const res = await PatentIncomingAPI.importProcesses({ ids: importableIds })
    openImportResult(res, importableIds.length)
    getList()
  } catch (error) {
    console.error('导入系统失败:', error)
    const payload = error?.payload ?? error?.response?.data ?? error
    const rows = buildImportResultRows(payload)
    if (rows.length > 0) {
      openImportResult(payload, importableIds.length)
    } else {
      ElMessage.error(error?.message || '导入系统失败')
    }
  } finally {
    loading.value = false
  }
}

const handleMatchProject = async () => {
  loading.value = true
  try {
    // 不传 ids 为全量匹配；传 ids 为定向匹配（当前 UI 无此场景）
    const params = ids.value && ids.value.length > 0 ? { ids: ids.value } : {}
    const res = await PatentIncomingAPI.oneClickMatch(params)
    const data = res?.data ?? res ?? {}
    const matched = data.matchedCount ?? 0
    const failed = data.failedCount ?? 0
    const failedItems = Array.isArray(data.failedItems) ? data.failedItems : []
    if (failedItems.length > 0) {
      const codes = failedItems.map((i) => i.caseCode).join('、')
      ElMessage.warning(`匹配完成，成功 ${matched} 条，失败 ${failed} 条（未匹配到案件：${codes}）`)
    } else {
      ElMessage.success(`匹配完成，成功 ${matched} 条${failed > 0 ? `，失败 ${failed} 条` : ''}`)
    }
    getList()
  } catch (error) {
    console.error('匹配失败:', error)
    const msg = error?.response?.data?.message ?? error?.message ?? '匹配失败'
    ElMessage.error(msg)
  } finally {
    loading.value = false
  }
}

const handleExportTable = async () => {
  loading.value = true
  try {
    const params = ids.value?.length ? { ids: ids.value } : buildListQuery()
    const res = await PatentIncomingAPI.exportExcel(params)
    const blob = res.data
    const ctype = String(res.headers?.['content-type'] || '').toLowerCase()
    if (ctype.includes('application/json') || ctype.includes('text/json')) {
      ElMessage.error(await readBlobErrorMessage(blob, '导出失败'))
      return
    }
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    const date = new Date()
    const fmt = (n) => String(n).padStart(2, '0')
    const filename = `专利来文${date.getFullYear()}${fmt(date.getMonth() + 1)}${fmt(date.getDate())}.xlsx`
    link.download = filename
    link.click()
    window.URL.revokeObjectURL(url)
    ElMessage.success('导出成功')
  } catch (error) {
    console.error('导出失败:', error)
    const data = error?.response?.data
    if (typeof Blob !== 'undefined' && data instanceof Blob) {
      ElMessage.error(await readBlobErrorMessage(data, '导出失败'))
    } else {
      ElMessage.error(readErrorMessage(error, '导出失败'))
    }
  } finally {
    loading.value = false
  }
}

const handleUploadReceipt = () => {
  uploadDialogVisible.value = true
  uploadType.value = 'receipt'
}

const handleUploadCertificate = () => {
  uploadDialogVisible.value = true
  uploadType.value = 'certificate'
}

const handleUploadNotification = () => {
  uploadDialogVisible.value = true
  uploadType.value = 'notification'
}

const handleFileChange = (file) => {
  uploadForm.file = file.raw
}

const handleFileRemove = () => {
  uploadForm.file = null
}

const handleDialogClose = () => {
  if (uploadRef.value) {
    uploadRef.value.clearFiles()
  }
  uploadForm.file = null
}

const handleConfirmUpload = async () => {
  if (!uploadForm.file) {
    ElMessage.warning('请先选择文件')
    return
  }
  uploadLoading.value = true
  try {
    const formData = new FormData()
    formData.append('file', uploadForm.file)
    formData.append('user_id', getId(route.query.userId))
    
    let message = '上传成功'
    let res = null
    if (uploadType.value === 'certificate') {
      res = await PatentIncomingAPI.parseZipRuidDao(formData)
      message = '证书上传成功'
    } else if (uploadType.value === 'notification') {
      res = await PatentIncomingAPI.parseZip(formData)
      message = '通知上传成功'
    } else if (uploadType.value === 'receipt') {
      await PatentIncomingAPI.parseListXml(formData)
      message = '回执上传成功'
    }

    // 上传后若通知书没有有效的文件描述配置，后端会返回 internalCodeIssues
    const issueMessages = buildInternalCodeIssueMessages(extractInternalCodeIssues(res))
    if (issueMessages.length > 0) {
      ElMessage.warning({
        message: `${message}\n${issueMessages.join('\n')}`,
        duration: 0,
        showClose: true,
        customClass: 'el-message-multiline',
      })
    } else {
      ElMessage.success(message)
    }
    uploadDialogVisible.value = false
    getList()
  } catch (error) {
    console.error('上传失败:', error)
    ElMessage.error('上传失败')
  } finally {
    uploadLoading.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    getList()
  },
)

// ========== 实时业务日志（测试日志）==========
const logVisible = ref(false)       // 按钮是否显示（403 时隐藏）
const logDialogVisible = ref(false)
const logs = ref([])
const paused = ref(false)
const logContainerRef = ref(null)
let logLastId = 0
let logTimer = null

const levelLabel = (level) => {
  const map = { success: '成功', info: '信息', warn: '提示', error: '异常' }
  return map[level] || level || '信息'
}

const scrollLogToBottom = () => {
  if (paused.value) return
  nextTick(() => {
    if (logContainerRef.value) {
      logContainerRef.value.scrollTop = logContainerRef.value.scrollHeight
    }
  })
}

// 探测接口是否开启：200 显示按钮，403 隐藏按钮
const probeLogEnabled = async () => {
  try {
    await PatentIncomingAPI.getTestLogs({ lastId: 0, limit: 1 })
    logVisible.value = true
  } catch (error) {
    if (error?.response?.status === 403) {
      logVisible.value = false
    } else {
      // 网络等其他异常，默认不显示按钮
      logVisible.value = false
    }
  }
}

const fetchLogsOnce = async () => {
  const res = await PatentIncomingAPI.getTestLogs({ lastId: logLastId, limit: 500 })
  const data = res?.data ?? res ?? {}
  if (data.reset) {
    logs.value = []
  }
  if (Array.isArray(data.logs) && data.logs.length > 0) {
    logs.value = [...logs.value, ...data.logs]
  }
  if (data.lastId != null) {
    logLastId = data.lastId
  }
  // hasMore 说明积压超过单次 limit，立即再拉一次
  if (data.hasMore) {
    await fetchLogsOnce()
  }
}

const pollLogs = async () => {
  try {
    await fetchLogsOnce()
    scrollLogToBottom()
  } catch (error) {
    // 网络抖动静默重试；403 则停止轮询并隐藏按钮
    if (error?.response?.status === 403) {
      stopLogPolling()
      logVisible.value = false
      logDialogVisible.value = false
    }
  }
}

const startLogPolling = () => {
  stopLogPolling()
  // 30 秒自动轮询一次增量日志
  logTimer = setInterval(pollLogs, 30000)
}

// 手动刷新：立即拉一次增量，不等下一次 30 秒轮询
const handleRefreshLogs = async () => {
  try {
    await fetchLogsOnce()
    scrollLogToBottom()
    ElMessage.success('已刷新')
  } catch (error) {
    if (error?.response?.status === 403) {
      stopLogPolling()
      logDialogVisible.value = false
    } else {
      ElMessage.error('刷新失败')
    }
  }
}

const stopLogPolling = () => {
  if (logTimer) {
    clearInterval(logTimer)
    logTimer = null
  }
}

const handleOpenLogDialog = async () => {
  logDialogVisible.value = true
  paused.value = false
  try {
    const res = await PatentIncomingAPI.getTestLogs({ lastId: 0, limit: 500 })
    const data = res?.data ?? res ?? {}
    logs.value = Array.isArray(data.logs) ? data.logs : []
    logLastId = data.lastId ?? 0
    scrollLogToBottom()
    startLogPolling()
  } catch (error) {
    if (error?.response?.status === 403) {
      logVisible.value = false
      logDialogVisible.value = false
    }
  }
}

const handleLogDialogClose = () => {
  stopLogPolling()
}

const handleCopyLogs = async () => {
  const text = logs.value
    .map((item) => `${item.time} [${levelLabel(item.level)}] ${item.message}`)
    .join('\n')
  try {
    await navigator.clipboard.writeText(text)
    ElMessage.success('日志已复制')
  } catch {
    ElMessage.error('复制失败')
  }
}

const handleClearLogs = () => {
  // 仅清本地显示，保留 logLastId 避免下次轮询把旧日志拉回来
  logs.value = []
}

onMounted(() => {
  getList()
  fetchApplyTypeOptions()
  probeLogEnabled()
})

onUnmounted(() => {
  stopLogPolling()
})
</script>

<style scoped>
.patentincoming-wrapper {
  box-sizing: border-box;
  min-height: 100%;
  background: #fff;
}

/* 搜索模块样式 */
.body-part-search {
  padding: 4px 0 12px;
  background: #fff;
  margin-bottom: 0;
}

.filter-form {
  width: 100%;
}

.part-search-buttons {
  text-align: center;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #ebeef5;
}

/* 内容区域样式 */
.body-part-content {
  padding: 16px 0 0;
  background: #fff;
  min-width: 0;
  max-width: 100%;
}

.part-table-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-bottom: 15px;
  gap: 12px;
  width: 100%;
}

.part-table-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  flex-shrink: 0;
}

.part-table-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
}

.el-pagination {
  margin-top: 16px;
  text-align: right;
  flex-wrap: wrap;
}

.filter-item {
  width: 100%;
}

/* 输入框使用默认高度，和下拉框保持一致 */
.filter-item :deep(.el-input),
.filter-item :deep(.el-input__inner),
.filter-item :deep(.el-input__wrapper) {
  height: 35px;
  line-height: normal;
}

.filter-item :deep(.el-input__wrapper) {
  min-height: auto;
}

/* 下拉选择器使用默认高度 */
.filter-item :deep(.el-select) {
  height: auto;
}

.filter-item :deep(.el-select .el-input__inner),
.filter-item :deep(.el-select .el-input__wrapper) {
  height: auto;
  line-height: normal;
}

:deep(.el-message-multiline) {
  white-space: pre-line;
  max-width: 60vw;
}

.original-case-code {
  margin-top: 2px;
  color: #909399;
  font-size: 12px;
  line-height: 1.4;
  word-break: break-all;
}

/* 实时日志弹窗样式 */
.log-toolbar {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}

.log-container {
  height: 400px;
  overflow-y: auto;
  background: #1e1e1e;
  border-radius: 4px;
  padding: 10px;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.6;
}

.log-line {
  display: flex;
  gap: 8px;
  padding: 1px 0;
}

.log-time {
  color: #888;
  flex-shrink: 0;
}

.log-level {
  flex-shrink: 0;
  width: 36px;
  text-align: center;
}

.log-message {
  word-break: break-all;
}

.log-success .log-level,
.log-success .log-message {
  color: #67c23a;
}

.log-info .log-level,
.log-info .log-message {
  color: #d4d4d4;
}

.log-warn .log-level,
.log-warn .log-message {
  color: #e6a23c;
}

.log-error .log-level,
.log-error .log-message {
  color: #f56c6c;
}

.log-empty {
  color: #888;
  text-align: center;
  padding: 40px 0;
}

/* 上传弹窗：文件名过长省略，不撑破弹窗 */
:deep(.el-upload-list) {
  width: 100%;
  max-width: 100%;
}

:deep(.el-upload-list__item) {
  max-width: 100%;
  overflow: hidden;
}

:deep(.el-upload-list__item-name) {
  max-width: 320px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
