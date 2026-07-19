/*
 * 头像颜色五行分析（确定性，本地canvas像素直算）：
 * 依书口径归类：白=金、红紫=火、黄=土、绿青=木、黑蓝=水（混色以突出颜色论）；
 * 明亮为阳神、暗淡为阴神。
 * 输入为 {width, height, data}（RGBA 平铺数组，UI层从 canvas getImageData 取得）。
 * 输出：整体五行占比、明暗阴阳、3×3 九区各区主色五行（九宫吉凶断语待书库扩充）。
 */

const ZONE_LABELS = [
  "左上", "上方", "右上",
  "左方", "中央", "右方",
  "左下", "下方", "右下",
];

/* RGB→书口径五行。返回 {element, colorName, dark}
 * 口径修正：色相定五行、明暗定质量（书区分"明食伤/暗食伤"——暗绿仍是木、
 * 暗红仍是火，只标 dark；只有低饱和低亮的真黑才归水）。 */
export function classifyPixelElement(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const value = max / 255;
  const delta = max - min;
  const saturation = max === 0 ? 0 : delta / max;

  /* 无色相轴：真黑=水，白/灰=金 */
  if (value < 0.07 || (saturation < 0.14 && value < 0.25)) {
    return { element: "水", colorName: "黑", dark: true };
  }
  if (saturation < 0.14) {
    return value > 0.72
      ? { element: "金", colorName: "白", dark: false }
      : { element: "金", colorName: "灰白", dark: value < 0.45 };
  }

  let hue = 0;
  if (delta > 0) {
    if (max === r) hue = 60 * (((g - b) / delta) % 6);
    else if (max === g) hue = 60 * ((b - r) / delta + 2);
    else hue = 60 * ((r - g) / delta + 4);
  }
  if (hue < 0) hue += 360;

  const dark = value < 0.35;
  if (hue < 25 || hue >= 345) return { element: "火", colorName: dark ? "暗红" : "红", dark };
  if (hue < 70) return { element: "土", colorName: dark ? "暗黄" : "黄", dark };
  if (hue < 170) return { element: "木", colorName: hue < 100 ? (dark ? "暗绿" : "绿") : "青", dark };
  if (hue < 258) return { element: "水", colorName: dark ? "深蓝" : "蓝", dark };
  return { element: "火", colorName: dark ? "暗紫" : "紫", dark };
}

/*
 * “全图一色”不能只看背景面积。主色即使覆盖大部分画面，只要另有一类颜色
 * 达到可见主体的面积（如夜景中的红色人物），就应按多色图保留各宫颜色关系。
 * 这里的口径是：主色至少九成，且任一第二五行不得达到四成分之一（4%）。
 */
export function isMonochromeAvatar(colorAnalysis = {}) {
  const ranked = Object.entries(colorAnalysis?.elementShares ?? {})
    .map(([element, share]) => [element, Number(share) || 0])
    .sort(([, left], [, right]) => right - left);
  const [topElement, topShare] = ranked[0] ?? [];
  const secondShare = ranked.find(([element]) => element !== topElement)?.[1] ?? 0;
  return Boolean(topElement) && topShare >= 0.9 && secondShare < 0.04;
}

export function analyzeAvatarPixels({ width = 0, height = 0, data = [] } = {}) {
  if (!width || !height || !data.length) return null;

  const totals = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  const darkTotals = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  const colorTotals = {};
  const zones = Array.from({ length: 9 }, () => ({
    counts: { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 },
    brightness: 0,
    darkPixels: 0,
    pixels: 0,
    brightPixels: 0,
  }));
  let brightnessSum = 0;
  let counted = 0;
  let brightTotal = 0;

  /* 步长采样，控制计算量（约1万采样点足够稳定） */
  const totalPixels = width * height;
  const step = Math.max(1, Math.floor(Math.sqrt(totalPixels / 10000)));

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const idx = (y * width + x) * 4;
      const alpha = data[idx + 3];
      if (alpha !== undefined && alpha < 32) continue;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const { element, colorName, dark } = classifyPixelElement(r, g, b);
      totals[element] += 1;
      if (dark) darkTotals[element] += 1;
      colorTotals[colorName] = (colorTotals[colorName] ?? 0) + 1;

      const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      brightnessSum += brightness;
      counted += 1;

      const zoneIndex =
        Math.min(2, Math.floor((y / height) * 3)) * 3 +
        Math.min(2, Math.floor((x / width) * 3));
      zones[zoneIndex].counts[element] += 1;
      zones[zoneIndex].brightness += brightness;
      if (dark) zones[zoneIndex].darkPixels += 1;
      if (brightness >= 0.8) {
        zones[zoneIndex].brightPixels += 1;
        brightTotal += 1;
      }
      zones[zoneIndex].pixels += 1;
    }
  }
  if (!counted) return null;

  /*
   * 亮斑实测：暗图中的月亮/灯火等高亮物，直接用像素统计其所在九分格。
   * 只有当亮斑是"小而集中的独立亮物"（占比0.2%–10%，且过半集中于一格）
   * 才输出——供识图AI报错位置时本地纠偏（如月牙实际在右上却被报上中）。
   */
  let brightSpot = null;
  const brightShare = brightTotal / counted;
  if (brightShare >= 0.002 && brightShare <= 0.1) {
    const brightest = zones
      .map((zone, index) => ({ index, count: zone.brightPixels }))
      .sort((a, b) => b.count - a.count)[0];
    if (brightest.count / brightTotal >= 0.5) {
      brightSpot = {
        zoneIndex: brightest.index,
        label: ZONE_LABELS[brightest.index],
        share: brightShare,
        dominance: brightest.count / brightTotal,
      };
    }
  }

  const shares = Object.fromEntries(
    Object.entries(totals).map(([element, count]) => [element, count / counted]),
  );
  /* 各五行内的暗色占比（书口径：明X为好、暗X质量打折） */
  const elementDarkShares = Object.fromEntries(
    Object.entries(totals).map(([element, count]) => [
      element, count > 0 ? darkTotals[element] / count : 0,
    ]),
  );
  const dominantColors = Object.entries(colorTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([colorName, count]) => ({ colorName, share: count / counted }));

  const avgBrightness = brightnessSum / counted;

  return {
    sampleCount: counted,
    elementShares: shares,
    elementDarkShares,
    dominantColors,
    brightness: avgBrightness,
    /* 书口径：明亮=阳神，暗淡=阴神 */
    yinYang: avgBrightness >= 0.5 ? "阳" : "阴",
    brightSpot,
    zones: zones.map((zone, index) => {
      const zoneTotal = Math.max(1, zone.pixels);
      const ranked = Object.entries(zone.counts).sort((a, b) => b[1] - a[1]);
      return {
        label: ZONE_LABELS[index],
        dominantElement: ranked[0][1] > 0 ? ranked[0][0] : "",
        dominantShare: ranked[0][1] / zoneTotal,
        brightness: zone.brightness / zoneTotal,
        darkShare: zone.darkPixels / zoneTotal,
        /* 各区五行占比：供领域条件（星色分布/包围/分割）本地求值 */
        elementShares: Object.fromEntries(
          Object.entries(zone.counts).map(([element, count]) => [element, count / zoneTotal]),
        ),
      };
    }),
  };
}
