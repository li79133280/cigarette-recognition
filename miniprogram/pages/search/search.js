// pages/search/search.js
const cigaretteData = require('../../data/cigarette.json')

Page({
  data: {
    keyword: '',
    hotSearch: ['中华', '芙蓉王', '利群', '云烟', '玉溪', '万宝路', '七星', '黄鹤楼'],
    searchResult: null,
    moreResults: [],
    searched: false
  },
  
  onLoad(options) {
    if (options.keyword) {
      this.setData({ keyword: options.keyword })
      this.onSearch()
    }
  },
  
  onInput(e) {
    this.setData({ keyword: e.detail.value })
  },
  
  onSearch() {
    const keyword = this.data.keyword.trim()
    if (!keyword) return
    
    this.setData({ searched: true })
    
    const result = this.searchCigarette(keyword)
    
    if (result) {
      this.setData({
        searchResult: result,
        moreResults: this.getMoreResults(result.brand)
      })
    } else {
      this.setData({
        searchResult: null,
        moreResults: []
      })
    }
  },
  
  onHotSearch(e) {
    const keyword = e.currentTarget.dataset.keyword
    this.setData({ keyword })
    this.onSearch()
  },
  
  // 从 cigarette.json 统一数据源搜索
  searchCigarette(keyword) {
    // 精确匹配
    if (cigaretteData[keyword]) {
      const item = cigaretteData[keyword]
      return {
        brand: keyword,
        origin: item.origin,
        price: item.price,
        type: item.type,
        tar: item.tar
      }
    }
    
    // 模糊匹配
    for (const brand in cigaretteData) {
      if (keyword.includes(brand) || brand.includes(keyword)) {
        const item = cigaretteData[brand]
        return {
          brand: brand,
          origin: item.origin,
          price: item.price,
          type: item.type,
          tar: item.tar
        }
      }
    }
    
    return null
  },
  
  // 获取同品牌系列产品
  getMoreResults(brand) {
    if (cigaretteData[brand] && cigaretteData[brand].variants) {
      return cigaretteData[brand].variants.map(name => {
        return { name: name, price: cigaretteData[brand].price }
      })
    }
    return []
  }
})
