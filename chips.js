// MEGAHUNT MCU 资料目录配置
// 以后新增芯片系列，只需复制下面任意一项并修改字段即可

window.MEGAHUNT_CONFIG = {
  githubUser: "DASHUAI899",
  giteeUser: "POPUPO",
  chips: [
    {
      id: "MH242x",
      series: "MH242x Series",
      specs: ["Cortex-M4", "240 MHz", "1MB Flash"],
      githubRepo: "megahunt-mh242x-mcu-documentation",
      giteeRepo: "megahunt-mh242x-mcu-documentation",
      badge: { zh: "全套开发资料", en: "Complete Docs" },
      summary: {
        zh: "MH242x 全套开发资料，涵盖数据手册、参考手册、引脚分配、HDK 与 SDK 示例代码，助力软硬件开发。",
        en: "Complete MH242x MCU development resources including Datasheet, Reference Manual, Pin Selection Tool, HDK & SDK examples.",
      },
      tags: ["Datasheet", "Reference Manual", "Pinout", "HDK & SDK"],
      quickLinks: [
        { key: "datasheet", label: { zh: "数据手册 (Datasheet)", en: "Datasheet" }, path: "Datasheet" },
        { key: "reference-manual", label: { zh: "参考手册 (RM)", en: "Reference Manual" }, path: "Reference Manual" },
        { key: "pin-tool", label: { zh: "引脚分配工具", en: "Pin Selection Tool" }, path: "Pin Selection Tool" },
        { key: "pack", label: { zh: "DFP Pack / SDK", en: "DFP Pack & SDK" }, path: "" },
      ],
    },
    {
      id: "MH22xx",
      series: "MH22xx Series",
      specs: ["Cortex-M3", "216 MHz", "Up to 1MB Flash"],
      githubRepo: "megahunt-mh22xx-mcu-documentation",
      giteeRepo: "megahunt-mh22xx-mcu-documentation",
      badge: { zh: "全套开发资料", en: "Complete Docs" },
      summary: {
        zh: "MH22xx 全套开发资料，涵盖数据手册、参考手册、引脚分配、HDK 与 SDK 示例代码，助力软硬件开发。",
        en: "Complete MH22xx MCU development resources including Datasheet, Reference Manual, Pin Selection Tool, HDK & SDK examples.",
      },
      tags: ["Datasheet", "Reference Manual", "Pinout", "HDK & SDK"],
      quickLinks: [
        { key: "datasheet", label: { zh: "数据手册 (Datasheet)", en: "Datasheet" }, path: "Datasheet" },
        { key: "reference-manual", label: { zh: "参考手册 (RM)", en: "Reference Manual" }, path: "Reference Manual" },
        { key: "pin-tool", label: { zh: "引脚分配工具", en: "Pin Selection Tool" }, path: "Pin Selection Tool" },
        { key: "pack", label: { zh: "DFP Pack / SDK", en: "DFP Pack & SDK" }, path: "" },
      ],
    },
    {
      id: "MH2030A",
      series: "MH2030A Series",
      specs: ["Cortex-M0", "72 MHz", "64K–384K Flash"],
      githubRepo: "megahunt-mh2030-a-mcu-documentation",
      giteeRepo: "megahunt-mh2030-a-mcu-documentation",
      badge: { zh: "全套开发资料", en: "Complete Docs" },
      summary: {
        zh: "MH2030A 全套开发资料，涵盖数据手册、参考手册、引脚分配、HDK 与 SDK 示例代码，助力软硬件开发。",
        en: "Complete MH2030A MCU development resources including Datasheet, Reference Manual, Pin Selection Tool, HDK & SDK examples.",
      },
      tags: ["Datasheet", "Reference Manual", "Pinout", "HDK & SDK"],
      quickLinks: [
        { key: "datasheet", label: { zh: "数据手册 (Datasheet)", en: "Datasheet" }, path: "Datasheet" },
        { key: "reference-manual", label: { zh: "参考手册 (RM)", en: "Reference Manual" }, path: "Reference Manual" },
        { key: "pin-tool", label: { zh: "引脚分配工具", en: "Pin Selection Tool" }, path: "Pin Selection Tool" },
        { key: "pack", label: { zh: "DFP Pack / SDK", en: "DFP Pack & SDK" }, path: "" },
      ],
    },
    {
      id: "MH2030B",
      series: "MH2030B Series",
      specs: ["Cortex-M0", "72 MHz", "64K Flash · QFN20/32"],
      githubRepo: "megahunt-mh2030-b-mcu-documentation",
      giteeRepo: "megahunt-mh2030-b-mcu-documentation",
      badge: { zh: "全套开发资料", en: "Complete Docs" },
      summary: {
        zh: "MH2030B 全套开发资料，涵盖数据手册、参考手册、引脚分配、HDK 与 SDK 示例代码，助力软硬件开发。",
        en: "Complete MH2030B MCU development resources including Datasheet, Reference Manual, Pin Selection Tool, HDK & SDK examples.",
      },
      tags: ["Datasheet", "Reference Manual", "Pinout", "HDK & SDK"],
      quickLinks: [
        { key: "datasheet", label: { zh: "数据手册 (Datasheet)", en: "Datasheet" }, path: "Datasheet" },
        { key: "reference-manual", label: { zh: "参考手册 (RM)", en: "Reference Manual" }, path: "Reference Manual" },
        { key: "pin-tool", label: { zh: "引脚分配工具", en: "Pin Selection Tool" }, path: "Pin Selection Tool" },
        { key: "pack", label: { zh: "DFP Pack / SDK", en: "DFP Pack & SDK" }, path: "" },
      ],
    },
  ],
};
