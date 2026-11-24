# 安卓手机产品版

本工作树是独立手机产品项目，页面为 `product.html`，安装包通过 `npm run dist:android:product` 构建。先阅读 [产品版说明](./产品版说明.md)。电脑本地专业版保留在原工程与独立封包中，本项目下方的旧文档用于说明内核来源。

当前产品底部为“档案 / 问答 / 排盘 / 报告 / 我的”五项导航，中间突出排盘。问答按档案进入，与三类报告共用 AI 设置，支持 DeepSeek 或指定范围的 OpenAI Chat Completions 兼容服务。产品默认安卓版本代码已升为 17；iOS 仅完成平台与布局准备，尚无安装包。

---

# 内核来源：盲派八字断盘工作台

本项目是本地优先的盲派八字断盘辅助工具，用于在个人电脑上完成排盘、原局取象、大运流年流月分析，并把结构化证据交给可选 AI 解释层整理成专业复核型叙事。

## 当前核心功能

当前运行链只保留四条核心能力：

1. **排盘**：填写出生信息，生成四柱和基础关系。
2. **原局**：按“一句话总览 → 证据链 → 专业复核卡片”查看原局。
3. **岁运**：在同一命盘上切换大运、流年和流月。
4. **问答**：把当前命盘和已算出的报告交给可选 AI 继续追问。

AI 不是排盘和规则计算的前提。关闭 AI 配置后，前三项核心功能仍可在本地独立运行。

## 当前主链路

正式运行链路为：

```text
electron/main.js -> index.html -> js/app.js
                                -> js/app/appController.js
                                -> js/application/baziWorkspace.js
                                -> js/domain/*
```

- `electron/main.js`：Electron 静态壳，只负责本地静态加载 `index.html`。
- `index.html` / `js/app.js`：前端主入口。
- `js/app/appController.js`：只管理页面状态、事件和渲染，不再直接拼装各类报告。
- `js/application/baziWorkspace.js`：命盘工作区的唯一组装入口；首次排盘生成完整工作区，切换岁运时只重算岁运分支。
- `js/domain/bazi`：前端本地排盘。
- `js/domain/natal` / `js/domain/transit`：前端本地取象与大运流年流月分析。
- `js/services/ai`：读取本机 AI 配置；本产品客户端提供 DeepSeek 与 `compatible` 两种服务设置，兼容模式使用用户填写的完整 HTTPS Chat Completions 地址、模型与 Bearer Key，JSON 格式参数和流式输出可分别关闭。没有开发者后端路由，具体服务商和模型仍需验证；电脑封版原设置保持原样。
- `data/rules`：本地 JSON 规则库。

本项目不使用后端 server 作为主链路；封版后不保留旧后端、旧桌面入口和旧路径兼容层。

## AI 配置

真实配置文件放在本机：

```text
config/ai-config.json
```

该文件已被 `.gitignore` 忽略，不应提交仓库。仓库只保留：

```text
config/ai-config.example.json
```

注意：这是个人本地工具，前端会读取本机私有配置并直接调用 AI 接口。不适合把真实 API Key 放到公网部署环境，也不应把真实 Key 写入代码或提交到仓库。

## 使用方式

安装依赖：

```bash
npm install
```

启动桌面应用：

```bash
npm start
```

### 手机试用（同一 Wi-Fi）

在 Mac 上双击项目中的 `手机试用.command`，或在项目目录运行：

```bash
npm run mobile
```

保持电脑与启动窗口开启，手机和电脑连接同一 Wi-Fi，用手机浏览器打开窗口打印的“手机访问”地址。若系统询问是否允许局域网连接，允许此试用服务接收连接。结束试用时在窗口按 Ctrl+C。

手机版保留排盘、原局证据链、专业复核卡片、大运流年流月和 AI 问答。手机上先显示完整原局四柱，再显示当前岁运；岁运选择支持横向滑动。iPhone 与 Android 输入控件使用适合触摸的尺寸，问答窗口跟随可视区域调整高度。

默认源码可直接在手机浏览器排盘。联网 AI 使用手机浏览器里保存的自备 DeepSeek Key，换网址或端口后需重新配置。

手机试用服务只分发页面与前端资源，屏蔽电脑上的真实 AI 配置、签发私钥、源知识库和其他本地文件。此入口供可信局域网内个人试用。若地址无法打开，请检查电脑防火墙、访客 Wi-Fi 的设备隔离和电脑是否休眠。

### 给朋友安装安卓 App（独立使用）

```bash
npm run dist:android
```

生成的 APK 与中文安装说明位于 `dist/android/`。安装后打开即可使用，无需申请码或激活码。

此版本把页面和基础规则装进手机，可离线排盘、查看原局和岁运并复核应期。联网 AI 由用户填自己的 DeepSeek Key。构建条件、签名保存及更新方式见 [安卓说明](android/README.md)。

Windows 打包：

```bash
npm run dist:win
npm run dist:win-portable
```

## 测试

```bash
node scripts/validate-bazi-data.mjs
npm test
```

测试样例数据位于 `tests/fixtures/`，不参与正式打包；正式运行数据按规则、知识与内容分别归档在 `data/rules`、`data/knowledge` 和 `data/content`。

## 项目结构

- `js/app`：页面状态和流程编排。
- `js/application`：跨领域用例与工作区组装；这是页面调用业务计算的统一入口。
- `js/ui`：按原局、岁运、问答和共享组件组织的渲染层。
- `js/domain`：八字、原局、岁运及共享证据逻辑。
- `js/services`：AI、地区和外部数据服务。
- `js/generated`：由权威 JSON 生成的运行时数据。
- `js/shared`：不依赖业务层的通用纯函数。
- `tests`：按 `architecture`、`domain`、`services`、`ui`、`integration` 分类。

依赖方向由架构测试约束：

```text
app -> application + ui + services
application -> domain + services + shared
ui -> domain + shared
services -> domain + shared + generated
domain -> shared + generated
```

新增功能时遵守一个简单规则：业务判断放 `domain`，跨模块组装放 `application`，外部调用放 `services`，页面显示放 `ui`。这样增加新的研判主题或 AI 服务时，不需要继续加重页面控制器。

## 边界

当前版本方向已收口为盲派八字，不做紫微斗数或多体系混合。所有输出都应保持“候选信号、观察点、继续验证”的专业复核型表达。
