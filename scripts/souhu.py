#!/usr/bin/env python3
"""
搜狐香烟数据采集脚本
用于采集搜狐网上的香烟品牌、产地、价格信息
"""
import requests
import re
import json
import time
from bs4 import BeautifulSoup

# 请求头
HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
}

BASE_URL = 'https://www.sohu.com/'

def search_cigarette(keyword):
    """搜索香烟信息"""
    search_url = f'https://search.sohu.com/search?keyword={keyword}'
    try:
        response = requests.get(search_url, headers=HEADERS, timeout=10)
        if response.status_code == 200:
            return response.text
    except Exception as e:
        print(f"搜索失败: {e}")
    return None

def parse_search_results(html):
    """解析搜索结果"""
    if not html:
        return []
    
    soup = BeautifulSoup(html, 'html.parser')
    results = []
    
    # 提取搜索结果
    for item in soup.select('.news-list .item'):
        try:
            title = item.select_one('.title').get_text(strip=True)
            link = item.select_one('a')['href']
            desc = item.select_one('.info').get_text(strip=True) if item.select_one('.info') else ''
            
            results.append({
                'title': title,
                'link': link,
                'description': desc
            })
        except:
            continue
    
    return results

def get_brand_list():
    """获取主要香烟品牌列表"""
    brands = [
        # 中国品牌
        '中华', '芙蓉王', '利群', '云烟', '玉溪', '红塔山', '黄鹤楼', '南京', '苏烟', '娇子',
        '白沙', '七匹狼', '金圣', '黄山', '将军', '红河', '红金龙', '好猫', '长白山', '金皖',
        '牡丹', '红双喜', '大前门', '牡丹江', '红旗渠', '钻石', '中南海', '都宝', 'Mix',
        # 国际品牌
        '万宝路', ' Marlboro', '骆驼', 'Camel', '七星', 'Marlboro', 'esso', '希尔顿', 
        'Kool', 'DJ', '柔和七星', 'HEETS', 'IQOS', 'heets', 'fiit', 'lil',
    ]
    return brands

def main():
    """主函数"""
    print("=" * 50)
    print("搜狐香烟数据采集工具")
    print("=" * 50)
    
    brands = get_brand_list()
    all_data = []
    
    for i, brand in enumerate(brands):
        print(f"[{i+1}/{len(brands)}] 正在采集: {brand}...")
        
        html = search_cigarette(brand)
        if html:
            results = parse_search_results(html)
            all_data.extend(results)
        
        # 避免请求过快
        time.sleep(1)
    
    # 保存数据
    output_file = 'cigarette_data.json'
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(all_data, f, ensure_ascii=False, indent=2)
    
    print(f"\n采集完成！共获取 {len(all_data)} 条数据")
    print(f"数据已保存至: {output_file}")

if __name__ == '__main__':
    main()