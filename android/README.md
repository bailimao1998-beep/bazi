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

## 实现与验证

安卓壳使用系统 `WebView`，通过 HTTPS 本地资源域名读取 APK 内的文件，支持 JavaScript 模块、Web Crypto 和本地存储。文件访问与明文网络关闭，页面导航限制在内置域名，返回键先关闭弹窗和问答。发布包不开放网页调试。

参考 Android 官方文档：[加载应用内内容](https://developer.android.com/develop/ui/views/layout/webapps/load-local-content)、[命令行构建及签名](https://developer.android.com/build/building-cmdline)、[apksigner 验证](https://developer.android.com/tools/apksigner)。
