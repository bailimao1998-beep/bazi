#!/bin/zsh
cd -- "${0:A:h}" || exit 1
node scripts/start-android-emulator.mjs --product
if [[ $? -ne 0 ]]; then
  echo "请检查上方提示。按回车键关闭。"
  read -r
fi
