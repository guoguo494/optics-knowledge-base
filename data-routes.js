(() => {
  window.processRoutes = [
    {
      id: "route-plane",
      title: "平面元件加工路线",
      subtitle: "窗口片、平晶、反射镜基底的典型工艺流",
      keywords: "平片 平面窗口 平晶 平面反射镜 平铣 环磨 环抛 环形抛光 连续抛光 平面度 平行度 楔角 平面干涉",
      body: `
        <ol class="process-route">
          <li><a href="#stage-blank">来料检验</a></li>
          <li><a href="#stage-datum">平面铣磨</a></li>
          <li><a href="#stage-ring-grind">环磨</a></li>
          <li><a href="#stage-ring-polish">环形抛光</a>（按需上盘）</li>
          <li><a href="#stage-clean">精密清洗</a>（上盘件先按要求下盘）</li>
          <li><a href="#stage-ion">精修</a>（按需：超高精度）</li>
          <li><a href="#stage-form">外形加工</a>（按需）</li>
          <li><a href="#stage-coating">光学镀膜</a>（按需）</li>
          <li><a href="#stage-inspect">成品检验</a></li>
          <li><a href="#stage-pack">包装与交接</a></li>
        </ol>
        <dl class="stage-checks">
          <dt>过程检查重点</dt><dd>在规定支撑下复核<a href="#inspection-geometry">平面度</a>、厚度分布及平行度余量；双面件需防止“两面各自平但整体有楔角”。</dd>
          <dt>交付核对项目</dt><dd>反射基底核对面形。双面窗口按图样分别核对单面面形、平行度或楔角，以及规定的<a href="#inspection-figure">透射波前</a>。</dd>
        </dl>
        <p class="related-links"><a href="#inspection-window-handoff">双面窗口片交接案例：从环磨测厚到终检放行</a></p>`
    },
    {
      id: "route-sphere",
      title: "球面元件加工路线",
      subtitle: "球面透镜与球面反射镜的标准化模具工艺",
      keywords: "球面透镜 开球 单轴机研磨 古典抛光 上盘 定心磨边 曲率半径 偏心 球径仪 光圈球面样板 球面干涉",
      body: `
        <ol class="process-route">
          <li><a href="#stage-blank">来料检验</a></li>
          <li><a href="#stage-sphere-generate">开球</a></li>
          <li><a href="#stage-single-axis-grind">单轴机研磨</a></li>
          <li><a href="#stage-classic-polish">古典抛光</a>（抛前上盘）</li>
          <li><a href="#stage-clean">精密清洗</a>（上盘件先按要求下盘）</li>
          <li><a href="#stage-form">定心磨边</a></li>
          <li><a href="#stage-ion">精修</a>（按需：极高精度）</li>
          <li><a href="#stage-coating">光学镀膜</a>（按需）</li>
          <li><a href="#stage-inspect">成品检验</a></li>
          <li><a href="#stage-pack">包装与交接</a></li>
        </ol>
        <dl class="stage-checks">
          <dt>过程检查重点</dt><dd>开球与研磨阶段用球径仪复核<a href="#inspection-radius">曲率半径</a>和中心厚；抛光阶段用样板或干涉仪监控总光圈 N 与局部光圈 ΔN。</dd>
          <dt>交付核对项目</dt><dd>曲率半径 R、<a href="#inspection-figure">球面面形</a>、中心厚、偏心（定心）及表面疵病分别按图样独立验收。</dd>
        </dl>`
    },
    {
      id: "route-asphere",
      title: "非球面数控加工路线",
      subtitle: "大非球面度、陡峭曲面、离轴及自由曲面的确定性路线",
      keywords: "非球面 机器人 CNC 分支 椭球 抛物 双曲 高次非球面 离轴 自由曲面 轮廓 矢高 CGH",
      body: `
        <ol class="process-route">
          <li><a href="#stage-blank">来料检验</a></li>
          <li><a href="#stage-datum">平面基准</a></li>
          <li><a href="#stage-cnc-asphere">CNC 曲面生成</a>（按工装方案直接装夹或上盘）</li>
          <li><a href="#stage-robot-grind">机器人研磨</a>或<a href="#stage-single-axis-grind">单轴机研磨</a></li>
          <li><a href="#stage-robot-polish">机器人抛光</a></li>
          <li><a href="#stage-ion">精修（IBF / MRF）</a></li>
          <li><a href="#stage-clean">精密清洗</a></li>
          <li><a href="#stage-form">定心与外形</a></li>
          <li><a href="#stage-coating">光学镀膜</a>（按需）</li>
          <li><a href="#stage-inspect">成品检验</a></li>
          <li><a href="#stage-pack">包装与交接</a></li>
        </ol>
        <dl class="stage-checks">
          <dt>过程检查重点</dt><dd>按工件坐标比对轮廓矢高和余量分布，确保研磨层完全清除且不发生坐标错位或局部欠余量。</dd>
          <dt>交付核对项目</dt><dd>依<a href="#principle-offaxis">非球面设计参数</a>和有效口径判定<a href="#inspection-figure">面形或波前</a>，复杂曲面选用经校准的补偿光路（如 CGH）或轮廓拼接。</dd>
        </dl>`
    },
    {
      id: "route-asphere-rapid",
      title: "球面预形非球面路线（小非球面度）",
      subtitle: "从最接近球面出发，经修带与精修收敛至非球面",
      keywords: "非球面快抛 球面预形 最接近球面 BFS 非球面度 修带 开球 单轴机研磨 古典抛光 MRF IBF 外协",
      body: `
        <p><strong>路线选择依据：</strong>当目标非球面相对其<strong>最接近球面（BFS）</strong>的非球面度较小（经验量级通常在数微米至数十微米级）、表面梯度较缓时，可先按球面工艺低成本获得高光洁度预形面，再在抛光修带与精修阶段完成非球面度去除；若非球面度大、梯度陡或为离轴／自由曲面，应直接走<a href="#route-asphere">非球面数控加工路线</a>。</p>
        <ol class="process-route">
          <li><a href="#stage-blank">来料检验</a></li>
          <li><a href="#stage-sphere-generate">开球至最接近球面</a>（可外协）</li>
          <li><a href="#stage-single-axis-grind">单轴机研磨</a></li>
          <li><a href="#stage-classic-polish">古典抛光并修带</a>（抛前上盘）</li>
          <li><a href="#stage-ion">精修（MRF / IBF，必经）</a></li>
          <li><a href="#stage-clean">精密清洗</a>（下盘时点按精修交接要求）</li>
          <li><a href="#stage-form">定心磨边</a></li>
          <li><a href="#stage-coating">光学镀膜</a>（按需）</li>
          <li><a href="#stage-inspect">成品检验</a></li>
          <li><a href="#stage-pack">包装与交接</a></li>
        </ol>
        <dl class="stage-checks">
          <dt>过程检查重点</dt><dd>复核预形球面的半径、中心厚与非球面偏离余量（确保在后续修带与精修可修正范围内）。</dd>
          <dt>交付核对项目</dt><dd>对照设计非球面方程与基准坐标，用补偿光路或轮廓扫描评定<a href="#inspection-figure">有效口径内面形残差</a>。</dd>
        </dl>`
    }
  ];
})();
