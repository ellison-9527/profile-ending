export const resumeData = {
  personalInfo: {
    name: "梁中园",
    title: "视觉开发算法工程师",
    gender: "男",
    age: 25,
    phone: "17673977125",
    email: "17673977125@163.com",
    intentCity: "长沙",
    jobType: "社招",
    education: {
      university: "湖南工程学院",
      major: "测控技术与仪器 | 本科",
      duration: "2019.9-2023.7",
      courses:
        "电路、自动控制原理、模拟电子技术、过程控制、单片机原理与应用、信号与系统、数字电子技术等",
    },
    summary:
      "具备扎实的工业视觉领域从业经验，熟悉工业产线视觉检测、设备调试及算法落地逻辑，具备较强的工程实践能力和问题排查能力。成功参与人工智能助手项目的全流程开发，实现从工业视觉到人工智能领域的平稳转型。善于将工业视觉领域的工程实践经验与人工智能技术结合，致力于在人工智能领域深耕。",
  },
  skills: [
    {
      category: "编程语言",
      items: ["Python", "C#"],
      description: "具备扎实的编程基础与良好的代码规范",
    },
    {
      category: "机器视觉",
      items: ["OpenCV", "Halcon", "VisionPro"],
      description:
        "熟练进行图像预处理（灰度化、高斯滤波去噪、Canny边缘检测等），精准提取特征，完成目标检测与识别。",
    },
    {
      category: "深度学习 & 大模型",
      items: [
        "YOLOv8/v11",
        "ResNet",
        "PyTorch",
        "TensorFlow",
        "大模型部署 (ollama/vllm)",
      ],
      description:
        "熟练掌握CNN、RNN等架构，可自定义神经网络；能实现本地大模型部署，并利用FastAPI构建接口。",
    },
    {
      category: "前端与GUI",
      items: ["PyQt5", "Gradio", "Streamlit"],
      description:
        "熟练运用PyQT进行页面可视化设计，掌握信号量与槽机制，快速开发功能丰富的应用程序。",
    },
    {
      category: "数据处理",
      items: ["NumPy", "Pandas", "Matplotlib"],
      description: "熟练掌握数据挖掘流程与可视化。",
    },
  ],
  experience: [
    {
      company: "苏州精赖光电有限公司",
      role: "视觉工程师",
      duration: "2023.9-2025.8",
      responsibilities: [
        "对接产线、工艺、设备等部门，制定视觉方案（相机/镜头/光源选型、安装结构、触发方式）。",
        "硬件联调：曝光、对焦、打光优化，与PLC、机器人、运动控制卡等设备通讯对接。",
        "使用Halcon/VisionPro开发视觉算法：定位、测量、缺陷检测、OCR识别等。",
        "训练与部署深度学习模型，针对良率、误检率持续优化算法与参数，建立缺陷样本库。",
      ],
    },
  ],
  projects: [
    {
      name: "AI人工智能助手",
      duration: "2026.02-2026.04",
      primaryTag: "Python",
      techStack: ["PyQt5", "SQLite", "FastAPI", "AI大模型接口", "Gradio"],
      description:
        "开发集成多功能、高适配性的人工智能助手，覆盖文档问答、任务调度、代码开发、工具操作等全场景需求，形成「需求响应-功能执行-反馈优化」完整闭环。",
      link: "https://gitee.com/ellison_lzy/AI_Assistants",
      highlights: [
        "基于FastAPI搭建后端服务，结合Gradio与PyQt5构建GUI界面。",
        "实现9大核心功能：知识库精准问答、定时任务、复杂项目代码编写、Git/Docker环境远程实操。",
        "开发复杂任务的多智能体模式切换逻辑，优化AI大模型接口调用策略。",
      ],
    },
    {
      name: "基于 YOLOv11 的自动驾驶测试平台",
      duration: "2025.11-2025.12",
      primaryTag: "YOLOv11",
      techStack: ["OpenCV", "PID控制", "paho-mqtt", "PyQt5"],
      description:
        "构建基于计算机视觉的智能驾驶测试平台，利用YOLOv11实现红绿灯与行人检测，结合OpenCV与PID算法实现车辆自主避障与车道保持。",
      link: "https://gitee.com/ellison_lzy/intelligent-driving",
      highlights: [
        "透视变换生成鸟瞰图，结合Canny边缘检测提取车道特征。",
        "采用PID控制算法动态调整转向角，结合目标检测状态设计速度调节策略。",
        "优化YOLOv11模型推理速度，单帧识别延迟控制在100ms以内。",
      ],
    },
    {
      name: "基于 YOLOv8 的智能分拣系统",
      duration: "2025.10-2025.11",
      primaryTag: "YOLOv8",
      techStack: ["OpenCV", "PyQt5", "MQTT协议"],
      description:
        "构建基于机器视觉的果实自动化分拣系统，利用YOLOv8检测果实成熟度，结合控制逻辑自动分拣，正确率达97%。",
      link: "https://gitee.com/ellison_lzy/yolov8-fruit-sorting",
      highlights: [
        "运用PyQt5开发实时监控前端界面，展示识别结果与设备状态。",
        "优化YOLOv8推理流程，结合多线程控制放料推杆动作，实现连续稳定上料。",
        "基于paho-mqtt库建立系统与分拣设备的稳定连接。",
      ],
    },
    {
      name: "堆叠机，涂胶机视觉检测",
      duration: "2025.2-2025.8",
      primaryTag: "工业视觉",
      techStack: ["Halcon", "OpenCV", "工业相机选型", "PLC通讯"],
      description:
        "合肥中创新航项目。针对堆叠机工件定位、涂胶机涂胶轨迹检测场景，实现精准定位与缺陷识别。",
      highlights: [
        "对接产线需求，完成相机、镜头，光源选型及打光方案设计，输出技术方案及BOM清单，控制硬件成本。",
        "基于Halcon/OpenCV开发核心算法，实现工件精准定位（±0.02mm）、涂胶宽度/厚度检测及漏涂/溢胶缺陷识别，抑制误报漏报率低于1%。",
        "完成视觉系统与PLC、运动控制器的通讯对接，调试触发信号与联动逻辑，优化产线节拍，提升堆叠、涂胶效率约15%。",
        "现场部署调试，处理粉尘、工件反光、振动等干扰，编写操作及维护手册，培训产线技术员，保障系统稼动率≥98%。",
        "后期持续优化算法参数，迭代缺陷样本库，降低产线不良率与人工检测成本。",
      ],
    },
    {
      name: "Micro / Macro 屏幕检测机",
      duration: "2023.12-2024.12",
      primaryTag: "工业视觉",
      techStack: ["Halcon", "OpenCV", "硬件联调", "C#"],
      description:
        "北京京东方项目。适配micro（微观）、macro（宏观）检测机器特性，开发精准检测算法。",
      highlights: [
        "基于屏幕检测需求，完成工业相机、镜头，光源选型及打光方案设计，对接机器硬件搭建图像采集模块，确保微观缺陷、宏观尺寸均能清晰采集。",
        "微观检测：针对像素点缺陷、微裂纹、线路短路等细微瑕疵，基于Halcon/OpenCV开发精准检测算法，控制误报漏报率低于0.8%。",
        "宏观检测：完成屏幕整体尺寸、边框平整度、贴合偏差等指标检测，实现检测精度±0.01mm。",
        "完成micro、macro检测机器与视觉系统的联动调试，优化采集速度与算法效率，将单块屏幕检测时间缩短至3s/件，提升产线检测效率约20%。",
        "现场调试处理反光、污渍、微观成像模糊等干扰，编写操作手册，培训产线人员，保障系统稼动率≥98.5%。",
        "收集客户需求，修改C#代码进行实际测试，根据结果对算法和系统持续优化，确保检测准确性与稳定性。",
      ],
    },
  ],
};

export type ResumeData = typeof resumeData;
