// MEGAHUNT MCU 资料目录配置
// 以后新增芯片系列，只需复制下面任意一项并修改字段即可

window.MEGAHUNT_CONFIG = {
  githubUser: "DASHUAI899",
  giteeUser: "POPUPO",
  chips: [
    {
      id: "MH242x",
      series: "MH242x Series",
      role: { zh: "旗舰高性能 · CCM", en: "Flagship · CCM" },
      branch: "main",
      specs: ["Cortex-M4F", "240 MHz", { zh: "强模拟前端", en: "Rich Analog" }],
      githubRepo: "megahunt-mh242x-mcu-documentation",
      giteeRepo: "megahunt-mh242x-mcu-documentation",
      badge: { zh: "全套开发资料", en: "Complete Docs" },
      summary: {
        zh: "配备 3×5.33Msps ADC、2×DAC、4×PGA 运放与 4×比较器，支持 64/128K CCM 零等待运行代码，集成双 CAN-FD、以太网、USB OTG HS/FS 及 OSPI/LCD，面向高端工控、电机电源与 HMI。",
        en: "Strong analog (3× 5.33Msps ADC, 2× DAC, 4× PGA OPA, 4× COMP), 64/128K zero-wait executable CCM, dual CAN-FD, Ethernet, USB OTG HS/FS & OSPI/LCD for industrial, motor & HMI.",
      },
      tags: ["Datasheet", "Reference Manual", "Pinout", "HDK & SDK"],
      featureModal: {
        title: {
          zh: "MH242x 可执行 CCM（64KB / 128KB 内核耦合内存）",
          en: "MH242x Executable CCM (64KB / 128KB Core Coupled Memory)",
        },
        slogan: {
          zh: "“240 MHz 全速零等待取指执行，关键控制算法与高频中断摆脱 Flash 等待与总线争抢。”",
          en: "“Zero-wait code execution at 240 MHz—freeing critical control loops and high-frequency ISRs from Flash wait states and bus contention.”",
        },
        features: [
          {
            title: { zh: "64/128KB 零等待直接运行程序", en: "64/128KB Zero-Wait Code Execution" },
            desc: {
              zh: "区别于传统仅能存放数据的 CCM RAM，MH242x 内置 64KB / 128KB 高速内核耦合内存（CC SRAM），同时支持代码直接取指执行与数据存取，实现 240 MHz 全速零等待运行。",
              en: "Unlike conventional data-only CCM RAM, MH242x integrates 64KB / 128KB Core Coupled SRAM supporting direct instruction execution and data access at full 240 MHz with zero wait states.",
            },
          },
          {
            title: { zh: "独立高速总线，极低中断抖动", en: "Dedicated Bus, Deterministic Low Jitter" },
            desc: {
              zh: "直接耦合至 Cortex-M4F 内核总线，与 DMA、外设及主 SRAM 互不争抢带宽，显著降低高频中断（ISR）响应延迟，保障实时控制环路确定性执行。",
              en: "Coupled directly to the Cortex-M4F core with zero DMA or peripheral bus contention—minimizing ISR latency and jitter for real-time closed-loop control.",
            },
          },
        ],
        appsTitle: { zh: "典型实时加速场景", en: "Key Real-Time Acceleration Use Cases" },
        tags: {
          zh: ["FOC 电机控制环路", "数字电源闭环算法", "高频中断服务 (ISR)", "实时 DSP / 滤波运算", "关键协议栈加速", "代码 / 数据灵活映射"],
          en: ["FOC Motor Control", "Digital Power Loops", "High-Freq ISRs", "Real-Time DSP / Filtering", "Critical Protocol Stacks", "Flexible Code & Data Mapping"],
        },
        note: {
          zh: "搭载于 MH242x 旗舰系列（64KB / 128KB CCM）",
          en: "Available on MH242x Flagship Series (64KB / 128KB CCM)",
        },
        cta: { zh: "咨询 MH242x / CCM 应用 ↗", en: "Ask about MH242x / CCM ↗" },
      },
      quickLinks: [
        { key: "datasheet", label: { zh: "数据手册 (Datasheet)", en: "Datasheet" }, path: "Datasheet" },
        { key: "reference-manual", label: { zh: "参考手册 (RM)", en: "Reference Manual" }, path: "Reference Manual" },
        { key: "hdk", label: { zh: "HDK 硬件参考", en: "HDK Hardware" }, path: "HDK" },
        { key: "sdk", label: { zh: "SDK 开发包", en: "SDK Release" }, path: "SDK_RELEASE" },
        { key: "pack", label: { zh: "DFP Pack", en: "DFP Pack" }, path: "Pack" },
        { key: "pin-tool", label: { zh: "引脚分配工具", en: "Pin Selection Tool" }, path: "Pin Selection Tool" },
      ],
    },
    {
      id: "MH240x",
      series: "MH240x Series",
      role: { zh: "高性能通用 · PLIO", en: "Performance · PLIO" },
      comingSoon: true,
      branch: "main",
      specs: ["Cortex-M4F", "216 MHz", "USB HS · PLIO"],
      githubRepo: "",
      giteeRepo: "",
      badge: { zh: "即将发布 敬请期待", en: "Coming Soon · Stay Tuned" },
      summary: {
        zh: "集成内置 USB HS PHY（MH2405）与免晶体 USB FS，标配双路可编程 PLIO、双 CAN-FD、OSPI/DCMI、3×ADC/2×DAC 及 PCROP 加密，适用于高速传输、工业总线与多协议控制。",
        en: "Integrates built-in USB HS PHY (MH2405), crystal-less USB FS, dual programmable PLIO, dual CAN-FD, OSPI/DCMI, 3× ADC/2× DAC & PCROP crypto for high-speed USB & multi-protocol control.",
      },
      tags: ["USB HS PHY", "PLIO", "CAN-FD", "MH2403", "MH2405"],
      featureModal: {
        title: {
          zh: "PLIO 可编程逻辑输入输出接口",
          en: "PLIO — Programmable Logic I/O",
        },
        slogan: {
          zh: "“让外设不再受限于芯片定义，让硬件接口由开发者自由创造。”",
          en: "“Free peripherals from fixed silicon definitions—let developers freely create hardware interfaces.”",
        },
        features: [
          {
            title: { zh: "指令级可编程硬件时序", en: "Instruction-Level Programmable Timing" },
            desc: {
              zh: "集成于 MCU 内部的可编程硬件外设，开发者可通过编写专用指令，自主定义引脚输入输出行为、数据采样方式及通信时序，突破传统 MCU 固定外设在接口类型、数量和时序方面的限制。",
              en: "An integrated programmable hardware peripheral inside the MCU. Developers write custom instructions to define pin I/O behavior, sampling, and communication timing—breaking the limits of fixed peripheral types and counts.",
            },
          },
          {
            title: { zh: "DMA / 中断硬件协同，释放 CPU", en: "DMA & Interrupt Co-Processing" },
            desc: {
              zh: "支持与 DMA、中断等硬件资源协同工作，可独立执行数据收发、波形生成及协议处理任务，有效降低 CPU 负载，显著提高系统实时性与并行处理能力。",
              en: "Works seamlessly with DMA and interrupts to independently execute data transfer, waveform generation, and protocol handling—dramatically reducing CPU load while boosting real-time parallel performance.",
            },
          },
        ],
        appsTitle: { zh: "典型扩展接口与应用场景", en: "Supported Interfaces & Applications" },
        tags: {
          zh: ["SPI / I²C / USART / QSPI", "多通道并行通信", "RGB 显示驱动", "电机编码器采集", "红外通信", "非标准私有协议"],
          en: ["SPI / I²C / USART / QSPI", "Multi-Channel Parallel I/O", "RGB Display Driving", "Motor Encoder Capture", "IR Communication", "Custom Proprietary Protocols"],
        },
        note: {
          zh: "以软件配置构建专用硬件接口 · 搭载于 MH240x 系列（标配双路 PLIO）",
          en: "Build custom hardware interfaces via software · Dual PLIO standard on MH240x",
        },
        cta: { zh: "咨询 PLIO / 申请 MH240x 资料 ↗", en: "Ask about PLIO / Request MH240x Docs ↗" },
      },
      quickLinks: [
        { key: "datasheet", label: { zh: "数据手册 (Datasheet)", en: "Datasheet" }, path: "Datasheet" },
        { key: "reference-manual", label: { zh: "参考手册 (RM)", en: "Reference Manual" }, path: "Reference Manual" },
        { key: "hdk", label: { zh: "HDK 硬件参考", en: "HDK Hardware" }, path: "HDK" },
        { key: "sdk", label: { zh: "SDK 开发包", en: "SDK Release" }, path: "SDK RELEASE" },
        { key: "pack", label: { zh: "DFP Pack", en: "DFP Pack" }, path: "Pack" },
        { key: "pin-tool", label: { zh: "引脚分配工具", en: "Pin Selection Tool" }, path: "Pin Selection Tool" },
      ],
    },
    {
      id: "MH22xx",
      series: "MH22xx Series",
      role: { zh: "高算力通用 · DSP", en: "High-Compute · DSP" },
      branch: "master",
      specs: ["Cortex-M3", "216 MHz", "DSP Core"],
      githubRepo: "megahunt-mh22xx-mcu-documentation",
      giteeRepo: "megahunt-mh22xx-mcu-documentation",
      badge: { zh: "全套开发资料", en: "Complete Docs" },
      summary: {
        zh: "内置 FPU 与自研浮点 DSP Core，支持 USB 免晶体与 CAN 并发、PCROP/硬件加密及 10 路 Wakeup（0.8µA 待机），适用于物联网终端、加密设备与便携仪表。",
        en: "Built-in FPU & proprietary DSP Core, crystal-less USB concurrent with CAN, PCROP/crypto & 10 Wakeup pins (0.8µA Standby) for IoT terminals, security & portable meters.",
      },
      tags: ["Datasheet", "Reference Manual", "Pinout", "HDK & SDK"],
      featureModal: {
        title: {
          zh: "MH22xx 自研浮点 DSP Core（FPU + 浮点数字信号处理核心）",
          en: "MH22xx Proprietary Floating-Point DSP Core (FPU + DSP)",
        },
        slogan: {
          zh: "“在 Cortex-M3 平台上释放硬件级浮点与 DSP 算力，让复杂算法摆脱软件模拟瓶颈。”",
          en: "“Unlock hardware floating-point and DSP throughput on Cortex-M3—eliminating software emulation bottlenecks for complex algorithms.”",
        },
        features: [
          {
            title: { zh: "内置 FPU 与自研浮点 DSP 协处理", en: "Integrated FPU & Proprietary Floating-Point DSP" },
            desc: {
              zh: "区别于传统无浮点单元的 Cortex-M3，MH22xx 集成 FPU 与兆讯自研浮点 DSP Core，硬件加速单精度浮点与常见数字信号处理运算，大幅缩短算法执行周期。",
              en: "Going beyond standard Cortex-M3 without floating-point hardware, MH22xx integrates an FPU and MEGAHUNT's proprietary floating-point DSP Core to accelerate math and signal processing cycles.",
            },
          },
          {
            title: { zh: "释放主核负载，兼顾高频实时响应", en: "Offload Main Core for High-Rate Real-Time Tasks" },
            desc: {
              zh: "密集的数学与信号处理任务交由硬件 DSP/FPU 高效完成，主核可专注于协议栈与系统调度，在 216 MHz 主频下从容应对多任务并发与高采样率运算。",
              en: "Offloads intensive math and DSP workloads to dedicated hardware, freeing the 216 MHz main core for protocol stacks, multi-tasking, and high-sample-rate real-time response.",
            },
          },
        ],
        appsTitle: { zh: "典型 DSP 加速场景", en: "Key DSP Acceleration Use Cases" },
        tags: {
          zh: ["数字滤波 (FIR / IIR)", "FFT 频谱分析", "姿态解算 / 传感融合", "运动控制算法", "音频与波形处理", "精密仪表测量校准"],
          en: ["Digital Filtering (FIR / IIR)", "FFT Spectrum Analysis", "IMU / Sensor Fusion", "Motion Control Loops", "Audio & Waveform DSP", "Precision Metering"],
        },
        note: {
          zh: "搭载于 MH22xx 高算力通用系列（Cortex-M3 · 216 MHz · FPU + DSP Core）",
          en: "Available on MH22xx High-Compute Series (Cortex-M3 · 216 MHz · FPU + DSP Core)",
        },
        cta: { zh: "咨询 MH22xx / DSP 应用 ↗", en: "Ask about MH22xx / DSP ↗" },
      },
      quickLinks: [
        { key: "datasheet", label: { zh: "数据手册 (Datasheet)", en: "Datasheet" }, path: "Datasheet" },
        { key: "reference-manual", label: { zh: "参考手册 (RM)", en: "Reference Manual" }, path: "Reference Manual" },
        { key: "hdk", label: { zh: "HDK 硬件参考", en: "HDK Hardware" }, path: "HDK" },
        { key: "sdk", label: { zh: "SDK 开发包", en: "SDK Release" }, path: "SDK RELEASE" },
        { key: "pack", label: { zh: "DFP Pack", en: "DFP Pack" }, path: "Pack" },
        { key: "pin-tool", label: { zh: "引脚分配工具", en: "Pin Selection Tool" }, path: "Pin Selection Tool" },
      ],
    },
    {
      id: "MH21xx",
      series: "MH21xx Series",
      role: { zh: "主流安全 · SM1/3/4/7", en: "Security · SM1/3/4/7" },
      branch: "main",
      specs: ["Cortex-M3", "216 MHz", "SM1/3/4/7"],
      githubRepo: "megahunt-mh21xx-mcu-documentation",
      giteeRepo: "megahunt-mh21xx-mcu-documentation",
      badge: { zh: "全套开发资料", en: "Complete Docs" },
      summary: {
        zh: "最高 96K 零等待 SRAM，集成国密/AES 硬件加密、TRNG、3×ADC/2×DAC，提供 FSMC/并口 LCD、CAN、USB、SDIO 与以太网接口，适用于工业控制、金融安全与智能终端。",
        en: "Up to 96K zero-wait SRAM with SM1–SM7/AES hardware crypto, TRNG, 3× ADC/2× DAC, FSMC/LCD, CAN, USB, SDIO & Ethernet for industrial control, payment security & smart terminals.",
      },
      tags: ["Datasheet", "Reference Manual", "HDK", "SDK"],
      featureModal: {
        title: {
          zh: "MH21xx 硬件加密算法引擎（国密 SM1/3/4/7 · AES · TRNG）",
          en: "MH21xx Hardware Crypto Engine (SM1/3/4/7 · AES · TRNG)",
        },
        slogan: {
          zh: "“片上原生集成国密与国际加密硬件加速，无需外挂安全芯片即可构建可信安全防线。”",
          en: "“Native on-chip hardware acceleration for SM1–SM7 and AES—building trusted security without external secure elements.”",
        },
        features: [
          {
            title: { zh: "国密 + 国际主流算法硬件加速", en: "SM1–SM7 & AES Hardware Acceleration" },
            desc: {
              zh: "内置 SM1 / SM3 / SM4 / SM7 国密算法及 AES 等硬件加密引擎，相比纯软件实现加解密速度大幅提升且极低 CPU 占用，轻松满足金融、工业与物联网安全合规要求。",
              en: "Integrates SM1, SM3, SM4, SM7, and AES hardware crypto engines—delivering high throughput with minimal CPU overhead for financial, industrial, and IoT security compliance.",
            },
          },
          {
            title: { zh: "集成硬件 TRNG，构建端到端安全底座", en: "Hardware TRNG for End-to-End Security" },
            desc: {
              zh: "内置硬件真随机数发生器（TRNG），为密钥生成、身份认证、安全通信与固件加密提供高熵随机源，全系标配开箱即用，有效降低安全方案设计与 BOM 成本。",
              en: "Built-in True Random Number Generator (TRNG) provides high-entropy randomness for key generation, authentication, encrypted links, and firmware protection across the entire series.",
            },
          },
        ],
        appsTitle: { zh: "典型安全算法场景", en: "Key Hardware Crypto Use Cases" },
        tags: {
          zh: ["国密合规通信加密", "金融支付 / POS 终端", "设备双向身份认证", "固件防抄板 / 安全升级", "智能表计数据加密", "工业网关安全传输"],
          en: ["SM1–SM7 Secure Links", "Payment / POS Terminals", "Mutual Authentication", "Anti-Cloning & Secure OTA", "Smart Meter Encryption", "Industrial Gateway Security"],
        },
        note: {
          zh: "全系标配于 MH21xx 主流安全系列（SM1/3/4/7 · AES · TRNG）",
          en: "Standard across MH21xx Mainstream Security Series (SM1/3/4/7 · AES · TRNG)",
        },
        cta: { zh: "咨询 MH21xx / 加密算法应用 ↗", en: "Ask about MH21xx / Crypto ↗" },
      },
      quickLinks: [
        { key: "datasheet", label: { zh: "数据手册 (Datasheet)", en: "Datasheet" }, path: "Datasheet" },
        { key: "reference-manual", label: { zh: "参考手册 (RM)", en: "Reference Manual" }, path: "Reference Manual" },
        { key: "hdk", label: { zh: "HDK 硬件参考", en: "HDK Hardware" }, path: "HDK" },
        { key: "sdk", label: { zh: "SDK 开发包", en: "SDK Release" }, path: "SDK RELEASE" },
        { key: "pack", label: { zh: "DFP Pack", en: "DFP Pack" }, path: "Pack" },
      ],
    },
    {
      id: "MH2030A",
      series: "MH2030A Series",
      role: { zh: "大存储通用", en: "Large-Memory" },
      branch: "master",
      specs: ["Cortex-M0", "72 MHz", "Up to 384K Flash"],
      githubRepo: "megahunt-mh2030-a-mcu-documentation",
      giteeRepo: "megahunt-mh2030-a-mcu-documentation",
      badge: { zh: "全套开发资料", en: "Complete Docs" },
      summary: {
        zh: "配备 32K 奇偶校验 SRAM 与硬件除/开方单元，集成 3×运放、2×比较器、2Msps ADC 及 6×USART，支持 1.8~3.6V 供电，适用于智能家电、工业传感与多串口通信。",
        en: "Features 32K parity SRAM & HW DIV/SQRT, 3× OPA, 2× COMP, 2Msps ADC & 6× USART at 1.8–3.6V supply for smart appliances, industrial sensing & multi-UART hubs.",
      },
      tags: ["Datasheet", "Reference Manual", "HDK", "SDK"],
      featureModal: {
        title: {
          zh: "MH2030A 大存储架构（最高 384K Flash + 32K 奇偶校验 SRAM）",
          en: "MH2030A Large-Memory Architecture (Up to 384K Flash + 32K Parity SRAM)",
        },
        slogan: {
          zh: "“打破 Cortex-M0 小容量常规，以 384K Flash 与 32K 奇偶校验 SRAM 兼顾大代码空间与高可靠运行。”",
          en: "“Breaking traditional Cortex-M0 memory limits—up to 384K Flash and 32K parity SRAM for large codebases and reliable operation.”",
        },
        features: [
          {
            title: { zh: "最高 384K Flash，从容容纳大代码与 OTA", en: "Up to 384K Flash for Rich Code & Dual-Bank OTA" },
            desc: {
              zh: "在 72 MHz Cortex-M0 平台提供最高 384KB 片上 Flash，轻松装下复杂业务逻辑、多语言字库、通信协议栈及双区 OTA 升级备份，无需只为容量被迫换用高价大核。",
              en: "Delivers up to 384KB on-chip Flash on a 72 MHz Cortex-M0—easily fitting complex application logic, multi-language fonts, protocol stacks, and dual-bank OTA without upgrading to a pricier core.",
            },
          },
          {
            title: { zh: "32K 奇偶校验 SRAM，大缓冲与高可靠兼得", en: "32K Parity SRAM for Buffering & Reliability" },
            desc: {
              zh: "配备最高 32KB SRAM，满足多路通信并发缓冲与数据处理需求；支持硬件奇偶校验（Parity），可及时发现内存位翻转异常，提升家电与工业系统的长期运行可靠性。",
              en: "Up to 32KB SRAM handles multi-channel communication buffers and data processing, while hardware parity checking detects bit-flip faults for long-term system reliability.",
            },
          },
        ],
        appsTitle: { zh: "典型大存储场景", en: "Key Large-Memory Use Cases" },
        tags: {
          zh: ["双区 OTA 固件升级", "复杂家电逻辑 / 多语言字库", "多路通信大数据缓冲", "本地日志与参数存储", "通信协议栈驻留", "高性价比 M0 容量升级"],
          en: ["Dual-Bank OTA Updates", "Appliance Logic & Fonts", "Multi-UART Data Buffering", "Local Logging & Config Storage", "Embedded Protocol Stacks", "Cost-Effective M0 Upgrade"],
        },
        note: {
          zh: "搭载于 MH2030A 大存储通用系列（64K~384K Flash · 16K~32K 奇偶校验 SRAM）",
          en: "Available on MH2030A Series (64K–384K Flash · 16K–32K Parity SRAM)",
        },
        cta: { zh: "咨询 MH2030A / 大存储选型 ↗", en: "Ask about MH2030A / Memory ↗" },
      },
      quickLinks: [
        { key: "datasheet", label: { zh: "数据手册 (Datasheet)", en: "Datasheet" }, path: "Datasheet" },
        { key: "reference-manual", label: { zh: "参考手册 (RM)", en: "Reference Manual" }, path: "Reference Manual" },
        { key: "hdk", label: { zh: "HDK 硬件参考", en: "HDK Hardware" }, path: "HDK" },
        { key: "sdk", label: { zh: "SDK 开发包", en: "SDK Release" }, path: "SDK RELEASE" },
        { key: "pack", label: { zh: "DFP Pack", en: "DFP Pack" }, path: "Pack" },
      ],
    },
    {
      id: "MH2030B",
      series: "MH2030B Series",
      role: { zh: "超紧凑 · TZWS Flash-Lite®", en: "Compact · TZWS Flash-Lite®" },
      branch: "master",
      specs: ["Cortex-M0", "72 MHz", "TZWS Flash-Lite®"],
      githubRepo: "megahunt-mh2030-b-mcu-documentation",
      giteeRepo: "megahunt-mh2030-b-mcu-documentation",
      badge: { zh: "全套开发资料", en: "Complete Docs" },
      summary: {
        zh: "依托自研 TZWS Flash-Lite® 实现 72MHz 零等待执行，主打 QFN20(3×3)/QFN32(4×4) 紧凑封装，支持 1.3µA 待机、5 路唤醒及 5V 耐压 I/O，适用于传感模块与便携低功耗控制。",
        en: "Zero-wait 72MHz execution via proprietary TZWS Flash-Lite® in compact QFN20(3×3)/QFN32(4×4), with 1.3µA Standby, 5 Wakeup pins & 5V-tolerant I/O for sensors & battery devices.",
      },
      tags: ["Datasheet", "Reference Manual", "HDK", "SDK"],
      featureModal: {
        title: {
          zh: "MH2030B TZWS Flash-Lite®（72 MHz 零等待执行技术）",
          en: "MH2030B TZWS Flash-Lite® (72 MHz Zero-Wait Execution)",
        },
        slogan: {
          zh: "“依托自研 TZWS Flash-Lite® 架构，在紧凑型 Cortex-M0 上实现 72 MHz 全速零等待取指运行。”",
          en: "“Proprietary TZWS Flash-Lite® delivers true 72 MHz zero-wait instruction execution in an ultra-compact Cortex-M0.”",
        },
        features: [
          {
            title: { zh: "72 MHz 满频零等待取指，算力不打折", en: "True 72 MHz Zero-Wait Instruction Fetch" },
            desc: {
              zh: "传统高主频 M0 访问 Flash 需插入等待周期（Wait States），导致有效执行效率缩水；TZWS Flash-Lite® 实现 72 MHz 满频零等待直接执行，代码运行与中断响应更迅速。",
              en: "Conventional high-clock M0 MCUs insert Flash wait states that throttle real throughput. TZWS Flash-Lite® executes directly at full 72 MHz with zero wait states for faster code and ISR response.",
            },
          },
          {
            title: { zh: "无需搬运至 SRAM，精简资源高能效", en: "Full Speed Without SRAM Code Copying" },
            desc: {
              zh: "不依赖大片 SRAM 拷贝运行即可发挥满血主频性能，在 64K Flash / 8K SRAM 的精简资源内实现更高能效比，完美契合小体积与成本敏感型实时控制设计。",
              en: "Achieves peak clock efficiency without copying routines into SRAM—maximizing performance-per-dollar inside a lean 64K Flash / 8K SRAM footprint for compact, cost-sensitive designs.",
            },
          },
        ],
        appsTitle: { zh: "典型受益场景", en: "Key Zero-Wait Execution Use Cases" },
        tags: {
          zh: ["高频 PWM / 电机辅助控制", "快速中断响应任务", "微型传感采集模块", "电池供电低功耗终端", "3×3mm 极小 PCB 方案", "高性价比 72 MHz 实时控制"],
          en: ["High-Freq PWM / Motor Aux", "Fast ISR Response Tasks", "Micro Sensor Modules", "Battery-Powered Devices", "3×3mm Ultra-Small PCBs", "Cost-Effective 72 MHz Control"],
        },
        note: {
          zh: "搭载于 MH2030B 超紧凑低功耗系列（TZWS Flash-Lite® · 72 MHz 零等待）",
          en: "Available on MH2030B Ultra-Compact Series (TZWS Flash-Lite® · 72 MHz Zero-Wait)",
        },
        cta: { zh: "咨询 MH2030B / Flash-Lite® 应用 ↗", en: "Ask about MH2030B / Flash-Lite® ↗" },
      },
      quickLinks: [
        { key: "datasheet", label: { zh: "数据手册 (Datasheet)", en: "Datasheet" }, path: "Datasheet" },
        { key: "reference-manual", label: { zh: "参考手册 (RM)", en: "Reference Manual" }, path: "Reference Manual" },
        { key: "hdk", label: { zh: "HDK 硬件参考", en: "HDK Hardware" }, path: "HDK" },
        { key: "sdk", label: { zh: "SDK 开发包", en: "SDK Release" }, path: "SDK RELEASE" },
        { key: "pack", label: { zh: "DFP Pack", en: "DFP Pack" }, path: "Pack" },
      ],
    },
  ],
};
