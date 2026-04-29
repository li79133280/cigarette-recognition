// pages/history/history.js
const app = getApp()

Page({
  data: {
    history: []
  },
  
  onShow() {
    this.loadHistory()
  },
  
  loadHistory() {
    const history = wx.getStorageSync('recognitionHistory') || []
    this.setData({ history })
  },
  
  viewDetail(e) {
    const id = e.currentTarget.dataset.id
    const item = this.data.history.find(h => h.id === id)
    
    if (item) {
      app.globalData.currentResult = item.details
      app.globalData.lastImagePath = item.image
      
      wx.navigateTo({
        url: `/pages/result/result?id=${id}`
      })
    }
  },
  
  clearHistory() {
    wx.showModal({
      title: '确认',
      content: '确定要清空所有历史记录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('recognitionHistory')
          this.setData({ history: [] })
          wx.showToast({
            title: '已清空',
            icon: 'success'
          })
        }
      }
    })
  },
  
  onPullDownRefresh() {
    this.loadHistory()
    wx.stopPullDownRefresh()
  }
})