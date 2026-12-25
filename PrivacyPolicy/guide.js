(() => {
  const menu = document.querySelector(".language");
  const toc = document.querySelector(".toc");
  const sections = [...document.querySelectorAll("article section[id]")];

  // 긴 문서를 다른 언어로 열 때 현재 조항으로 이동한다. 홈페이지와 입력 화면은 값을 넘기지 않는다.
  if (sections.length && !document.body.classList.contains("common")) {
    function update() {
      if (menu.open) return;
      const edge = document.querySelector("header").getBoundingClientRect().bottom + 65;
      const current = sections.filter(section => section.getBoundingClientRect().top <= edge).at(-1);
      for (const a of menu.querySelectorAll("a")) a.hash = current ? current.id : "";
    }
    addEventListener("scroll", update, {passive:true});
    addEventListener("pageshow", update);
  }
  toc?.addEventListener("click", e => { if (e.target.closest("a")) toc.open = false; });
  document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || document.querySelector("dialog[open]")) return;
    const open = menu.open ? menu : toc;
    if (open?.open) {
      open.open = false;
      open.querySelector("summary").focus();
    } else if (document.querySelector(".subpage:target")) location.hash = "main";
  });

  const field = document.getElementById("code");
  if (!field) return;
  const get = id => document.getElementById(id);
  // 메일 앱이 없어도 제목과 본문을 복사할 수 있다. 발급 코드를 메일로 전송하지 않는다.
  const platform = get("platform");
  function prepare() {
    get("selected").textContent = platform.labels[0].textContent + " · " + platform.value;
    const body = get("body").textContent + "\r\n" + get("selected").textContent;
    const link = document.querySelector("a.compose");
    link.href = "mailto:team_candle@naver.com?subject=" + encodeURIComponent(get("subject").textContent) +
      "&body=" + encodeURIComponent(body);
  }
  platform.addEventListener("change", prepare);
  prepare();
  get("compose").hidden = false;
  const dialog = get("confirm");
  if (!dialog.showModal || window.top !== window.self) return;
  // 로컬 시안, 포크, 앱 내 무단 삽입 화면 등에서는 운영 서버에 요청할 수 없다.
  const live = get("code-section").dataset.enabled === "true" && location.origin === "https://candle220512.github.io" &&
    /^\/PrivacyPolicy\/pygmalion-delete(?:-(?:en|es|ja|zh-hans|zh-hant))?\.html$/.test(location.pathname);
  const output = get("response");
  const review = get("review");
  const receipt = get("receipt");
  const result = get("result");
  const lookup = get("lookup");
  const validNumber = n => typeof n === "string" && /^[A-Za-z0-9_-]{22}$/.test(n);
  let busy = false;
  let accepted = false;
  const valid = () => validNumber(field.value);
  const status = key => { output.textContent = key ? output.dataset[key] : ""; };
  function clear() {
    field.value = "";
    if (dialog.open) dialog.close();
  }
  field.value = "";
  get("code-section").hidden = get("status-link").hidden = get("status").hidden = false;
  get("preview").hidden = live;
  field.addEventListener("input", () => {
    field.removeAttribute("aria-invalid");
    if (!busy && !accepted) status("");
  });
  review.addEventListener("click", () => {
    if (busy || accepted || dialog.open) return;
    if (!valid()) {
      status("invalid");
      field.setAttribute("aria-invalid","true");
      field.focus();
      return;
    }
    status("");
    dialog.showModal();
    get("cancel").focus();
  });
  get("cancel").addEventListener("click", clear);
  dialog.addEventListener("cancel", clear);
  // 조회 번호는 삭제 권한과 별개의 값이다. 주소·브라우저 저장소·메일·인쇄에는 넣지 않는다.
  let generation = 0;
  function forget() {
    clear();
    receipt.value = "";
    get("receipt-number").textContent = "";
    get("issued").hidden = true;
    result.textContent = "";
  }
  addEventListener("pagehide", () => { generation++; forget(); });
  addEventListener("pageshow", () => { forget(); prepare(); });
  async function call(name,body) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("https://us-central1-candle-pygmalion.cloudfunctions.net/" + name, {
        method:"POST", headers:{"Content-Type":"application/json"}, credentials:"omit",
        cache:"no-store", redirect:"error", referrerPolicy:"no-referrer", signal:controller.signal, body
      });
      const json = await response.json();
      return response.ok && !json.error ? json.result : {error:json.error?.message};
    } finally {
      clearTimeout(timeout);
    }
  }
  lookup.addEventListener("click", async () => {
    if (lookup.disabled) return;
    if (!validNumber(receipt.value)) {
      result.textContent = result.dataset.invalid;
      receipt.focus();
      return;
    }
    const body = live ? JSON.stringify({data:{receipt:receipt.value}}) : null;
    receipt.value = "";
    if (!live) { result.textContent = get("preview").textContent; return; }
    lookup.disabled = receipt.disabled = true;
    result.textContent = result.dataset.loading;
    const active = generation;
    try {
      const state = await call("AccountDeletionStatus",body);
      if (active !== generation) return;
      const key = ["PENDING","DELETED","UNKNOWN"].includes(state?.status) ? state.status.toLowerCase() : "error";
      result.textContent = result.dataset[key];
    } catch {
      if (active === generation) result.textContent = result.dataset.error;
    } finally {
      lookup.disabled = receipt.disabled = false;
    }
  });
  get("send").addEventListener("click", async () => {
    if (busy || accepted || !dialog.open || !valid()) return;
    const body = live ? JSON.stringify({data:{code:field.value,confirm:"DELETE"}}) : null;
    clear();
    if (!live) { status("notsent"); return; }
    busy = field.disabled = review.disabled = true;
    status("pending");
    const active = generation;
    try {
      const request = await call("AccountDelete",body);
      if (request?.status === "ACCEPTED") {
        accepted = true;
        get("code-section").hidden = true;
        status("accepted");
        if (active === generation && validNumber(request.receipt)) {
          get("receipt-number").textContent = request.receipt;
          get("issued").hidden = false;
        }
      } else {
        switch (request?.error) {
          case "INVALID_CODE": case "REAUTH_REQUIRED": case "SESSION_SUPERSEDED": status("invalid"); break;
          case "SUPPORT_REQUIRED": status("manual"); break;
          case "TOO_MANY_REQUESTS": status("later"); break;
          default: status("uncertain");
        }
      }
    } catch {
      // 네트워크 오류가 나도 이미 접수됐을 수 있다. 자동 재시도하지 않는다.
      status("uncertain");
    } finally {
      busy = false;
      field.disabled = review.disabled = accepted;
      output.focus();
    }
  });
})();
