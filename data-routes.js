(() => {
  const commonTail = '<li><a href="#route-common-tail">查看抛光后的共用工序</a></li>';

  window.processRoutes = [
    {
      id: "route-asphere",
      title: "非球面数控加工路线",
      subtitle: "CNC 铣磨后，研磨如何分流？",
      keywords: "非球面 机械臂 CNC 分支 并行 椭球 抛物 双曲 高次非球面 轮廓 矢高 CGH",
      body: `
        <ol>
          <li><a href="#stage-cnc-asphere">CNC 铣磨</a></li>
          <li><a href="#stage-abb-grind">机器人研磨</a>或<a href="#stage-single-axis-grind">单轴机研磨</a></li>
          <li>两条支路汇入<a href="#stage-abb-polish">机器人抛光</a></li>
          ${commonTail}
        </ol>
        <dl class="stage-checks">
          <dt>过程看什么</dt><dd>按工件坐标比对矢高和余量分布。研磨支路按产品工艺确认。</dd>
          <dt>交付看什么</dt><dd>依<a href="#principle-offaxis">非球面处方</a>和有效口径判定<a href="#inspection-figure">面形或波前</a>，复杂曲面选用适配的补偿光路。</dd>
        </dl>`
    },
    {
      id: "route-plane",
      title: "平面元件加工路线",
      subtitle: "窗口片的两面各自平整，交付还要看什么？",
      keywords: "平片 平面窗口 平晶 平面反射镜 平铣 环磨 古典环抛 平面度 平行度 楔角 平面干涉",
      body: `
        <ol>
          <li><a href="#stage-datum">平铣</a></li>
          <li><a href="#stage-ring-grind">环磨</a></li>
          <li><a href="#stage-ring-polish">古典环抛</a></li>
          ${commonTail}
        </ol>
        <dl class="stage-checks">
          <dt>过程看什么</dt><dd>在规定支撑下复核<a href="#inspection-geometry">平面度</a>及厚度分布。</dd>
          <dt>交付看什么</dt><dd>平面件核对面形。双面窗口按图样另查平行度或规定楔角，以及<a href="#inspection-figure">透射波前</a>。</dd>
        </dl>`
    },
    {
      id: "route-sphere",
      title: "球面元件加工路线",
      subtitle: "球面半径合格，交付还要核对哪两类光学几何量？",
      keywords: "球面透镜 开球 单轴机研磨 古典抛光 曲率半径 偏心 球径仪 光圈球面样板 球面干涉",
      body: `
        <ol>
          <li><a href="#stage-sphere-generate">开球</a></li>
          <li><a href="#stage-single-axis-grind">单轴机研磨</a></li>
          <li><a href="#stage-classic-polish">古典抛光</a></li>
          ${commonTail}
        </ol>
        <dl class="stage-checks">
          <dt>过程看什么</dt><dd>复核已加工球面的<a href="#inspection-radius">曲率半径</a>、中心厚与剩余加工量。</dd>
          <dt>交付看什么</dt><dd>半径、<a href="#inspection-figure">球面面形</a>与偏心分别按图样验收。</dd>
        </dl>`
    },
    {
      id: "route-asphere-rapid",
      title: "非球面快抛路线",
      subtitle: "外协开球回来后，在哪道工序建立目标非球面？",
      keywords: "非球面快抛 快速抛光 外协 开球 单轴机研磨 古典抛光 球面预形 非球面偏离量 余量 外协验收",
      body: `
        <ol>
          <li><a href="#stage-sphere-generate">开球（外协）</a></li>
          <li><a href="#stage-single-axis-grind">单轴机研磨</a></li>
          <li><a href="#stage-classic-polish">古典抛光</a></li>
          ${commonTail}
        </ol>
        <dl class="stage-checks">
          <dt>过程看什么</dt><dd>复核外协预成形的轮廓和余量。球面预形转成非球面的工序及各步目标轮廓需确认。</dd>
          <dt>交付看什么</dt><dd>对照设计非球面，用经验证的光路或测量方法评定<a href="#inspection-figure">口径内面形残差</a>。</dd>
        </dl>`
    }
  ];
})();
