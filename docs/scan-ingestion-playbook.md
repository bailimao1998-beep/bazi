# 扫描书籍入库作业手册（给 AI 执行）

> 用法：新会话挂载本项目文件夹 + 上传要扫的书，然后把本文件内容发给 AI，
> 或直接说："按 docs/scan-ingestion-playbook.md 的规程，扫描《书名》第 X-Y 页并入库"。

## 一、待扫书目与优先级

| 书 | 来源ID（sources.json 已登记） | 优先章节 | 跳过章节 |
|---|---|---|---|
| 杨清娟盲派八字高级班笔记364页 | yang_advanced_notes_364 | 干支组合配置、十神类象、地支作用、六合能量、墓库高级运用、宾主宫位、制用七结构、功神绳牛 | 官场体制史(p82-117)、风水(p270+)、水晶(p275+)；官运案例(p122-244)留回测不入规则；丢职牢狱章(p245-269)入受限包 |
| 崔老师八字精进班320页2025 | cui_advanced_2025_full | 全书按目录评估，方法论与断法优先 | 民俗仪式类、纯案例留回测 |
| 崔文举盲派八字五行篇165页 | cui_five_elements_full | 五行专论全部（充实像法类） | 同上 |

注意：杨高级班 PDF 107MB 且加密，Read 直读会超限。处理方法：
```
qpdf --decrypt 原书.pdf /tmp/dec.pdf
qpdf /tmp/dec.pdf --pages . 21-50 -- /tmp/batch.pdf   # 每批20-30页
pdftoppm -png -r 150 /tmp/batch.pdf /tmp/pages/pg     # 渲染后逐张 Read
```

## 二、每轮流程（20-30 页一轮）

1. **转写**：逐页读图转写为条目式笔记（保留断语原文、条件、干支例子；模糊标注【模糊】）。笔记追加到会话可见的临时文件，页码标注 `## pXX`。
2. **提炼**：把笔记提炼为规则，写入 `data/knowledge/imagery/rules-<来源>-<主题>.json`（新模块）或追加到该来源已有模块。**先查重**（见第五节）。
3. **注册**：
   - `data/knowledge/imagery/module-index.json`：`activeRuleFiles` 加文件名、`modules` 加模块名、`totalActiveRules` 更新为新总数
   - `data/knowledge/imagery/sources.json`：更新该来源的 `coveredRanges`/`pendingRanges`/`excludedRanges`（排除必须写理由）
4. **重建**：`node scripts/build-imagery-rule-bundle.mjs`（成功后 `--check` 必须过）
5. **改测试计数**：`tests/services/imagery-rule-full-v8.4.test.js` 里三处数字：`IMAGERY_RULES.length`（规则总数）、`IMAGERY_RULE_MODULES.length` 与 `coverage.moduleCount`（模块数）
6. **回归**：`node --test tests/**/*.test.js` 全绿 + `npm run regression:natal-v2` + `npm run regression:natal-v2-real` 全过才算完成本轮
7. 高风险内容走第四节的受限包流程（不走 module-index）。

## 三、规则 JSON 模板（每条必须齐全这些字段）

```json
{
 "id": "yga_xxx（来源前缀+主题，全库唯一：yga=杨高级班, cja=崔精进班, cwe=五行篇）",
 "title": "标题：口径要点",
 "category": "kinship|career|wealth|timing|structure|relation|element|stem_branch|pattern|transit|methodology|personality|ten-god-detail",
 "domains": ["career|wealth|spouse|relationship|children|parents|family|siblings|health|learning|self|general 之一或多个"],
 "scopes": ["natal", "luck", "year"],
 "ruleLevel": "A|B|C（总纲A、条件断法B、倾向参考C）",
 "certainty": "structurally_supported|conditional|tendency",
 "priority": 65-86,
 "gender": "all|male|female",
 "queryKeywords": ["用户会怎么问的词"],
 "trigger": {
   "tenGodsAny": ["任一命中"], "tenGodsAll": ["每组必中，组内可用竖线分隔如 正财|偏财"],
   "relationsAny": ["天干五合|六合|冲|刑|穿|破|半合|三合|三会|暗合|自合|伏吟"],
   "stemsAny": [], "branchesAny": [], "featuresAny": ["其余结构词"]
 },
 "requires": ["成立条件与断语细则，每条一句，这是规则的主体"],
 "weakeningConditions": ["削弱/例外条件"],
 "imagery": { "core": ["核心象"], "positive": ["利面"], "negative": ["弊面"], "realityChecks": ["现实核对点"] },
 "advice": ["给用户的建议口径"],
 "prohibitions": ["禁止事项，至少一条"],
 "sourceRefs": [{ "sourceId": "来源ID", "pdfPage": "页码", "section": "章节名", "verificationStatus": "confirmed" }],
 "module": "与文件模块名一致",
 "verificationStatus": "confirmed",
 "researchOnly": false,
 "allowInUserAnswer": true,
 "riskTier": "safe|caution"
}
```

## 四、红线与转译（最重要，违反即返工）

**绝对排除（不入任何库）**：
- 寿命、死期、看寿命类章节（项目铁律：寿命死亡不预测）
- 民俗仪式：童子命口诀、替身、躲星、招魂咒、催桃花、吉祥物调候等（登记 excludedRanges+理由）
- 同性恋等隐私敏感断法；贩毒黑社会等指控性内容
- 官场体制史、风水、水晶等与断命无关章节

**红线词（公开与受限规则的 title/requires/imagery/advice 里都不得出现）**：
横死、自杀、自残、夭折、丧命、必死

**转译对照**（原文 → 入库口径）：
- 早亡/去世/克死 → 缘分淡薄 / 健康与安全强关注期（受限包内部可写"生死存亡级信号"作定级，但六个红线词仍禁）
- 牢狱/坐牢 → 重大合规与官非风险提示
- 癌症等病名 → 某系统某部位检查方向 + 必须附"建议正规医疗检查"
- 想死/自杀倾向 → 心理危机关怀（建议寻求心理支持）
- 光棍/无婚/圣女命 → 婚缘偏弱，需岁运强引动
- 穷命/贱命 → 承载不足/取财方式受限结构 + 补法
- 小姐命/交际花 → 社交应酬重、感情边界需自律（禁职业污名）
- 克妻/克夫 → 缘分磨损主题 + 关怀提示

**高风险内容（伤残、丧偶级、六亲重大变故、官非细则、病位映射）进受限包**：
- 写入 `data/knowledge/imagery/rules-master-restricted.json`（**不注册进 module-index**），`riskTier: "restricted"`、`allowInUserAnswer: false`、`module: "master-restricted"`
- 内部 requires 写明真实严重度（师傅内参），advice 写对客户的表达上限（软化口径），prohibitions 写清禁语
- 触发条件用精确令牌（可用具体支对如"辰戌冲"；tenGodsAll 为硬条件；池是或逻辑，与条件要靠 tenGodsAll+featuresAny 组合）
- 改完运行 `node scripts/build-master-rule-pack.mjs`（同密钥重加密，已发激活码不受影响），`--check` 必须过
- 受限规则数变化会被 license-tiers 测试检查红线词，全量测试必须绿

## 五、查重规矩

入库前用标题+条件文本比对全库（`data/knowledge/imagery/rules-*.json`）：
- **同一来源/同一老师**的重复：合并进已有规则（补 requires 或 sourceRefs），不新增
- **不同老师**的同题规则：保留双条，requires 里注明"此为X氏口径，与Y氏并行，以 sourceRefs 区分"
- 十神状态系列、关系落宫系列等模板家族是设计如此，不算重复

## 六、完成标准（每轮验收）

```
node scripts/build-imagery-rule-bundle.mjs --check   # 漂移检查过
node scripts/build-master-rule-pack.mjs --check       # 动过受限包才需要
node --test tests/**/*.test.js                        # 全绿
npm run regression:natal-v2 && npm run regression:natal-v2-real  # 全过
```
最后汇报：本轮页码范围、新增规则数与清单、排除内容及理由、当前规则库总数。

## 七、师承映射（查重时同人合并的判定表）

| 老师 | 来源ID | 模块前缀 |
|---|---|---|
| 杨清娟 | yang_qingjuan_basic_ebook、yang_advanced_notes_364 | qingjuan-*、yang-advanced-* |
| 崔文举 | cui_wenju_notes、cui_advanced_2025_full、cui_five_elements_full | cui-*、cui-five-elements-full、cui-huangliang-* |

同表内为同一人：跨书同口径→合并为多 sourceRefs；两表之间→保留双口径并注明。
