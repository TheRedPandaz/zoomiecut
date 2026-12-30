// === Central Contact Configuration ===
const STUDIO_CONFIG = {
  contactEmail: "theredpandaz888@gmail.com",
  calBookingUrl: "https://cal.com/" // Replace with your live Cal.com 15-min booking URL
};

const I18N = {
  en: {
    pageTitle: "ZoomieCut — 48-Hour Video Ad Creatives for Smart Pet Gear",
    toggleLabel: "中文",
    skip: "Skip to content",
    brandTag: "PET TECH AD LAB",
    navReels: "Spec Reels",
    navProcess: "How It Works",
    navPricing: "Pricing",
    navBook: "Book a Sprint",
    heroBadge: "Built for Smart Pet Hardware Brands · 48h Turnaround",
    heroTitle: "Scroll-stopping video ads for smart pet gear. Shipped in 48 hours.",
    heroLead:
      "Send your Shopify or Amazon product URL. We research active category hooks and deliver <strong>3 ready-to-test 9:16 video variants + 3 static ads</strong>—without a $2,000 shoot or two-week wait.",
    heroCtaPrimary: "Start a $149 Pilot Sprint",
    heroCtaSecondary: "Inspect 3 Spec Concepts",
    metric1Label: "Turnaround",
    metric1Value: "48 Hours",
    metric2Label: "Client Input",
    metric2Value: "1 Product Link",
    metric3Label: "Risk Reversal",
    metric3Value: "Approve Watermarked First",
    modeZoomie: "ZoomieCut",
    modeLegacy: "Typical Ad",
    zoneHook: "0–3s HOOK",
    zoneProof: "3–11s HARDWARE PROOF",
    zoneOffer: "11–16s OFFER",
    reelsEyebrow: "SPEC REELS · 3 CORE HARDWARE CATEGORIES",
    reelsTitle: "Built around real pet-owner friction, not generic B-roll.",
    reelsNote:
      "Every sprint tests <strong>3 distinct opening hooks</strong> on the exact same product so your media buyer finds winners faster.",
    card1Title: "Self-Cleaning Smart Litter Box",
    card1Sku: "ODOR · SAFETY · NOISE",
    c1Tab0: "Hook A · Odor",
    c1Tab1: "Hook B · Pinch-Safe",
    c1Tab2: "Hook C · 2AM Quiet",
    c1Proof1:
      "<strong>Hardware fidelity:</strong> Keeps your exact drum geometry, display icons, and matte finish intact.",
    c1Proof2:
      "<strong>Text safety:</strong> All English captions &amp; callouts rendered cleanly in post—zero AI gibberish.",
    card2Title: "Cordless Stainless Water Fountain",
    card2Sku: "WIRE-FREE · 304 STEEL · 60D BATTERY",
    c2Tab0: "Hook A · No Wires",
    c2Tab1: "Hook B · Cat Acne",
    c2Tab2: "Hook C · 10s Rinse",
    c2Proof1:
      "<strong>Sensory macro:</strong> Crisp water refraction, metallic rim speculars, and natural pet drinking motion.",
    c2Proof2:
      "<strong>Meta &amp; TikTok ready:</strong> Timed for 12–16s completion rate with UI-safe caption margins.",
    card3Title: "AI Camera Feeder & GPS Collar",
    card3Sku: "2K LIVE CAM · ANTI-JAM · LIVE GPS",
    c3Tab0: "Hook A · 7PM Check-In",
    c3Tab1: "Hook B · GPS Escape",
    c3Tab2: "Hook C · Multi-Pet ID",
    c3Proof1:
      "<strong>App UI storytelling:</strong> Clean overlay animations showing alerts, portion schedules, or live map pins.",
    c3Proof2:
      "<strong>Zero compliance traps:</strong> No fake vet endorsements or misleading battery/range claims.",
    processEyebrow: "WORKFLOW · NO MEETINGS REQUIRED",
    processTitle: "From your product link to testable ads in 3 steps.",
    step1Title: "Send your product URL",
    step1Desc:
      "Share your Shopify or Amazon link plus 3–5 clean product photos. No ad-account access, no shipping samples, no 10-page brief.",
    step2Title: "Category hook audit & cut",
    step2Desc:
      "We analyze active pet-tech winning angles, script 3 distinct 0–3s hooks, lock your hardware appearance, and cut 9:16 variants with crisp captions.",
    step3Title: "Review watermarked, then launch",
    step3Desc:
      "Within 48 hours you review watermarked drafts and request 1 round of polish. Pay only when you approve—then download clean 1080p MP4s.",
    pricingEyebrow: "TRANSPARENT PRICING",
    pricingTitle: "Cheaper than one studio day. Built for weekly creative testing.",
    p1Badge: "MOST POPULAR FOR FIRST TEST",
    p1Title: "Ad Hook Sprint",
    p1Sub: "Validate creative lift on 1 hero SKU before committing monthly.",
    p1Term: "pilot rate · first 3 brands",
    p1F1: "3 ready-to-run 9:16 video ads (12–20s, 3 different opening hooks)",
    p1F2: "3 matching high-contrast static ad creatives (Meta / TikTok)",
    p1F3: "1-page category hook breakdown & angle notes",
    p1F4: "48–72 hour delivery + 1 revision round",
    p1F5: "<strong>Zero-risk gate:</strong> preview watermarked drafts before paying",
    p1Cta: "Request a Pilot Sprint",
    p2Badge: "FOR ACTIVE MEDIA BUYERS",
    p2Title: "Monthly Creative Partner",
    p2Sub: "Beat ad fatigue with fresh weekly hooks across your smart pet catalog.",
    p2Term: "/ month · pause or cancel anytime",
    p2F1: "12 hook-tested 9:16 video variants per month (3 shipped every week)",
    p2F2: "8 static comparison & feature callout ads per month",
    p2F3: "Weekly competitor ad-angle tracker for your pet-tech niche",
    p2F4: "Direct async Slack / WhatsApp / Email turnaround",
    p2F5: "Full commercial usage rights upon payment",
    p2Cta: "Apply for Monthly Slot",
    bookEyebrow: "FREE 8-SECOND SPEC PREVIEW",
    bookTitle: "Want to see your own hardware in action first?",
    bookDesc:
      "Send us one product link. We will reply within 24 hours with a custom 8-second opening hook concept for your exact device—no strings attached.",
    bookEmailBtn: "Email Your Product Link",
    copyPrefix: "Copy Email:",
    copiedPrefix: "Copied:",
    bookCalBtn: "Book a 15-Min Creative Call",
    bookFootnote:
      "Invoice via Payoneer / Contra · Commercial rights included · No long-term lock-in",
    footerCopy: "© 2026 ZoomieCut Studio. Creative production for smart pet hardware brands.",
    legalTerms: "Terms of Service",
    legalPrivacy: "Privacy Policy",
    legalRefund: "Refund Policy",
    planLabels: {
      pilot: "Ad Hook Sprint ($149 Pilot)",
      monthly: "Monthly Creative Partner ($999/mo)"
    },
    selectedPrefix: "Selected package: ",
    heroModes: {
      zoomie: {
        timecode: "00:00:00 — 00:03:00 HOOK",
        sku: "SMART LITTER BOX · CONCEPT A",
        tag: "THUMBSTOP HOOK",
        playhead: "16%",
        caption: "“Still scooping wet clay at 2:14 AM while your cat watches?”",
        visual:
          "Macro shot: harsh bathroom light, exasperated scoop → smash-cut to silent 35dB whisper-clean drum rotation with odor-seal indicator LED.",
        statRight: "SAFE-ZONE CHECKED"
      },
      legacy: {
        timecode: "00:00:00 — 00:03:00 SKIPPED",
        sku: "TYPICAL CATALOG AD",
        tag: "HIGH SCROLL-PAST",
        playhead: "72%",
        caption: "“Introducing our new Smart Litter Box 2.0 with Wi-Fi…”",
        visual:
          "Slow 3-second logo fade-in over a static white-background spin. Viewers scroll past before learning why it beats a $25 plastic tray.",
        statRight: "LOW 3S RETENTION"
      }
    },
    productHooks: {
      litter: [
        {
          label: "HOOK A · PAIN CONTRAST",
          quote: "“Your guest smelled the litter box before they saw your cat.”",
          shot: "0–3s: Guest pauses at doorway → hard cut to sealed waste drawer + whisper-quiet drum rotation."
        },
        {
          label: "HOOK B · SAFETY PROOF",
          quote: "“Never buy an auto litter box until you test this sensor.”",
          shot: "0–3s: Soft paw approaches mid-cycle → instant radar brake freeze + green safety ring callout."
        },
        {
          label: "HOOK C · 2AM QUIET",
          quote: "“35dB cycle test right next to a sleeping apartment bedroom.”",
          shot: "0–3s: Decibel meter overlay in dim bedroom → smooth drum spin softer than an AC hum."
        }
      ],
      fountain: [
        {
          label: "HOOK A · HAZARD CALLOUT",
          quote: "“Why plug a live power cord next to your cat’s drinking water?”",
          shot: "0–3s: Cat chewing wall power cord → whip-pan to 100% cordless 304 stainless bowl pouring fresh water."
        },
        {
          label: "HOOK B · CAT ACNE FIX",
          quote: "“Plastic bowls trap biofilm. That’s why your cat hates stale water.”",
          shot: "0–3s: Macro comparison of scratched plastic vs mirror-grade 304 stainless flowing stream."
        },
        {
          label: "HOOK C · 10-SECOND RINSE",
          quote: "“Zero pump wires to scrub—lift the tray, rinse in 10 seconds.”",
          shot: "0–3s: One-hand magnetic lift off dry battery base directly under kitchen tap."
        }
      ],
      feeder: [
        {
          label: "HOOK A · SEPARATION ANXIETY",
          quote: "“Stuck at work at 7 PM? Watch dinner live in 2K.”",
          shot: "0–3s: Evening desk phone alert → live 2K kibble drop with 2-way voice chime and cat rushing to bowl."
        },
        {
          label: "HOOK B · GPS ESCAPE ALERT",
          quote: "“The backyard gate was left open—found him 400ft away in 12 seconds.”",
          shot: "0–3s: Red geofence breach push notification → crisp live map trail zoom to park bench reunion."
        },
        {
          label: "HOOK C · MULTI-PET CONTROL",
          quote: "“Stop the chunky cat from stealing your senior cat’s diet meal.”",
          shot: "0–3s: RFID collar unlock animation + exact gram portion dispense into sealed stainless bowl."
        }
      ]
    }
  },
  zh: {
    pageTitle: "ZoomieCut — 专注智能宠物硬件出海的 48 小时广告快剪实验室",
    toggleLabel: "EN",
    skip: "跳至正文",
    brandTag: "宠物智能硬件广告实验室",
    navReels: "样板成片",
    navProcess: "合作流程",
    navPricing: "透明报价",
    navBook: "预约试单",
    heroBadge: "专为出海智能宠物硬件打造 · 48 小时极速交付",
    heroTitle: "让欧美铲屎官停下手指的智能宠物广告，48 小时极速出片。",
    heroLead:
      "只需发来你的 Shopify 或 Amazon 商品链接。我们拆解欧美在投爆款钩子，为你交付 <strong>3 条可直接投流的 9:16 竖屏短视频 + 3 张高转化静帧图</strong>——免去 $2,000 海外实拍和两周等待。",
    heroCtaPrimary: "$149 开启首单试跑",
    heroCtaSecondary: "查看 3 套硬件样片",
    metric1Label: "交付周期",
    metric1Value: "48 小时出片",
    metric2Label: "客户配合",
    metric2Value: "仅需 1 条商品链接",
    metric3Label: "零风险保障",
    metric3Value: "先看水印样片再付款",
    modeZoomie: "ZoomieCut 钩子版",
    modeLegacy: "普通平庸广告",
    zoneHook: "0–3秒 黄金钩子",
    zoneProof: "3–11秒 硬件实证",
    zoneOffer: "11–16秒 强转化收尾",
    reelsEyebrow: "样板成片 · 3 大宠物智能核心品类",
    reelsTitle: "直击欧美养宠真实痛点，而不是堆砌无聊空镜。",
    reelsNote:
      "每次试跑围绕同一款产品测试 <strong>3 组截然不同的前 3 秒钩子</strong>，帮投放手更快测出跑量素材。",
    card1Title: "智能自动猫砂盆",
    card1Sku: "锁臭 · 防夹 · 35dB 静音",
    c1Tab0: "钩子 A · 除臭痛点",
    c1Tab1: "钩子 B · 雷达防夹",
    c1Tab2: "钩子 C · 深夜静音",
    c1Proof1:
      "<strong>硬件高保真：</strong>严格锁定产品轮廓比例、材质质感与功能逻辑，杜绝 AI 穿帮变形。",
    c1Proof2:
      "<strong>英文后期精排：</strong>全部英文字幕与卖点角标由后期精排渲染，0 乱码、严守 Reels/TikTok 安全区。",
    card2Title: "无线 304 不锈钢宠物饮水机",
    card2Sku: "真无线 · 304 不锈钢 · 60 天续航",
    c2Tab0: "钩子 A · 告别咬电线",
    c2Tab1: "钩子 B · 拒绝黑下巴",
    c2Tab2: "钩子 C · 10 秒快洗",
    c2Proof1:
      "<strong>治愈微距质感：</strong>清澈活水折射、不锈钢高光与猫咪自然舔水动作，强效提升完播率。",
    c2Proof2:
      "<strong>适配 Meta &amp; TikTok：</strong>12–16 秒黄金完播节奏，原生环境音与响度对齐。",
    card3Title: "2K AI 摄像头喂食器 & GPS 项圈",
    card3Sku: "2K 实时看宠 · 防卡粮 · 实时定位",
    c3Tab0: "钩子 A · 晚 7 点加班看宠",
    c3Tab1: "钩子 B · 防走丢定位",
    c3Tab2: "钩子 C · 多宠精准喂食",
    c3Proof1:
      "<strong>App 交互叙事：</strong>叠加拟真 iOS 通知卡、2K 直播角标与投喂记录，一秒看懂智能卖点。",
    c3Proof2:
      "<strong>严守海外投放合规：</strong>不造假兽医背书，不虚标续航或医疗功效，降低拒审封户风险。",
    processEyebrow: "极简协作 · 全程异步免开会",
    processTitle: "从 1 条商品链接到可投流测试素材，只需 3 步。",
    step1Title: "发送商品链接与产品图",
    step1Desc:
      "提供 Shopify / Amazon 链接及 3–5 张产品白底或实拍图。无需寄样、无需广告后台权限、无需写长篇需求文档。",
    step2Title: "拆解类目爆款钩子并快剪",
    step2Desc:
      "结合欧美在投竞品广告拆解痛点，策划 3 组不同 0–3 秒钩子，锁定硬件外观并精剪 9:16 竖屏成片与精排英文字幕。",
    step3Title: "审阅水印初稿，满意后交付",
    step3Desc:
      "48 小时内交付带水印预览版，包含 1 轮文案/节奏精修。确认满意后再付款，立即解锁无水印 1080p 商用成片。",
    pricingEyebrow: "透明报价 · 无隐形收费",
    pricingTitle: "不到海外棚拍半天的费用，专为高频投流测品设计。",
    p1Badge: "首次测品最推荐",
    p1Title: "单品钩子冲刺包（Ad Hook Sprint）",
    p1Sub: "先拿 1 款主力 SKU 低成本验证素材点击率，满意再谈月包。",
    p1Term: "种子尝鲜价 · 仅限前 3 家品牌",
    p1F1: "3 条可投流 9:16 英文短视频（12–20 秒，3 组不同前 3 秒钩子）",
    p1F2: "3 张高对比度 Meta / TikTok 静态测试图",
    p1F3: "1 页欧美同品类广告钩子拆解与投放建议",
    p1F4: "48–72 小时交付 + 含 1 轮细节修改",
    p1F5: "<strong>零风险闸门：</strong>先看带水印成片预览，满意再付款",
    p1Cta: "预约 $149 首单试跑",
    p2Badge: "适合高频投流品牌",
    p2Title: "月度素材合伙人（Monthly Partner）",
    p2Sub: "每周持续输出新鲜钩子变体，彻底解决海外投流素材衰减。",
    p2Term: "/ 月 · 随时暂停或取消，无长约",
    p2F1: "每月 12 条 9:16 测试短视频（每周固定交付 3 条新钩子）",
    p2F2: "每月 8 张静态对比图与卖点拆解图",
    p2F3: "每周 1 份欧美竞品新上广告钩子追踪简报",
    p2F4: "Slack / 微信 / WhatsApp / 邮件高效异步交付",
    p2F5: "付款后即享完整商业广告投放版权",
    p2Cta: "申请月度合作名额",
    bookEyebrow: "免费 8 秒定制样片钩子",
    bookTitle: "想先看看你家产品做出来的效果？",
    bookDesc:
      "发我 1 条你的商品链接，24 小时内免费回你一条针对你这款硬件定制的 8 秒前贴片 Hook 样片概念——零捆绑，觉得能打再合作。",
    bookEmailBtn: "发邮件提交商品链接",
    copyPrefix: "复制邮箱：",
    copiedPrefix: "已复制：",
    bookCalBtn: "预约 15 分钟线上沟通",
    bookFootnote: "支持 Payoneer 英文账单 / Contra / 人民币结算 · 含商用版权 · 无长期捆绑",
    footerCopy: "© 2026 ZoomieCut Studio. 专为智能宠物硬件出海打造效果广告素材。",
    legalTerms: "服务条款",
    legalPrivacy: "隐私政策",
    legalRefund: "退款政策",
    planLabels: {
      pilot: "单品钩子冲刺包 ($149 尝鲜价)",
      monthly: "月度素材合伙人 ($999/月)"
    },
    selectedPrefix: "当前所选方案：",
    heroModes: {
      zoomie: {
        timecode: "00:00:00 — 00:03:00 黄金钩子",
        sku: "智能猫砂盆 · 钩子方案 A",
        tag: "强停屏钩子",
        playhead: "16%",
        caption: "“凌晨 2:14 还在顶着臭味铲湿猫砂，猫就在旁边盯着你？”",
        visual:
          "真实暗光进门皱眉 UGC 痛点 → 硬切明亮北欧客厅，35dB 超静音大球舱自动旋转锁臭特写。",
        statRight: "已通过安全区校验"
      },
      legacy: {
        timecode: "00:00:00 — 00:03:00 直接划走",
        sku: "传统产品展示片",
        tag: "前 3 秒高流失",
        playhead: "72%",
        caption: "“隆重推出我们的全新 Wi-Fi 智能猫砂盆 2.0……”",
        visual:
          "3 秒缓慢 Logo 淡入 + 白底产品慢速旋转。用户还没看懂它比 $25 普通猫砂盆强在哪，手指早就划走了。",
        statRight: "3 秒完播率极低"
      }
    },
    productHooks: {
      litter: [
        {
          label: "钩子 A · 社交尴尬痛点",
          quote: "“客人还没看到你家猫，进门先闻到了猫砂盆味。”",
          shot: "0–3s：进门皱眉停顿 → 硬切大球舱密封锁臭与 35dB 静音自洁旋转。"
        },
        {
          label: "钩子 B · 雷达防夹信任",
          quote: "“没测过这套雷达防夹，千万别盲买自动猫砂盆。”",
          shot: "0–3s：猫爪靠近旋转舱口 → 瞬间雷达急停 + 绿色安全环提示。"
        },
        {
          label: "钩子 C · 深夜静音实测",
          quote: "“放在公寓卧室门口，35dB 深夜自洁到底有多安静？”",
          shot: "0–3s：深夜卧室分贝对比 → 比空调送风更轻柔的滚筒转动。"
        }
      ],
      fountain: [
        {
          label: "钩子 A · 漏电咬线危机",
          quote: "“为什么要把通电的电线插在猫咪喝水碗旁边？”",
          shot: "0–3s：猫咪实拍啃咬插墙黑电源线 → 凌厉切换真无线 304 不锈钢活水涌泉。"
        },
        {
          label: "钩子 B · 告别塑料黑下巴",
          quote: "“塑料水碗藏满生物膜，这就是猫不爱喝水的原因。”",
          shot: "0–3s：划痕塑料碗对比镜面级 304 不锈钢流动活水微距特写。"
        },
        {
          label: "钩子 C · 10 秒拆洗极简",
          quote: "“没有水泵电线缠绕——单手提起水盆 10 秒冲净。”",
          shot: "0–3s：水电分离磁吸底座直接拿起，水龙头下一冲即净。"
        }
      ],
      feeder: [
        {
          label: "钩子 A · 加班 7 点远程看宠",
          quote: "“晚上 7 点还在加班？手机 2K 直播看主子准点干饭。”",
          shot: "0–3s：深夜写字楼点击手机推送 → 切 2K 实时出粮与暹罗猫冲碗干饭。"
        },
        {
          label: "钩子 B · GPS 越狱秒级定位",
          quote: "“院子门忘关狗狗跑丢——12 秒精准锁定 400 英尺外。”",
          shot: "0–3s：红色电子围栏越界告警 → 地图实时轨迹追踪找回。"
        },
        {
          label: "钩子 C · 多宠精准防抢粮",
          quote: "“别再让胖橘偷吃老年猫的处方减肥粮了。”",
          shot: "0–3s：RFID 项圈精准识别开盖 + 按克重定量出粮。"
        }
      ]
    }
  }
};

let currentLang = "en";
let currentHeroMode = "zoomie";
let currentPlanKey = "pilot";
const activeHookIndex = { litter: 0, fountain: 0, feeder: 0 };

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  if (urlLang === "zh" || urlLang === "en") return urlLang;
  try {
    const saved = localStorage.getItem("zoomiecut_lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // ignore storage errors
  }
  return "en";
}

function renderHeroMonitor() {
  const dict = I18N[currentLang];
  const data = dict.heroModes[currentHeroMode];
  if (!data) return;

  const screen = document.getElementById("hero-screen");
  const playhead = document.getElementById("hero-playhead");
  const timecode = document.getElementById("hero-timecode");
  const sku = document.getElementById("hero-sku");
  const tag = document.getElementById("hero-tag");
  const caption = document.getElementById("hero-hook-line");
  const visual = document.getElementById("hero-visual-note");
  const statRight = document.getElementById("hero-stat-right");

  screen.classList.toggle("is-legacy", currentHeroMode === "legacy");
  playhead.style.left = data.playhead;
  timecode.textContent = data.timecode;
  sku.textContent = data.sku;
  tag.textContent = data.tag;
  caption.textContent = data.caption;
  visual.textContent = data.visual;
  statRight.textContent = data.statRight;
}

function renderProductCardHooks() {
  const dict = I18N[currentLang];
  document.querySelectorAll(".reel-card[data-product]").forEach((card) => {
    const key = card.getAttribute("data-product");
    const hooks = dict.productHooks[key];
    if (!hooks) return;

    const idx = activeHookIndex[key] || 0;
    const item = hooks[idx];
    const labelEl = card.querySelector('[data-role="hook-label"]');
    const quoteEl = card.querySelector('[data-role="hook-quote"]');
    const shotEl = card.querySelector('[data-role="hook-shot"]');

    if (labelEl) labelEl.textContent = item.label;
    if (quoteEl) quoteEl.textContent = item.quote;
    if (shotEl) shotEl.textContent = item.shot;
  });
}

function updatePlanAndMailto() {
  const dict = I18N[currentLang];
  const planName = dict.planLabels[currentPlanKey] || dict.planLabels.pilot;
  const planNote = document.getElementById("selected-plan-note");
  const emailBtn = document.getElementById("book-email-btn");

  if (planNote) {
    planNote.textContent = `${dict.selectedPrefix}${planName}`;
  }

  if (emailBtn) {
    const subject =
      currentLang === "zh"
        ? encodeURIComponent(`ZoomieCut 咨询 — ${planName}`)
        : encodeURIComponent(`ZoomieCut Inquiry — ${planName}`);
    const body =
      currentLang === "zh"
        ? encodeURIComponent(
            `你好 ZoomieCut，\n\n意向方案：${planName}\n商品链接：\n目标投放平台（Meta / TikTok）：\n补充说明：\n`
          )
        : encodeURIComponent(
            `Hi ZoomieCut,\n\nPackage: ${planName}\nProduct URL: \nTarget platform (Meta / TikTok): \nNotes: \n`
          );
    emailBtn.href = `mailto:${STUDIO_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  }
}

function applyLanguage(lang) {
  currentLang = lang === "zh" ? "zh" : "en";
  const dict = I18N[currentLang];

  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.title = dict.pageTitle;

  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) toggleBtn.textContent = dict.toggleLabel;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  renderHeroMonitor();
  renderProductCardHooks();
  updatePlanAndMailto();

  try {
    localStorage.setItem("zoomiecut_lang", currentLang);
  } catch {
    // ignore storage errors
  }
}

function initHeroMonitor() {
  const buttons = document.querySelectorAll("[data-hero-mode]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-hero-mode");
      if (!mode) return;
      currentHeroMode = mode;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      renderHeroMonitor();
    });
  });
}

function initReelCards() {
  document.querySelectorAll(".reel-card[data-product]").forEach((card) => {
    const key = card.getAttribute("data-product");
    const tabs = card.querySelectorAll(".hook-tab");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const idx = Number(tab.getAttribute("data-hook-index"));
        activeHookIndex[key] = idx;
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        renderProductCardHooks();
      });
    });

    // Auto-mount local MP4 if placed in assets/videos/*.mp4
    const viewport = card.querySelector(".reel-viewport[data-video-src]");
    const videoEl = viewport ? viewport.querySelector(".reel-video") : null;
    const fallbackEl = viewport ? viewport.querySelector(".reel-fallback") : null;
    const videoSrc = viewport ? viewport.getAttribute("data-video-src") : null;

    if (videoEl && fallbackEl && videoSrc) {
      fetch(videoSrc, { method: "HEAD" })
        .then((res) => {
          if (res.ok) {
            videoEl.src = videoSrc;
            videoEl.hidden = false;
            fallbackEl.hidden = true;
          }
        })
        .catch(() => {
          // Keep interactive storyboard fallback when MP4 is not uploaded yet
        });
    }
  });
}

function initContactAndPricing() {
  const emailDisplay = document.getElementById("display-email");
  const copyBtn = document.getElementById("copy-email-btn");
  const calBtn = document.getElementById("book-cal-btn");

  if (emailDisplay) emailDisplay.textContent = STUDIO_CONFIG.contactEmail;

  if (calBtn) {
    if (STUDIO_CONFIG.calBookingUrl && STUDIO_CONFIG.calBookingUrl !== "https://cal.com/") {
      calBtn.href = STUDIO_CONFIG.calBookingUrl;
    } else {
      calBtn.hidden = true;
    }
  }

  document.querySelectorAll("[data-select-plan]").forEach((el) => {
    el.addEventListener("click", () => {
      const planKey = el.getAttribute("data-select-plan");
      if (planKey) {
        currentPlanKey = planKey;
        updatePlanAndMailto();
      }
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const dict = I18N[currentLang];
      try {
        await navigator.clipboard.writeText(STUDIO_CONFIG.contactEmail);
        copyBtn.innerHTML = `${dict.copiedPrefix} <span class="mono">${STUDIO_CONFIG.contactEmail}</span>`;
        setTimeout(() => {
          const latest = I18N[currentLang];
          copyBtn.innerHTML = `<span data-i18n="copyPrefix">${latest.copyPrefix}</span> <span class="mono" id="display-email">${STUDIO_CONFIG.contactEmail}</span>`;
        }, 2000);
      } catch {
        window.location.href = `mailto:${STUDIO_CONFIG.contactEmail}`;
      }
    });
  }

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "zh" : "en");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initHeroMonitor();
  initReelCards();
  initContactAndPricing();
  applyLanguage(detectInitialLang());
});
