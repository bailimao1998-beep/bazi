#!/bin/zsh
cd -- "${0:A:h}" || exit 1
npm run mobile
if [[ $? -ne 0 ]]; then
  echo "启动未完成，请检查上方提示。按回车键关闭。"
  read -r
fi
