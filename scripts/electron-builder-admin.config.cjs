/*
 * 签发版（admin）专属构建配置：
 * 继承 package.json 的 build 配置，仅追加两点——
 * 1. 产物名 bazi-x.x.x-admin-setup.exe
 * 2. extraResources 打入签发密钥 activation-admin-keys.json（pro/master 包没有此文件）
 */
const base = require("../package.json").build;

module.exports = {
  ...base,
  nsis: {
    ...base.nsis,
    artifactName: "bazi-${version}-admin-setup.${ext}",
  },
  extraResources: [
    {
      from: "config/activation-admin-keys.json",
      to: "activation-admin-keys.json",
    },
  ],
};
