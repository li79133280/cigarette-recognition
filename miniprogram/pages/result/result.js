// pages/result/result.js
const app = getApp()
const cigaretteData = require('../../data/cigarette.json')

Page({
  data: {
    resultData: {},
    mainResult: '',
    confidence: 0,
    brand: '',
    origin: '',
    price: '',
    type: '',
    tar: '',
    variants: []
  },
  
  onLoad(options) {
    // 优先从页面参数获取，兼容 globalData 方式
    let result = null
    if (options.result) {
      try {
        result = JSON.parse(decodeURIComponent(options.result))
      } catch (e) {
        console.error('解析结果数据失败', e)
      }
    }
    
    // 兜底：从 globalData 获取
    if (!result) {
      result = app.globalData.currentResult
    }
    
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
        price: details.price,
        type: details.type,
        tar: details.tar,
        variants: details.variants || []
      })
    } else {
      wx.showToast({ title: '未获取到识别结果', icon: 'none' })
    }
  },
  
  // 从 cigarette.json 获取香烟详细信息
  getCigaretteDetails(keyword) {
    // 精确匹配
    if (cigaretteData[keyword]) {
      const item = cigaretteData[keyword]
      return {
        brand: keyword,
        origin: item.origin || '中国',
        price: item.price || '待定',
        type: item.type || '未知',
        tar: item.tar || '未知',
        variants: item.variants || []
      }
    }
    
    // 模糊匹配：关键词包含品牌名
    for (const brand in cigaretteData) {
      if (keyword.includes(brand) || brand.includes(keyword)) {
        const item = cigaretteData[brand]
        return {
          brand: brand,
          origin: item.origin || '中国',
          price: item.price || '待定',
          type: item.type || '未知',
          tar: item.tar || '未知',
          variants: item.variants || []
        }
      }
    }
    
    return {
      brand: keyword,
      origin: '中国',
      price: '待定',
      type: '未知',
      tar: '未知',
      variants: []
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
