// MEGAHUNT 第三方烧录器生态与仿真调试指南配置
// 以后新增下载器/烧录器厂商，只需复制 vendors 数组中的任意一项并修改字段即可

window.MEGAHUNT_TOOLS = {
  vendors: [
    {
      id: "xwopen",
      name: { zh: "轩微 XWOpen", en: "XWOpen" },
      type: { zh: "脱机 / 在线", en: "Offline / Online" },
      desc: {
        zh: "支持脱机批量烧录与上位机管理，提供配套烧录软件及使用文档。",
        en: "Standalone and host-controlled programmers with dedicated utility software and manuals.",
      },
      links: [
        { label: { zh: "访问官网 ↗", en: "Official Website ↗" }, url: "http://www.xwopen.com/WpfStandaloneProgrammer.html" },
      ],
    },
    {
      id: "alientek",
      name: { zh: "正点原子 ALIENTEK", en: "ALIENTEK" },
      type: { zh: "脱机 / 在线", en: "Offline / Online" },
      desc: {
        zh: "多款便携与脱机烧录器已全面适配，覆盖研发调试与产线小批量烧录。",
        en: "Portable and standalone programmers adapted for R&D debugging and small-batch flashing.",
      },
      links: [
        { label: { zh: "访问官网 ↗", en: "Official Website ↗" }, url: "https://www.alientek.com/" },
      ],
    },
    {
      id: "jindiao",
      name: { zh: "金雕脱机烧录器", en: "Jindiao Programmer" },
      type: { zh: "脱机烧录", en: "Offline" },
      desc: {
        zh: "国产 32 位 MCU 专用脱机烧录器，操作简便，适合现场升级与产线烧录。",
        en: "Dedicated offline programmer for 32-bit MCUs, ideal for field updates and production.",
      },
      links: [
        { label: { zh: "产品主页 ↗", en: "Product Page ↗" }, url: "https://e.tb.cn/h.8MVAgyzbWghqJfI?tk=UGX1TfYZ1AZ" },
      ],
    },
    {
      id: "acroview",
      name: { zh: "昂科 Acroview", en: "Acroview" },
      type: { zh: "工业 / 量产", en: "Mass Production" },
      desc: {
        zh: "工业级万用烧录器与自动化设备，适用于大规模工厂产线稳定量产。",
        en: "Industrial-grade universal & automated gang programmers for high-volume production.",
      },
      links: [
        { label: { zh: "访问官网 ↗", en: "Official Website ↗" }, url: "https://www.acroview.com/" },
      ],
    },
    {
      id: "embedfire",
      name: { zh: "野火 EmbedFire", en: "EmbedFire" },
      type: { zh: "脱机烧录", en: "Offline" },
      desc: {
        zh: "高速脱机下载器，提供完善的中文在线文档与操作指南。",
        en: "High-speed standalone programmer with comprehensive online documentation.",
      },
      links: [
        { label: { zh: "访问官网 ↗", en: "Official Website ↗" }, url: "https://doc.embedfire.com/module/fireflasher/zh/latest/index.html" },
      ],
    },
    {
      id: "powerwriter",
      name: { zh: "创芯工坊 PowerWriter", en: "PowerWriter" },
      type: { zh: "脱机 / 加密", en: "Offline / Secure" },
      desc: {
        zh: "支持高速脱机烧录、加密授权管理与一拖多扩展，兼顾研发与产线部署。",
        en: "High-speed offline & encrypted programming with multi-channel expansion for factories.",
      },
      links: [
        { label: { zh: "产品主页 ↗", en: "Product Page ↗" }, url: "https://item.taobao.com/item.htm?id=618820111522" },
      ],
    },
    {
      id: "amomcu",
      name: { zh: "阿莫智能", en: "Amo Smart" },
      type: { zh: "多路脱机烧录", en: "Multi-Channel Offline" },
      desc: {
        zh: "专注多路并行脱机烧录器，支持一拖多高速量产烧录与上位机管理。",
        en: "Multi-channel parallel offline programmers designed for high-speed mass production.",
      },
      links: [
        { label: { zh: "访问官网 ↗", en: "Official Website ↗" }, url: "http://www.amomcu.cn/" },
      ],
    },
    {
      id: "armfly",
      name: { zh: "安富莱 Armfly", en: "Armfly" },
      type: { zh: "多功能 / 脱机", en: "All-in-One / Offline" },
      desc: {
        zh: "集高速在线仿真、一拖多脱机烧录与多协议调试于一体的多功能开发工具。",
        en: "All-in-one embedded tool combining high-speed debugging, gang flashing & protocol analyzers.",
      },
      links: [
        { label: { zh: "访问官网 ↗", en: "Official Website ↗" }, url: "http://www.anfulai.cn/" },
      ],
    },
  ],
  debugGuides: [
    {
      id: "jlink",
      title: { zh: "J-Link 仿真与烧录速查", en: "J-Link Debug & Flash Quick Start" },
      badge: { zh: "SWD / JTAG", en: "SWD / JTAG" },
      packageNote: {
        title: {
          zh: "Megahunt J-Link Devices v1.1.1（器件支持包 .exe）功能与用法",
          en: "Megahunt J-Link Devices v1.1.1 (.exe) — Purpose & Usage",
        },
        purpose: {
          zh: "向 SEGGER J-Link 驱动写入 MEGAHUNT 全系芯片器件定义（JLinkDevices.xml）与 Flash 编程算法，使 J-Flash、J-Link Commander、Ozone 及 VS Code / GCC (J-Link GDB Server) 可直接识别并烧录兆讯 MCU。",
          en: "Installs MEGAHUNT MCU device definitions (JLinkDevices.xml) and Flash algorithms into SEGGER J-Link so J-Flash, J-Link Commander, Ozone, and J-Link GDB Server (VS Code / GCC) natively recognize MEGAHUNT MCUs.",
        },
        usage: {
          zh: [
            "先安装官方 SEGGER J-Link 驱动，并关闭正在运行的 J-Flash / J-Link 工具；",
            "下载并解压下方压缩包，双击运行 Megahunt J-Link Devices-1.1.1.exe 按向导完成安装；",
            "重启 J-Flash 或调试 IDE，在 Target Device 列表中直接搜索选择对应兆讯芯片型号。",
          ],
          en: [
            "Install official SEGGER J-Link drivers and close any running J-Flash / J-Link tools.",
            "Unzip the downloaded archive and run Megahunt J-Link Devices-1.1.1.exe to complete installation.",
            "Reopen J-Flash or your IDE and search for your MEGAHUNT part under Target Device.",
          ],
        },
      },
      steps: {
        zh: [
          "安装 SEGGER J-Link 驱动后，运行 Megahunt J-Link Devices v1.1.1 支持包（使用 Keil MDK 时同时安装对应系列的 DFP Pack）。",
          "使用 SWD 4 线连接目标板：VTref (3.3V) · SWDIO · SWCLK · GND（建议同时连接 NRST）。",
          "在 Keil MDK 中：Options → Debug 选择 J-Link / J-TRACE Cortex → Settings 中 Port 选 SW，确认识别出 SW Device（或直接在 J-Flash 中选择对应兆讯型号）。",
          "在 Flash Download 中勾选 Reset and Run，确认已加载对应芯片的 .FLM 编程算法即可下载仿真。",
        ],
        en: [
          "Install SEGGER J-Link drivers and run Megahunt J-Link Devices v1.1.1 (also install the series DFP Pack if using Keil MDK).",
          "Connect via 4-wire SWD: VTref (3.3V), SWDIO, SWCLK, GND (connecting NRST is recommended).",
          "In Keil MDK: Options → Debug → select J-Link / J-TRACE Cortex → Settings → set Port to SW and verify SW Device (or select the part directly in J-Flash).",
          "Under Flash Download, check Reset and Run and verify the matching .FLM Flash algorithm is loaded.",
        ],
      },
      tips: {
        zh: "常见排查：识别不到芯片时，先确认供电和 SW 连接是否正常；若代码误复用了 SWD 引脚，可拉高 BOOT0 后全片擦除。",
        en: "Tip: If no SW Device is detected, check power supply and SWD wiring first; if SWD pins were remapped in firmware, pull BOOT0 high and perform a full chip erase.",
      },
      links: [
        {
          label: { zh: "⬇ 下载 J-Link 器件支持包 v1.1.1 (.zip)", en: "⬇ Download J-Link Devices v1.1.1 (.zip)" },
          url: "./downloads/Megahunt-J-Link-Devices-1.1.1.zip",
          primary: true,
          download: true,
        },
        { label: { zh: "SEGGER 驱动下载 ↗", en: "SEGGER Drivers ↗" }, url: "https://www.segger.com/downloads/jlink/" },
      ],
    },
    {
      id: "daplink",
      title: { zh: "CMSIS-DAP / DAP-Link 仿真速查", en: "CMSIS-DAP / DAP-Link Quick Start" },
      badge: { zh: "免驱即插即用", en: "Driver-Free USB" },
      steps: {
        zh: [
          "CMSIS-DAP 基于标准 USB HID / WinUSB，Windows 10/11 免驱即插即用；同样需先安装对应系列的 DFP Pack。",
          "使用 SWD 4 线连接目标板：3.3V · SWDIO · SWCLK · GND（建议连接 NRST 便于复位下载）。",
          "在 Keil MDK 中：Options → Debug 选择 CMSIS-DAP Debugger → Settings 中 Port 选 SW，适当调整时钟（建议 1~4 MHz）。",
          "在 Flash Download 中勾选 Reset and Run 并确认 .FLM 算法已加载，即可一键烧录与在线单步调试。",
        ],
        en: [
          "CMSIS-DAP uses standard USB HID/WinUSB (driver-free on Windows 10/11). Install the series DFP Pack first.",
          "Connect via 4-wire SWD: 3.3V, SWDIO, SWCLK, GND (NRST recommended for reliable reset).",
          "In Keil MDK: Options → Debug → select CMSIS-DAP Debugger → Settings → set Port to SW (1–4 MHz clock).",
          "Under Flash Download, check Reset and Run and verify the .FLM algorithm is loaded for flashing & debugging.",
        ],
      },
      tips: {
        zh: "开源参考：我们也开源了基于兆讯 MH2203CBT6 的 CMSIS-DAP v1 调试器方案（支持 SWD 仿真 + USB 转串口）。",
        en: "Open-Source Reference: Check out our open-source CMSIS-DAP v1 debug probe (SWD + USB-to-UART) based on MH2203CBT6.",
      },
      links: [
        { label: { zh: "MH2203 CMSIS-DAP 开源方案 ↗", en: "MH2203 CMSIS-DAP Repo ↗" }, url: "https://github.com/DASHUAI899/megahunt-mh2203-cmsis-dap" },
      ],
    },
  ],
};
