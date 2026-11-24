# 问猫安卓朋友试用版

这是独立安装的 APK。页面、排盘程序和基础规则都在手机内，打开即可使用。联网 AI 使用用户自己的 DeepSeek Key。

## 电脑模拟试用

在 Mac 上双击项目中的 `安卓模拟试用.command`。启动器使用电脑显卡绘制模拟手机，并以 720p 显示模拟界面，页面宽度仍约 412px，再安装当前正式 APK。这些显示设置仅作用于模拟器，朋友手机上的 APK 跟随手机自身屏幕。不要同时启动同一台模拟设备的其他进程。

安卓页面使用轻量纸色显示，移除了长报告上的动态噪点纹理、大面积阴影与悬停过渡，保持原有报告、证据与复核内容。

## 构建

准备 JDK 17 或更新版本、Android SDK Platform 35 和 Build Tools 35.0.1，然后在项目目录运行：

```bash
npm run dist:android
```

可用 `BAZI_ANDROID_JAVA_HOME` 指定 JDK，用 `ANDROID_SDK_ROOT` 指定 SDK。更新时通过 `BAZI_ANDROID_VERSION_CODE` 设置递增整数版本号。

产物位于 `dist/android/`，包括正式签名 APK、校验值与中文安装说明。`--debuggable` 参数仅供模拟器自测，带此参数的包不用于朋友分发。

签名材料在 `config/android-signing.jks` 和 `config/android-signing.json`，请保留以便覆盖更新。默认免激活包只选入系统综合的基础规则和方法说明。资源副本不含共享 AI 密文、主控专用规则包、电脑的 AI 配置和签发私钥。

## 使用

覆盖安装后即可排盘和复核应期。要使用联网 AI，打开右上角的「AI」并按内置教程配置自己的 Key。此前在本机保存的自备 Key 可继续使用。

如需复现旧版授权行为，运行 `npm run dist:android -- --licensed` 生成另一个旧版包，供本地兼容测试。

## 安卓产品版

产品版由独立工作树开发，使用 `product.html` 手机入口，不修改电脑专业版入口。运行：

```bash
node scripts/build-android.mjs --product
```

产物为 `dist/android/bazi-mobile-<版本>-android.apk`，本次默认版本代码为 17，安装显示名暂用“四柱排盘”。普通旧安卓构建仍使用版本代码 6。此包仍为内测 Beta，尚未在应用市场上架。产品打包保留原安卓包标识与签名，缺少原签名材料时停止构建，不自动换签名。

产品界面底部为“档案 / 问答 / 排盘 / 报告 / 我的”五项导航，中间为排盘。问答先选择档案；问答和三类报告共用 AI 设置，支持 DeepSeek 或 Bearer 认证的 OpenAI Chat Completions 文本接口。兼容服务需填写完整 HTTPS 请求地址、准确模型 ID 和对应 Key，可分别关闭 JSON 格式参数或流式输出。其他协议与服务商跨域限制需另行适配、验证，不能承诺任意 Key 通用。详见 [产品版说明](../产品版说明.md)。

iOS 当前只做平台隔离、安全区与键盘准备，没有安装包；后续需 Xcode、签名配置及原生安全存储和文件操作适配。

Android 原生桥为产品提供以下本机能力：

- `baziMachine.readPrivateValue(key)`、`writePrivateValue(key, value)`、`removePrivateValue(key)`：键只允许 `product.*` 和 `fortune-ai-settings`，UTF-8 值最大 2 MiB。AES-GCM 密钥位于 Android Keystore，数据密文保存在应用私有目录；安装包不包含这把运行时密钥。
- `baziMachine.getPrivateStorageError()`：紧跟上一次私有存储操作读取错误码。Java 的空值在部分 WebView 中会映射成 `undefined`，调用方应先用 `?? null` 正规化。读取与错误均为空才表示没有记录；解密失败返回错误并保留原密文，拒绝直接覆盖，需用户明确删除后才能重建。
- `baziMachine.exportText(fileName, text, mimeType)`：支持 `application/json`、`text/plain`，启动系统另存为界面。返回 `true` 只表示界面已启动；`bazi-export-result` 事件的 `detail.success` 才表示写入成功。
- `baziMachine.importText()`：启动系统文件选择器，仅读取用户主动选择的 JSON/文本，最大 2 MiB；通过 `bazi-import-result` 事件返回 `{ success, cancelled, text?, error? }`。业务页面应先预览、确认，再决定是否写入档案。
- 系统返回键先调用 `globalThis.baziProductBack()`，返回 `true` 表示产品页面已处理返回；否则沿用原生既有弹窗与退出逻辑。

导入导出使用系统 Storage Access Framework，不增加存储权限，也不开放 WebView 文件访问。备份由用户明确选择保存位置；备份文件包含个人资料，不自动上传或公开。卸载会删除应用私有数据与运行时密钥。

## 实现与验证

安卓壳使用系统 `WebView`，通过 HTTPS 本地资源域名读取 APK 内的文件，支持 JavaScript 模块、Web Crypto 和本地存储。文件访问与明文网络关闭，页面导航限制在内置域名，返回键先关闭弹窗和问答。发布包不开放网页调试。

参考 Android 官方文档：[加载应用内内容](https://developer.android.com/develop/ui/views/layout/webapps/load-local-content)、[命令行构建及签名](https://developer.android.com/build/building-cmdline)、[apksigner 验证](https://developer.android.com/tools/apksigner)。
