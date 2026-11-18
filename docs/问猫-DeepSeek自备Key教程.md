# 问猫 DeepSeek 自备 Key 教程

排盘、岁运和全程应期复核在设备上计算。使用联网 AI 解释时，可以绑定自己的 DeepSeek API Key，调用费用由 DeepSeek 从你自己的 API 账户结算。

新版问猫内可在右上角「AI 设置」展开「DeepSeek 配置教程」，复制官网网址。

1. 打开 [DeepSeek 开放平台](https://platform.deepseek.com/)，登录你的账户。
2. 打开 [API Keys](https://platform.deepseek.com/api_keys)，创建一个用于「问猫」的新 Key，复制并妥善保存。
3. 打开问猫，点右上角的「AI」，展开「使用自备 Key」，粘贴并保存。页面显示「AI · 自备 Key」就说明配置已保存。
4. 先用示例命盘测试，打开「AI 问答」输入「请用通俗语言解释这个盘的一句话总览」。联网问答会按 DeepSeek 的用量计费。需要充值时，请在开放平台查看余额与充值选项。

问猫默认使用 DeepSeek 官方接口和 `deepseek-flash`。把 Key 只粘贴到设置框即可。需要更换时，可以清除应用里的自备 Key，并在 DeepSeek 控制台撤销旧 Key。录屏演示时，请使用占位文本，别拍到自己的 Key。

| 遇到的问题 | 怎么处理 |
| --- | --- |
| 401 或认证失败 | 检查是否完整复制了 API Key，确认它仍有效。 |
| 402 或余额不足 | 查看 DeepSeek 开放平台的 API 余额，按需充值。 |
| 429 或请求频率受限 | 稍等再试，先让上一条请求完成。 |
| 暂时只想排盘、核对婚期或大事 | 直接使用本地功能，这些复核不会扣 DeepSeek 余额。 |

开启联网解释后，提问和用于解读的命盘资料会发送给 DeepSeek。演示请用示例盘，帮别人看盘时先取得对方同意。

[DeepSeek 首次调用指引](https://api-docs.deepseek.com/zh-cn/) · [官方价格](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/) · [官方错误码](https://api-docs.deepseek.com/zh-cn/quick_start/error_codes/)
