# 邀请码格式规范（v2）

供自制签发工具对接。参考实现：`scripts/generate-invite-code.mjs`。

## 码格式

```
<base64url(payloadJSON)>.<base64url(signature)>
```

- 两段用 `.` 连接，均为 base64url（无填充 `=`，`+`→`-`，`/`→`_`）
- `payloadJSON`：UTF-8 编码的 JSON 字符串
- `signature`：对 payload 原始字节的 ECDSA P-256 + SHA-256 签名（WebCrypto 默认 raw r||s 格式，64 字节）

## payload 字段

| 字段 | 必填 | 说明 |
|------|------|------|
| `name` | 是 | 使用者姓名/备注 |
| `tier` | 是 | `basic` / `pro` / `master`；缺省按 basic 处理 |
| `issuedAt` | 是 | 签发日期 `YYYY-MM-DD` |
| `machineId` | 建议 | 绑定的机器码（激活界面显示，格式 `XXXX-XXXX-XXXX-XXXX`）；缺省则不绑定机器 |
| `expiresAt` | 否 | 过期日期 `YYYY-MM-DD`，应用按本机时间比对 |
| `mk` | master 必填 | 高风险内容解密密钥（base64url 的 32 字节 AES-256-GCM key），来自 `config/master-content-key.json` |

示例 payload：

```json
{"name":"张三","tier":"pro","issuedAt":"2026-07-04","machineId":"A1B2-C3D4-E5F6-A7B8","expiresAt":"2026-12-31"}
```

## 密钥

- 签名私钥：`config/activation-private-key.json`（JWK 格式 ECDSA P-256）。**只保存在主控者本机，绝不进仓库和安装包。**
- 验签公钥：`js/generated/activationPublicKey.js`，随应用分发。
- 高风险内容密钥：`config/master-content-key.json`。更换该密钥后须重新运行 `node scripts/build-master-rule-pack.mjs` 并重新打包应用，同时重签所有 master 码。

## 档位能力

| 能力 | basic | pro | master |
|------|-------|-----|--------|
| 排盘 + 完整取象报告 | ✓ | ✓ | ✓ |
| AI 叙事 / AI 问答 | ✗ | ✓ | ✓ |
| 高风险结构卡 + AI 引用受限规则 | ✗ | ✗ | ✓ |

## 机器码算法（应用侧，供了解）

`sha256(hostname|platform|arch|cpu0.model|totalmem|username)` 取前 16 个十六进制字符大写，按 4-4-4-4 分段。实现见 `electron/preload.cjs`。

## 校验流程（应用侧）

1. 拆分两段并 base64url 解码；
2. 用公钥对 payload 字节验签；
3. 检查 `expiresAt` 未过期；
4. `machineId` 存在时必须与本机机器码一致；
5. 通过后 `tier` 规格化（非法值按 basic）并写入许可状态。

## 安全提醒

- 客户端校验只防普通传播，防不了改代码的破解者；高风险内容因加密分发除外（无 mk 读不到明文）。
- 未绑定机器的码任何人可用，仅限主控者自用。
- 商用阶段建议追加服务端校验与 AI 中转（key 不落地 + 用码换 AI 服务），届时本规范可平滑升级。

## 签发版（应用内生成激活码）

- `npm run dist:win-admin`：先运行 `scripts/prepare-admin-keys.mjs` 把签发私钥+高风险内容密钥合并为 `config/activation-admin-keys.json`（已 gitignore），再通过 electron-builder `extraResources` 打进安装包 resources 目录。
- 预加载脚本检测到该文件时向渲染层暴露 `window.baziAdmin`，应用右下角出现"签发激活码"按钮；pro/master 安装包不含此文件，面板永不出现。
- 签发逻辑在 `electron/adminCodeSigner.cjs`，与 CLI 工具 `scripts/generate-invite-code.mjs` 口径一致（master 码自动携带 mk）。
- 签发版安装包 = 完整 master 内容 + 两把密钥，**仅装在主控者自己的机器上，绝不能外发**。

## 申请码格式（设备绑定的机器码交换）

- 格式：`BAZI-REQ-` + base64url(JSON `{"v":1,"m":"XXXX-XXXX-XXXX-XXXX"}`)，m 为本机机器码。
- 使用者在激活界面点"复制申请码"发给主控者；签发面板（或你自己的生成工具）解析出 m 作为 machineId 签入激活码。
- 解析需容错：去除所有空白、允许"申请码："等前缀包裹、机器码大小写不敏感；也直接接受裸机器码输入。
- 申请码不含主机名、用户名等个人信息，仅含硬件指纹哈希。

## 共享 AI Key 授权（sk 字段）

- 双模式：用户自备 Key（右上角"AI Key"入口填写，存本机，优先级最高）；共享 Key（签发者的 Key 加密随包分发，激活码携带 `sk` 解密钥匙才可用）。
- 签发：面板勾选"允许使用我的共享 AI Key"或 CLI 加 `--share-key`；basic 档拒签（无 AI 权限）。
- 密文管线：明文 `config/shared-api-key.json` + 内容密钥 `config/shared-api-key-content-key.json`（均 gitignore）→ `node scripts/build-shared-api-key.mjs` → `js/generated/sharedApiKeyPack.js`（密文，随所有包分发）。
- 解析优先级：配置文件 Key（遗留） > 自备 Key > 共享 Key；均无则 AI 提示未配置。
- 换共享 Key 三连：改 shared-api-key.json → 重新运行加密脚本并重打包 → 重签所有带 sk 的码（`mk` 同理不受影响）。
- 边界：共享授权防"未授权者解包偷 Key"；被授权者理论可提取运行中的 Key，真正的用量控制需 API 中转服务器。

## 规则库解锁钥匙（rk 字段，所有码必带）

- 打包版的 503 条规则库为 AES-256-GCM 密文（`js/generated/imageryRuleBundleCipher.js`），解密钥匙在激活码 `rk` 字段——basic/pro/master 所有档位都携带（排盘取象人人要用）。
- 无有效激活码 → 规则库解不出 → 取象/命中/AI候选全部为空。这是对盗版传播安装包的核心防线。
- 密钥文件：`config/rule-content-key.json`（gitignore）；打包流程自动加密（dist 命令内置 `--pack` 与恢复），开发态保持明文，测试回归不受影响。
- 知识库源 JSON（data/knowledge/**）已整体排除出安装包。
- 换钥匙三连：删 rule-content-key.json → 重新打包 → 重签**所有**激活码。
- 注意：启用加密打包后，**旧激活码（无 rk）在新安装包上解不开规则库**，全部需要重签。
