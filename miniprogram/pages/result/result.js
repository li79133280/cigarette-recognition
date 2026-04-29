// pages/result/result.js
const app = getApp()

Page({
  data: {
    resultData: {},
    mainResult: '',
    confidence: 0,
    brand: '',
    origin: '',
    price: ''
  },
  
  onLoad(options) {
    // 获取传入的结果数据
    const result = app.globalData.currentResult
    
    if (result && result.matches && result.matches.length > 0) {
      const mainMatch = result.matches[0]
      const details = this.getCigaretteDetails(mainMatch.keyword)
      
      this.setData({
        resultData: {
          image: app.globalData.lastImagePath || '',
          time: this.formatTime(new Date()),
          details: result
        },
        mainResult: mainMatch.keyword,
        confidence: (mainMatch.score * 100).toFixed(1),
        brand: details.brand,
        origin: details.origin,
        price: details.price
      })
    }
  },
  
  // 获取香烟详细信息
  getCigaretteDetails(keyword) {
    const cigarData = this.getCigarInfo()
    
    // 匹配品牌
    for (const brand in cigarData) {
      if (keyword.includes(brand)) {
        return {
          brand: brand,
          origin: cigarData[brand].origin || '中国',
          price: cigarData[brand].price || '待定'
        }
      }
    }
    
    return {
      brand: keyword,
      origin: '中国',
      price: '待定'
    }
  },
  
  // 香烟数据(示例)
  getCigarInfo() {
    return {
      '中华': { origin: '上海', price: '65元/包' },
      '芙蓉王': { origin: '湖南', price: '25元/包' },
      '利群': { origin: '浙江', price: '15元/包' },
      '云烟': { origin: '云南', price: '23元/包' },
      '玉溪': { origin: '云南', price: '23元/包' },
      '红塔山': { origin: '云南', price: '10元/包' },
      '黄鹤楼': { origin: '湖北', price: '30元/包' },
      '南京': { origin: '江苏', price: '12元/包' },
      '苏烟': { origin: '江苏', price: '48元/包' },
      '万宝路': { origin: '美国', price: '35元/包' },
      '七星': { origin: '日本', price: '30元/包' },
      '骆驼': { origin: '美国', price: '28元/包' }
    }
  },
  
  // 格式化时间
  formatTime(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hour = String(date.getHours()).padStart(2, '0')
    const minute = String(date.getMinutes()).padStart(2, '0')
    
    return `${year}-${month}-${day} ${hour}:${minute}`
  },
  
  // 重新识别
  reRecognize() {
    wx.navigateBack()
  },
  
  // 保存到本地
  saveToLocal() {
    wx.showLoading({ title: '保存中...' })
    
    // 保存到本地存储
    const savedList = wx.getStorageSync('savedResults') || []
    savedList.unshift(this.data.resultData)
    
    wx.setStorageSync('savedResults', savedList)
    
    wx.hideLoading()
    wx.showToast({
      title: '已保存',
      icon: 'success'
    })
  },
  
  // 分享
  onShareAppMessage() {
    return {
      title: `识别结果: ${this.data.mainResult}`,
      path: '/pages/index/index'
    }
  }
})