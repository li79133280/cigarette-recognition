// pages/search/search.js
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
    
    // 搜索香烟数据
    const result = this.searchCigarette(keyword)
    
    if (result) {
      this.setData({
        searchResult: result,
        moreResults: this.getMoreResults(keyword)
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
  
  // 搜索香烟数据
  searchCigarette(keyword) {
    const cigarDB = {
      '中华': { brand: '中华', origin: '上海', price: '65元/包', type: '烤烟型', tar: '11mg' },
      '芙蓉王': { brand: '芙蓉王', origin: '湖南', price: '25元/包', type: '烤烟型', tar: '10mg' },
      '利群': { brand: '利群', origin: '浙江', price: '15元/包', type: '烤烟型', tar: '8mg' },
      '云烟': { brand: '云烟', origin: '云南', price: '23元/包', type: '烤烟型', tar: '10mg' },
      '玉溪': { brand: '玉溪', origin: '云南', price: '23元/包', type: '烤烟型', tar: '11mg' },
      '红塔山': { brand: '红塔山', origin: '云南', price: '10元/包', type: '烤烟型', tar: '12mg' },
      '黄鹤楼': { brand: '黄鹤楼', origin: '湖北', price: '30元/包', type: '烤烟型', tar: '8mg' },
      '南京': { brand: '南京', origin: '江苏', price: '12元/包', type: '烤烟型', tar: '11mg' },
      '苏烟': { brand: '苏烟', origin: '江苏', price: '48元/包', type: '烤烟型', tar: '10mg' },
      '万宝路': { brand: '万宝路', origin: '美国', price: '35元/包', type: '混合型', tar: '10mg' },
      '七星': { brand: '七星', origin: '日本', price: '30元/包', type: '混合型', tar: '8mg' },
      '骆驼': { brand: '骆驼', origin: '美国', price: '28元/包', type: '混合型', tar: '10mg' }
    }
    
    for (const brand in cigarDB) {
      if (keyword.includes(brand) || brand.includes(keyword)) {
        return cigarDB[brand]
      }
    }
    
    return null
  },
  
  // 获取更多同品牌产品
  getMoreResults(brand) {
    const moreDB = {
      '中华': [
        { name: '中华(软)', price: '65元/包' },
        { name: '中华(硬)', price: '45元/包' },
        { name: '中华(细支)', price: '60元/包' }
      ],
      '芙蓉王': [
        { name: '芙蓉王(软蓝)', price: '25元/包' },
        { name: '芙蓉王(硬蓝)', price: '20元/包' },
        { name: '芙蓉王(细支)', price: '30元/包' }
      ],
      '利群': [
        { name: '利群(新版)', price: '15元/包' },
        { name: '利群(长嘴)', price: '20元/包' },
        { name: '利群(软包)', price: '18元/包' }
      ]
    }
    
    return moreDB[brand] || []
  }
})