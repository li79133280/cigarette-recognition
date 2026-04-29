// app.js - 香烟识别小程序
App({
  onLaunch() {
    // 初始化云开发
    // wx.cloud.init({
    //   env: 'your-env-id',
    //   traceUser: true
    // })
    
    // 检查登录状态
    this.checkLoginStatus()
  },
  
  globalData: {
    userInfo: null,
    // 百度API配置(可选)
    baiduApiKey: '',
    baiduSecretKey: '',
    // 识别模式: 'camera'(拍照) 或 'album'(相册)
    recognitionMode: 'camera'
  },
  
  checkLoginStatus() {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = userInfo
    }
  },
  
  // 获取百度AI access_token
  getBaiduToken(callback) {
    const that = this
    const token = wx.getStorageSync('baidu_token')
    const tokenExpire = wx.getStorageSync('baidu_token_expire')
    
    // 检查token是否有效
    if (token && tokenExpire && Date.now() < tokenExpire) {
      callback(token)
      return
    }
    
    // 获取新token
    const API_KEY = this.globalData.baiduApiKey
    const SECRET_KEY = this.globalData.baiduSecretKey
    
    if (!API_KEY || !SECRET_KEY) {
      console.warn('未配置百度API密钥')
      callback(null)
      return
    }
    
    wx.request({
      url: 'https://aip.baidubce.com/oauth/2.0/token',
      method: 'POST',
      data: {
        grant_type: 'client_credentials',
        client_id: API_KEY,
        client_secret: SECRET_KEY
      },
      success(res) {
        if (res.data && res.data.access_token) {
          const expiresIn = res.data.expires_in - 300 // 提前5分钟过期
          wx.setStorageSync('baidu_token', res.data.access_token)
          wx.setStorageSync('baidu_token_expire', Date.now() + expiresIn * 1000)
          callback(res.data.access_token)
        } else {
          callback(null)
        }
      },
      fail() {
        callback(null)
      }
    })
  },
  
  // 通用图片识别接口
  recognizeImage(imagePath, callback) {
    const that = this
    
    this.getBaiduToken(function(token) {
      if (!token) {
        callback({ error: '获取token失败' })
        return
      }
      
      // 将图片转为base64
      wx.getFileSystemManager().readFile({
        filePath: imagePath,
        encoding: 'base64',
        success(data) {
          wx.request({
            url: 'https://aip.baidubce.com/rest/2.0/image-classify/v1/advanced_general',
            method: 'POST',
            header: {
              'Content-Type': 'application/x-www-form-urlencoded'
            },
            data: {
              access_token: token,
              image: data.data
            },
            success(res) {
              if (res.data && res.data.result) {
                // 处理识别结果
                const result = that.processRecognitionResult(res.data.result)
                callback(result)
              } else {
                callback({ error: '识别失败' })
              }
            },
            fail(err) {
              callback({ error: err })
            }
          })
        },
        fail(err) {
          callback({ error: '读取图片失败' })
        }
      })
    })
  },
  
  // 处理识别结果
  processRecognitionResult(result) {
    // 过滤出可能的香烟品牌
    const keywords = ['烟', '香', '香烟', '烟草', ' Cigarette', 'Tobacco']
    let possibleCigarettes = []
    
    result.forEach(item => {
      keywords.forEach(keyword => {
        if (item.keyword.includes(keyword)) {
          possibleCigarettes.push({
            keyword: item.keyword,
            score: item.score
          })
        }
      })
    })
    
    return {
      isCigarette: possibleCigarettes.length > 0,
      matches: possibleCigarettes,
      allResults: result.slice(0, 10) // 返回前10个结果
    }
  }
})