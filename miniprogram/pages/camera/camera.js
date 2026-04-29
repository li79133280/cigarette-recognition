// pages/camera/camera.js
const app = getApp()

Page({
  data: {
    imagePath: '',
    type: 'camera',
    recognizing: false,
    result: null
  },
  
  onLoad(options) {
    if (options.type) {
      this.setData({ type: options.type })
      
      if (options.type === 'album') {
        this.chooseImage()
      }
    }
  },
  
  // 拍照
  takePhoto() {
    const ctx = wx.createCameraContext()
    ctx.takePhoto({
      quality: 'high',
      success: (res) => {
        this.setData({ imagePath: res.tempImagePath })
      },
      fail: (err) => {
        wx.showToast({
          title: '拍照失败',
          icon: 'none'
        })
      }
    })
  },
  
  // 选择相册图片
  chooseImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({ 
          imagePath: res.tempFiles[0].tempFilePath 
        })
      },
      fail: (err) => {
        if (err.errMsg.indexOf('cancel') === -1) {
          wx.showToast({
            title: '选择图片失败',
            icon: 'none'
          })
        }
      }
    })
  },
  
  // 开始识别
  startRecognize() {
    if (!this.data.imagePath || this.data.recognizing) return
    
    this.setData({ recognizing: true })
    
    if (app.globalData.baiduApiKey) {
      app.recognizeImage(this.data.imagePath, (res) => {
        this.handleRecognitionResult(res)
      })
    } else {
      setTimeout(() => {
        this.handleRecognitionResult(this.mockRecognition())
      }, 2000)
    }
  },
  
  // 处理识别结果
  handleRecognitionResult(res) {
    this.setData({ 
      recognizing: false,
      result: res
    })
    
    if (res && res.matches && res.matches.length > 0) {
      this.saveToHistory(res)
    }
  },
  
  // 保存到历史记录
  saveToHistory(result) {
    const history = wx.getStorageSync('recognitionHistory') || []
    const newRecord = {
      id: Date.now(),
      image: this.data.imagePath,
      result: result.matches[0]?.keyword || '未知',
      time: this.formatTime(new Date()),
      details: result
    }
    
    history.unshift(newRecord)
    
    if (history.length > 50) {
      history.pop()
    }
    
    wx.setStorageSync('recognitionHistory', history)
  },
  
  // 模拟识别结果(演示用)
  mockRecognition() {
    const mockResults = [
      { keyword: '中华香烟', score: 0.92 },
      { keyword: '香烟', score: 0.85 },
      { keyword: '烟草', score: 0.78 },
      { keyword: '包装', score: 0.65 }
    ]
    
    return {
      isCigarette: true,
      matches: mockResults,
      allResults: mockResults
    }
  },
  
  // 查看详情 — 通过 URL 参数传递数据，同时保留 globalData 兜底
  viewDetail() {
    if (!this.data.result) return
    
    // 保存到全局作为兜底
    app.globalData.currentResult = this.data.result
    app.globalData.lastImagePath = this.data.imagePath
    
    // 通过 URL 传递结果数据（推荐方式）
    const resultStr = encodeURIComponent(JSON.stringify(this.data.result))
    wx.navigateTo({
      url: `/pages/result/result?result=${resultStr}`
    })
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
  
  // 重新拍照
  retake() {
    this.setData({
      imagePath: '',
      result: null
    })
  }
})
