// pages/index/index.js
const app = getApp()

Page({
  data: {
    hotBrands: [
      '中华', '芙蓉王', '利群', '云烟', '玉溪', 
      '红塔山', '黄鹤楼', '南京', '苏烟', '万宝路'
    ],
    recentResults: []
  },
  
  onLoad() {
    this.loadRecentResults()
  },
  
  onShow() {
    this.loadRecentResults()
  },
  
  // 加载最近识别记录
  loadRecentResults() {
    const history = wx.getStorageSync('recognitionHistory') || []
    this.setData({
      recentResults: history.slice(0, 5)
    })
  },
  
  // 跳转到拍照页面
  goToCamera(e) {
    const type = e.currentTarget.dataset.type || 'camera'
    wx.navigateTo({
      url: `/pages/camera/camera?type=${type}`
    })
  },
  
  // 跳转到搜索页面
  goToSearch() {
    wx.navigateTo({
      url: '/pages/search/search'
    })
  },
  
  // 跳转到历史页面
  goToHistory() {
    wx.navigateTo({
      url: '/pages/history/history'
    })
  },
  
  // 搜索品牌
  searchBrand(e) {
    const brand = e.currentTarget.dataset.brand
    wx.navigateTo({
      url: `/pages/search/search?keyword=${brand}`
    })
  },
  
  // 查看历史结果
  viewResult(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/result/result?id=${id}`
    })
  }
})