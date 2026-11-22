import test from 'node:test';
import assert from 'node:assert/strict';
import { locationLabel, locationKey, searchProductLocations } from '../../js/ui/product/productLocationPicker.js';

const nanjing = { name: '南京·鼓楼区', displayName: '南京 · 鼓楼区', province: '江苏省', city: '南京市', area: '鼓楼区', aliases: ['南京市鼓楼区', '鼓楼区'], longitude: 118.769, latitude: 32.067 };
const xuzhou = { name: '徐州·鼓楼区', displayName: '徐州 · 鼓楼区', province: '江苏省', city: '徐州市', area: '鼓楼区', aliases: ['徐州市鼓楼区', '鼓楼区'], longitude: 117.185, latitude: 34.289 };
const fuzhou = { name: '福州·鼓楼区', displayName: '福州 · 鼓楼区', province: '福建省', city: '福州市', area: '鼓楼区', aliases: ['福州市鼓楼区', '鼓楼区'], longitude: 119.303, latitude: 26.082 };
const beijing = { name: '北京', displayName: '北京', province: '北京市', city: '市辖区', area: '', aliases: ['北京市', '北平'], longitude: 116.413, latitude: 39.911 };
const catalog = { cities: [nanjing, xuzhou, fuzhou, beijing] };

test('同名区县保留完整省市上下文，搜索结果不混成一个地点', () => {
  const result = searchProductLocations(catalog, { query: '鼓楼区' });
  assert.equal(result.total, 3);
  assert.deepEqual(result.locations, [nanjing, xuzhou, fuzhou]);
  assert.equal(locationLabel(nanjing), '江苏省 · 南京市 · 鼓楼区');
  assert.equal(locationLabel(xuzhou), '江苏省 · 徐州市 · 鼓楼区');
  assert.equal(new Set(result.locations.map(locationKey)).size, 3);
  assert.equal(locationLabel(beijing), '北京市', '行政占位字段不进入用户地点标签');
});

test('支持城市简称、区县别名、省份和带空格的组合查询', () => {
  assert.equal(searchProductLocations(catalog, { query: '南京鼓楼' }).locations[0], nanjing);
  assert.equal(searchProductLocations(catalog, { query: '北平' }).locations[0], beijing);
  assert.deepEqual(searchProductLocations(catalog, { query: '江苏 鼓楼' }).locations, [nanjing, xuzhou]);
  assert.deepEqual(searchProductLocations(catalog, { query: '福建省' }).locations, [fuzhou]);
  assert.deepEqual(searchProductLocations(catalog, { province: '江苏省' }).locations, [nanjing, xuzhou]);
  assert.equal(searchProductLocations(catalog, { query: '不存在的城市' }).total, 0);
});

test('返回的是原目录中的记录，精确位置和坐标不因查询词变化', () => {
  const before = JSON.stringify(catalog);
  const result = searchProductLocations(catalog, { query: '徐州' });
  assert.equal(result.locations[0], xuzhou);
  assert.equal(result.locations[0].longitude, 117.185);
  assert.equal(locationKey(result.locations[0]), locationKey(xuzhou));
  assert.equal(JSON.stringify(catalog), before);
});

test('大量地点搜索有明确总数且最多返回60项，调用方不能一次取出整个地点库', () => {
  const many = { cities: Array.from({ length: 185 }, (_, i) => ({ name: `合成城市${i}`, province: '合成省', city: `合成城市${i}`, longitude: i, latitude: 30 })) };
  const result = searchProductLocations(many, { query: '合成', limit: 99999 });
  assert.equal(result.total, 185);
  assert.equal(result.locations.length, 60);
  assert.equal(result.truncated, true);
  assert.equal(searchProductLocations(many, { query: '合成', limit: 5 }).locations.length, 5);
});

test('搜索特殊字符按字面处理，空或异常目录不构造虚假地点', () => {
  const marked = { name: '[城区].*', province: '合成省', city: '合成市', longitude: 110, latitude: 30 };
  const result = searchProductLocations({ cities: [marked] }, { query: '[城区].*' });
  assert.equal(result.locations[0], marked);
  assert.equal(searchProductLocations(catalog, { query: '[.*' }).total, 0);
  assert.equal(searchProductLocations({ cities: [null, {}, { name: '无省份' }] }, { query: '' }).total, 0);
  assert.equal(searchProductLocations(null, { query: '北京' }).total, 0);
});
