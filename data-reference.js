(() => {
  const entry = (id, title, subtitle, keywords, body) => ({ id, title, subtitle, keywords, body });

  window.processReference = {
    principles: [
      entry("principle-element-comparison", "平面、球面与非球面元件对比", "曲率特征、像差表现与冷加工工艺特点", "平面 球面 非球面 像差 球差 曲率 工艺对比 SPDT CGH", `
        <p>光学零件按表面曲率特征可分为平面、球面与非球面三大类，其像差特性直接决定了加工设备、工装逻辑与检测复杂度。</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>类型</th>
                <th>曲率特征与典型元件</th>
                <th>像差表现</th>
                <th>主流冷加工逻辑与难点</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>平面</th>
                <td>曲率半径 <em>R</em> → ∞，表面各点法线互相平行。典型件：窗口片、平晶、分束片、反射镜基底、棱镜端面。</td>
                <td>无聚焦像差（不使光束会聚或发散）。</td>
                <td><strong>设备：</strong>平面铣磨、环磨机、环形抛光机（环抛）。<br><strong>难点：</strong>控制单面平面度（N / ΔN）以及双面件的平行度与透射波前；工艺成熟，适合批量。</td>
              </tr>
              <tr>
                <th>球面</th>
                <td>全局单一曲率半径 <em>R</em> 圆弧（凸面或凹面）。典型件：平凸/双凸/平凹/双凹/弯月透镜、球面反射镜。</td>
                <td>存在固有球差，复杂系统需多片透镜组合校正。</td>
                <td><strong>设备：</strong>球面铣磨机（开球）、单轴研磨机、古典抛光机（配对沥青模）。<br><strong>逻辑：</strong>依靠固定曲率模具贴合整体研抛；模具标准化，良率高。</td>
              </tr>
              <tr>
                <th>非球面</th>
                <td>径向曲率连续变化（含二次曲面、高次多项式非球面、柱面、复曲面与自由曲面）。</td>
                <td>单片即可有效校正球差及多种高阶像差，大幅减少镜片数量。</td>
                <td><strong>设备：</strong>多轴 CNC 光学铣磨、机器人/子孔径抛光、MRF、IBF（注：SPDT 单点金刚石车削主要用于红外晶体、金属与塑料，普通光学玻璃仍以磨削+研抛为主）。<br><strong>难点：</strong>无统一贴合大模，须逐点确定性修形；面形误差直接引发像差；常需干涉仪配合补偿光路（如 CGH，属检测手段而非加工方法）或轮廓仪。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="related-links"><a href="#principle-offaxis">曲面参数与坐标</a> · <a href="#inspection-element-matrix">按元件选检测方法</a></p>
      `),
      entry("principle-offaxis", "由设计参数判别曲面类型", "球面、二次曲面、自由曲面与离轴镜段的测量坐标", "OAP 矢高 曲率 母面 离轴角 焦距 工件坐标 CA 光轴 扁椭球 长椭球 抛物 双曲 高次非球面 柱面 复曲面 轮胎镜 DOE 衍射", `
        <h4>曲面法线与光线偏折</h4>
        <p>平面各处法线方向一致；球面法线汇于球心，由单一半径 <em>R</em> 描述（注：<em>R</em> 的正负号在光学设计中由光线入射方向与表面序号约定，并非简单等同于凸凹）。非球面法线分布由矢高方程或离散点云定义。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/offaxis.svg" alt="平行于母轴的光线照射离轴抛物面镜段，反射后会聚到母抛物面的焦点" loading="lazy" width="640" height="300"><figcaption>离轴抛物面是从母抛物面截取的镜段。图中光线沿母轴平行入射，光路示意未按实际比例绘制。</figcaption></figure>
        <h4>先读曲面模型，再选测量方向</h4>
        <dl>
          <dt>二次曲面与高次非球面</dt><dd>回转对称曲面常用顶点半径 <em>R</em>（曲率 <em>c</em> = 1/<em>R</em>）、圆锥常数 <em>K</em> 及高次项 <em>A</em><sub>4</sub>, <em>A</em><sub>6</sub>… 描述矢高。无高次项时：<em>K</em> = 0 为球面，−1 &lt; <em>K</em> &lt; 0 为长椭球面，<em>K</em> &gt; 0 为扁椭球面，<em>K</em> = −1 为抛物面，<em>K</em> &lt; −1 为双曲面。叠加高次项后，即使 <em>K</em> = 0 也须按完整多项式计算各径向位置矢高。</dd>
          <dt>柱面与复曲面</dt><dd>柱面沿母线为直线、垂直母线为圆弧；复曲面（Toric，俗称轮胎镜）两个正交主方向曲率不同。测量须分别沿两个主方向取截线或全口径面形。</dd>
          <dt>自由曲面与衍射复合面</dt><dd>自由曲面无旋转对称轴，须在工件上标明 X、Y 方向与原点；衍射非球面（DOE）需区分基底面形与微结构光栅。</dd>
        </dl>
        <h4>离轴件的坐标变换与判读</h4>
        <p>离轴镜段的机械中心偏离母轴，须先将母面方程变换到工件坐标，明确底面、外圆和方向标记的约束。检测配准时严禁用“自由拟合（Best-fit）”掩盖真实的曲率偏差或偏心，应按图样固定基准并单独验收半径、定向与面形。</p>
        <p><span class="origin confirm">需确认</span> 名义曲面版本、坐标和符号约定、有效口径定义与拟合约束。</p>
        <p class="related-links"><a href="#inspection-radius">曲率与定向检测</a> · <a href="#inspection-figure">面形与有效口径</a></p>
      `),
      entry("principle-stock-datum", "毛坯验证与平面基准建立", "以可复现的支撑、定位和余量传递工件坐标", "来料 毛坯 基片 平面度 平行度 夹具 自重 装夹变形 定位 计量", `
        <h4>来料决定后续可加工范围</h4>
        <p>来料时核对牌号、批次与材质证明，定位表面及内部缺陷（气泡、条纹、夹杂、应力双折射），判断缺陷深度是否落在成品通光区或可去除余量之外。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/datum.svg" alt="圆形元件的俯视图和剖视图展示支撑点、侧向定位和底部基准要素" loading="lazy" width="640" height="300"><figcaption>一种定位示意。实际支撑布局按几何、刚度和检测姿态验证。</figcaption></figure>
        <h4>建立基面与检验基准</h4>
        <p>平面度评价表面自身形状，平行度与垂直度则引用图样基准。基准面与装夹工装须清洁、无颗粒垫入，保证每次翻面或转序都能复现同一几何参考。</p>
        <h4>识别装夹变形与自重影响</h4>
        <p>颗粒、夹爪载荷或不当点支撑会直接压弯薄件或大口径件。若读数随重装、旋转或夹持力变化，先排查支撑重复性与粘接应力（上盘/下盘弹变），再判定真实加工误差。</p>
        <p><span class="origin confirm">需确认</span> 材质等级、基准标记位置、加工余量及测量支撑姿态。</p>
        <p class="related-links"><a href="#stage-cnc-asphere">CNC 装夹与坐标核对</a> · <a href="#stage-classic-polish">古典抛光的上盘与下盘</a> · <a href="#inspection-geometry">几何公差检测</a></p>
      `),
      entry("principle-cnc", "CNC 光学铣磨与外形成型", "从理论轮廓求取刀路，控制损伤层和加工余量", "数控 光学磨削 金刚石 砂轮 对刀 刀补 找平 外径 倒角 SSD", `
        <h4>刀具中心轨迹与轮廓精度</h4>
        <p>数控系统根据配准后的理论轮廓、目标余量与金刚石磨轮几何半径计算刀具中心轨迹。粗磨快速成形，精磨接近目标轮廓并降低粗糙度；典型精铣磨面形轮廓精度在数微米至十余微米量级（经验量级，示例不作判据）。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/cnc.svg" alt="等效圆形磨具的刀具中心轨迹、当前接触区、待去除层及目标轮廓" loading="lazy" width="640" height="300"><figcaption>磨具中心轨迹由接触目标与刀具几何共同决定。图中轮廓和去除层厚度经过示意放大。</figcaption></figure>
        <h4>亚表面损伤（SSD）与余量控制</h4>
        <p>固结金刚石磨削光学玻璃时，单颗磨粒同时伴随微切削与微脆性破碎，会在表面下方留下肉眼不可见的微裂纹层（亚表面损伤 SSD）。工序留量必须大于该级磨削的最大损伤深度，避免后续抛光阶段“表面亮了但底子还有微裂纹”。</p>
        <h4>首件核对逻辑</h4>
        <p>加工前核对主轴跳动、砂轮修整与对刀零点；首件用轮廓仪扫描，整体偏移查工件零点与刀补，固定周期纹查走刀步距或主轴振动，局部崩边查出入刀路径与边缘倒角。</p>
        <p><span class="origin confirm">需确认</span> 磨具粒度与结合剂、工序留量及首件轮廓采样策略。</p>
        <p class="related-links"><a href="#inspection-edge">倒角与崩边</a> · <a href="#issue-chips">刀纹与亚表面损伤排查</a></p>
      `),
      entry("principle-spherical-lap", "开球、单轴研磨与古典抛光", "同一球面三道工序的去除逻辑与粒度序列", "开球 球面生成 杯形砂轮 单轴机 古典抛光 全口径 沥青模 研具 光圈 磨粒 修带", `
        <h4>开球生成几何曲率</h4>
        <p>传统开球时，杯形金刚石砂轮的工作圆环与旋转毛坯成一定夹角接触，砂轮有效直径与两轴夹角共同决定生成球面的曲率半径。砂轮磨损会改变接触圆位置，首件须用球径仪复核半径与中心厚。</p>
        <h4>细磨逐级换磨料与损伤层去除</h4>
        <p>单轴机使用匹配曲率的研磨盘与游离磨料逐级细磨。常见微粉粒度序列示例：<strong>W40 → W28 → W14 → W7（或 #320 → #600 → #1200 → #2500）</strong>，经验上每级至少需去除上一级最大磨粒尺寸 2–3 倍的厚度，以彻底清除前序亚表面损伤（经验量级，示例不作判据）。换级时严防粗颗粒串级导致新划痕。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/spherical-lap.svg" alt="凹形工具与凸球面工件截面对比，曲率匹配时可大范围贴合，模面偏平时中心先接近" loading="lazy" width="640" height="300"><figcaption>凸球面与凹形工具的截面示意，间隙经放大。实际接触还受模面顺应性、载荷和运动影响。</figcaption></figure>
        <h4>抛光模贴合与“修带”</h4>
        <p>古典抛光用沥青模（或聚氨酯垫）承载氧化铈等抛光浆料。模面贴合度、相对速度与压力分布决定去除规律：中心与边缘贴合不均会导致球面半径漂移或局部光圈异常。对于小非球面度元件，工艺人员可通过刮修沥青模特定环带（俗称“修带”）或调整摆幅，在古典抛光阶段逐步抛出非球面偏离量。</p>
        <p class="related-links"><a href="#inspection-radius">球面半径测量</a> · <a href="#inspection-fringes">样板条纹判读</a></p>
      `),
      entry("principle-robot", "机器人研磨与子孔径抛光", "控制局部接触，靠可复现的去除斑实现驻留修形", "机器人 机械臂 CCOS CCP 力控 柔顺 工具影响函数 TIF Preston 预斯顿 驻留 气囊", `
        <h4>子孔径局部去除模型</h4>
        <p>多轴机械臂或子孔径平台带动柔性抛光头（如气囊抛光头）在复杂曲面上扫描。接触区远小于工件口径，材料去除遵循 Preston 经验方程：<strong>局部去除率 ≈ k · p · v</strong>（<em>p</em> 为局部压强，<em>v</em> 为相对滑动速度，<em>k</em> 为与基片、磨料、垫及温度相关的工艺系数）。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/robot.svg" alt="局部磨抛头对曲面加载，去除斑在扫描路径的相邻位置重叠" loading="lazy" width="640" height="300"><figcaption>去除斑是固定条件下的去除分布。轨迹重叠与各处驻留共同决定总去除量。</figcaption></figure>
        <h4>工具影响函数（TIF）与驻留时间</h4>
        <p>先在代表性试样上标定单位时间的去除斑（即工具影响函数 TIF），再将实测面形误差图与 TIF 做反卷积计算，求出各坐标点的非负驻留时间（或扫描速度）。边缘跨界、大曲率变化区须修正局部压强与有效接触面积，避免边缘滚降。</p>
        <h4>常见异常定位</h4>
        <p>整体修深/修浅查 TIF 标定与浆料浓度；沿轨迹方向的周期性中频波纹查步距规划、速度波动与主轴偏摆；边缘塌边查工具超行程与边界压强。</p>
        <p><span class="origin confirm">需确认</span> 抛光头尺寸与载荷窗口、TIF 复标周期及边缘超行程策略。</p>
        <p class="related-links"><a href="#equipment-polishing">机械臂磨抛设备</a> · <a href="#issue-figure">面形不收敛排查</a></p>
      `),
      entry("principle-ring", "环磨与环形抛光（环抛）", "环形浮动抛光的同向旋转机理、校正板修形与 Preston 方程", "环磨 环抛 环形抛光 连续抛光 环形浮动抛光 沥青盘 校正板 修盘 保持环 Preston 游离磨料", `
        <h4>什么是环磨与环抛</h4>
        <p><strong>环磨：</strong>在结构与环抛机相近的环形研磨盘（常见为铸铁盘或玻璃盘）上，配游离磨料对平面件进行粗磨与细磨，消除铣磨痕迹并控制厚薄差，是环抛的前道工序。</p>
        <p><strong>环抛（全称“环形抛光”，又称“连续抛光”“环形浮动抛光”）：</strong>核心特征是环形沥青抛光盘、大型校正板（修盘环）与工件保持环在<strong>同向旋转中自由浮动</strong>。沥青在室温下具有粘弹性流变特性，校正板在旋转过程中实时修整沥青盘的平面度，工件则贴合在被实时修平的盘面上，依据 Preston 方程实现高平面度、低表面粗糙度的连续批量抛光。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/ring.svg" alt="环形工作盘俯视图展示装有工件的载具、修整环和相对转动方向" loading="lazy" width="640" height="300"><figcaption>环形工作盘与校正板、工件载具同向转动示意。校正板位置用于调节盘面凹凸状态。</figcaption></figure>
        <h4>盘面修形与工艺反馈</h4>
        <p>当沥青盘面呈现微凸或微凹时，会直接复刻到工件上导致整体光圈偏正或偏负；工艺上通过调整校正板径向位置、转速比及环境温度来维持盘面平直。批量件同向弯曲查盘形与温控，少数件出现散点划伤先查保持环洁净度与磨料串级。</p>
        <p><span class="origin confirm">需确认</span> 盘面材质与沟槽形式、校正板调盘规程、翻面保护与浆料控温范围。</p>
        <p class="related-links"><a href="#equipment-grinding">环磨环抛设备</a> · <a href="#inspection-roughness">粗糙度与纹理</a></p>
      `),
      entry("principle-mrf", "磁流变抛光（MRF）", "磁场调节液带流变性质，利用剪切实现毫米级确定性修形", "磁流变精修 磁流变加工 MRF 铁磁颗粒 颗粒链 剪切 液带 切入 去除函数", `
        <h4>液带形成与剪切去除</h4>
        <p>磁流变抛光液由铁磁微粒、载液与纳米磨料（如氧化铈、金刚石）组成。工作轮将抛光液带入强磁场区，悬浮液在毫秒级时间内屈服应力剧增形成弹性“液带”；工件浸入液带后，在高速剪切流作用下产生无亚表面损伤的确定性局部去除，典型去除斑尺度在<strong>毫米至厘米量级</strong>（经验量级，示例不作判据）。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/mrf.svg" alt="轮式磁流变系统的工件、工作轮、磁场发生单元、液带与局部去除斑" loading="lazy" width="640" height="300"><figcaption>工件与局部液带接触。液带随工作轮运动，去除区域依工件姿态和工作条件变化。</figcaption></figure>
        <h4>闭环修形与残液控制</h4>
        <p>先在试样上标定去除斑，将实测误差图与工件坐标配准后生成驻留程序。MRF 对中低频面形误差修正能力极强，可将面形收敛至 λ/20 以下甚至更高水平（视材料与前序状态而定）。加工后必须彻底清除铁磁残液再进行干涉复测，防止残液影响反射率或造成二次划伤。</p>
        <p><span class="origin confirm">需确认</span> 抛光液与基片/膜层相容性、液带切入深度及残液清洗验证方法。</p>
        <p class="related-links"><a href="#equipment-mrf">磁流变设备与操作</a> · <a href="#issue-mrf">磁流变异常排查</a></p>
      `),
      entry("principle-ibf", "离子束修形（IBF）", "真空非接触物理溅射，实现纳米级确定性面形收敛", "离子束 IBF 真空 物理溅射 束流 去除斑 驻留 空间频率 误差图", `
        <h4>真空非接触溅射</h4>
        <p>在真空腔内，由离子源引出的准直离子束轰击工件表面，通过动量传递将表面原子物理溅射逸出。整个过程<strong>无机械接触载荷</strong>，彻底避免了边缘滚降与夹持变形对修形的干扰，典型束斑直径在<strong>数毫米至十余毫米量级</strong>（取决于光阑与工况，示例不作判据）。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/ibf.svg" alt="真空腔内离子源以束斑轰击工件，表面溅出粒子并随相对扫描移动加工位置" loading="lazy" width="640" height="300"><figcaption>局部溅射和相对扫描。示意粒子方向用于区分入射束与逸出材料。</figcaption></figure>
        <h4>适用边界与数据闭环</h4>
        <p>IBF 去除速率较低（通常适合亚微米级残差修正），但稳定性极高，常用于将非球面、离轴件或大口径平面收敛至纳米级 RMS 精度。由于不改变高频微观粗糙度或对部分材料有微弱粗糙化，前序抛光必须已达到要求的粗糙度水平；曲率陡峭工件须修正不同入射角下的束斑去除函数。</p>
        <p><span class="origin confirm">需确认</span> 束斑光阑规格、真空兼容工装、曲率入射角修正表及可修正空间频带。</p>
        <p class="related-links"><a href="#equipment-polishing">离子束设备</a> · <a href="#inspection-figure">面形复测</a></p>
      `),
      entry("principle-coating", "真空光学镀膜", "以膜层厚度和折射率控制反射、透射与偏振", "增透膜 高反膜 分光膜 薄膜干涉 光学厚度 IBS IAD 光谱 膜应力 见证片", `
        <h4>多光束干涉与偏振分离</h4>
        <p>光线在高低折射率交替膜层的界面发生多次反射与透射，各反射光束之间的光程差决定特定波段的相长（高反）或相消（增透）干涉。斜入射时，p 偏振与 s 偏振的有效折射率不同，设计及光谱检测均须严格匹配实际工作入射角与偏振态。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/coating.svg" alt="一束斜入射光在高低折射率膜层间产生多路反射，并形成透射光" loading="lazy" width="640" height="300"><figcaption>不同界面反射分量叠加。层厚和光路角度已作示意，膜层数量依设计确定。</figcaption></figure>
        <h4>沉积工艺与膜层应力</h4>
        <p>常用工艺包括真空热蒸发、离子辅助沉积（IAD，提高膜层致密度与环境稳定性）以及离子束溅射（IBS，适合超高反射率、低损耗与高激光损伤阈值应用）。膜层内应力会使薄基片产生弯曲（典型表现为球面光圈变化），评估时须在相同支撑与有效口径下对比膜前与膜后干涉图。</p>
        <p><span class="origin confirm">需确认</span> 待镀面别与遮蔽区、见证片同炉代表性及膜前/膜后面形对比条件。</p>
        <p class="related-links"><a href="#inspection-coating">膜层光谱检测</a> · <a href="#inspection-lidt">激光损伤报告</a></p>
      `)
    ],
    symbols: [
      entry("symbol-size", "尺寸、上下偏差、倒角与参考尺寸", "⌀、±、C、R 与括号", "D H 外径 厚度 角度 C倒角 参考值", `
        <dl>
          <dt>⌀ / Ø</dt><dd>直径符号；D 常作工序表直径简称，H 或 T 常见于厚度或高度，以图样图例为准。</dd>
          <dt>± 与上下偏差</dt><dd>上下限为标称值加上偏差；未注公差时查图样通用公差说明。</dd>
          <dt>C 与 R</dt><dd>C 常表示 45° 倒角（需区分倒角边长与投影方向）；R 可表示结构圆角半径或光学曲率半径，依箭头指向栏目确定。</dd>
          <dt>括号尺寸 ( )</dt><dd>表示参考尺寸，通常仅作信息参考而不作为独立放行判据。</dd>
        </dl>`),
      entry("symbol-geometric", "形位公差框与几何基准", "平面度、平行度、垂直度、圆度、圆柱度", "GPS GD&T 基准 ⊥ ∥ ▱ ⌭ 位置度 跳动 A B", `
        <dl>
          <dt>平面度（▱）</dt><dd>被控表面自身须位于相距公差值的两平行理想平面之间，不涉及外部基准。</dd>
          <dt>平行度（∥）与垂直度（⊥）</dt><dd>约束表面或轴线相对于指定基准的方向关系，评价前必须先按图样建立基准。</dd>
          <dt>圆度（○）与圆柱度（⌭）</dt><dd>圆度评价单一截面，圆柱度同时评价整个圆柱面的圆度、直线度与锥度，须覆盖周向与轴向。</dd>
          <dt>基准字母与公差框</dt><dd>按格顺序读取：特征符号、公差值、修饰符及主/次/三级基准字母。</dd>
        </dl>
        <p class="related-links"><a href="#source-gps">几何公差与基准参考</a></p>`),
      entry("symbol-optical", "光学设计参数、面形与有效口径", "R、K、CA、EFL、PV、RMS、N / ΔN 与 λ", "矢高 曲率 非球面 常数 有效区 CA 焦距 波前 光圈", `
        <dl>
          <dt>R、K 与 CA</dt><dd><em>R</em> 为顶点曲率半径，<em>K</em> 为圆锥常数，CA 为有效光学口径（Clear Aperture），面形与疵病通常仅在 CA 内严格判定。</dd>
          <dt>EFL 与 BFL</dt><dd>EFL 为有效焦距，BFL 为后焦距；离轴元件须核对光轴与参考面定义。</dd>
          <dt>PV 与 RMS</dt><dd>PV 为有效口径内误差峰谷值（受局部孤立噪声影响大），RMS 为均方根误差（与光学系统波前像差直接相关）。两者均受参考面、口径与去项影响。</dd>
          <dt>λ 与光圈 N / ΔN</dt><dd>λ 为测试波长（行业常规默认 632.8 nm He-Ne 激光或 546.1 nm 绿光，以图样为准）。在 GB/T 2831 中，<em>N</em> 表示总光圈数，<em>ΔN</em> 表示局部光圈偏差（1 个牛顿环条纹间距对应 λ/2 表面高度差）。</dd>
        </dl>
        <p class="related-links"><a href="#source-china-optics">中国光学国标</a> · <a href="#source-optical-quality">国际面形标准</a></p>`),
      entry("symbol-texture", "纹理、疵病与观察倍率", "Ra、Rq、Sa、Sq、Scratch–Dig 与 B / 5 级", "粗糙度 光洁度 划伤 麻点 疵病 轮廓参数 面参数 目视 GB/T 1185 MIL-PRF-13830B ISO 10110-7", `
        <dl>
          <dt>Ra、Rq 与 Sa、Sq</dt><dd>Ra/Rq 为二维线轮廓算术平均/均方根偏差；Sa/Sq 为三维面形貌算术平均/均方根偏差。比较数据时须注明物镜倍率、视场大小与去形滤波带宽。</dd>
          <dt>Scratch–Dig（美军标 MIL-PRF-13830B）</dt><dd>如 40-20、20-10。前位数是等效亮度比对等级（非物理宽度），后位数是允许最大麻点直径的 100 倍（单位 0.01 mm，如 20 即 0.20 mm）。</dd>
          <dt>面积与级数法（GB/T 1185 / ISO 10110-7）</dt><dd>GB/T 1185-2006 采用代号 <code>B</code>（个数×级数）；ISO 10110-7 采用代号 <code>5/ N×A</code>（按缺陷面积平方根 <em>A</em> = √Area 分级）。详见<a href="#inspection-cosmetics">光洁度评级与表面疵病</a>。</dd>
        </dl>`),
      entry("symbol-coating", "膜层、光学材料与激光指标", "Rp / Rs、T、LIDT、GDD、折射率与阿贝数", "光谱 反射率 透射率 偏振 p s J/cm² fs 阿贝数 波长", `
        <dl>
          <dt>R<sub>p</sub> / R<sub>s</sub> 与 T</dt><dd>p 偏振（电场在入射面内）与 s 偏振（电场垂直入射面）的反射率及透射率，须在规定工作波段与入射角下测定。</dd>
          <dt>LIDT 与能量面密度</dt><dd>激光诱导损伤阈值（单位常为 J/cm² 或 W/cm²），必须同时注明波长、脉宽、重复频率、光斑直径及损伤判据（如 ISO 21254）。</dd>
          <dt>GDD</dt><dd>群延迟色散（fs²），用于超快飞秒激光镜片的色散控制。</dd>
          <dt>n<sub>d</sub> / V<sub>d</sub></dt><dd>d 线（587.6 nm）折射率与阿贝数，是光学玻璃牌号的核心基础参数。</dd>
        </dl>`)
    ],
    inspections: [
      entry("inspection-index", "常见误判与交接核对", "8 项现场高频误区，展开查看判定依据", "误判 平行度 球面半径 去焦度 自由拟合 2倍关系 研磨面 小视场 见证片 膜应力", `
        <details class="check-question"><summary>1. 平行度放行：单面平面度合格 ≠ 平行度合格</summary>
          <p>窗口片两面各自平面度均可达 λ/10，但两面之间可能存在较大楔角。必须按图样建立基准面评价另一面的平行度或直接测透射波前楔角。<a href="#inspection-geometry">查几何公差检测</a></p></details>
        <details class="check-question"><summary>2. 球面半径放行：去焦度残差合格 ≠ 曲率半径合格</summary>
          <p>干涉仪默认勾选“Remove Power（去焦度）”后，只显示球面的局部形状误差，把半径偏差完全去掉了。球面半径 R 必须单独用球径仪或干涉仪猫眼-共焦位置法测定。<a href="#inspection-radius">查半径测量</a></p></details>
        <details class="check-question"><summary>3. 非球面/离轴件：自由拟合（Best-fit）掩盖偏心与倾斜</summary>
          <p>轮廓仪或干涉软件开启自由拟合时，会把工件真实的偏心、倾斜或顶点半径偏差吸收进平移/旋转参数里，导致报告虚高。非球面定心与面形必须按图样固定基准坐标评价。<a href="#principle-offaxis">查坐标变换</a></p></details>
        <details class="check-question"><summary>4. 干涉报告单位混淆：表面高度（Surface）与波前误差（WFE）差两倍</summary>
          <p>单次正入射反射测量时，表面凹陷 Δh 会使光程往返变化 2Δh（即 WFE = 2 × Surface）。读图或换算 PV/RMS 时务必先确认软件输出的是“Surface”还是“Wavefront”。<a href="#inspection-figure">查面形测量</a></p></details>
        <details class="check-question"><summary>5. 工艺阶段错配：研磨面直接送激光干涉仪测量</summary>
          <p>粗磨或细磨表面粗糙度大、散射强，无法形成有效干涉条纹（除非使用长波长红外干涉仪或掠入射）。研磨阶段应使用球径仪、三坐标或接触/光学轮廓仪。<a href="#inspection-element-matrix">查元件选型表</a></p></details>
        <details class="check-question"><summary>6. 粗糙度代表性：小视场 Sq 合格 ≠ 全口径表面质量合格</summary>
          <p>白光干涉仪（如 10×/20× 物镜）或 AFM（10×10 μm）仅代表微区高频粗糙度，无法反映毫米级刀具轨迹周期纹（中频误差 PSD）。须按特征尺度匹配仪器与采样点。<a href="#inspection-roughness">查粗糙度与 PSD</a></p></details>
        <details class="check-question"><summary>7. 镀膜光谱验收：未核对工作入射角与 p/s 偏振态</summary>
          <p>斜入射分光膜或偏振片在 0° 正入射下测出的谱线与 45° 工作角差异巨大；未区分 Rp/Rs 的平均光谱无法代表偏振性能。<a href="#inspection-coating">查光谱检测</a></p></details>
        <details class="check-question"><summary>8. 膜应力评估：膜前膜后测量条件不一致</summary>
          <p>评价镀膜应力引起的面形变化时，膜前与膜后必须采用完全一致的支撑方式、有效口径（CA）及去项条件（通常不可随意去焦度）。<a href="#stage-coating">查光学镀膜</a></p></details>
      `),
      entry("inspection-element-matrix", "按元件类型选粗检与终检方法", "覆盖平面、球面与各类非球面的检测选型及行业典型精度量级", "选型 平面 球面 抛物面 椭球面 双曲面 高次非球面 粗检 终检 典型指标 PV RMS 粗糙度", `
        <p>不同元件在工序粗检（成形/研磨）与成品终检（抛光/精修后）选用的仪器与核心指标如下。表中典型精度为公开行业量级示例，<strong>不作为具体产品判据</strong>。</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>元件类型</th>
                <th>工序粗检（成形 / 研磨）</th>
                <th>成品高精度终检（抛光 / 精修）</th>
                <th>核心检测指标</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>平面窗口 / 平晶</th>
                <td>高度规/千分尺、平板比较、样板条纹（抛光初检）</td>
                <td>平面激光干涉仪（配参考平晶）</td>
                <td>平面度（N/ΔN 或 PV/RMS）、平行度/楔角、透射波前</td>
              </tr>
              <tr>
                <th>球面透镜 / 反射镜</th>
                <td>球径仪、千分尺、光圈球面样板</td>
                <td>激光干涉仪（配透射球）＋定心仪</td>
                <td>曲率半径 R、光圈 N/ΔN（PV/RMS）、中心厚、偏心</td>
              </tr>
              <tr>
                <th>抛物面镜</th>
                <td>三坐标（CMM）、轮廓仪</td>
                <td>激光干涉仪（利用焦点-平行光自准直光路或 CGH）</td>
                <td>顶点半径与矢高、中心厚、反射波前 PV/RMS、形位公差</td>
              </tr>
              <tr>
                <th>椭球面镜</th>
                <td>三坐标（CMM）、轮廓仪</td>
                <td>激光干涉仪（利用双焦点共轭光路或 CGH）</td>
                <td>长/短轴参数与矢高、中心厚、反射波前 PV/RMS、形位公差</td>
              </tr>
              <tr>
                <th>双曲面 / 高次非球面</th>
                <td>三坐标（CMM）、非球面轮廓仪</td>
                <td>激光干涉仪 + CGH 补偿板 / 子孔径拼接 / 高精度轮廓仪</td>
                <td>矢高残差、有效口径内面形 PV/RMS、中心厚与基准公差</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h4>行业典型精度量级参考（示例，不作判据）</h4>
        <ul>
          <li><strong>面形 PV / RMS（632.8 nm）：</strong>常规精密元件通常在 PV λ/4–λ/10 量级；高精度球面/非球面经 MRF/IBF 精修后常见 PV λ/10–λ/20（RMS λ/50 量级）；高精度标准平晶平面度可达 PV λ/20–λ/40 量级。</li>
          <li><strong>微观粗糙度：</strong>普通光学玻璃精抛典型 0.5–1.5 nm Ra/Sq；半导体与超精密激光光学（熔石英、微晶玻璃、ULE）经超光滑抛光可达 0.15–0.3 nm Sq 量级。</li>
          <li><strong>表面光洁度：</strong>常规成像元件常见 60-40 至 40-20；激光与高精密元件常见 20-10 至 10-5（MIL-PRF-13830B）。</li>
        </ul>
      `),
      entry("inspection-material", "基片牌号、完整性与内部缺陷", "核对批次、证书、缺陷分布及适用的材料性能", "材质证明 气泡 内含物 裂纹 均匀性 条纹 双折射 折射率", `
        <dl>
          <dt>目的</dt><dd>确保材质牌号与内部质量满足设计及加工要求，筛除后续难以去除的内部缺陷。</dd>
          <dt>方法和设备</dt><dd>核对料号、批次与材质证明；用反射/透射检验台、偏光应力仪（查应力双折射）或激光干涉仪（查光学均匀性与条纹）。</dd>
          <dt>记录</dt><dd>记录检验方向、有效区及缺陷定位照片，关联原材料批号与证书编号。</dd>
        </dl>`),
      entry("inspection-dimensions", "外径、中心厚与指定位置厚度", "确定空间位置、测量方向和接触条件", "尺寸公差 边厚 卡尺 千分尺 三坐标 CMM 间距", `
        <dl>
          <dt>目的</dt><dd>核查加工余量、机械装配配合与光学中心厚；区分通光口径、机械外径、中心厚及边厚。</dd>
          <dt>设备与测点</dt><dd>外径千分尺、低测力测厚仪、非接触测厚仪或三坐标（CMM）。外径须在多个高度与方位测量并避开倒角；曲面厚度须对准指定光轴与顶点。</dd>
          <dt>精度与记录</dt><dd>测前校准零位与标准件，记录支撑姿态、温度、仪器编号及关键点实测值。</dd>
        </dl>`),
      entry("inspection-geometry", "平面度、平行度、垂直度与圆柱度", "选择合适的几何基准、采点和评定算法", "形位 端面 外圆 三坐标 圆柱度仪 平台 千分表", `
        <dl>
          <dt>目的与设备</dt><dd>验证端面形状与基准方向关系，常用三坐标（CMM）建立基准并扫描，或用高精度圆柱度仪/平台比较测头。</dd>
          <dt>平面度与平行度</dt><dd>平面度独立评定单个表面的形状。指定基准平面时，被测平面的平行度公差带由两片平行于该基准的平面限定。评定前按图样和检验计划建立基准，并记录支撑、夹紧与测区。</dd>
          <dt>记录</dt><dd>保存采样分布、拟合算法、基准顺序、程序版本与超差位置。</dd>
        </dl>
        <p class="related-links"><a href="#inspection-window-handoff">双面窗口片交接案例</a> · <a href="#source-gps">几何公差标注与检测依据</a></p>`),
      entry("inspection-window-handoff", "双面窗口片交接案例", "从环磨交接到终检，核对测点、测量基准和放行记录", "双面窗口片 平行平板 环磨 环抛 平面度 平行度 厚薄差 楔角 A面 B面 复测 假合格", `
        <p><strong>现场问题</strong>　环抛后的两面平面度均合格，B 面相对 A 基准的平行度初测超差。先复现装夹与基准，再判断能否放行。</p>
        <p class="notice">工件、图样、工艺卡编号、量值及判定规则均为教学示例。实际转序和终检使用对应的有效受控文件。</p>

        <h4>读图并建立测量基准</h4>
        <p>示例工件 W01-01，图样 W-01 Rev.02，外径 Ø50 mm。图样将 A 面指定为基准要素，要求 A、B 两面的平面度分别 ≤ 2.0 μm，B 面相对基准 A 的平行度 ≤ 3.0 μm。本例图样明确把两项几何评定限定在各面中心 Ø44 mm 的圆形区域。实际使用时，分别核对图样标注的几何测区和光学有效口径。</p>
        <p>以 B 面朝上统一读图方位，用非光学边缘上的记号识别 +X。按检验计划清洁 A 面和支撑接触处，恢复规定支撑姿态并建立基准 A。换站或重新装夹时，复核面别、方向、支撑配置和程序版本。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/window-handoff.svg" alt="从 B 面观察双面窗口片，中心及 X、Y 正负方向各 20 毫米处为五个测厚点，剖面显示 A 面建立基准、B 面受检" loading="lazy" width="640" height="360"><figcaption>五点厚度用于比较加工前后的厚度分布。检验计划另行规定几何评定的采点、支撑和测量程序。</figcaption></figure>

        <h4>环磨交给环抛的记录</h4>
        <p>按示例环磨工艺卡 G-01 Rev.02，五点厚度均应在 5.030～5.060 mm，最大厚差 ≤ 0.006 mm，并按工艺卡核查细磨表面状态。按相同面别、方位及测力条件记录下表，接收方据此复核余量和厚薄分布。</p>
        <p><strong>交接单 H-01</strong>　工件 W01-01，工艺卡 G-01 Rev.02，A 面向下，+X 记号朝记录图右方，支撑配置 S-01，测厚仪 T-01，零位复核通过。</p>
        <table>
          <caption>工件 W01-01 五点测厚记录（mm）</caption>
          <thead><tr><th scope="col">点位</th><th scope="col">环磨交接</th><th scope="col">抛后复测</th></tr></thead>
          <tbody>
            <tr><th scope="row">P0 中心</th><td>5.044</td><td>5.003</td></tr>
            <tr><th scope="row">PX−</th><td>5.042</td><td>5.001</td></tr>
            <tr><th scope="row">PX+</th><td>5.046</td><td>5.005</td></tr>
            <tr><th scope="row">PY−</th><td>5.043</td><td>5.002</td></tr>
            <tr><th scope="row">PY+</th><td>5.044</td><td>5.003</td></tr>
          </tbody>
        </table>
        <p><strong>交接结论</strong>　环磨五点厚度均在本例的工序范围内，最大厚差为 0.004 mm，表面状态按工艺卡检查合格，交环抛。随件记录工件标识、工艺卡版次、面别与 +X 记号、支撑配置、量具编号及零位核查结果。</p>

        <h4>环抛后复验与终检判断</h4>
        <ol>
          <li><strong>查首测记录。</strong>B 对 A 的平行度首测 4.7 μm，但记录缺少支撑配置。保留首测数据，暂停签核。核对 A、B 面与 +X 记号，清洁支撑和基准要素，依检验计划复装、复核参考件并重建基准 A。</li>
          <li><strong>复测三个独立项目。</strong>用经确认具备所需测量能力的面测量系统，分别评定 A、B 面平面度。计算 B 对 A 的平行度时，在规定测区内用相对基准 A 的公差带评定 B。B 面单独去倾斜后的面形结果只用于相应的独立项目。</li>
          <li><strong>比对异常位置。</strong>五点测厚仍显示 +X 比 −X 厚 0.004 mm，可用来找复查方向。平行度以含基准 A 的面测量报告判定。若图样另规定楔角或透射波前，分别按对应项目核对。</li>
        </ol>
        <p><strong>复测条件</strong>　图样 W-01 Rev.02，检验程序 GEO-W01 Rev.02，测量系统 M-01，支撑配置 S-02，A 基准已重建。保留同一 Ø44 mm 评价区的原始面数据与位置图。</p>
        <table>
          <caption>终检报告 GEO-01 摘录（μm）</caption>
          <thead><tr><th scope="col">图样项目</th><th scope="col">限值</th><th scope="col">复测</th><th scope="col">结论</th></tr></thead>
          <tbody>
            <tr><th scope="row">A 面平面度</th><td>2.0</td><td>1.2</td><td>合格</td></tr>
            <tr><th scope="row">B 面平面度</th><td>2.0</td><td>1.5</td><td>合格</td></tr>
            <tr><th scope="row">B 对 A 平行度</th><td>3.0</td><td>4.5</td><td>超差</td></tr>
          </tbody>
        </table>
        <p>本例各项报告的扩展测量不确定度 U 均为 0.3 μm（覆盖因子 k = 2）。示例检验计划约定，实测值加 U 仍在上限内时判合格，实测值减 U 已超过上限时判超差，跨限时复核。A、B 平面度按此规则合格，B 对 A 平行度的 4.5 − 0.3 = 4.2 μm 仍高于 3.0 μm。<strong>该工件暂不放行。</strong>保存首测和复测原始数据、基准建立和支撑记录及异常方位，交工艺和质量人员评审返工余量及后续复验要求。</p>
        <p class="related-links"><a href="#source-gps">平面度、平行度和基准的出处</a> · <a href="#inspection-dimensions">厚度测量</a> · <a href="#inspection-figure">面形与透射波前</a> · <a href="#inspection-release">放行记录</a></p>`),
      entry("inspection-edge", "倒角、外形、缺口与崩边", "确认功能区域边界及装配接口", "边缘 轮廓投影 影像仪 崩口 方位 机械接口 倒角", `
        <dl>
          <dt>目的与设备</dt><dd>核查外廓、保护倒角、定位缺口方位及边缘崩缺；常用影像仪、轮廓投影仪配合斜照照明观察。</dd>
          <dt>执行与记录</dt><dd>在规定方位多截面测量（区分倒角斜面宽与投影边长）；记录崩口尺寸、所在面及距有效口径的安全距离。</dd>
        </dl>`),
      entry("inspection-radius", "曲率半径、矢高与光学定心", "由支承环矢高判定整件轴线关系", "R K 偏心 倾斜 楔角 光轴 曲率 母面坐标 定心 球径仪 球面曲率计 球径规 矢高 环规", `
        <dl>
          <dt>球径仪原理与换算</dt><dd>在标准平晶上定零后，用标定支承环测球面中心相对环平面的矢高 <em>h</em>。设有效支承半径为 <em>a</em>，由球几何得半径大小 <strong>|<em>R</em>| = (<em>a</em>² + <em>h</em>²) / (2<em>h</em>)</strong>。实测须计入钢球/环口接触半径修正，浅球面（<em>h</em> 极小）对零位漂移极为敏感，需多次复零。</dd>
          <dt>非球面或离轴件</dt><dd>单一矢高无法约束非球面形状，须采集多条截线或三维点云，在固定基准坐标下与理论面比对残差。</dd>
          <dt>定心与偏心测量</dt><dd>以机械外圆或基准轴旋转工件，用反射/透射式光学定心仪测定光轴偏心或倾斜，复装排查夹头跳动误差。</dd>
        </dl>`),
      entry("inspection-fringes", "样板条纹与光圈的判读", "辨认空气楔、整体曲率差和局部条纹弯曲", "平晶 样板 光圈 N ΔN 局部光圈 牛顿环 条纹 空气楔 曲率差 球面 光学平板", `
        <p>抛亮表面与标准平面/球面样板贴合形成薄空气隙，单色光照明下产生等厚干涉条纹。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/fringe-reading.svg" alt="两个平面反射条纹示例，左侧等距直条纹，右侧同一条纹在局部偏离直线基准" loading="lazy" width="640" height="300"><figcaption>右图中，虚线连接同一条纹的两端。将条纹偏离虚线的距离与邻近两条亮纹或两条暗纹的间距比较。</figcaption></figure>
        <dl>
          <dt>条纹判读规则</dt><dd>空气楔产生平行直条纹，平面局部偏差看条纹相对参考直线的弯曲量（ΔN）；球面与样板曲率不一致产生同心圆环纹（总光圈 N），环纹扭曲反映局部不规则度（ΔN）。</dd>
          <dt>波长换算示例</dt><dd>单色近正入射空气隙中，相邻两条亮纹（或暗纹）对应 <strong>λ/2</strong> 高度差；条纹相对直线弯曲 1/4 个条纹间距，即对应约 <strong>λ/8</strong> 局部面形高度差（计入样板自身误差后归于工件）。</dd>
        </dl>`),
      entry("inspection-figure", "面形、反射/透射波前与有效口径", "粗形轮廓到全口径精密复测与光路系数", "PV RMS CA WFE 干涉 CGH 面型 面形 波前 去项 遮罩 OPD 2倍", `
        <figure class="technical-figure"><img src="./assets/diagrams/interferometer.svg" alt="菲索激光干涉仪测量平面、球面及搭配 CGH 测量非球面的光路示意" loading="lazy" width="640" height="300"><figcaption>激光干涉仪常用参考平晶、透射球或 CGH 补偿元件构成零位测试光路。</figcaption></figure>
        <dl>
          <dt>粗检与光学干涉的边界</dt><dd>粗磨/细磨面散射强，应采用三坐标或轮廓仪测矢高；抛光至可稳定形成干涉条纹后转入激光干涉仪测量。</dd>
          <dt>各面型零位光路</dt><dd>平面配参考平晶；球面配曲率/孔径匹配的透射球；抛物面/椭球面可利用共轭焦点或自准直光路；高次非球面与自由曲面常配计算全息元件（CGH）或子孔径拼接。</dd>
          <dt>OPD 与表面高度换算</dt><dd>干涉仪比较测试光与参考光相位并输出光程差（OPD / WFE）。单次近法向反射时，表面高度变化 <em>Δh</em> 产生 2<em>Δh</em> 的光程差（即比例系数 0.5）；透射窗口则受两表面形状、材料均匀性与折射率影响。</dd>
          <dt>跨工序/跨设备复测规范</dt><dd>必须固定相同的有效口径（CA）、支撑姿态、测试波长、去项方式（Piston/Tilt/Power）与空间滤波，确保修形前后面形或膜前膜后数据可比。</dd>
        </dl>
        <p class="related-links"><a href="#equipment-figure">面形检测设备</a> · <a href="#source-optical-quality">光学面形参考</a></p>`),
      entry("inspection-roughness", "粗糙度、中频纹理与空间频率", "从整面起伏到局部微观形貌，按特征尺度选仪器", "Ra Rq Sa Sq PSD AFM 原子力显微镜 白光干涉 共焦 显微轮廓仪 高频 中频 功率谱密度", `
        <dl>
          <dt>特征尺度与空间频率</dt><dd>空间频率等于波纹周期的倒数（如 2 mm 周期的刀路纹对应 0.5 mm⁻¹）。检测视场须容纳多个完整周期，采样间距须满足奈奎斯特采样要求。全口径干涉仪看低频面形，中频波纹用带宽滤波或轮廓仪，微区粗糙度用白光干涉仪（如 10×/20×）或原子力显微镜（AFM，如 10×10 μm）。</dd>
          <dt>功率谱密度（PSD）</dt><dd>PSD 定量表征不同空间频率上的能量分布，谱峰直接对应周期性加工纹路。对比报告前须核对一维/二维定义、去形阶次、加窗与有效带宽。</dd>
          <dt>记录规范</dt><dd>保存原始形貌图、物镜倍率/探针型号、采样间距、滤波截止波长及测点位置。</dd>
        </dl>
        <p class="related-links"><a href="#equipment-texture-look">纹理与外观设备</a></p>`),
      entry("inspection-cosmetics", "光洁度评级与表面疵病", "MIL-PRF-13830B、GB/T 1185 与 ISO 10110-7 评级体系对照及检验要点", "光洁度 表面疵病 划伤 麻点 气泡 砂眼 崩边 scratch dig 40-20 20-10 80-50 GB/T 1185 ISO 10110-7 MIL-PRF-13830B 暗场", `
        <p>光学表面光洁度（表面疵病）评价擦痕、麻点、破边等局部可见缺陷对散射光、成像对比度和激光损伤阈值的影响。工程图纸常见三大标准体系，各自判定逻辑不同：</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>标准体系</th>
                <th>典型标注</th>
                <th>划痕（擦痕）定义</th>
                <th>麻点（点状缺陷）定义</th>
                <th>评价与检验特点</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>MIL-PRF-13830B<br>（美军标 Scratch–Dig）</th>
                <td><code>60-40</code>、<code>40-20</code>、<code>20-10</code></td>
                <td>前位数（常见 80/60/40/20/10）：<strong>表观亮度等级</strong>（非物理微米宽度），在暗场下与标准限度样板目视比对亮度；数字越小越严格，且限制最大划痕总长（如 ≤ CA/4）。</td>
                <td>后位数：允许最大麻点直径（<strong>单位 0.01 mm</strong>）。例如 <code>20</code> 表示最大直径 0.20 mm，<code>10</code> 表示 0.10 mm；极微细点（约 &lt; 2.5 μm）通常忽略。</td>
                <td>行业通用度高、检验速度快，但划痕目视比对存在一定主观性。</td>
              </tr>
              <tr>
                <th>ISO 10110-7:2017<br>（国际尺寸法）</th>
                <td><code>5/ N × A</code><br>（如 <code>5/ 3×0.16</code>）</td>
                <td colspan="2">原则上不区分划痕与麻点，统一按物理面积评价：<strong><em>A</em> = √缺陷面积（mm）</strong>（等效正方形边长），<em>N</em> 为允许数量；可另加 <code>C</code>（膜层）、<code>L</code>（长擦痕）、<code>E</code>（崩边）。</td>
                <td>完全基于显微几何测量，客观可复现，但全口径定量检验耗时与成本较高。</td>
              </tr>
              <tr>
                <th>GB/T 1185-2006<br>（中国国标）</th>
                <td><code>B N × 级数</code><br>（如 <code>B 3×0.4</code>）</td>
                <td>按划痕宽度及长宽比（长宽比 &gt; 160:1 计为长擦痕）与级数关联。</td>
                <td>以缺陷面积平方根（或等效圆直径）划分级数，支持小疵病按等效面积向大级数折算，并限制密集度。</td>
                <td>新版《光学制图》GB/T 13323-2009 逐步与 ISO 10110 体系衔接（代号 <code>5/</code>）。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h4>常见 Scratch–Dig 等级与典型应用参考（示例，不作判据）</h4>
        <ul>
          <li><strong>80-50：</strong>通用照明透镜、普通保护窗口、非成像聚光系统。</li>
          <li><strong>60-40：</strong>商业标准级成像透镜、常规目视光学元件。</li>
          <li><strong>40-20：</strong>精密成像镜头、机器视觉与显微光学系统。</li>
          <li><strong>20-10 / 10-5：</strong>高功率激光元件、紫外光学、高精度干涉仪及激光谐振腔镜。</li>
        </ul>
        <dl>
          <dt>检验光照与避坑要点</dt>
          <dd><strong>1. 受控暗场照明：</strong>应在暗背景和规定斜照光源（如标准暗场检验灯箱或恒照度强光手电）下，按约定角度与距离观察，区分可擦除颗粒/水痕与永久划伤/针孔。<br>
          <strong>2. 严禁跨标准硬换算：</strong>MIL 划痕号反映视觉散射亮度，ISO/GB 级数反映几何尺寸，两者无法精确数学互换。<br>
          <strong>3. 光洁度 ≠ 粗糙度：</strong>20-10 合格不代表微观粗糙度（Ra/Sq）或激光损伤阈值（LIDT）自动合格，高速激光件须单独规定粗糙度与 LIDT。</dd>
        </dl>
        <p class="related-links"><a href="#source-china-optics">GB/T 1185 国标</a> · <a href="#source-optical-quality">ISO 10110-7 与 MIL 标准</a> · <a href="#source-books-guides">权威文献指南</a></p>`),
      entry("inspection-cleanliness", "工序清洁与清洗后复验", "确认残液、颗粒、油膜与水痕", "MRF 磁流变残留 抛光液 洁净度 水印 磨粒 油斑 清洗", `
        <dl>
          <dt>目的与方法</dt><dd>识别残蜡、磁流变液、抛光粉与水痕，避免误测、擦拭划伤或镀膜脱膜。采用暗场斜照放大目视，必要时配合颗粒计数或接触角检测。</dd>
          <dt>重点部位</dt><dd>MRF 后重点复查轮迹边缘与夹具附近；下盘后重点复查倒角与定位边残蜡。复验合格后方可转入干涉终测或镀膜。</dd>
        </dl>`),
      entry("inspection-coating", "膜层光谱、反射与透射", "按波长、工作角、偏振和取样区域评价", "Rp Rs 光谱 分光光度计 膜厚 耐久性 反射率 透射率", `
        <dl>
          <dt>目的与设备</dt><dd>用带可控入射角与偏振附件的分光光度计验证镀膜工作波段内的反射率 R 与透射率 T。</dd>
          <dt>测量要点</dt><dd>严格匹配工作入射角与 p/s 偏振态，校准基线与参考标准镜（高反/低透件须控制杂散光），核对同炉见证片与实件的批次及位置对应关系。</dd>
        </dl>`),
      entry("inspection-lidt", "激光诱导损伤阈值（LIDT）", "审核试验条件、证据链和阈值定义", "脉宽 见证片 激光损伤 波长 光斑 能量面密度 ISO 21254", `
        <dl>
          <dt>报告核对要素</dt><dd>审核试验波长、脉冲/连续模式、脉宽、光斑有效面积定义、入射角与偏振、测试点阵（1-on-1 或 S-on-1）、损伤判据及不确定度（参见 ISO 21254）。</dd>
          <dt>破坏性说明</dt><dd>LIDT 属于破坏性抽检试验，通常在同炉同工艺见证片或指定抽检样件上执行。</dd>
        </dl>`),
      entry("inspection-release", "测量能力、原始记录与放行", "核对校准、量具能力、报告与包装", "校准 MSA 不确定度 计量溯源 首件 巡检 抽检 AQL 终检", `
        <dl>
          <dt>测量能力与判定规则</dt><dd>核查仪器校准有效性与重复性；分辨力、最大允许误差与任务测量不确定度不可混为一谈。接近公差限值时按约定决策规则复核。</dd>
          <dt>全流程追溯</dt><dd>将实物编号/批次、图样版本、原始面形图、光谱曲线、外协报告、环境条件与检验签核关联归档，确保任何问题可回溯到具体工序与设备。</dd>
        </dl>`)
    ],
    equipment: [
      entry("equipment-grinding", "光学 CNC、环磨环抛与上盘工装", "曲面生成、平面批量研抛与低应力粘接固定", "Satisloh OptiPro 砂轮 金刚石 环磨 环抛 连续行星抛光 研磨盘 载具 上盘 火漆 光胶", `
        <dl>
          <dt>数控光学磨削机与金刚石磨具</dt>
          <dd>按程序生成球面、非球面或自由曲面，并可复合磨边倒角。典型机型示例：<a href="https://www.satisloh.com/precision-optics/products/grinding/spm-200" target="_blank" rel="noopener noreferrer">Satisloh SPM-200</a>（支持直径约 5–200 mm 精密光学件 CNC 铣磨）。</dd>
          <dt>环磨与环形抛光（连续行星抛光）设备</dt>
          <dd>平面批量加工选用环形铸铁/玻璃研磨盘（环磨）或环形沥青抛光盘配合校正板（环抛）。典型机型示例：<a href="https://www.optipro.com/optical-manufacturing/planetary-polishing/glassmaster-520/" target="_blank" rel="noopener noreferrer">OptiPro Glassmaster 520</a>（52 英寸连续行星抛光机）。</dd>
          <dt>上盘定位与低应力工装</dt>
          <dd>包括光学火漆/低熔点蜡粘接上盘、光胶盘、随形托具及经验证的真空夹具，用于保持姿态并控制夹持与脱盘回弹变形。</dd>
        </dl>
        <figure class="technical-figure"><img src="./assets/diagrams/blocking.svg" alt="光学元件火漆蜡粘接上盘与光胶上盘截面示意，以及下盘和定心磨边基准关系" loading="lazy" width="640" height="300"><figcaption>上盘通过均匀粘接层或分子力光胶固定工件，定心磨边则将外圆轴线与光轴对齐。</figcaption></figure>
        <p class="related-links"><a href="#stage-cnc-asphere">CNC 上盘与装夹</a> · <a href="#stage-ring-polish">环抛工装与交接</a> · <a href="#stage-classic-polish">古典抛光的上盘与下盘</a></p>
      `),
      entry("equipment-polishing", "机器人子孔径抛光与离子束设备", "柔性气囊/小磨头抛光和真空非接触修形", "Zeeko IRP scia Finish 1500 机械臂 气囊抛光 力传感器 离子源 IBF 真空腔", `
        <dl>
          <dt>多轴机器人 / 气囊子孔径抛光设备</dt>
          <dd>通过多轴 CNC 或工业机器人带动柔性气囊或小磨头沿规划路径扫过复杂曲面，实现确定性预抛与修形。典型光学机型示例：<a href="https://www.zeeko.co.uk/" target="_blank" rel="noopener noreferrer">Zeeko IRP 系列</a>（智能机器人气囊抛光平台，覆盖 5 mm 至 2000 mm 口径）。</dd>
          <dt>离子束修形设备（IBF）</dt>
          <dd>在真空腔内以准直离子束进行物理溅射修形，无机械接触力，适合大口径或超高精度元件的纳米级面形收敛。典型机型示例：<a href="https://www.scia-systems.com/" target="_blank" rel="noopener noreferrer">scia Systems scia Finish 1500</a>（支持最大 1500 mm 口径离子束修形）。</dd>
        </dl>
        <p class="related-links"><a href="#principle-robot">子孔径抛光原理</a> · <a href="#principle-ibf">离子束修形原理</a></p>
      `),
      entry("equipment-mrf", "磁流变抛光设备与操作", "共用的精修核对流程与手动对刀、测头巡边设备的操作对照", "MRF 磁流变抛光机 六轴 6轴 XYZ ABC 直线轴 回转轴 定心 调平 手动对刀设备 测头巡边设备 Z零点 Z向零点 探中心高度 全口径巡边 自动探测 缎带 外循环", `
        <p class="related-links"><a href="#mrf-operations">共用核对流程</a> · <a href="#mrf-device-comparison">不同设备操作对照</a> · <a href="#mrf-z-reference">标定加工 Z 向零点</a></p>
        <h4>设备构成与轴系</h4>
        <p>轮式磁流变设备由机床与工装、抛光轮与励磁单元、供液回收与冷却系统，以及工艺软件和数控系统组成。喷嘴供液，回收器收液，循环与温控维持磁流变缎带稳定。工艺软件用面形误差和实测去除函数计算驻留时间，数控系统执行加工轨迹。<a href="#principle-mrf">查看抛光原理图</a>。</p>
        <p>通用数控铣床常见 X、Y、Z 三个直线轴。以下两种设备的操作示例均涉及 X、Y 位置、Z 高度和 C 轴角向定位，抛光程序运行中均保持设定后的 C 轴方位。在图示的手动对刀设备六轴配置中，A、B 轴用于调整抛光头姿态，其回转中心相对基准存在偏置：LA1 为 A 旋转轴基准点到工具头底部的竖直距离，LA2 为 A 轴中心在水平方向相对基准的偏移，LB1 为 B 旋转轴基准点到抛光轮接触点的竖直距离，LB2 为 B 轴中心的水平偏移。这些参数决定工具头与抛光轮的实际空间位置，按本机标定值确认。总轴数和联动方式按本机规格与程序确认。</p>

        <h4 id="mrf-operations">共用核对流程</h4>
        <p><span class="origin confirm">需确认</span> 按当前设备的操作规程安排外循环、装夹和几何校验。装夹公差、运行参数、加工间隙及安全位置以受控工艺文件为准。</p>
        <dl class="stage-checks">
          <dt>点检与审料</dt>
          <dd>核对实物、图样、流程卡和来料状态，确认工件曲面、有效口径、方位基准和面形目标。检查机床、工艺软件及循环系统状态，确认工具配置与当前作业相符。状态异常时先排查并复检。</dd>
          <dt>装夹与位置复核</dt>
          <dd>固定工件，核对装夹稳定性和光学面状态。使实物方位、机床坐标和面形图方向相互对应。按本机方法验证装夹高度和倾斜，确认加工坐标。调整装夹或方位后重新核对。</dd>
          <dt>面形数据处理</dt>
          <dd>保留原始测量文件，核对口径、坐标方向和去项约定。计算口径应覆盖有效口径并在工件物理边界内。按工艺完成边界延拓。云图出现坏点或畸变时，返回复查测量数据与边界处理。</dd>
          <dt>程序生成与复核</dt>
          <dd>核对标定去除函数与本次工况的对应关系，计算驻留时间，检查预测残差与加工轨迹。模拟结果符合工艺要求后，输出正式程序并导入机床，复核程序版本、工件坐标、方位、起始位置及结束指令。</dd>
          <dt>外循环就绪</dt>
          <dd>按本机规程检查喷嘴、回收器和管路连接。抛光启动前确认供给、回收及缎带状态稳定，管路无泄漏，运行参数符合本次工艺要求。</dd>
          <dt>起点复核与加工监控</dt>
          <dd>抛光轮接近加工起点时暂停，核对实际间隙与程序所示位置是否一致，确认后再继续。加工全程在岗，观察机床运动、循环参数、回收和报警，异常时按现场规程处置。</dd>
          <dt>下机送检</dt>
          <dd>满足下件条件后卸件，按<a href="#stage-clean">精密清洗</a>要求清除残液，再按<a href="#stage-ion">精修工段放行条件</a>复测面形和表面状态。记录工件方位、校验结果、程序和复测数据，判定是否需要下一轮精修。</dd>
        </dl>

        <h4 id="mrf-device-comparison">不同设备操作对照</h4>
        <p>以下两列为操作示例。外循环启用顺序、加工坐标和运行参数以本机规程与工艺卡为准。</p>
        <div class="table-wrap" role="region" aria-labelledby="mrf-device-comparison">
          <table>
            <thead><tr><th scope="col">核对事项</th><th scope="col">手动对刀设备</th><th scope="col">测头巡边设备</th></tr></thead>
            <tbody>
              <tr><th scope="row">切换外循环</th><td>手动对刀后切换外循环，待缎带稳定再标定加工 Z 向零点。</td><td>切换外循环并确认循环系统稳定后，再开始主作业。</td></tr>
              <tr><th scope="row">装夹与定位</th><td>外圆定心找正、角向定位、端面调平。调整垫片后复核外圆跳动和端面高度差。</td><td>装夹后进行角向定位，再用测头探中心高度。复核 C 轴角度及测头记录的中心高度。</td></tr>
              <tr><th scope="row">几何校验与加工坐标</th><td>手动对刀，在多个点位比对实测 Z 与程序 Z。标定加工 Z 向零点时，按工艺卡确定标定点，记录磁流变缎带轻触保护膜时的 Z 值，再复核加工坐标。</td><td>全口径巡边作业前核对测头巡边程序。运行程序后，测头自动探测工件中心高度并采集轮廓边界。导入巡边数据计算倾斜并检查残差，复核正式程序所用的加工坐标系和 C 轴角度。</td></tr>
              <tr><th scope="row">运行观察重点</th><td>重点观察磁流变液流量、黏度及缎带状态。</td><td>重点观察循环温度、压力、泵负载及回收状态。</td></tr>
            </tbody>
          </table>
        </div>
        <figure class="technical-figure"><img src="./assets/diagrams/mrf-motion.svg" alt="手动对刀设备的六轴配置示例。等轴测图中的 X、Y 位于同一平面，Z 垂直于该平面。A、B 调整工具姿态，C 转动工件转台" loading="lazy" width="640" height="326"><figcaption>手动对刀设备的六轴配置示例。X、Y 位于同一平面，Z 与该平面垂直。A、B 轴调整工具姿态，C 轴转动工件转台。坐标方向、安装位置和行程以本机资料为准。</figcaption></figure>
        <figure class="technical-figure"><img src="./assets/diagrams/mrf-axes-offset.svg" alt="A、B 轴回转中心偏置参数示意。LA1 为 A 旋转轴基准点到工具头底部的竖直距离，LA2 为 A 轴中心相对基准的水平偏移；LB1 为 B 旋转轴基准点到抛光轮接触点的竖直距离，LB2 为 B 轴中心的水平偏移" loading="lazy" width="640" height="420"><figcaption>A、B 轴回转中心相对名义基准的偏置参数。LA1 为 A 旋转轴基准点到工具头底部的竖直距离，LA2 为 A 轴中心相对基准的水平偏移；LB1 为 B 旋转轴基准点到抛光轮接触点的竖直距离，LB2 为 B 轴中心的水平偏移。图中只标符号与定义，方向与数值按本机标定参数填写。</figcaption></figure>

        <h4 id="mrf-z-reference">手动对刀与标定加工 Z 向零点</h4>
        <figure class="technical-figure"><img src="./assets/diagrams/mrf-z-reference.svg" alt="左侧为手轮模式趋近 Z 轴，两条 A4 纸条上下叠放在抛光轮下缘与蓝色保护膜之间。右侧为记录磁流变缎带轻触保护膜时的 Z 值，计算并设置加工 Z 零点" loading="lazy" width="640" height="374"><figcaption>手动对刀时，两条 A4 纸条上下叠放在抛光轮下缘与蓝色保护膜之间。两条纸条均有明显且均匀的摩擦阻力、能抽动而不能自由推动时，记录对刀点的 Z 轴坐标。标定加工 Z 向零点时，待磁流变缎带恰好轻触保护膜，记录 Z 值，再计算、设置并复核加工零点。</figcaption></figure>
        <p class="related-links"><a href="#inspection-figure">面形复测</a> · <a href="#issue-mrf">磁流变异常排查</a></p>
      `),
      entry("equipment-dimensions", "卡尺、千分尺、三坐标与形状仪", "尺寸、基准方向关系和圆柱形状", "Mitutoyo CRYSTA-Apex CMM 三次元 量块 外径千分尺 指示表 平板 圆度仪 影像仪", `
        <dl>
          <dt>卡尺、千分尺与低测力测厚仪</dt>
          <dd>用于外径、中心厚及工序余量筛查；已抛光面须使用低测力或非接触测头并保护表面。</dd>
          <dt>三坐标测量机（CMM）</dt>
          <dd>建立图样基准后采集平面、外圆及非球面粗磨轮廓点云，评价尺寸与形位公差。典型机型示例：<a href="https://www.mitutoyo.com/crysta-av/" target="_blank" rel="noopener noreferrer">Mitutoyo CRYSTA-Apex V 544</a>（桥式 CNC 三坐标测量机）。</dd>
          <dt>圆度仪与影像测量仪</dt><dd>分别用于高精度外圆圆柱度扫描及倒角、缺口、崩边尺寸测量。</dd>
        </dl>
        <p class="related-links"><a href="#inspection-dimensions">尺寸检测</a> · <a href="#inspection-geometry">几何检测</a></p>
      `),
      entry("equipment-figure", "轮廓测量系统与激光干涉光路", "曲面拟合、参考件、CGH 与波前测量", "ZYGO Verifire 轮廓仪 菲索 Fizeau 干涉仪 计算全息 CGH 定心 透射球 波前", `
        <dl>
          <dt>激光菲索（Fizeau）干涉仪与参考配件</dt>
          <dd>配合参考平晶、透射球或 CGH 计算全息补偿元件测量平面、球面、非球面面形及透射波前。典型机型示例：<a href="https://www.zygo.com/" target="_blank" rel="noopener noreferrer">ZYGO Verifire 系列</a>（632.8 nm 激光菲索干涉仪，配抗振 QPSI 采集模式）。</dd>
          <dt>非球面轮廓仪、球径仪与光圈样板</dt>
          <dd>非球面轮廓仪（接触式或光学非接触）覆盖粗磨与高精度截线扫描；球径仪与标准光圈样板分别用于球面半径与抛光光圈现场检验。</dd>
        </dl>
        <p class="related-links"><a href="#inspection-radius">曲率与定心检测</a> · <a href="#inspection-figure">面形与波前检测</a></p>
      `),
      entry("equipment-texture-look", "表面轮廓仪、显微镜与检验照明", "粗糙度、中频纹理与疵病观察", "KEYENCE VK-X3000 白光干涉 CSI 共焦 焦点变化 粗糙度 暗场 样板 显微镜", `
        <dl>
          <dt>白光干涉、共焦与原子力显微镜（AFM）</dt>
          <dd>白光干涉（CSI）与激光共焦用于微米至毫米视场三维形貌与粗糙度（Sa/Sq）；AFM 用于 10×10 μm 级别超高频超光滑表面测量。典型机型示例：<a href="https://www.keyence.com/" target="_blank" rel="noopener noreferrer">KEYENCE VK-X3000 系列</a>（集成激光共焦、焦点变化与白光干涉的三维表面轮廓仪）。</dd>
          <dt>强光暗场检验台与偏光应力仪</dt><dd>通过斜照/透照突出划伤、麻点、颗粒与内部气泡、条纹及应力双折射。</dd>
        </dl>
        <p class="related-links"><a href="#inspection-roughness">粗糙度检测</a> · <a href="#inspection-cosmetics">表面疵病</a></p>
      `),
      entry("equipment-coating", "真空镀膜与光学性能测量设备", "工件夹持、膜厚监控及功能检验", "OPTORUN OTFC IAD IBS 蒸发 溅射 膜厚 反射标准 分光光度计 偏振 激光阈值", `
        <dl>
          <dt>真空镀膜机与膜厚监控</dt>
          <dd>涵盖电子束蒸发、离子辅助沉积（IAD）及离子束溅射（IBS），配行星夹具、石英晶体与光学膜厚监控。典型机型示例：<a href="https://www.optorun.co.jp/en/products/optical_thin_film_coater/otfc.html" target="_blank" rel="noopener noreferrer">OPTORUN OTFC-1100</a>（离子辅助真空蒸镀设备）。</dd>
          <dt>变角度偏振分光光度计</dt><dd>按工作波段、入射角与 p/s 偏振测定镀膜件或同炉见证片的反射率与透射率曲线。</dd>
        </dl>
        <p class="related-links"><a href="#inspection-coating">膜层光谱检测</a> · <a href="#inspection-lidt">激光损伤试验</a></p>
      `),
      entry("equipment-cleanliness", "光学清洗、干燥与洁净包装设备", "清洗槽、漂洗干燥、专用载具与防振包材", "Elma Elmasystem 清洗台 去离子水 漂洗 超声 洁净气源 无尘 包装 夹具", `
        <dl>
          <dt>多槽超声清洗线与手工洁净台</dt>
          <dd>按基片与膜层耐受性配置水基/溶剂超声槽、去离子水漂洗及热风/慢拉/氮气干燥，专用隔离载具防止碰边。典型设备示例：<a href="https://www.elma-ultrasonic.com/en/elmasystem-neo" target="_blank" rel="noopener noreferrer">Elma Elmasystem Neo</a>（模块化光学超声清洗产线）。</dd>
          <dt>洁净包装与限位防护</dt><dd>采用低析出无尘包材、仅在非光学面承力的专用托架与防振运输箱，确保出货零擦伤。</dd>
        </dl>
        <p class="related-links"><a href="#stage-clean">精密清洗</a> · <a href="#stage-pack">包装与交接</a></p>
      `)
    ],
    issues: [
      entry("issue-material", "来料发白、裂纹或证书缺项", "核对材料内部缺陷与表面状态", "白点 气泡 裂缝 批号 材质证明 追溯", `
        <p>多因内部夹杂、搬运裂纹、表面污染或批次标识丢失引起。用反射/透射暗场照明定位缺陷深度并核对材质证书；疑似裂纹或牌号不明时立即隔离评审。</p>
        <p class="related-links"><a href="#inspection-material">毛坯检验</a></p>`),
      entry("issue-dimensions", "厚度、外径或几何测量不一致", "核对位置、测向、基准与支撑", "平行度 外径 过薄 装夹 尺寸差异 温度 不确定度", `
        <p>先排查端面脏污、意外触碰倒角、量具零位与测力差异。上盘与下盘或卸夹前后数值不一致时，重点排查夹持/粘接应力变形、盘形偏磨及温度漂移。</p>
        <p class="related-links"><a href="#inspection-dimensions">厚度与外径</a> · <a href="#inspection-geometry">几何公差</a></p>`),
      entry("issue-chips", "崩边、刀纹、砂眼或划伤", "定位发生工段与缺陷方向", "亚表面损伤 SSD 崩口 麻点 划伤 磨粒 砂轮", `
        <p>常见原因包括金刚石磨轮钝化、冷却排屑不足、出入刀受力过大、研磨换级清洗不彻底导致粗粒串级，或上盘/下盘转运磕碰。结合各站交接记录定位首次出现工段并核查余量是否足以去除亚表面损伤。</p>
        <p class="related-links"><a href="#inspection-edge">边缘与倒角</a> · <a href="#inspection-cosmetics">表面疵病</a></p>`),
      entry("issue-figure", "面形不收敛、边缘滚降或光路漂移", "把测量变化与真实加工变化分开检查", "PV RMS CGH 边缘滚降 中频 光路 干涉 振动 气流 配准", `
        <p>先在同一支撑姿态下重复测量，排除干涉光路对准漂移、气流振动、去项设置或上盘应力释放（下盘弹变）。确认属于真实加工偏差后，再检查工具影响函数（TIF）标定、坐标配准方向及边缘超行程策略。</p>
        <p class="related-links"><a href="#inspection-figure">面形复测和记录</a></p>`),
      entry("issue-roughness", "粗糙度读数波动或出现周期纹", "检查测量条件、污染与轨迹", "粗糙度 中频 Ra Sa 物镜 滤波 周期性 砂轮磨损", `
        <p>先统一物镜倍率、视场大小、去形滤波与参数名（Sa/Sq vs Ra/Rq）并用标准块核查仪器；若纹路周期与数控/机器人走刀步距一致，则排查磨具偏摆、主轴振动或步距规划。</p>
        <p class="related-links"><a href="#inspection-roughness">粗糙度与中频纹理</a></p>`),
      entry("issue-mrf", "磁流变去除不稳、局部残痕或边缘误差", "检查去除斑、工作液、配准与清洗验证", "MRF 磁流变 颗粒 液带 残液 去除率 边缘滚降 水痕", `
        <dl>
          <dt>去除量与预测不符</dt><dd>核查去除斑标定重复性、液带高度/温度稳定性及误差图配准坐标方向。</dd>
          <dt>边缘滚降或过修</dt><dd>检查边缘口径遮罩、切入深度及液带跨边驻留限制。</dd>
          <dt>残痕或疑似新划伤</dt><dd>对比清洗前后外观，排查轮迹边缘铁磁残液、颗粒团聚或擦拭耗材污染。</dd>
        </dl>
        <p class="related-links"><a href="#equipment-mrf">磁流变设备与操作</a></p>`),
      entry("issue-coating", "镀膜光谱偏移、膜斑或性能报告异常", "检查测量角度、偏振和外协对应关系", "薄膜 波段 偏振 脱膜 膜厚 膜应力 见证片", `
        <p>核对分光光度计入射角、p/s 偏振态、基线校准及见证片同炉位置；膜斑与脱膜重点回溯膜前精密清洗洁净度。若镀后面形恶化，在相同支撑与口径下对比膜前后面形以判定膜层应力。</p>
        <p class="related-links"><a href="#inspection-coating">光谱检测</a> · <a href="#inspection-lidt">激光损伤试验</a></p>`),
      entry("issue-release", "记录缺失或包装后出现新增缺陷", "按实体标识复原交接与包装状态", "包装 污染 压痕 运输 口径 擦伤 放行 复查 隔离", `
        <p>按零件号与批次串联各站检验记录及照片，核查包装耗材析出、托架承力点、限位松动与外箱受压痕迹。发现新增损伤立即隔离并退回终检重新评估。</p>
        <p class="related-links"><a href="#inspection-release">放行与包装</a></p>`)
    ],
    sources: [
      entry("source-china-optics", "中国光学国家标准", "国内光学制图、面形、疵病与偏心现行国标", "GB/T 2831 GB/T 1185 GB/T 13323 GB/T 7242 光圈 疵病 偏心 光学制图", `
        <ul>
          <li><strong>GB/T 2831-2009</strong>《光学零件的面形偏差》：规定平面与球面光圈数 <em>N</em>、局部光圈 <em>ΔN</em> 的表示与检验规则（代替 GB/T 2831-1981）。</li>
          <li><strong>GB/T 1185-2006</strong>《光学零件表面疵病》：规定光学表面麻点与划痕的分级、尺寸及检验规则（代替 GB/T 1185-1989）。</li>
          <li><strong>GB/T 13323-2009</strong>《光学制图》：规定光学零件图样绘制与公差符号标注规则（非等效参考 ISO 10110-1）。</li>
          <li><strong>GB/T 7242-2010</strong>《透镜中心偏差》：规定透镜偏心与中心偏差的定义及标注方法。</li>
        </ul>
        <p>以上现行国标可通过<a href="https://openstd.samr.gov.cn/" target="_blank" rel="noopener noreferrer">国家标准全文公开系统（SAMR）</a>检索查阅。</p>`),
      entry("source-gps", "几何公差、尺寸与基准", "对照标注、基准建立和检测验证的出处", "GB/T 1182 GB/T 40742.2 GB/T 38762.1 ISO 1101 ISO 5459 ISO 14405-1 GPS 尺寸公差 形位", `
        <h4>双面窗口片案例用到的资料</h4>
        <dl>
          <dt>读图与区分公差</dt><dd><a href="https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=C87A687A21B36E2F2D3A09BDF03DCA01" target="_blank" rel="noopener noreferrer">GB/T 1182-2018 官方目录</a>用于查询国内几何公差标注的范围和版本。按 ISO 标注的图样可查 <a href="https://www.iso.org/standard/66777.html" target="_blank" rel="noopener noreferrer">ISO 1101:2017</a>，其中第 17.3 节对应平面度，第 17.10.7 节对应平面对基准平面的平行度。节号见 <a href="https://preview.sist.si/sist-preview/66777/accb9f85e8b64f108b5b205a0471539c/ISO-1101-2017.pdf#page=4" target="_blank" rel="noopener noreferrer">SIST 公开目录</a>。</dd>
          <dt>建立基准</dt><dd><a href="https://std.samr.gov.cn/gb/search/gbDetailed?id=F159DFC2A78A47EFE05397BE0A0AF334" target="_blank" rel="noopener noreferrer">GB/T 17851-2022</a> 和 <a href="https://www.iso.org/standard/87855.html" target="_blank" rel="noopener noreferrer">ISO 5459:2024</a>分别提供国内和国际的基准与基准体系参考。具体版本以图样引用为准，支撑配置与仪器程序按检验计划执行。</dd>
          <dt>规划检测和复核</dt><dd><a href="https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=3E202F55F1EB840B88E2B765CA137E2A" target="_blank" rel="noopener noreferrer">GB/T 40742.2-2021 官方目录</a>覆盖形状、方向、位置、跳动及轮廓度特征的检测与验证。临界结果的合格或不合格判定可查 <a href="https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=31282F9BD33688E01A8DFF87DF802900" target="_blank" rel="noopener noreferrer">GB/T 18779.1-2022</a>。案例中的限值、采点和放行规则取自示例图样和检验计划。</dd>
        </dl>
        <p class="related-links"><a href="#inspection-window-handoff">回到双面窗口片交接案例</a></p>
        <h4>其他测量参考</h4>
        <ul>
          <li>线性尺寸公差：<a href="https://std.samr.gov.cn/gb/search/gbDetailed?id=A47A713B766D14ABE05397BE0A0ABB25" target="_blank" rel="noopener noreferrer">GB/T 38762.1-2020</a>（修改采用 ISO 14405-1:2016；国际标准现已更新至 <a href="https://www.iso.org/search.html?q=ISO%2014405-1" target="_blank" rel="noopener noreferrer">ISO 14405-1:2025</a>）。</li>
          <li>球径仪由支承环与矢高求球面半径：<a href="https://www.trioptics.com/applications/alignment-and-testing-of-optical-components/radius-measurement" target="_blank" rel="noopener noreferrer">TRIOPTICS 测量原理</a></li>
        </ul>`),
      entry("source-optical-quality", "国际光学面形、疵病与检测参考", "ISO 10110、ISO 14999、ISO 21254 与权威技术资料", "ISO 10110-5 ISO 10110-6 ISO 10110-7 ISO 10110-8 ISO 14999-4 ISO 21254 MIL-PRF-13830B", `
        <ul>
          <li>光学零件图样公差（ISO 10110 系列）：<a href="https://www.iso.org/standard/86355.html" target="_blank" rel="noopener noreferrer">ISO 10110-5:2026（面形偏差）</a> · <a href="https://www.iso.org/search.html?q=ISO%2010110-6" target="_blank" rel="noopener noreferrer">ISO 10110-6:2025（偏心与倾斜）</a> · <a href="https://www.iso.org/standard/65444.html" target="_blank" rel="noopener noreferrer">ISO 10110-7:2017（表面疵病）</a> · <a href="https://www.iso.org/search.html?q=ISO%2010110-8" target="_blank" rel="noopener noreferrer">ISO 10110-8:2019（表面纹理）</a></li>
          <li>光学面形干涉与全口径测量：<a href="https://www.iso.org/search.html?q=ISO%2014999-4" target="_blank" rel="noopener noreferrer">ISO 14999-4:2026</a></li>
          <li>激光诱导损伤阈值试验与美军标疵病：<a href="https://www.iso.org/search.html?q=ISO%2021254-1" target="_blank" rel="noopener noreferrer">ISO 21254-1:2025</a> · MIL-PRF-13830B（Scratch–Dig 现行有效）</li>
          <li>延伸技术资料：<a href="https://wp.optics.arizona.edu/jcwyant/wp-content/uploads/sites/13/2016/08/09-Aspheric-Testing.pptx.pdf" target="_blank" rel="noopener noreferrer">亚利桑那大学非球面测试讲义</a> · <a href="https://www.nist.gov/publications/power-spectral-densities-multiple-technique-study-different-si-wafer-surfaces" target="_blank" rel="noopener noreferrer">NIST 多方法 PSD 比较研究</a></li>
        </ul>`),
      entry("source-books-guides", "参考文献与工艺指南", "经典光学冷加工与检测专著、厂商公差表及表面质量技术文档", "参考文献 专著 Malacara Karow Optical Shop Testing Fabrication Methods Edmund Optimax 公差表 光洁度", `
        <ul>
          <li><strong>光学检测经典专著：</strong>Daniel Malacara (Ed.), <em>Optical Shop Testing</em>（3rd Ed., Wiley）——系统覆盖平面/球面/非球面干涉测量、CGH 零位补偿、样板条纹判读与曲率半径测量。</li>
          <li><strong>光学冷加工经典专著：</strong>Hank H. Karow, <em>Fabrication Methods for Precision Optics</em>（Wiley）——详述光学玻璃磨削、游离磨料研磨序列、沥青模古典抛光、定心磨边与装夹工装原理。</li>
          <li><strong>表面质量与光洁度指南：</strong><a href="https://www.edmundoptics.com/knowledge-center/application-notes/lasers/understanding-surface-quality-specifications/" target="_blank" rel="noopener noreferrer">Understanding Surface Quality Specifications（Edmund Optics，MIL-PRF-13830B 与 ISO 10110-7 对比）</a></li>
          <li><strong>光学零件公差与粗糙度指南：</strong><a href="https://www.edmundoptics.com/knowledge-center/application-notes/optics/understanding-optical-specifications/" target="_blank" rel="noopener noreferrer">Understanding Optical Specifications（Edmund Optics）</a> · <a href="https://www.edmundoptics.com/knowledge-center/application-notes/optics/understanding-surface-roughness/" target="_blank" rel="noopener noreferrer">Understanding Surface Roughness</a></li>
          <li><strong>通用制造公差对照参考：</strong><a href="https://www.optimaxsi.com/optical-manufacturing-tolerance-chart/" target="_blank" rel="noopener noreferrer">Optimax Optical Manufacturing Tolerance Chart（商用/精密/高精度等级对照）</a></li>
          <li><strong>非球面与平晶基础笔记：</strong><a href="https://www.edmundoptics.com/knowledge-center/application-notes/optics/all-about-aspheric-lenses/" target="_blank" rel="noopener noreferrer">All About Aspheric Lenses</a> · <a href="https://www.edmundoptics.com/knowledge-center/application-notes/optics/optical-flats/" target="_blank" rel="noopener noreferrer">Optical Flats（平晶条纹说明）</a></li>
        </ul>`)
    ]
  };
})();
