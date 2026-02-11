export const quizData = [
  // --- P.2-4 AI、機械學習、深度學習 ---
  {
    id: 1,
    category: "AI與機器學習",
    question: "AI最初的概念是什麼?",
    options: ["計算機科學", "資訊科學", "機器智慧", "人工智慧"],
    answer: 3,
    explanation: "AI 最初的概念即為人工智慧,是指讓機器模仿人類智慧和思考方式的技術和方法。"
  },
  {
    id: 2,
    category: "AI與機器學習",
    question: "機器學習是一種什麼樣的技術?",
    options: ["一種人工智慧技術", "一種大數據技術", "一種軟體開發技術", "一種硬體設計技術"],
    answer: 0,
    explanation: "機器學習是人工智慧的一個分支,是通過讓機器自主學習來實現人工智慧的技術。"
  },
  {
    id: 3,
    category: "AI與機器學習",
    question: "深度學習是一種什麼樣的技術?",
    options: ["一種人工智慧技術", "一種大數據技術", "一種軟體開發技術", "一種硬體設計技術"],
    answer: 0,
    explanation: "深度學習是人工智慧的一個分支,是基於神經網路的機器學習方法,通過多層次的神經網路實現對複雜問題的學習和預測。"
  },
  {
    id: 4,
    category: "AI與機器學習",
    question: "機器學習的類型包括哪些?",
    options: ["半監督學習、非監督學習和強化學習", "監督學習、半監督學習和強化學習", "監督學習、非監督學習和強化學習", "監督學習、非監督學習、半監督學習和強化學習"],
    answer: 3,
    explanation: "機器學習的類型分別為監督學習、非監督學習、半監督學習和強化學習。"
  },
  {
    id: 5,
    category: "AI與機器學習",
    question: "非監督學習中的目標是什麼?",
    options: ["預測輸出值", "識別類別標籤", "發現數據中的模式和結構", "給出正確的答案"],
    answer: 2,
    explanation: "非監督學習的目標是從數據中發現模式和結構,而不是進行輸出預測或標籤識別。"
  },
  {
    id: 6,
    category: "AI與機器學習",
    question: "強化學習中的“環境”指的是什麼?",
    options: ["數據集", "模型參數", "學習目標", "與智慧體交互的外部世界"],
    answer: 3,
    explanation: "強化學習中的“環境”指與智慧體進行交互的外部世界。"
  },
  {
    id: 7,
    category: "AI與機器學習",
    question: "人工神經網路中的“神經元”指的是什麼?",
    options: ["網路層次結構", "網路設計參數", "神經元之間的連接", "神經元的計算單元"],
    answer: 3,
    explanation: "人工神經網路中的“神經元”是神經網路中的計算單元,能夠對輸入進行計算,並將計算結果傳遞給下一層的神經元。"
  },
  {
    id: 8,
    category: "AI與機器學習",
    question: "梯度下降是什麼?",
    options: ["一種神經網路的構建方法", "一種機器學習算法", "一種深度學習框架", "一種通訊網路的框架"],
    answer: 1,
    explanation: "梯度下降是一種優化算法,用於調整機器學習模型的參數以最小化成本函數或損失函數。"
  },
  {
    id: 9,
    category: "AI與機器學習",
    question: "下列何者不是人工智慧的分支?",
    options: ["機器學習", "深度學習", "大數據", "自然語言處理"],
    answer: 2,
    explanation: "大數據並不是人工智慧的分支,但它是人工智慧技術發展的重要支撐,因為它提供了足夠的數據量。"
  },
  {
    id: 10,
    category: "AI與機器學習",
    question: "下列哪種學習方式是無監督學習?",
    options: ["分類", "回歸", "強化學習", "無正確答案"],
    answer: 0,
    explanation: "分類是一種無監督學習方式,它不需要事先標記數據類型分類。"
  },
  {
    id: 11,
    category: "AI與機器學習",
    question: "深度學習中,什麼是卷積神經網路?",
    options: ["一種神經網路架構", "一種優化算法", "一種遺傳算法", "一種激勵函數"],
    answer: 0,
    explanation: "卷積神經網路(convolutional neural Network,CNN)是一種深度學習的神經網路架構,主要用於處理圖像和影片等數據。"
  },

  // --- P.4-7 WI-FI 6 ---
  {
    id: 12,
    category: "Wi-Fi 6",
    question: "以下哪種頻段不是Wi-Fi 6支援的頻段?",
    options: ["2.4 GHz", "5 GHz", "2.4及5GHz", "60 GHz"],
    answer: 3,
    explanation: "Wi-Fi 6支援的頻段包括2.4GHz、5GHz和6GHz(Wi-Fi 6e)等頻段,但不支援60GHz的毫米波頻段。"
  },
  {
    id: 13,
    category: "Wi-Fi 6",
    question: "Wi-Fi 6中的OFDMA是什麼意思?",
    options: ["單載波頻分多址", "正交分頻多路徑傳輸", "正交分頻多址", "正交分頻多工"],
    answer: 2,
    explanation: "OFDMA 是正交分頻多址,是Wi-Fi 6中一種用於提高頻譜效率和傳輸效率的技術。"
  },
  {
    id: 14,
    category: "Wi-Fi 6",
    question: "Wi-Fi 6中的MU-MIMO是什麼意思?",
    options: ["多載波頻分多址", "多點存取", "多用戶多輸入多輸出", "多點分發服務"],
    answer: 2,
    explanation: "MU-MIMO 是多用戶多輸入多輸出,是Wi-Fi 6中一種用於提高網路容量和傳輸效率的技術。"
  },
  {
    id: 15,
    category: "Wi-Fi 6",
    question: "以下哪種技術不是Wi-Fi 6中用於提高速率和容量的技術?",
    options: ["1024-QAM", "BSS Coloring", "Beamforming", "MIMO"],
    answer: 1,
    explanation: "BSS Coloring 是一種用於減少干擾和提高效率的技術,不是用於提高速率和容量的技術。"
  },
  {
    id: 16,
    category: "Wi-Fi 6",
    question: "以下哪種技術不是Wi-Fi 6中用於提高安全性的技術?",
    options: ["WPA3", "OWE", "enhanced open", "WPA2"],
    answer: 3,
    explanation: "WPA2 是一種舊的Wi-Fi安全標準,不是Wi-Fi 6中用於提高安全性的技術。"
  },
  {
    id: 17,
    category: "Wi-Fi 6",
    question: "Wi-Fi 6中的TPC是什麼意思?",
    options: ["發射功率控制", "通道選擇", "動態頻道選擇", "頻寬控制"],
    answer: 0,
    explanation: "TPC 是發射功率控制,是Wi-Fi 6中用於減少干擾和提高效率的技術。"
  },
  {
    id: 18,
    category: "Wi-Fi 6",
    question: "Wi-Fi 6中的TWT是什麼意思?",
    options: ["通訊等待時間", "目標喚醒時間", "傳輸等待時間", "無線傳輸時間"],
    answer: 1,
    explanation: "TWT 代表 Target Wake Time,即「目標喚醒時間」。這是Wi-Fi 6中用來節省能源的新功能。"
  },
  {
    id: 19,
    category: "Wi-Fi 6",
    question: "Wi-Fi 6中的AX是什麼意思?",
    options: ["802.11Ax 標準", "高速無線存取技術", "無線網路加速器", "5G技術"],
    answer: 0,
    explanation: "AX是802.11Ax標準的簡稱,是Wi-Fi 6的技術標準。"
  },
  {
    id: 20,
    category: "Wi-Fi 6",
    question: "Wi-Fi 6中的空時區塊編碼(STBC)是什麼意思?",
    options: ["多載波頻分多址", "多用戶通信技術", "多點存取", "空時分頻多工"],
    answer: 3,
    explanation: "STBC 是空時區塊編碼,是 Wi-Fi 6 中一種用於提高傳輸速率和可靠性的技術。"
  },
  {
    id: 21,
    category: "Wi-Fi 6",
    question: "Wi-Fi 6中的AP是什麼意思?",
    options: ["無線網路加速器", "無線存取點", "路由器", "調變解調器"],
    answer: 1,
    explanation: "AP 是 access point的縮寫,意思是存取點,是Wi-Fi 6中用於建立無線網路的設備。"
  },

  // --- P.8-12 5G技術 ---
  {
    id: 22,
    category: "5G技術",
    question: "以下哪種頻譜不屬於5G使用的頻段?",
    options: ["2.4 GHz", "28 GHz", "39 GHz", "60 GHz"],
    answer: 0,
    explanation: "2.4 GHz是4G及以下行動通訊網路使用的頻段,5G使用的頻段較高。"
  },
  {
    id: 23,
    category: "5G技術",
    question: "以下哪種技術不是5G中重要的技術之一?",
    options: ["MIMO", "OFDM", "CDMA", "massive MIMO"],
    answer: 2,
    explanation: "CDMA是3G時代的一種技術,而5G中重要的技術主要包括MIMO、OFDM 和 massive MIMO等。"
  },
  {
    id: 24,
    category: "5G技術",
    question: "以下哪種技術不是5G中用於增加頻譜效率的技術?",
    options: ["beamforming", "carrier aggregation", "MU-MIMO", "CDMA"],
    answer: 3,
    explanation: "CDMA不是用於增加頻譜效率的技術,而是用於實現多用戶之間的干擾消除。"
  },
  {
    id: 25,
    category: "5G技術",
    question: "以下哪種技術不是5G中用於提高傳輸速率的技術?",
    options: ["Massive MIMO", "Small Cell", "Carrier aggregation", "Beamforming"],
    answer: 1,
    explanation: "Small Cell 則是一種基地台部署方式,它通常用於提高覆蓋面積,但不直接用於提高速率。"
  },
  {
    id: 26,
    category: "5G技術",
    question: "以下哪種技術不是5G中用於降低延遲的技術?",
    options: ["Edge Computing(邊緣運算)", "URLLC", "MEC(多存取邊緣計算)", "Massive MIMO"],
    answer: 3,
    explanation: "Massive MIMO不是用於降低延遲的技術,而是用於提高頻譜效率和增加網路容量。"
  },
  {
    id: 27,
    category: "5G技術",
    question: "以下哪種頻譜對於室內覆蓋更加重要?",
    options: ["28 GHz", "39 GHz", "60 GHz", "2.4 GHz"],
    answer: 3,
    explanation: "2.4 GHz 穿透力較強,可以穿透建築物並提供更好的室內覆蓋。"
  },
  {
    id: 28,
    category: "5G技術",
    question: "以下哪種技術不是5G中用於實現低功耗廣域網路的技術?",
    options: ["NB-IoT", "LTE-M", "Sigfox", "以上皆非"],
    answer: 2,
    explanation: "Sigfox 與 LORAWAN 雖然是LPWAN技術,但不是5G網路中用於實現低功耗廣域網的技術。"
  },
  {
    id: 29,
    category: "5G技術",
    question: "以下哪種技術不是5G中用於提高頻譜效率的技術?",
    options: ["Massive MIMO", "Beamforming", "Carrier aggregation", "以上皆是提高頻譜效率的技術"],
    answer: 3,
    explanation: "Massive MIMO、Beamforming、Carrier aggregation 都是提高頻譜效率的技術。"
  },
  {
    id: 30,
    category: "5G技術",
    question: "以下哪種技術是5G中用於實現多重存取的技術?",
    options: ["FDMA", "CDMA", "TDMA", "SDMA"],
    answer: 3,
    explanation: "SDMA(空間分割多址)是5G中用於實現多重存取的一種技術。"
  },
  {
    id: 31,
    category: "5G技術",
    question: "以下哪種技術不是5G中用於實現低延遲的技術?",
    options: ["Edge Computing", "Network Slicing", "Coordinated Multipoint", "Massive MIMO"],
    answer: 3,
    explanation: "Massive MIMO 是一種用於提高頻譜效率的技術,不是用於實現低延遲的技術。"
  },
  {
    id: 32,
    category: "5G技術",
    question: "以下哪種技術不是5G 中用於提高容量的技術?",
    options: ["mm Wave", "Carrier aggregation", "Virtualized RAN", "MIMO"],
    answer: 2,
    explanation: "Virtualized RAN 主要是一種網路架構技術,用於提高管理的靈活性,不直接用於增加容量。"
  },
  {
    id: 33,
    category: "5G技術",
    question: "5G NR通訊系統中,下列哪個技術使其能夠在頻譜效率和傳輸速率方面比4G LTE更優秀?",
    options: ["Massive MIMO", "Beamforming", "Network slicing", "Virtualized RAN"],
    answer: 0,
    explanation: "5G NR使用了大規模多入多出(Massive MIMO)技術,有效地提高了系統的頻譜效率和速率。"
  },
  {
    id: 34,
    category: "5G技術",
    question: "5G NR通訊系統中,下列哪個特性使其能夠更好地支援大量設備和大量數據的傳輸?",
    options: ["Millimeter wavespectrum", "Dual connectivity", "Network slicing", "Massive MIMO"],
    answer: 2,
    explanation: "5G NR支援網路切片(Network slicing)技術,可以將網路切割成多個獨立的虛擬網路。"
  },
  {
    id: 35,
    category: "5G技術",
    question: "5G NR使用的MIMO天線技術比4G LTE更高效的原因是什麼?",
    options: ["5G NR 使用更多的天線", "5G NR使用更高頻率的信號", "5G NR使用更高效的處理算法", "以上都是"],
    answer: 3,
    explanation: "5G NR使用更多的天線、更高頻率及更高效的算法,大幅提升頻譜效率。"
  },
  {
    id: 36,
    category: "5G技術",
    question: "5G NR通訊系統相較於4G LTE,下列哪個敘述是錯誤的?",
    options: ["支援更高的頻譜帶寬", "支援更低的通信延遲", "支援更高的最大下行速率", "支援更少的最大上行速率"],
    answer: 3,
    explanation: "5G NR 其實支援更高的最大上行傳輸速率,相較於 4G LTE 更有優勢。"
  },
  {
    id: 37,
    category: "5G技術",
    question: "5G NR中,下列哪個技術對提高系統容量和頻譜效率非常重要?",
    options: ["多輸入多輸出(MIMO)技術", "射頻前端技術", "虛擬化無線存取技術", "軟體定義網路技術"],
    answer: 0,
    explanation: "MIMO技術能夠利用多路徑傳播的信號,提高系統的可靠性和效率。"
  },
  {
    id: 38,
    category: "5G技術",
    question: "以下哪種技術不是5G中用於實現高可靠低延遲通信(URLLC)的技術?",
    options: ["Network Slicing", "Dynamic Spectrum Sharing", "Time Sensitive Networking", "Polar Coding"],
    answer: 1,
    explanation: "Dynamic Spectrum Sharing 是用於提高頻譜效率的技術,不是用於實現URLLC的技術。"
  },

  // --- P.13 大數據 ---
  {
    id: 39,
    category: "大數據",
    question: "大數據最主要的特點是什麼?",
    options: ["資料量大", "資料種類多樣", "資料處理速度快", "資料分析準確度高"],
    answer: 0,
    explanation: "大數據雖然有速度快、多樣性等特點,但資料量的大小是其最主要的特徵。"
  },
  {
    id: 40,
    category: "大數據",
    question: "下列哪個不是大數據的主要技術?",
    options: ["Hadoop", "Spark", "Machine Learning", "HTML"],
    answer: 3,
    explanation: "HTML 是超文本標記語言,主要用於網頁設計,並非大數據處理技術。"
  },
  {
    id: 41,
    category: "大數據",
    question: "大數據是指什麼?",
    options: ["數量極大的資料", "數學中的一個概念", "特定種類的軟體程式", "一種網路安全技術"],
    answer: 0,
    explanation: "大數據是指數量巨大、多樣化、複雜度高的資料集合。"
  },

  // --- P.14 元宇宙 ---
  {
    id: 42,
    category: "元宇宙",
    question: "元宇宙的應用最廣泛的是哪一個領域?",
    options: ["遊戲", "金融", "醫療", "工業製造"],
    answer: 0,
    explanation: "元宇宙最早是在遊戲業中得到廣泛應用的,目前最廣泛的應用仍然是在遊戲中。"
  },
  {
    id: 43,
    category: "元宇宙",
    question: "元宇宙中的NPC是什麼意思?",
    options: ["新世代卡牌遊戲", "無人機飛控器", "非玩家角色", "虛擬實境裝置"],
    answer: 2,
    explanation: "NPC 的全稱是 Non-Player Character,即由電腦程式控制的虛擬非玩家角色。"
  },
  {
    id: 44,
    category: "元宇宙",
    question: "哪種技術將虛擬元素與現實世界相結合,讓用戶看到互動虛擬物體與現實環境的結合?",
    options: ["AR(擴增實境)", "VR(虛擬實境)", "MR(混合實境)", "AI(人工智慧)"],
    answer: 2,
    explanation: "MR(混合實境)更強調虛擬物體和現實物體之間的互動和融合。"
  },

  // --- P.15-16 區塊鏈 ---
  {
    id: 45,
    category: "區塊鏈",
    question: "區塊鏈是什麼?",
    options: ["一種數位貨幣", "一種去中心化的資料庫", "一種加密技術", "一種網際網路協議"],
    answer: 1,
    explanation: "區塊鏈是一種去中心化、公開、安全的資料庫,不需要第三方機構進行驗證。"
  },
  {
    id: 46,
    category: "區塊鏈",
    question: "區塊鏈的主要應用場景是什麼?",
    options: ["金融交易", "物聯網", "社交媒體", "雲端計算"],
    answer: 0,
    explanation: "區塊鏈最初應用於比特幣的金融交易中,目前也被廣泛應用於金融業務的各方面。"
  },
  {
    id: 47,
    category: "區塊鏈",
    question: "區塊鏈的特點不包括以下哪個?",
    options: ["去中心化", "可篡改", "不可篡改", "共識機制"],
    answer: 1,
    explanation: "區塊鏈最重要的特點之一就是不可篡改性。"
  },
  {
    id: 48,
    category: "區塊鏈",
    question: "以下哪個不是區塊鏈的基礎原理?",
    options: ["非對稱加密", "共識機制", "去中心化", "交易手續費"],
    answer: 3,
    explanation: "交易手續費是應用相關的經濟機制,不屬於區塊鏈的基礎原理。"
  },
  {
    id: 49,
    category: "區塊鏈",
    question: "在區塊鏈中,交易在被添加到區塊之前需要先經過什麼過程?",
    options: ["Hashing", "Digital signature", "Mining", "Verification"],
    answer: 3,
    explanation: "交易在被添加到區塊之前需要先經過驗證,以確保交易的合法性。"
  },
  {
    id: 50,
    category: "區塊鏈",
    question: "區塊鏈的主要特點是?",
    options: ["雲端計算", "物聯網", "資料安全和信任", "機器學習"],
    answer: 2,
    explanation: "區塊鏈的主要目的是建立去中心化、不可篡改的資料庫,保障安全和信任。"
  },
  {
    id: 51,
    category: "區塊鏈",
    question: "區塊鏈的特點不包括以下哪個?",
    options: ["分散式", "匿名性", "去中心化", "高速交易"],
    answer: 3,
    explanation: "區塊鏈提供了高安全性,但目前技術並不支援高速交易。"
  },
  {
    id: 52,
    category: "區塊鏈",
    question: "在區塊鏈技術中,以下哪個過程是不需要使用加密算法的?",
    options: ["挖礦", "簽名", "證明", "共識"],
    answer: 3,
    explanation: "共識過程通過節點間的協調確定有效性,其過程本身不需要使用加密算法。"
  },

  // --- P.17-19 雲端計算 ---
  {
    id: 53,
    category: "雲端計算",
    question: "雲端計算的優點是什麼?",
    options: ["可以提高資源利用率並節省成本", "可以提高數據的安全性和隱私性", "可以提高設備的運行速度", "可以降低應用程式的延遲"],
    answer: 0,
    explanation: "雲端計算可以讓用戶按需使用資源,而不必購買昂貴的硬體設備,從而節省成本。"
  },
  {
    id: 54,
    category: "雲端計算",
    question: "下列哪種技術被用於在雲端環境中部署和管理軟體應用程序?",
    options: ["虛擬化技術", "資源管理技術", "數據加密技術", "軟體開發技術"],
    answer: 0,
    explanation: "虛擬化技術可以將物理資源虛擬為多個資源,提供彈性管理。"
  },
  {
    id: 55,
    category: "雲端計算",
    question: "雲端計算的服務模式主要有哪些?",
    options: ["IAAS、SAAS和PAAS", "DAAS、CAAS和StAAS", "CAAS、NAAS和SAAS", "MAAS、AAAS和MnSAAS"],
    answer: 0,
    explanation: "主要服務模式為基礎設施即服務(IAAS)、軟體即服務(SAAS)和平台即服務(PAAS)。"
  },
  {
    id: 56,
    category: "雲端計算",
    question: "下列何者不是雲端計算的服務模式?",
    options: ["IAAS", "SAAS", "PAAS", "HAAS"],
    answer: 3,
    explanation: "HAAS (硬體即服務)並不屬於雲端計算標準的三大服務模式。"
  },
  {
    id: 57,
    category: "雲端計算",
    question: "下列何者不是雲端計算的部署模式?",
    options: ["公有雲", "私有雲", "混合雲", "個人雲"],
    answer: 3,
    explanation: "部署模式有公有雲、私有雲、混合雲和社群雲,個人雲不是公認的模式。"
  },
  {
    id: 58,
    category: "雲端計算",
    question: "下列何者不是雲端計算的優勢?",
    options: ["提高資訊處理效能", "提高資料傳輸速度", "降低維護成本", "提高服務可用性"],
    answer: 1,
    explanation: "資料傳輸速度取決於網路環境,雲端計算不一定能直接提高傳輸速度。"
  },
  {
    id: 59,
    category: "雲端計算",
    question: "雲端計算的優點是什麼?",
    options: ["資料安全性高", "速度較快", "需要的設備較少", "需要較少的網路頻寬"],
    answer: 2,
    explanation: "使用者不需擁有高規格硬體即可使用服務,因此需要的設備較少。"
  },
  {
    id: 60,
    category: "雲端計算",
    question: "關於雲端計算的定義,下列何者是錯誤的?",
    options: ["提供IAAS、PAAS、SAAS等服務", "是一種基於網路的運算模式", "提供隨時隨地存取的共享資源", "只適用於商業用途"],
    answer: 3,
    explanation: "雲端計算適用於商業以及個人用途,一般民眾也可以使用。"
  },
  {
    id: 61,
    category: "雲端計算",
    question: "雲端計算的核心是什麼?",
    options: ["人工智慧", "大數據", "伺服器虛擬化", "區塊鏈"],
    answer: 2,
    explanation: "伺服器虛擬化是雲端計算的核心技術,將物理機整合為虛擬機提供服務。"
  },
  {
    id: 62,
    category: "雲端計算",
    question: "下列哪種雲端服務模式最適合企業降低硬體設備的資本資出?",
    options: ["軟體即服務(SAAS)", "平台即服務(PAAS)", "基礎架構即服務(IAAS)", "一般雲端存儲"],
    answer: 2,
    explanation: "IAAS提供虛擬化硬體基礎架構,企業不需要投資大量資金購買硬體設備。"
  },
  {
    id: 63,
    category: "雲端計算",
    question: "雲端計算的主要優勢是什麼?",
    options: ["高可用性和可靠性", "更好的安全性", "更低的成本", "更快的執行速度"],
    answer: 2,
    explanation: "減少企業擁有和維護硬體設施的需求,是降低成本的主要優勢。"
  },
  {
    id: 64,
    category: "雲端計算",
    question: "哪種雲計算模型能提供商管理服務和提供應用程序?",
    options: ["IAAS", "PAAS", "SAAS", "沒有這種模型"],
    answer: 2,
    explanation: "SAAS 模型中由提供商管理應用程序,用戶透過網路直接訪問。"
  },

  // --- P.20-21 邊緣計算 ---
  {
    id: 65,
    category: "邊緣計算",
    question: "何謂邊緣計算?",
    options: ["集中在中央伺服器運算", "將計算過程分散到許多邊緣設備上", "運用量子位元進行計算", "運用機器學習算法計算"],
    answer: 1,
    explanation: "邊緣計算是一種分散式計算模型,將計算和處理推向物理世界的邊緣設備。"
  },
  {
    id: 66,
    category: "邊緣計算",
    question: "邊緣計算的主要優勢是什麼?",
    options: ["提高運算速度和效率", "降低成本和能源消耗", "提高資料安全性", "以上皆是"],
    answer: 3,
    explanation: "優勢包含提高速度(縮短傳輸距離)、降低成本及本地處理帶來的安全性。"
  },
  {
    id: 67,
    category: "邊緣計算",
    question: "邊緣計算的優點是什麼?",
    options: ["降低運營成本", "提高資料安全性", "優化數據處理速度", "以上皆是"],
    answer: 3,
    explanation: "邊緣計算可以優化速度、加強安全並降低運營成本。"
  },
  {
    id: 68,
    category: "邊緣計算",
    question: "在邊緣計算中,何種技術可用於減少數據傳輸量?",
    options: ["機器學習", "模型壓縮", "人工智慧", "資料清理"],
    answer: 1,
    explanation: "模型壓縮可以縮小模型大小,使其適合在資源有限的邊緣設備上運行並減少傳輸量。"
  },

  // --- P.21-24 物聯網 IOT ---
  {
    id: 69,
    category: "物聯網 IOT",
    question: "以下何者是物聯網中的重要元件?",
    options: ["感測器", "通訊協定", "伺服器", "以上皆是"],
    answer: 3,
    explanation: "物聯網需要感測器收集資訊、通訊協定溝通以及伺服器處理資料。"
  },
  {
    id: 70,
    category: "物聯網 IOT",
    question: "下列何者是物聯網的一種應用場景?",
    options: ["防火牆設定", "自駕汽車技術", "文字處理軟體", "太陽能發電"],
    answer: 1,
    explanation: "自駕車配備多種感測器和連接技術,是物聯網的重要應用。"
  },
  {
    id: 71,
    category: "物聯網 IOT",
    question: "物聯網中的邊緣計算是指什麼?",
    options: ["在網路核心處理資料", "在終端裝置處理資料", "在感測器處理資料", "在雲端處理資料"],
    answer: 1,
    explanation: "邊緣計算指在終端處理資料,減少傳輸負擔並增加效能與安全。"
  },
  {
    id: 72,
    category: "物聯網 IOT",
    question: "物聯網是指將許多智慧裝置透過何種方式連線起來?",
    options: ["藍牙", "無線網路", "有線網路", "電源線"],
    answer: 1,
    explanation: "物聯網主要透過無線網路連接裝置,進行通訊、交換資訊與雲端處理。"
  },
  {
    id: 73,
    category: "物聯網 IOT",
    question: "物聯網可以用於以下哪些應用?",
    options: ["智慧家居", "智慧醫療", "智慧製造", "以上皆是"],
    answer: 3,
    explanation: "物聯網廣泛應用於家居、醫療與製造,提升生活與工作效率。"
  },
  {
    id: 74,
    category: "物聯網 IOT",
    question: "物聯網中的MQTT 是什麼?",
    options: ["一種資料傳輸協定", "一種數據庫系統", "一種網路安全協定", "一種機器學習算法"],
    answer: 0,
    explanation: "MQTT 是為物聯網設計的輕量級資料傳輸協定,適用於低頻寬環境。"
  },
  {
    id: 75,
    category: "物聯網 IOT",
    question: "物聯網中的RFID是什麼?",
    options: ["一種無線傳輸協定", "一種網路通信協定", "一種物理傳輸介面", "一種數據加密技術"],
    answer: 0,
    explanation: "RFID是一種無線傳輸協定,通過無線信號識別和記錄物體信息。"
  },
  {
    id: 76,
    category: "物聯網 IOT",
    question: "以下哪個是物聯網的核心技術?",
    options: ["人工智慧", "區塊鏈", "5G", "傳感器"],
    answer: 3,
    explanation: "傳感器負責收集環境數據,是物聯網發展的基礎核心技術。"
  },
  {
    id: 77,
    category: "物聯網 IOT",
    question: "物聯網的安全問題不包括以下哪些?",
    options: ["身份認證", "數據保護", "網路防火牆", "手機信號增強器"],
    answer: 3,
    explanation: "安全問題涉及認證與加密,手機信號增強器與安全性無關。"
  },
  {
    id: 78,
    category: "物聯網 IOT",
    question: "物聯網的基礎架構包含哪些?",
    options: ["感知層、基本層與應用層", "感知層、網路層與基本層", "基本層、網路層與應用層", "感知層、網路層與應用層"],
    answer: 3,
    explanation: "感知層、網路層與應用層為物聯網標準的三層架構。"
  },
  {
    id: 79,
    category: "物聯網 IOT",
    question: "在物聯網中,以下哪種通訊協議不適合於低功耗裝置?",
    options: ["ZigBee", "Bluetooth Low Energy", "Wi-Fi", "Lorawan"],
    answer: 2,
    explanation: "Wi-Fi 是一種高速但高功耗的協議,較不適合極低功耗的終端裝置。"
  },
  {
    id: 80,
    category: "物聯網 IOT",
    question: "以下哪個領域不屬於物聯網的應用範圍?",
    options: ["工業自動化", "智慧城市", "醫療保健", "遊戲娛樂"],
    answer: 3,
    explanation: "工業、城市與醫療是核心應用,遊戲娛樂與物聯網關聯性相對較低。"
  },
  {
    id: 81,
    category: "物聯網 IOT",
    question: "物聯網中的邊緣運算指的是什麼?",
    options: ["遠端伺服器運算", "本地裝置上執行的運算", "在網路邊緣處理的運算", "在雲端上執行的運算"],
    answer: 2,
    explanation: "邊緣運算位於雲端與本地裝置之間的一層,提高處理速度並減輕雲端負擔。"
  },

  // --- P.24-30 通訊系統與電腦網路 ---
  {
    id: 82,
    category: "通訊系統與電腦網路",
    question: "通信系統中,將訊息轉換成信號的過程稱為什麼?",
    options: ["調變", "解調", "編碼", "解碼"],
    answer: 0,
    explanation: "調變是將訊息轉換成信號的過程,解調則是將信號還原為訊息。"
  },
  {
    id: 83,
    category: "通訊系統與電腦網路",
    question: "通信系統中,信號在傳輸過程中會經歷什麼?",
    options: ["衰減", "干擾", "延遲", "以上皆是"],
    answer: 3,
    explanation: "信號傳輸中必然會受到衰減、干擾以及延遲的物理影響。"
  },
  {
    id: 84,
    category: "通訊系統與電腦網路",
    question: "通信系統中,用來調變信號的參數是什麼?",
    options: ["頻率", "振幅", "相位", "以上皆是"],
    answer: 3,
    explanation: "通信中可利用載波的頻率、振幅及相位來進行調變。"
  },
  {
    id: 85,
    category: "通訊系統與電腦網路",
    question: "在調變過程中,如果載波頻率和調變信號頻率相同,會發生什麼?",
    options: ["AM調變", "FM調變", "PM 調變", "不會發生調變"],
    answer: 3,
    explanation: "若載波頻率與調變信號頻率相同,物理上將無法產生調變效果。"
  },
  {
    id: 86,
    category: "通訊系統與電腦網路",
    question: "通信系統的基本組成部分是什麼?",
    options: ["發射器、接收器、傳輸通道", "發射器、接收器、天線", "發射器、接收器、中繼器", "調變器、解調器、傳輸介質"],
    answer: 1,
    explanation: "基本組成包含發射器、接收器與傳輸通道(包含天線等傳輸路徑)。"
  },
  {
    id: 87,
    category: "通訊系統與電腦網路",
    question: "通信系統中,接收器的作用是什麼?",
    options: ["從傳輸介質中接收信號", "將信號從高頻轉換為低頻", "將類比轉換為數字", "無正確答案"],
    answer: 0,
    explanation: "接收器的主要核心作用是接收介質中傳送過來的信號。"
  },
  {
    id: 88,
    category: "通訊系統與電腦網路",
    question: "以下何者不是通訊系統的重要組成部分?",
    options: ["發射端", "傳輸介質", "接收端", "訊息記錄器"],
    answer: 3,
    explanation: "發射端、介質與接收端是三要素,訊息記錄器非必要組成元件。"
  },
  {
    id: 89,
    category: "通訊系統與電腦網路",
    question: "哪一種通訊系統是透過光纖來傳輸資料?",
    options: ["ADSL", "FTTH", "HFC", "DSL"],
    answer: 1,
    explanation: "FTTH (Fiber To The Home) 即為光纖到府技術。"
  },
  {
    id: 90,
    category: "通訊系統與電腦網路",
    question: "哪種數位調變方式可以在有限的頻寬內傳輸更多的資料?",
    options: ["BPSK", "QPSK", "16QAM", "64QAM"],
    answer: 3,
    explanation: "64QAM 每個符號攜帶更多位元,因此頻寬效率最高。"
  },
  {
    id: 91,
    category: "通訊系統與電腦網路",
    question: "以下哪一種通訊系統可以提供最高的傳輸速度?",
    options: ["GPRS", "EDGE", "HSPA+", "5G"],
    answer: 3,
    explanation: "5G 是目前最先進、傳輸速率最高的商用通訊系統。"
  },
  {
    id: 92,
    category: "通訊系統與電腦網路",
    question: "在通訊系統中,什麼是「半雙工」?",
    options: ["同時進行雙向通訊", "同時傳輸多個訊號", "任何時間進行通訊", "兩個設備之間進行單向通訊"],
    answer: 3,
    explanation: "半雙工指雙向可通訊,但同一時間只能單向發送,不能同時收發。"
  },
  {
    id: 93,
    category: "通訊系統與電腦網路",
    question: "哪種數位調變方式在高雜訊環境下有較好的表現?",
    options: ["BPSK", "QPSK", "16QAM", "64QAM"],
    answer: 0,
    explanation: "BPSK 只有兩種相位,抗雜訊能力最強。"
  },
  {
    id: 94,
    category: "通訊系統與電腦網路",
    question: "1000Hz正弦波過低通濾波器(截止200Hz),則輸出頻率為:",
    options: ["1000 Hz", "200 Hz", "800 Hz", "400 Hz"],
    answer: 1,
    explanation: "理想低通濾波器只允許截止頻率以下的信號通過。"
  },
  {
    id: 95,
    category: "通訊系統與電腦網路",
    question: "在數位通信中,調變的目的是將基頻信號轉換為:",
    options: ["高頻信號", "脈衝信號", "數位信號", "頻率信號"],
    answer: 0,
    explanation: "調變將基頻信號載於高頻載波上,以便於遠距離傳輸。"
  },
  {
    id: 96,
    category: "通訊系統與電腦網路",
    question: "二元制數位通信系統中,每個符號所攜帶的信息量稱為:",
    options: ["碼元", "帶寬", "符元", "編碼率"],
    answer: 2,
    explanation: "符元是用於描述通信效率的組合信息量指標。"
  },
  {
    id: 97,
    category: "通訊系統與電腦網路",
    question: "在通訊系統中,以下何種訊號最容易受到干擾而失真?",
    options: ["頻率調變訊號", "相位調變訊號", "脈衝訊號", "以上皆非"],
    answer: 2,
    explanation: "脈衝訊號時間極短且幅度大,極易受雜訊干擾導致波形失真。"
  },
  {
    id: 98,
    category: "通訊系統與電腦網路",
    question: "哪種調變技術可以讓訊號抵抗多重路徑干擾與多種干擾源?",
    options: ["頻率調變", "振幅調變", "相位調變", "正交振幅調變"],
    answer: 3,
    explanation: "正交振幅調變(QAM)結合了振幅與相位調變,對環境干擾抵抗力強。"
  },
  {
    id: 99,
    category: "通訊系統與電腦網路",
    question: "通信系統中,資料傳輸的方式可以分為下列哪些?",
    options: ["類比傳輸、數位傳輸", "密碼傳輸、解碼傳輸", "聲音傳輸、影像傳輸", "無線傳輸、有線傳輸"],
    answer: 0,
    explanation: "根據信號型式分為類比與數位傳輸兩大類。"
  },
  {
    id: 100,
    category: "通訊系統與電腦網路",
    question: "以下哪個是通信系統中常用的數位訊號編碼方式?",
    options: ["奇偶校驗碼", "程序式交換碼", "非歸零編碼", "誤碼率編碼"],
    answer: 0,
    explanation: "奇偶校驗碼與非歸零編碼(NRZ)都是常用的編碼方式。"
  },
  {
    id: 101,
    category: "通訊系統與電腦網路",
    question: "在通信系統中,帶通濾波器的作用是什麼?",
    options: ["分離特定頻帶的信號", "壓縮信號的帶寬", "減少信號的噪聲", "提高信號的信噪比"],
    answer: 0,
    explanation: "帶通濾波器只允許特定的中頻段信號通過。"
  },
  {
    id: 102,
    category: "通訊系統與電腦網路",
    question: "通信系統中的增益控制是什麼?",
    options: ["控制傳輸速率", "控制信號功率", "控制接收靈敏度", "控制信噪比"],
    answer: 1,
    explanation: "增益控制用於調整信號功率水平,確保傳輸效能適中。"
  },
  {
    id: 103,
    category: "通訊系統與電腦網路",
    question: "以下哪一種是數位通訊的調變方式?",
    options: ["PSK", "AM", "FM", "SSB"],
    answer: 0,
    explanation: "PSK (相位偏移調變) 是標準的數位調變方式。"
  },
  {
    id: 104,
    category: "通訊系統與電腦網路",
    question: "以下哪一種不是類比通訊的調變方式?",
    options: ["PSK", "AM", "FM", "SSB"],
    answer: 0,
    explanation: "AM、FM、SSB 均為類比方式,PSK 為數位方式。"
  },
  {
    id: 105,
    category: "通訊系統與電腦網路",
    question: "在通信系統中,下列哪個是指信號的傳輸速率?",
    options: ["帶寬", "訊號強度", "資料容量", "傳輸延遲"],
    answer: 2,
    explanation: "資料容量代表單位時間傳輸的位元數(Bps),反映傳輸速率。"
  },
  {
    id: 106,
    category: "通訊系統與電腦網路",
    question: "通信系統中用於調變的參數不包括:",
    options: ["幅度", "相位", "頻率", "光強度"],
    answer: 3,
    explanation: "調變通常針對電磁波載波的幅度、頻率或相位進行。"
  },
  {
    id: 107,
    category: "通訊系統與電腦網路",
    question: "下列哪種調變方式最常用於數位通信系統中?",
    options: ["AM", "FM", "PM", "ASK"],
    answer: 3,
    explanation: "ASK、PSK、FSK 都是數位通信的核心基礎調變方式。"
  },
  
  // --- P.31-35 網路架構 (OSI, TCP/IP, 多工) ---
  {
    id: 108,
    category: "通訊系統與電腦網路",
    question: "在數位通信中,奈奎斯特(Nyquist)定理主要規定了什麼?",
    options: ["最大傳輸距離", "最小取樣頻率", "最大發射功率", "天線增益"],
    answer: 1,
    explanation: "奈奎斯特定理規定,為了無失真地恢復原始信號,取樣頻率必須大於信號最高頻率的兩倍。"
  },
  {
    id: 109,
    category: "通訊系統與電腦網路",
    question: "下列哪種多工技術(Multiplexing)是透過不同的頻率來區分用戶?",
    options: ["TDM", "FDM", "CDM", "SDM"],
    answer: 1,
    explanation: "FDM (分頻多工) 是將通道頻寬切割成若干子頻帶,分配給不同用戶同時使用。"
  },
  {
    id: 110,
    category: "通訊系統與電腦網路",
    question: "OSI 七層模型中,負責將比特流(Bits)轉換為訊框(Frames)的是哪一層?",
    options: ["實體層", "資料鏈結層", "網路層", "傳輸層"],
    answer: 1,
    explanation: "資料鏈結層(Data Link Layer)負責成幀(Framing)、硬體定址(MAC)及差錯控制。"
  },
  {
    id: 111,
    category: "通訊系統與電腦網路",
    question: "TCP 協議與 UDP 協議最大的區別在於?",
    options: ["TCP 速度更快", "UDP 具備可靠傳輸機制", "TCP 是面向連接的可靠傳輸", "UDP 適合大型文件下載"],
    answer: 2,
    explanation: "TCP 提供面向連接、可靠且具備流量控制的服務;而 UDP 則是無連接、不可靠但延遲較低的傳輸。"
  },
  {
    id: 112,
    category: "通訊系統與電腦網路",
    question: "IP 位址 192.168.1.1 屬於哪一類網段?",
    options: ["Class A", "Class B", "Class C", "Class D"],
    answer: 2,
    explanation: "Class C 的範圍是 192.0.0.0 到 223.255.255.255。"
  },
  {
    id: 113,
    category: "通訊系統與電腦網路",
    question: "在 OSI 模型中,網路層的主要功能是?",
    options: ["提供端到端的可靠傳輸", "負責路徑選擇與定址", "處理數據格式轉換", "管理使用者對談"],
    answer: 1,
    explanation: "網路層(Network Layer)主要負責封包的定址(IP)以及在複雜網路中選擇最佳路徑(Routing)。"
  },
  {
    id: 114,
    category: "通訊系統與電腦網路",
    question: "下列何者是 OSI 七層架構中的第二層?",
    options: ["實體層", "資料鏈結層", "網路層", "傳輸層"],
    answer: 1,
    explanation: "OSI 第二層為資料鏈結層(Data Link Layer),主要負責硬體位址(MAC)定址及訊框化。"
  },
  {
    id: 115,
    category: "通訊系統與電腦網路",
    question: "在 TCP/IP 模型中,負責路由與定址的是哪一層?",
    options: ["網路介面層", "網際網路層", "傳輸層", "應用層"],
    answer: 1,
    explanation: "網際網路層(Internet Layer)對應 OSI 的網路層,主要協議為 IP,負責路由選擇。"
  },
  // --- P.36-42 通訊系統與電腦網路 (進階) ---
  {
    id: 116,
    category: "通訊系統與電腦網路",
    question: "在通信系統中,下列哪個項目不屬數位調變方式?",
    options: ["ASK", "PSK", "FSK", "AM"],
    answer: 3,
    explanation: "ASK、PSK和FSK都是數位調變方式,AM是一種類比調變方式。"
  },
  {
    id: 117,
    category: "通訊系統與電腦網路",
    question: "下列哪個項目不屬於調變指數?",
    options: ["頻率偏移量", "振幅偏移量", "載波頻率", "調變信號幅度"],
    answer: 2,
    explanation: "調變指數(Modulation Index)是調變信號中基波成分幅度與載波信號幅度的比值,用來衡量調變程度的大小。頻率偏移量、振幅偏移量和調變信號幅度都與調變指數有關,載波頻率與調變指數無關。"
  },
  {
    id: 118,
    category: "通訊系統與電腦網路",
    question: "在通信系統中,傳輸速率指的是什麼?",
    options: ["訊號傳輸的距離", "傳輸單位時間內所能傳輸的資料量", "訊號在傳輸過程中所需的時間", "訊號的頻寬大小"],
    answer: 1,
    explanation: "傳輸速率是指單位時間內所能傳輸的資料量,通常以 Bits per second Bps 來表示。"
  },
  {
    id: 119,
    category: "通訊系統與電腦網路",
    question: "以下哪一項不是通信系統的基本組成部分?",
    options: ["發射端", "傳輸媒介", "接收端", "訊號處理器"],
    answer: 3,
    explanation: "通信系統的基本組成部分包括發射端、傳輸媒介、接收端。訊號處理器雖然是通信系統中常見的元件,但它不是基本組成部分。"
  },
  {
    id: 120,
    category: "通訊系統與電腦網路",
    question: "以下哪一種傳輸媒介的傳輸速率最高?",
    options: ["光纖", "同軸電纜", "電線", "無線"],
    answer: 0,
    explanation: "光纖的傳輸速率最高,可以達到每秒數十TBps 的傳輸速率,是目前最快的傳輸媒介。"
  },
  {
    id: 121,
    category: "通訊系統與電腦網路",
    question: "在通信系統中,雜訊比(SNR)越大代表什麼?",
    options: ["訊號的強度越強", "雜訊的強度越強", "訊號和雜訊的強度相等", "訊號的強度比雜訊大"],
    answer: 3,
    explanation: "訊號的強度比雜訊大。抗雜訊比是指訊號的強度和雜訊的強度之比,用於描述在通訊過程中訊號的強度相對於雜訊的強度有多大。"
  },
  {
    id: 122,
    category: "通訊系統與電腦網路",
    question: "以下何者不是無線通訊系統的缺點?",
    options: ["訊號容易受到干擾", "傳輸距離受限制", "訊號易受到竊聽", "需要使用較複雜的設備"],
    answer: 3,
    explanation: "無線通訊系統的缺點包括訊號容易受到干擾、傳輸距離受限制、訊號易受到竊聽,但無線通訊系統並不需要使用較複雜的設備。"
  },
  {
    id: 123,
    category: "通訊系統與電腦網路",
    question: "以下何者不是調變的一種?",
    options: ["AM", "FM", "ASK", "ADSL"],
    answer: 3,
    explanation: "調變的種類包括AM(幅度調變)、FM(頻率調變)和ASK(振幅調變),而ADSL(非對稱數位用戶線路)並不是調變的一種。"
  },
  {
    id: 124,
    category: "通訊系統與電腦網路",
    question: "以下何者是一種基於網際網路的通訊協議?",
    options: ["TCP", "IPX/SPX", "NetBEUI", "Apple talk"],
    answer: 0,
    explanation: "TCP(傳輸控制協議)是一種基於網際網路的通訊協議,它提供可靠的數據傳輸和錯誤恢復機制。"
  },
  {
    id: 125,
    category: "通訊系統與電腦網路",
    question: "以下何者是一種基於無線電頻段的通訊技術?",
    options: ["NFC", "RFID", "ZigBee", "Bluetooth"],
    answer: 3,
    explanation: "答案:ABCD。ABCD都是一種基於無線電頻段的通訊技術。"
  },
  {
    id: 126,
    category: "資訊安全",
    question: "以下何者是一種用於無線網路加密和認證機制的協議?",
    options: ["SMTP", "FTP", "DHCP", "WPA2"],
    answer: 3,
    explanation: "WPA2(Wi-Fi Protected Access II)是一種用於無線網路的協議,它提供加密和認證機制以保護無線網路的安全。"
  },
  {
    id: 127,
    category: "通訊系統與電腦網路",
    question: "以下何者是一種用於數據壓縮的算法?",
    options: ["SHA-256", "RSA", "Huffman 編碼", "DES"],
    answer: 2,
    explanation: "Huffman 編碼是一種用於數據壓縮的算法,它通過將出現頻率較高的字符用較短的編碼表示,從而實現數據壓縮。"
  },
  {
    id: 128,
    category: "資訊安全",
    question: "以下何者不是一種用於資料加密的算法?",
    options: ["SHA-256", "RSA", "Huffman 編碼", "DES"],
    answer: 2,
    explanation: "Huffman 編碼是一種用於資料壓縮的算法,它通常用於減少數據的大小,而不是加密數據。"
  },
  {
    id: 129,
    category: "資訊安全",
    question: "以下何者是一種用於網路安全的協議?",
    options: ["TCP", "IP", "SSL/TLS", "ICMP"],
    answer: 2,
    explanation: "SSL/TLS是一種用於網路安全的協議,它提供加密和認證機制以保護數據的安全。"
  },
  {
    id: 130,
    category: "通訊系統與電腦網路",
    question: "那個協定用於發送電子郵件?",
    options: ["SMTP", "POP3", "IMAP", "HTTP"],
    answer: 0,
    explanation: "SMTP(簡單郵件傳輸協議)是一種基於網際網路的電子郵件協議,它用於發送郵件。"
  },
  {
    id: 131,
    category: "通訊系統與電腦網路",
    question: "以下何者是一種基於網際網路的檔案傳輸協議?",
    options: ["FTP", "SNMP", "HTTP", "DNS"],
    answer: 0,
    explanation: "FTP(檔案傳輸協議)是一種基於網際網路的文件傳輸協議,它用於在網路上進行文件傳輸。"
  },
  {
    id: 132,
    category: "資訊安全",
    question: "以下何者是一種用於無線網路的安全協議?",
    options: ["WEP", "SSL/TLS", "SSH", "IPsec"],
    answer: 0,
    explanation: "WEP(有線等效性協議)是一種用於無線網路的安全協議,它提供加密機制以保護無線網路的安全。"
  },
  {
    id: 133,
    category: "通訊系統與電腦網路",
    question: "下列何者不是DNS (Domain Name System)的作用?",
    options: ["將域名轉換成IP 地址", "儲存 DNS 紀錄", "轉發電子郵件", "提供請求者所需的DNS 資訊"],
    answer: 2,
    explanation: "DNS(Domain Name System)主要用於將域名轉換成IP地址,以便於在網際網路上進行通信。它也負責儲存 DNS紀錄,提供請求者所需的DNS 資訊,但不涉及轉發電子郵件的工作。"
  },
  {
    id: 134,
    category: "通訊系統與電腦網路",
    question: "下列何者不是DHCP (Dynamic Host Configuration Protocol)的功能?",
    options: ["分配IP地址", "分配子網路遮罩", "分配預設閘道器", "分配電子郵件地址"],
    answer: 3,
    explanation: "DHCP(Dynamic Host Configuration Protocol)是一種用於自動分配IP地址、子網路遮罩、預設閘道器等網路配置資訊的協議,但不涉及分配電子郵件地址的工作。"
  },
  {
    id: 135,
    category: "通訊系統與電腦網路",
    question: "下列何者是 OSI 模型的應用層協議?",
    options: ["TCP", "FTP", "DNS", "HTTP"],
    answer: 3,
    explanation: "答案:BCD。OSI 模型的應用層協議主要用於應用程序之間的通信,包括HTTP(超文本傳輸協議)、FTP(檔案傳輸協議)、DNS(域名系統)等。"
  },
  {
    id: 136,
    category: "通訊系統與電腦網路",
    question: "下列何者是 OSI 模型的傳輸層協議?",
    options: ["TCP", "SMTP", "FTP", "HTTP"],
    answer: 0,
    explanation: "OSI 模型的傳輸層協議主要用於提供端到端的可靠傳輸,包括TCP(傳輸控制協議)、UDP(用戶數據報協議)等。"
  },
  {
    id: 137,
    category: "通訊系統與電腦網路",
    question: "下列何者不是TCP(傳輸控制協議)的特點?",
    options: ["擁塞控制", "可靠傳輸", "無連接", "流量控制"],
    answer: 2,
    explanation: "TCP是一種可靠傳輸、具有流量控制和擁塞控制等特點的傳輸層協議,但不是無連接的協議。"
  },
  {
    id: 138,
    category: "資訊安全",
    question: "下列何者是 HTTPS(超文本傳輸安全協議)的特點?",
    options: ["使用TCP 協議傳輸", "使用UDP 協議傳輸", "使用 SMTP 協議傳輸", "使用 TLS/SSL加密傳輸"],
    answer: 3,
    explanation: "HTTPS是一種基於 TLS/SSL加密傳輸的應用層協議,用於保護在網際網路上傳輸的敏感資訊,如個人信息、銀行卡號、密碼等。"
  },
  {
    id: 139,
    category: "資訊安全",
    question: "下列哪個協議不是用於網路安全?",
    options: ["SSL", "IPsec", "ICMP", "TLS"],
    answer: 2,
    explanation: "SSL和TLS是用於加密通訊的安全協議,IPsec是用於虛擬私有網路的安全協議,而ICMP 是用於網路診斷和報錯的協議。"
  },
  {
    id: 140,
    category: "資訊安全",
    question: "下列哪種類型的攻擊不是針對網路通訊?",
    options: ["DOS/DDoS", "SQL Injection", "Phishing", "Man-in-the-Middle"],
    answer: 1,
    explanation: "DoS/DDoS、Phishing 和Man-in-the-Middle 是針對網路通訊的攻擊,而SQL Injection 則是針對資料庫的攻擊。"
  },
  {
    id: 141,
    category: "資訊安全",
    question: "下列哪個不是無線網路的加密方式?",
    options: ["WEP", "WPA", "SSL", "WPA2"],
    answer: 2,
    explanation: "WEP、WPA和WPA2都是無線網路的加密方式,而SSL是用於網頁加密通訊的安全協議。"
  },
  {
    id: 142,
    category: "通訊系統與電腦網路",
    question: "下列哪個是無線通訊中常見的頻段?",
    options: ["2.4 GHz", "5 GHz", "10 GHz", "20 GHz"],
    answer: 0,
    explanation: "答案:A和B。2.4 GHz和5GHz 都是無線通訊中常見的頻段,其中2.4GHz的傳輸距離較遠,但速度較慢,而5GHz的傳輸距離較短,但速度較快。"
  },
  {
    id: 143,
    category: "通訊系統與電腦網路",
    question: "在數位通信中,下列哪種編碼方式可以實現錯誤檢測和更正?",
    options: ["珂德編碼", "漢明編碼", "奇偶校驗", "置換編碼"],
    answer: 1,
    explanation: "漢明編碼是一種常用的錯誤檢測和更正編碼方式。珂德編碼、奇偶校驗和置換編碼都只能檢測差錯,不能更正差錯。"
  },

  // --- P.43-58 計算機概論 (CPU, 記憶體, 作業系統) ---
  {
    id: 144,
    category: "計算機概論",
    question: "以下何者不是計算機的組成部分?",
    options: ["CPU", "主機板", "記憶體", "電源供應器"],
    answer: 3,
    explanation: "電源供應器並非計算機的組成部分,而是用來提供電力給計算機其他組成部分的裝置。"
  },
  {
    id: 145,
    category: "計算機概論",
    question: "計算機中的記憶體分為兩種:主記憶體和輔助記憶體。以下何者是主記憶體?",
    options: ["硬碟", "光碟", "快閃記憶體", "DRAM"],
    answer: 3,
    explanation: "DRAM是主記憶體的一種,而硬碟、光碟、快閃記憶體等則屬於輔助記憶體。"
  },
  {
    id: 146,
    category: "計算機概論",
    question: "計算機的速度通常以何種單位表示?",
    options: ["GHz", "MB", "GB", "TB"],
    answer: 0,
    explanation: "計算機的速度通常以GHz(千兆赫)為單位表示,代表每秒可以處理的指令數。"
  },
  {
    id: 147,
    category: "計算機概論",
    question: "下列何者不是計算機的輸入設備?",
    options: ["鍵盤", "滑鼠", "螢幕", "麥克風"],
    answer: 2,
    explanation: "螢幕是計算機的輸出設備,而鍵盤、滑鼠、麥克風等則是輸入設備。"
  },
  {
    id: 148,
    category: "計算機概論",
    question: "以下何者不是計算機的輸出設備?",
    options: ["鍵盤", "螢幕", "印表機", "揚聲器"],
    answer: 0,
    explanation: "鍵盤是計算機的輸入設備,而螢幕、印表機、揚聲器等則是輸出設備。"
  },
  {
    id: 149,
    category: "計算機概論",
    question: "以下何者是計算機最早的輸入設備?",
    options: ["鍵盤", "鼠標", "打孔紙帶", "光碟片"],
    answer: 2,
    explanation: "打孔紙帶是計算機最早的輸入設備之一,可以透過在紙帶上打孔的方式來輸入指令和數據。"
  },
  {
    id: 150,
    category: "計算機概論",
    question: "計算機的二進位制是由哪兩個數字組成的?",
    options: ["0和1", "1和2", "0和2", "以上皆非"],
    answer: 0,
    explanation: "計算機的二進位制是由0和1兩個數字組成的,用來表示數字、文字、圖形等信息。"
  },
  {
    id: 151,
    category: "計算機概論",
    question: "以下何者不是計算機的輔助記憶體?",
    options: ["硬碟", "SSD", "快閃記憶體", "DRAM"],
    answer: 3,
    explanation: "DRAM是主記憶體的一種,而硬碟、SSD、快閃記憶體等則屬於輔助記憶體。"
  },
  {
    id: 152,
    category: "計算機概論",
    question: "計算機的運算核心是什麼?",
    options: ["CPU", "主機板", "顯示卡", "記憶體"],
    answer: 0,
    explanation: "計算機的核心是 CPU (中央處理器),負責處理計算機的指令和數據。"
  },
  {
    id: 153,
    category: "計算機概論",
    question: "以下何者不是計算機的輸入/輸出設備?",
    options: ["USB 閱讀器", "數字相機", "滑鼠", "CPU"],
    answer: 3,
    explanation: "CPU是計算機的核心單元,不屬於輸入/輸出設備。而USB 閱讀器、數字相機、滑鼠等都是輸入/輸出設備。"
  },
  {
    id: 154,
    category: "計算機概論",
    question: "以下何者是計算機主機板上負責連接各種設備的插槽?",
    options: ["USB", "PCIe", "HDMI", "VGA"],
    answer: 1,
    explanation: "PCIe插槽是計算機主機板上負責連接各種設備(例如顯示卡、網卡、聲卡等)的插槽。"
  },
  {
    id: 155,
    category: "計算機概論",
    question: "以下何者是計算機軟體開發過程中的階段?",
    options: ["需求分析", "設計", "實施", "測試"],
    answer: 3,
    explanation: "答案:ABCD。計算機軟體開發的一般流程為:需求分析、設計、實施、測試、維護等5階段。"
  },
  {
    id: 156,
    category: "計算機概論",
    question: "以下何者不是計算機網路的拓撲結構之一?",
    options: ["星型", "環型", "樹型", "正方型"],
    answer: 3,
    explanation: "正方型並不是計算機網路的拓撲結構之一,而星型、環型、樹型等則都是常見的拓撲結構。"
  },
  {
    id: 157,
    category: "計算機概論",
    question: "下列何者不是計算機中常見的影像格式?",
    options: ["JPG", "BMP", "MP3", "PNG"],
    answer: 2,
    explanation: "MP3是音頻格式,不是影像格式。而JPG、BMP、PNG等則是常見的影像格式。"
  },
  {
    id: 158,
    category: "計算機概論",
    question: "下列何者不是計算機中常見的影片格式?",
    options: ["AVI", "MP4", "MOV", "GIF"],
    answer: 3,
    explanation: "GIF是一種動圖格式,不是影片格式。而AVI、MP4、MOV等則是常見的影片格式。"
  },
  {
    id: 159,
    category: "計算機概論",
    question: "下列哪種計算機儲存媒體具有較快的讀寫速度?",
    options: ["光碟", "磁帶", "固態硬碟", "3.5英寸軟碟"],
    answer: 2,
    explanation: "固態硬碟(SSD)具有較快的讀寫速度和較高的穩定性,而光碟、磁帶和3.5英寸軟碟則讀寫速度較慢且容量較小。"
  },
  {
    id: 160,
    category: "計算機概論",
    question: "下列哪種連接埠可以用於將計算機連接至高速網路?",
    options: ["VGA", "HDMI", "USB", "Ethernet"],
    answer: 3,
    explanation: "Ethernet 連接埠可以用於將計算機連接至高速網路,而VGA、HDMI、USB 則分別用於顯示器、影像輸出和外接設備的連接。"
  },
  {
    id: 161,
    category: "計算機概論",
    question: "下列哪種編程語言屬於「物件導向程式設計語言」?",
    options: ["C", "Python", "Assembly", "Pascal"],
    answer: 1,
    explanation: "Python是一種物件導向程式設計語言,支援物件導向的特性,如封裝、繼承和多型。C、Assembly、Pascal則不是完全的物件導向程式設計語言。"
  },
  {
    id: 162,
    category: "計算機概論",
    question: "下列哪種網路協定是用於傳輸超文本資料的?",
    options: ["TCP", "FTP", "HTTP", "DNS"],
    answer: 2,
    explanation: "HTTP是一種超文本傳輸協定,用於在網路上傳輸超文本資料,而TCP、FTP、DNS則分別用於網路傳輸的連接、檔案傳輸和域名解析。"
  },
  {
    id: 163,
    category: "計算機概論",
    question: "下列哪種網路設備可以區分不同網路設備的MAC位址?",
    options: ["集線器", "網路交換機", "路由器", "網路防火牆"],
    answer: 1,
    explanation: "網路交換機是可以根據目的地MAC位址來轉發數據。"
  },
  {
    id: 164,
    category: "計算機概論",
    question: "下列哪種編程語言不支援動態型別?",
    options: ["Java script", "Python", "C++", "Ruby"],
    answer: 2,
    explanation: "Javascript、Python、Ruby都是動態型別語言,可以在執行期間自動判斷變數的型別。而C++是靜態型別語言,需要在編譯期間指定變數的型別。"
  },
  {
    id: 165,
    category: "資訊安全",
    question: "下列哪種網路安全漏洞攻擊是指利用預設的系統設定或漏洞緩衝區等方式,進行系統入侵的攻擊手法?",
    options: ["釣魚攻擊", "DoS攻擊", "惡意軟體攻擊", "緩衝區溢位攻擊"],
    answer: 3,
    explanation: "緩衝區溢位攻擊是指利用預設的系統設定或漏洞緩衝區等方式,進行系統入侵的攻擊手法,是一種非常常見的網路安全漏洞攻擊手法。"
  },
  {
    id: 166,
    category: "計算機概論",
    question: "下列哪種編程語言不支援多重繼承?",
    options: ["Python", "Java", "C++", "Ruby"],
    answer: 1,
    explanation: "Java不支援多重繼承,而Python、C++、Ruby都支援多重繼承。Java 通過介面(interface)實現多重繼承的功能。"
  },
  {
    id: 167,
    category: "計算機概論",
    question: "在數據結構中,下列哪種資料結構可以實現「先進先出」(FIFO)的操作方式?",
    options: ["陣列(Array)", "佇列(Queue)", "堆疊(Stack)", "連結串列(Linked List)"],
    answer: 1,
    explanation: "佇列(Queue)是一種常見的數據結構,可以實現「先進先出」(FIFO)的操作方式。堆疊(Stack)則是實現「後進先出」(LIFO)的操作方式。"
  },
  {
    id: 168,
    category: "計算機概論",
    question: "下列哪種演算法是用來解決「最短路徑問題」的?",
    options: ["Kruskal 演算法", "Prim演算法", "Dijkstra 演算法", "Floyd-Warshall 演算法"],
    answer: 2,
    explanation: "Dijkstra 演算法是用來解決「最短路徑問題」的常用演算法。Kruskal 演算法和 Prim 演算法則是用來解決「最小生成樹問題」的演算法。"
  },
  {
    id: 169,
    category: "通訊系統與電腦網路",
    question: "在計算機網路中,下列哪種網路設備可以實現不同網路之間路由功能?",
    options: ["集線器(Hub)", "交換器(Switch)", "路由器(Router)", "網路傳輸層"],
    answer: 2,
    explanation: "路由器(Router)是一種用於實現不同網路之間路由功能的網路設備,它可以根據路由表選擇最佳路徑傳輸數據。"
  },
  {
    id: 170,
    category: "計算機概論",
    question: "下列哪種記憶體技術不需要電源維持數據的保存?",
    options: ["SRAM", "DRAM", "ROM", "EEPROM"],
    answer: 2,
    explanation: "答案:CD。ROM是唯讀記憶體,EEPROM是可擦寫可編程唯讀記憶體,都不需要電源維持數據的保存。SRAM和DRAM則需要電源維持。"
  },
  {
    id: 171,
    category: "計算機概論",
    question: "下列哪種文件格式通常用於儲存圖片?",
    options: ["PDF", "JPEG", "MP3", "TXT"],
    answer: 1,
    explanation: "JPEG是一種常用的圖片壓縮格式,常用於儲存數位圖片。"
  },
  {
    id: 172,
    category: "計算機概論",
    question: "下列哪個命令可以在Linux中列出當前目錄下的文件和文件夾?",
    options: ["CD", "ls", "pwd", "mkdir"],
    answer: 1,
    explanation: "在Linux中,使用命令ls可以列出當前目錄下的文件和文件夾。"
  },
  {
    id: 173,
    category: "通訊系統與電腦網路",
    question: "下列哪個概念不屬於計算機網路中的OSI 七層模型?",
    options: ["網路層", "資料連接層", "控制層", "應用層"],
    answer: 2,
    explanation: "OSI七層模型由七個層次組成,分別是實體層、資料連接層、網路層、傳輸層、會議層、表達層和應用層。控制層並不是OSI 七層模型中的一個層次。"
  },
  {
    id: 174,
    category: "通訊系統與電腦網路",
    question: "下列哪種連接方式可以實現多個設備使用同一個IP地址訪問外部網路?",
    options: ["NAT", "VPN", "DNS", "DHCP"],
    answer: 0,
    explanation: "NAT(Network Address Translation)是一種用於實現區域網路與外部網路通信的技術,通常用於多個設備使用同一個IP地址訪問外部網路。"
  },
  {
    id: 175,
    category: "計算機概論",
    question: "下列哪個命令可以在Linux中查看系統資源的使用情況?",
    options: ["top", "ps", "ls", "CD"],
    answer: 0,
    explanation: "在Linux中,使用命令top可以查看系統資源的使用情況,包括CPU、內存、磁盤等。"
  },
  {
    id: 176,
    category: "計算機概論",
    question: "下列哪個是執行緒的特點?",
    options: ["執行緒可以獨立執行", "執行緒只能在同一進程中共享資源", "執行緒只能使用進程的資源", "執行緒只能使用單核心CPU"],
    answer: 0,
    explanation: "執行緒是一種輕量級的進程,可以獨立執行,並與同一進程中的其他執行緒共享資源。"
  },
  {
    id: 177,
    category: "計算機概論",
    question: "下列哪種存儲設備速度最快?",
    options: ["HDD", "SSD", "USB", "光碟片"],
    answer: 1,
    explanation: "SSD (Solid State Drive)是一種基於快閃記憶體(Flash Memory)技術的存儲設備,速度較快。HDD是一種基於磁記錄技術的存儲設備,速度較慢。"
  },
  {
    id: 178,
    category: "計算機概論",
    question: "下列哪個不是資料庫管理系統(DBMS)的功能?",
    options: ["創建資料庫", "數據輸入", "數據庫查詢", "網路管理"],
    answer: 3,
    explanation: "資料庫管理系統(DBMS)的主要功能包括創建資料庫、數據輸入、數據庫查詢等,但不包括網路管理功能。"
  },
  {
    id: 179,
    category: "通訊系統與電腦網路",
    question: "在電腦網路中,以下哪個是不需要網路協定的?",
    options: ["TCP/IP", "HTTP", "FTP", "無線電波"],
    answer: 3,
    explanation: "無線電波只是一種傳輸介質,需要使用網路協定才能進行通信。TCP/IP、HTTP、FTP等都是網路協定。"
  },
  {
    id: 180,
    category: "雲端計算",
    question: "以下哪個不是雲計算的服務模式?",
    options: ["IAAS", "PAAS", "SAAS", "CAAS"],
    answer: 3,
    explanation: "雲計算的服務模式主要包括IAAS、PAAS、SAAS三種模式,CAAS不是雲計算的服務模式。"
  },
  {
    id: 181,
    category: "資訊安全",
    question: "以下哪個不是資訊安全的三個目標?",
    options: ["機密性", "完整性", "可用性", "可靠性"],
    answer: 3,
    explanation: "資訊安全的三個目標是機密性、完整性、可用性,不包括可靠性。"
  },
  {
    id: 182,
    category: "計算機概論",
    question: "下列哪種記憶體可隨時進行寫入和讀取數據?",
    options: ["ROM", "DRAM", "EPRAM", "EEPROM"],
    answer: 1,
    explanation: "DRAM是動態隨機存取記憶體可以隨時進行寫入和讀取數據,而且速度非常快。"
  },
  {
    id: 183,
    category: "資訊安全",
    question: "在資訊科技領域中,以下哪個不是資訊安全攻擊類型?",
    options: ["病毒攻擊", "殭屍網路攻擊", "盜取身分證明攻擊", "硬體故障攻擊"],
    answer: 3,
    explanation: "資訊安全攻擊類型包括病毒攻擊、殭屍網路攻擊、盜取身分證明攻擊等,但硬體故障攻擊不屬於資訊安全攻擊類型。"
  },
  {
    id: 184,
    category: "計算機概論",
    question: "在計算機中,以下哪個元件是負責處理計算機的指令和資料?",
    options: ["記憶體", "中央處理器", "輸入設備", "輸出設備"],
    answer: 1,
    explanation: "中央處理器(CPU)是計算機中負責處理指令和資料的元件,包含算術邏輯單元、控制單元等部分。"
  },
  {
    id: 185,
    category: "計算機概論",
    question: "在電腦中,CPU是什麼的縮寫?",
    options: ["Central Processing Unit", "Central Power Unit", "Control Processing Unit", "Control Power Unit"],
    answer: 0,
    explanation: "CPU是 Central Processing Unit 的縮寫,中文稱為中央處理器。"
  },
  {
    id: 186,
    category: "計算機概論",
    question: "下列哪個不是數據庫管理系統(DBMS)?",
    options: ["MySQL", "Oracle", "SQL Server", "Python"],
    answer: 3,
    explanation: "MySQL、Oracle 和SQL Server 都是常見的數據庫管理系統(DBMS),而Python 則是一種程式語言。"
  },
  {
    id: 187,
    category: "計算機概論",
    question: "下列哪種記憶體不具有揮發性?",
    options: ["RAM", "ROM", "Cache", "Flash"],
    answer: 3,
    explanation: "答案:BD。ROM(唯讀存儲器)和Flash(快閃記憶體)不具有揮發性,關閉電源後資料保留。RAM和Cache則是揮發性。"
  },
  {
    id: 188,
    category: "計算機概論",
    question: "在關聯式資料庫中,一個關聯(Relation)對應到資料庫中的什麼?",
    options: ["資料表", "欄位", "資料列", "索引"],
    answer: 0,
    explanation: "在關聯式資料庫中,一個關聯(Relation)對應到資料庫中的資料表(Table)。"
  },
  {
    id: 189,
    category: "計算機概論",
    question: "下列哪一個不是作業系統的主要功能?",
    options: ["提供圖形使用者介面", "管理硬體資源", "維護安全性", "開發應用程式"],
    answer: 3,
    explanation: "開發應用程式屬於應用程式開發人員的工作範疇,不屬於作業系統的主要功能。"
  },
  {
    id: 190,
    category: "計算機概論",
    question: "在計算機中,CPU通常由哪些部分組成?",
    options: ["控制單元和算術邏輯單元", "控制單元和記憶體", "算術邏輯單元和記憶體", "控制單元、算術邏輯單元、記憶體元和暫存器"],
    answer: 3,
    explanation: "CPU通常由控制單元、算術邏輯單元和記憶體(暫存器)三部分組成。"
  },
  {
    id: 191,
    category: "計算機概論",
    question: "在計算機中,下列哪種記憶體讀取速度最快?",
    options: ["ROM", "RAM", "Cache", "外部硬碟"],
    answer: 2,
    explanation: "Cache是CPU與RAM之間的高速緩衝記憶體,能夠存取最常用的資料,因此讀取速度最快。"
  },
  {
    id: 192,
    category: "計算機概論",
    question: "下列哪一項是超級電腦最常用的作業系統?",
    options: ["Macos", "Windows", "Linux", "Android"],
    answer: 2,
    explanation: "超級電腦通常使用 Linux作業系統,因為Linux 具有高度的自由度和可定製性。"
  },
  {
    id: 193,
    category: "計算機概論",
    question: "以下哪一個不是電腦主機板上的晶片?",
    options: ["記憶體控制晶片", "輸入輸出控制晶片", "中央處理器", "顯示卡晶片"],
    answer: 3,
    explanation: "答案:CD。中央處理器為另外加裝,顯示卡晶片則是安裝在顯示卡上,並非主機板上的晶片。"
  },
  {
    id: 194,
    category: "計算機概論",
    question: "下列哪個數值系統在電腦中應用最為廣泛?",
    options: ["十進位", "二進位", "八進位", "十六進位"],
    answer: 1,
    explanation: "電腦只能識別二進位的數字,因此在電腦中使用二進位系統是最為廣泛的。"
  },
  {
    id: 195,
    category: "計算機概論",
    question: "下列哪個記憶體屬於隨機存取記憶體?",
    options: ["磁碟", "快閃記憶體", "光碟", "SRAM"],
    answer: 3,
    explanation: "SRAM 靜態隨機存取記憶體屬於隨機存取記憶體。"
  },
  {
    id: 196,
    category: "資訊安全",
    question: "什麼是社交工程攻擊?",
    options: ["通過惡意軟體入侵電腦系統", "通過物理方式破解密碼", "通過欺騙手段獲取敏感資訊", "通過掃描網路發現安全漏洞"],
    answer: 2,
    explanation: "社交工程攻擊是一種利用心理學和欺騙手段,騙取個人或組織敏感資訊的攻擊手法。"
  },
  {
    id: 197,
    category: "資訊安全",
    question: "以下何者是最常見的密碼攻擊方式?",
    options: ["詞典攻擊", "資料庫攻擊", "中間人攻擊", "拒絕服務攻擊"],
    answer: 0,
    explanation: "詞典攻擊是使用先前收集到的帳號和密碼組合,經過破解軟體線性地搜尋詞典,直到找到正確的密碼為止。"
  },
  {
    id: 198,
    category: "資訊安全",
    question: "以下哪種網路攻擊是試圖獲得使用者敏感資訊,例如帳號和信用卡資訊等,而使用偽裝網站來騙取這些資訊?",
    options: ["蜜罐攻擊", "魚叉式攻擊", "釣魚式攻擊", "社交工程攻擊"],
    answer: 2,
    explanation: "釣魚式攻擊是透過偽裝的網站,試圖引誘使用者輸入敏感資訊。"
  },
  {
    id: 199,
    category: "資訊安全",
    question: "在資訊安全的領域中,「機密性」指的是什麼?",
    options: ["資訊不會被更改", "資訊只能被授權的人存取", "資訊能夠持續存活", "資訊不會丟失"],
    answer: 1,
    explanation: "機密性是指資訊只能被授權的人存取,不被其他人或系統存取或修改。"
  },
  {
    id: 200,
    category: "資訊安全",
    question: "在加密技術中,「對稱式加密」指的是什麼?",
    options: ["只能用一個密鑰加密和解密", "需要用兩個不同的密鑰加密和解密", "只能用公開金鑰加密", "只能用私密金鑰加密"],
    answer: 0,
    explanation: "對稱式加密是指使用相同的密鑰進行加密和解密,常見的對稱式加密演算法有DES、3DES、AES等。"
  },

  // --- P.60-63 SDN技術 ---
  {
    id: 201,
    category: "SDN技術",
    question: "SDN是什麼?",
    options: ["一個網路架構", "一個軟體平台", "一個雲端服務", "一種網路協定"],
    answer: 0,
    explanation: "SDN是一個網路架構,它可以分離網路控制和數據轉發功能。"
  },
  {
    id: 202,
    category: "SDN技術",
    question: "SDN的主要優勢是什麼?",
    options: ["更高的網路可靠性", "更快的網路速度", "更低的網路成本", "更高的網路安全性"],
    answer: 2,
    explanation: "SDN可以降低網路成本,因為它可以用較少的硬體和人力資源來實現更靈活和高效的網路控制。"
  },
  {
    id: 203,
    category: "SDN技術",
    question: "SDN 架構中的三層分別是哪些?",
    options: ["設計層、控制層、管理層", "控制層、基礎架構層、應用服務層", "虛擬層、實體層、網路層", "安全層、連接層、分析層"],
    answer: 1,
    explanation: "SDN架構中的三層分別為控制層、基礎架構層和應用服務層。"
  },
  {
    id: 204,
    category: "SDN技術",
    question: "在SDN 三層架構中,哪一層主要負責流量控制和QoS?",
    options: ["控制層", "管理層", "基礎架構層", "應用層"],
    answer: 0,
    explanation: "控制層是SDN 架構的核心,負責網路流量的控制和管理,以及實現QoS。"
  },
  {
    id: 205,
    category: "SDN技術",
    question: "SDN 架構包含哪些組件?",
    options: ["控制器和交換機", "路由器和交換機", "防火牆和交換機", "雲端服務和交換機"],
    answer: 0,
    explanation: "SDN 架構包含控制器和交換機,其中控制器負責網路控制邏輯,而交換機則負責數據轉發。"
  },
  {
    id: 206,
    category: "SDN技術",
    question: "SDN 的數據轉發由誰負責?",
    options: ["控制器", "交換機", "路由器", "防火牆"],
    answer: 1,
    explanation: "SDN 的數據轉發由交換機負責,控制器則負責網路控制邏輯。"
  },
  {
    id: 207,
    category: "SDN技術",
    question: "SDN 架構可以實現哪些網路功能?",
    options: ["虛擬化和隔離", "負載平衡和優化", "安全檢測和防範", "所有上述都是"],
    answer: 3,
    explanation: "SDN架構可以實現虛擬化和隔離、負載平衡和優化、安全檢測和防範等多種網路功能。"
  },
  {
    id: 208,
    category: "SDN技術",
    question: "SDN技術可以提供哪些服務?",
    options: ["虛擬網路和網路優化", "雲端計算和存儲", "資料加密和安全備份", "所有上述都是"],
    answer: 0,
    explanation: "SDN技術可以提供虛擬網路和網路優化等服務,以實現更靈活和高效的網路控制。"
  },
  {
    id: 209,
    category: "SDN技術",
    question: "在SDN架構中,交換機可以分為哪些類型?",
    options: ["傳統交換機和智能交換機", "基礎交換機和進階交換機", "物理交換機和虛擬交換機", "全頻交換機和半頻交換機"],
    answer: 2,
    explanation: "在SDN 架構中,交換機可以分為物理交換機和虛擬交換機,後者通常運行在虛擬化環境中。"
  },
  {
    id: 210,
    category: "SDN技術",
    question: "SDN 技術對於網路管理帶來哪些好處?",
    options: ["更靈活的網路配置和管理", "更高效的網路運營和維護", "更好的網路安全和保護", "所有上述都是"],
    answer: 3,
    explanation: "SDN技術對於網路管理帶來更靈活的網路配置和管理、更高效的網路運營和維護、更好的網路安全和保護。"
  },
  {
    id: 211,
    category: "SDN技術",
    question: "SDN 架構中,控制器與交換機之間的通訊協議是什麼?",
    options: ["TCP", "UDP", "OpenFlow", "SSL"],
    answer: 2,
    explanation: "在SDN架構中,控制器與交換機之間的通訊協議是OpenFlow 協議,該協議定義了控制器和交換機之間的通訊格式和行為。"
  },
  {
    id: 212,
    category: "SDN技術",
    question: "SDN技術可以用於哪些應用場景?",
    options: ["資料中心和企業網路", "電信運營商和網路服務商", "工業自動化和物聯網", "所有上述都是"],
    answer: 3,
    explanation: "SDN技術可以用於資料中心和企業網路、電信運營商和網路服務商、工業自動化和物聯網等多個應用場景。"
  },
  {
    id: 213,
    category: "SDN技術",
    question: "SDN技術的發展趨勢包括哪些方向?",
    options: ["網路自動化和智能化", "軟體化和虛擬化", "5G網路和物聯網", "所有上述都是"],
    answer: 3,
    explanation: "SDN技術的發展趨勢包括網路自動化和智能化、軟體化和虛擬化、5G網路和物聯網等多個方向。"
  },

  // --- P.63-65 OSI七層架構 ---
  {
    id: 214,
    category: "OSI七層架構",
    question: "OSI七層架構的第一層是?",
    options: ["實體層", "資料鏈接層", "網路層", "傳輸層"],
    answer: 0,
    explanation: "OSI七層架構的第一層是實體層,該層主要負責傳輸比特流,並且控制數據傳輸的物理介質。"
  },
  {
    id: 215,
    category: "OSI七層架構",
    question: "OSI 七層架構的第二層是?",
    options: ["實體層", "資料鏈接層", "網路層", "傳輸層"],
    answer: 1,
    explanation: "OSI七層架構的第二層是資料鏈接層,該層主要負責將比特流轉換成幀,並將幀發送到實體層。"
  },
  {
    id: 216,
    category: "OSI七層架構",
    question: "OSI七層架構的第三層是?",
    options: ["實體層", "資料鏈接層", "網路層", "傳輸層"],
    answer: 2,
    explanation: "OSI七層架構的第三層是網路層,該層主要負責在不同網路之間路由數據,以及將網路層地址轉換為物理地址。"
  },
  {
    id: 217,
    category: "OSI七層架構",
    question: "OSI七層架構的第四層是?",
    options: ["實體層", "資料鏈接層", "網路層", "傳輸層"],
    answer: 3,
    explanation: "OSI七層架構的第四層是傳輸層,該層主要負責將數據劃分成更小的單位,並將這些單位傳輸到目標系統。"
  },
  {
    id: 218,
    category: "OSI七層架構",
    question: "OSI 七層架構的第五層是?",
    options: ["會議層", "表達層", "應用層", "網路層"],
    answer: 0,
    explanation: "OSI七層架構的第五層是會議層,該層主要負責建立、管理和終止兩個通訊系統之間的會話。"
  },
  {
    id: 219,
    category: "OSI七層架構",
    question: "OSI七層架構的第六層是?",
    options: ["會議層", "表達層", "應用層", "傳輸層"],
    answer: 1,
    explanation: "OSI七層架構的第六層是表達層,該層主要負責處理數據的格式和編碼,以便兩個通訊系統之間可以互相理解。"
  },
  {
    id: 220,
    category: "OSI七層架構",
    question: "OSI七層架構的第七層是?",
    options: ["會議層", "表達層", "應用層", "傳輸層"],
    answer: 2,
    explanation: "OSI七層架構的第七層是應用層,該層主要負責處理特定的應用程序,如Web瀏覽器或電子郵件客戶端。"
  },
  {
    id: 221,
    category: "OSI七層架構",
    question: "OSI七層架構的層與層之間是如何通信的?",
    options: ["直接通信", "透過上一層和下一層進行通信", "透過所有層進行通信", "透過下一層進行通信"],
    answer: 1,
    explanation: "每一層都只與其上一層和下一層進行通信,即每一層都將其收到的數據添加到特定的字段中,然後將該數據傳遞到下一層。"
  }
];