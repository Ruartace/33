import request from '@/utils/request'

export const TrademarkIncomingAPI = {
  getList(params) {
    return request({
      url: '/trademark/search',
      method: 'get',
      params,
    })
  },
  getApplyTypeOptions(name) {
    return request({
      url: '/apply-type/options',
      method: 'get',
      params: name ? { name } : {},
    })
  },
  oneClickMatch(data = {}) {
    return request({
      url: '/trademark-match/one-click-match',
      method: 'post',
      data,
    })
  },
  /** GET /api/trademark/search/export。勾选时 ids 逗号拼接；未勾选时传当前筛选，不带分页。 */
  exportList(params = {}) {
    const query = { ...params }
    if (Array.isArray(query.ids)) query.ids = query.ids.join(',')
    return request({
      url: '/trademark/search/export',
      method: 'get',
      params: query,
      responseType: 'blob',
      timeout: 120000,
    })
  },
  /** POST /api/trademark-receipt/upload，字段：file（zip）、excel（xlsx/xls） */
  uploadReceipt(formData) {
    return request({
      url: '/trademark-receipt/upload',
      method: 'post',
      data: formData,
      timeout: 120000,
    })
  },
  /** POST /api/trademark-doc/upload，字段：file（zip）、excel（xlsx/xls） */
  uploadDoc(formData) {
    return request({
      url: '/trademark-doc/upload',
      method: 'post',
      data: formData,
      timeout: 180000,
    })
  },
  /** POST /api/trademark-receipt/move-no-need，body: { project_no: string[], ids: (number|string)[] } */
  moveNoNeed(data) {
    return request({
      url: '/trademark-receipt/move-no-need',
      method: 'post',
      data,
    })
  },
  /** POST /api/trademark/restore-processes 恢复未导入 */
  restoreProcesses(data = {}) {
    return request({
      url: '/trademark/restore-processes',
      method: 'post',
      data,
    })
  },
  /** POST /api/trademark/import-processes 导入系统 */
  importProcesses(data = {}) {
    return request({
      url: '/trademark/import-processes',
      method: 'post',
      data,
    })
  },
  /** POST /api/trademark-match/trans-status — 失败态/无需处理 → 内部代码唯一 */
  transStatus(data = {}) {
    return request({
      url: '/trademark-match/trans-status',
      method: 'post',
      data,
    })
  },
  /** GET /api/user/options 人员选项（支持模糊查询） */
  getUserOptions(name) {
    return request({
      url: '/user/options',
      method: 'get',
      params: name ? { name } : {},
    })
  },
  // 轻量级实时业务日志（测试日志）：lastId=0 取全量，之后传上次响应的 data.lastId 增量拉取
  getTestLogs(params = {}) {
    return request({
      url: '/trademark/test-logs',
      method: 'get',
      params,
    })
  },
}
