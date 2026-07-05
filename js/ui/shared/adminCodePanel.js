/*
 * 签发版专属：应用内激活码生成面板。
 * 仅当预加载脚本检测到随包密钥并暴露 window.baziAdmin 时渲染；
 * pro/master 安装包不含密钥文件，此面板永不出现。
 */
const TIER_OPTIONS = [
  { value: "basic", label: "basic · 排盘+取象报告" },
  { value: "pro", label: "pro · 含AI功能" },
  { value: "master", label: "master · 含高风险内容" },
];

export function renderAdminCodePanel({
  documentRef = document,
  parseRequestCode = () => null,
} = {}) {
  const admin = globalThis.baziAdmin;
  if (!admin || documentRef.querySelector("#adminCodePanel")) return;

  const toggle = documentRef.createElement("button");
  toggle.type = "button";
  toggle.id = "adminCodeToggle";
  toggle.className = "admin-code-toggle";
  toggle.textContent = "签发激活码";

  const panel = documentRef.createElement("div");
  panel.id = "adminCodePanel";
  panel.className = "admin-code-panel";
  panel.hidden = true;
  panel.innerHTML = `
    <header>
      <strong>激活码签发（主控者）</strong>
      <button type="button" id="adminCodeClose" aria-label="关闭">×</button>
    </header>
    <label>使用者姓名
      <input type="text" id="adminCodeName" placeholder="必填" />
    </label>
    <label>权限档位
      <select id="adminCodeTier">
        ${TIER_OPTIONS.map((item) => `<option value="${item.value}">${item.label}</option>`).join("")}
      </select>
    </label>
    <label>对方发来的申请码（粘贴后自动绑定对方设备）
      <input type="text" id="adminCodeMachine" placeholder="粘贴 BAZI-REQ- 开头的申请码；留空=不绑定设备" />
      <span class="admin-code-machine-hint" id="adminCodeMachineHint"></span>
    </label>
    <label>有效期至（可选，可与设备绑定同时使用；到期后需重新签发，留空=永久）
      <input type="date" id="adminCodeExpires" />
    </label>
    <label class="admin-code-checkbox">
      <input type="checkbox" id="adminCodeShareKey" />
      <span>允许使用我的共享 AI Key（仅 pro/master；对方无需自备 Key，费用走你的账户）</span>
    </label>
    <p class="admin-code-error" id="adminCodeError"></p>
    <button type="button" id="adminCodeGenerate">生成激活码</button>
    <div class="admin-code-result" id="adminCodeResultWrap" hidden>
      <textarea id="adminCodeResult" rows="4" readonly></textarea>
      <button type="button" id="adminCodeCopy">复制激活码</button>
      <p class="admin-code-summary" id="adminCodeSummary"></p>
    </div>
  `;

  toggle.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
  });
  panel.querySelector("#adminCodeClose").addEventListener("click", () => {
    panel.hidden = true;
  });

  const errorBox = panel.querySelector("#adminCodeError");
  const machineInput = panel.querySelector("#adminCodeMachine");
  const machineHint = panel.querySelector("#adminCodeMachineHint");

  machineInput.addEventListener("input", () => {
    const raw = machineInput.value.trim();
    if (!raw) {
      machineHint.textContent = "";
      return;
    }
    const parsed = parseRequestCode(raw);
    machineHint.textContent = parsed
      ? `已识别设备：${parsed.machineId}`
      : "无法识别，请确认粘贴的是完整申请码";
  });

  panel.querySelector("#adminCodeGenerate").addEventListener("click", async () => {
    errorBox.textContent = "";
    const name = panel.querySelector("#adminCodeName").value.trim();
    const tier = panel.querySelector("#adminCodeTier").value;
    const machineRaw = machineInput.value.trim();
    const expiresAt = panel.querySelector("#adminCodeExpires").value;
    const shareAiKey = panel.querySelector("#adminCodeShareKey").checked;

    let machineId;
    if (machineRaw) {
      const parsed = parseRequestCode(machineRaw);
      if (!parsed) {
        errorBox.textContent = "申请码无法识别，请让对方在激活界面重新复制";
        return;
      }
      machineId = parsed.machineId;
    }
    try {
      const { code, payload } = await admin.generateInviteCode({
        name,
        tier,
        machineId,
        expiresAt: expiresAt || undefined,
        shareAiKey,
      });
      panel.querySelector("#adminCodeResultWrap").hidden = false;
      panel.querySelector("#adminCodeResult").value = code;
      panel.querySelector("#adminCodeSummary").textContent =
        `${payload.name} · ${payload.tier}` +
        `${payload.machineId ? ` · 绑定 ${payload.machineId}` : " · 未绑定机器"}` +
        `${payload.expiresAt ? ` · 到期 ${payload.expiresAt}` : " · 永久"}` +
        `${payload.sk ? " · 已授权共享Key" : ""}`;
    } catch (error) {
      errorBox.textContent = error?.message ?? "生成失败";
    }
  });

  panel.querySelector("#adminCodeCopy").addEventListener("click", () => {
    const value = panel.querySelector("#adminCodeResult").value;
    if (value) navigator.clipboard?.writeText(value).catch(() => {});
  });

  documentRef.body.appendChild(toggle);
  documentRef.body.appendChild(panel);
}
