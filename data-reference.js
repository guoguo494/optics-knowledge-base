(() => {
  const entry = (id, title, subtitle, keywords, body) => ({ id, title, subtitle, keywords, body });

  window.processReference = {
    principles: [
      entry("principle-offaxis", "怎样从处方认出曲面", "球面、二次曲面、自由曲面与离轴镜段的测量坐标", "OAP 矢高 曲率 母面 离轴角 焦距 工件坐标 CA 光轴 扁椭球 长椭球 抛物 双曲 高次非球面 柱面 复曲面 轮胎镜 DOE 衍射", `
        <h4>曲面怎样影响光线</h4>
        <p>反射方向由光线与入射点法线的夹角决定。平面处处具有相同的法线方向。球面法线汇于球心，形状由球面半径描述。非球面的法线分布由矢高表达式、设计点云或曲面模型定义，许多非球面无法用一个球面半径描述。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/offaxis.svg" alt="平行于母轴的光线照射离轴抛物面镜段，反射后会聚到母抛物面的焦点" loading="lazy" width="640" height="300"><figcaption>离轴抛物面是从母抛物面截取的镜段。图中光线沿母轴平行入射，光路示意未按实际比例绘制。</figcaption></figure>
        <h4>先读曲面模型，再选测量方向</h4>
        <dl>
          <dt>球面、二次曲面与高次非球面</dt><dd>常见回转曲面处方用顶点半径 R、圆锥常数 K 和高次项描述矢高。高次项均为零时，K = 0 对应球面，−1 &lt; K &lt; 0 对应长椭球面，K &gt; 0 对应扁椭球面，K = −1 对应抛物面，K &lt; −1 对应双曲面。有高次项时，即使 K = 0，仍须按完整处方计算各半径处的理论矢高。</dd>
          <dt>柱面与复曲面</dt><dd>圆柱面沿母线是直线，垂直母线的截面是圆弧。复曲面（Toric，俗称轮胎面）的两个主方向通常有不同曲率。验收时先辨认图样规定的方向，再选取截线。仅测一个方向可能漏掉另一向的误差。</dd>
          <dt>自由曲面与复合表面</dt><dd>自由曲面常以二维矢高、点云或模型定义，评价时须复现 X、Y 方向及原点。有衍射结构的非球面还要分清基底形状和叠加的微结构，两者各有设计要求和测量尺度。</dd>
        </dl>
        <h4>离轴件怎样找正</h4>
        <p>离轴镜段的机械中心通常偏离母轴。先把母面变换到工件坐标，再确定底面、外周和方向标记各约束什么。工件的离轴量、离轴角、焦距和有效口径分别按设计定义。</p>
        <h4>测量与判读</h4>
        <p>用指定基准配准实测数据和理论面，再按同一有效口径比较残差。自由拟合可能把真实曲率误差或偏心吸收进对准参数。保留允许去除的项、工件方位、评价口径和原始误差图，独立检验处方要求的半径、定向或偏心。</p>
        <p><span class="origin confirm">需确认</span> 名义曲面版本、坐标和符号约定、光学与机械轴线关系、有效口径定义、拟合约束及面形验收方法。</p>
        <p><a href="#inspection-radius">曲率与定向检测</a> · <a href="#inspection-figure">面形与有效口径</a></p>
      `),
      entry("principle-stock-datum", "毛坯验证与平面基准建立", "以可复现的支撑、定位和余量传递工件坐标", "来料 毛坯 基片 平面度 平行度 夹具 自重 装夹变形 定位 计量", `
        <h4>来料决定后续可加工范围</h4>
        <p>来料时将基片、批次和证书一一对应，核查初始尺寸与表面、边缘和适用的内部缺陷。对气泡、包裹体或条纹等内部异常，先定位深度和区域，再判断是否落入成品体积、有效口径或后续可去除余量。材料的热、力和光学性质都会影响工艺与检测方法。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/datum.svg" alt="圆形元件的俯视图和剖视图展示支撑点、侧向定位和底部基准要素" loading="lazy" width="640" height="300"><figcaption>一种定位示意。实际支撑布局按几何、刚度和检测姿态验证。</figcaption></figure>
        <h4>建立基面与检验基准</h4>
        <p>平面研磨通过盘与工件间的相对滑动，让磨粒逐渐去除高点和前序痕迹。修整盘面并控制载荷与磨料分布，可以减轻盘形、沟槽和偏载传到工件。平面度描述表面自身形状，平行度则引用规定基准。图样上的基准是由指定表面建立的理想参考，实际对齐方法和工装要能够复现它。</p>
        <h4>发现装夹和自重影响</h4>
        <p>颗粒、夹爪载荷和点支撑会改变被测形状。对薄件或大口径件，检查自由状态和规定支撑状态的区别，用一致的方向与支撑复测。若读数随重装、旋转或夹持力变化，先确认量具、接触和支撑重复性，再判断加工误差。</p>
        <p><span class="origin confirm">需确认</span> 材质、来料等级、标记位置、预留量、加工基准、测量支撑和装夹状态。</p>
        <p><a href="#inspection-material">来料数据</a> · <a href="#inspection-geometry">几何公差检测</a></p>
      `),
      entry("principle-cnc", "CNC 光学铣磨与外形成型", "从理论轮廓求取刀路，控制损伤层和加工余量", "数控 光学磨削 金刚石 砂轮 对刀 刀补 找平 外径 倒角 SSD", `
        <h4>刀具中心轨迹与目标轮廓</h4>
        <p>加工程序先用配准后的理论轮廓与目标余量建立接触点，再根据磨具半径、形状和方向求各轴位置。数控系统沿刀具中心轨迹插补。粗成形建立基本轮廓，精磨接近工序尺寸并降低粗糙度。外形成型可另用合适的磨具生成外圆、定位面、缺口和倒角。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/cnc.svg" alt="等效圆形磨具的刀具中心轨迹、当前接触区、待去除层及目标轮廓" loading="lazy" width="640" height="300"><figcaption>磨具中心轨迹由接触目标与刀具几何共同决定。图中轮廓和去除层厚度经过示意放大。</figcaption></figure>
        <h4>玻璃是怎样被去除的</h4>
        <p>光学玻璃及部分陶瓷可用固结金刚石磨具。单颗磨粒作用可能形成微切削和微破碎，实际状态取决于磨粒形状、材料、切入和载荷。粗磨有机会留下肉眼看不到的亚表面损伤。工序留量既要给后道去除损伤和修形，也要防止误差累积造成局部缺料。</p>
        <h4>用首件测量核对加工条件</h4>
        <p>先确认主轴和砂轮跳动、修整及对刀基准，再检查冷却与排屑、工具磨损和边缘出入刀。首件用轮廓测量和关键尺寸检验核对实际去除趋势。整体偏差可先核对工件零点和刀补，固定方向的纹路可排查走刀或振动，局部崩边则沿入刀、卸载和保护条件回溯。</p>
        <p><span class="origin confirm">需确认</span> 磨具类型、机床和冷却能力、轴数、加工顺序、去除余量、刀路参数与复测方法。</p>
        <p><a href="#inspection-edge">倒角与崩边</a> · <a href="#issue-chips">刀纹与亚表面损伤排查</a></p>
      `),
      entry("principle-spherical-lap", "开球、单轴研磨与古典抛光", "同一个球面，为什么要换三种工具？", "开球 球面生成 杯形砂轮 单轴机 古典抛光 全口径 沥青模 研具 光圈 磨粒", `
        <h4>开球先生成几何形状</h4>
        <p>传统开球时，杯形金刚石砂轮的工作圆环与旋转的坯件接触。在相应的轴线配置下，磨轮的有效直径和两轴夹角决定生成球面的曲率。砂轮磨损会改变有效接触位置，首件需复核半径和厚度。数控生成机也可用刀路获得规定曲面。</p>
        <h4>细磨逐级换磨料</h4>
        <p>单轴机可让工件与相配研具作相对旋转和摆动。新一级较细的磨粒要去除上一级留下的粗痕和损伤层，又要保住轮廓及抛光余量。换级后反复出现粗划痕，先查研具、托具和供液中是否带入了旧磨粒。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/spherical-lap.svg" alt="凹形工具与凸球面工件截面对比，曲率匹配时可大范围贴合，模面偏平时中心先接近" loading="lazy" width="640" height="300"><figcaption>凸球面与凹形工具的截面示意，间隙经放大。实际接触还受模面顺应性、载荷和运动影响。</figcaption></figure>
        <h4>抛光模的贴合决定去除分布</h4>
        <p>沥青模或适配的抛光垫承载抛光浆料。模面贴合、相对速度和压力分布共同决定各区去除量。若中心和边缘贴合程度不同，表面即便已抛亮，半径或局部面形仍可能漂移。分别复核<a href="#inspection-radius">球面半径</a>和<a href="#inspection-fringes">整体与局部光圈</a>。</p>
      `),
      entry("principle-robot", "机器人研磨与子孔径抛光", "控制局部接触，靠可复现的去除斑实现驻留修形", "机器人 机械臂 CCOS CCP 力控 柔顺 工具影响函数 TIF Preston 预斯顿 驻留", `
        <h4>局部去除的物理量</h4>
        <p>机械臂或多轴平台带动磨抛末端在工件上移动。接触区只有工件表面的一部分，因此称为子孔径。受控磨抛条件下，Preston 经验模型常以 <strong>局部去除率 ≈ k p v</strong> 表示压力 p 与相对滑动速度 v 的作用。k 与基片、磨料、工具和液体状态相关，应在实际适用条件下标定。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/robot.svg" alt="局部磨抛头对曲面加载，去除斑在扫描路径的相邻位置重叠" loading="lazy" width="640" height="300"><figcaption>去除斑是固定条件下的去除分布。轨迹重叠与各处驻留共同决定总去除量。</figcaption></figure>
        <h4>从去除斑到驻留时间</h4>
        <p>用代表性表面测得单位时间去除函数 B，将它与工件坐标中的目标去除量配合。若去除斑随位置近似不变且去除随时间近似线性，累计去除可由<strong>去除函数与驻留分布的卷积</strong>近似预测。边缘、局部曲率或力随位置改变时，一套恒定去除斑的模型可能失配。计算还要考虑驻留非负、速度范围、边界和余量。</p>
        <h4>怎样区分去除率与面形问题</h4>
        <p>将复测残差与预测去除按同一坐标叠看。整体修得过深时查标定、垫和料液状态。加工方向出现周期纹时查轨迹间距、速度波动和工具接触。边缘滚降则进一步核对工具跨边时的压强和有效接触面积。</p>
        <p><span class="origin confirm">需确认</span> 末端配置、力控或柔顺方式、磨抛头、液体与基片相容性、去除斑复核、边缘处理及迭代终点。</p>
        <p><a href="#equipment-polishing">机械臂磨抛设备</a> · <a href="#issue-figure">面形不收敛排查</a></p>
      `),
      entry("principle-ring", "环磨、环抛与细磨", "理解盘形、相对运动和磨料对去除分布的影响", "环形研磨盘 抛光盘 载具 保持环 磨料 抛光垫 磨液 修盘 行星", `
        <h4>盘面与工件如何一起运动</h4>
        <p>“环磨”和“环抛”可能指环形磨具、环形工作盘或企业沿用的设备名称。以环形工作盘为例，工件由载具或保持环限位，盘与载具的相对运动使同一位置经过不同盘区。局部滑动速度、接触时间和压力会随距离与轨迹变化，共同塑造去除分布。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/ring.svg" alt="环形工作盘俯视图展示装有工件的载具、修整环和相对转动方向" loading="lazy" width="640" height="300"><figcaption>环形工作盘的运动示例。设备结构和修整方式随工艺变化。</figcaption></figure>
        <h4>研磨和抛光分别解决什么问题</h4>
        <p>研磨利用磨粒的切削和微破碎降低较大几何误差和前序纹路。抛光用抛光盘或垫及相容的磨料浆液获得更细纹理，部分材料体系同时存在机械和化学作用。若盘面持续偏离目标形状，继续加工会让盘形误差留在工件上。需结合修整前后盘面数据和工件面形判断调整。</p>
        <h4>过程反馈</h4>
        <p>先看盘面和载具是否洁净，检查不同粒度的容器、工具和液路是否隔离。阶段复测观察厚度、平面度、粗糙度和外观趋势。批内多件同时出现相似弯曲可查盘形与载荷，少数件出现散点划伤可先查粗颗粒污染与取放路径。</p>
        <p><span class="origin confirm">需确认</span> 设备结构、修盘方式、加工面、磨料和浆液、交接清洁、余量与判定项目。</p>
        <p><a href="#equipment-grinding">环磨环抛设备</a> · <a href="#inspection-roughness">粗糙度与纹理</a></p>
      `),
      entry("principle-mrf", "磁流变抛光（MRF）", "磁场调节液带的流变性质，利用剪切进行确定性修形", "磁流变精修 磁流变加工 MRF 铁磁颗粒 颗粒链 剪切 液带 切入 去除函数", `
        <h4>液体怎样变成可控的抛光工具</h4>
        <p>磁流变抛光液中含遇磁场响应的磁性颗粒，以及用来去除材料的磨料。轮式系统将抛光液送到旋转工作轮，磁场使加工区的悬浮液屈服应力升高，形成形态可控的液带。工作轮带着液带相对工件运动，浸入区域的磨料在剪切作用下形成局部去除斑。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/mrf.svg" alt="轮式磁流变系统的工件、工作轮、磁场发生单元、液带与局部去除斑" loading="lazy" width="640" height="300"><figcaption>工件与局部液带接触。液带随工作轮运动，去除区域依工件姿态和工作条件变化。</figcaption></figure>
        <h4>标定、计算、加工与复测</h4>
        <p>用代表性试样测去除斑的宽度、形状、峰值和稳定性。将工件误差图配准到加工坐标后求可实现的驻留或扫描速度。加工后按已验证的方法清除残液，再在同一支撑、口径和去项条件下复测面形。若任务规定局部纹理、洁净或疵病，同步核查这些数据。</p>
        <h4>哪些条件会改变去除斑</h4>
        <p>切入量、液带厚度和稳定性、工作轮状态、曲率、工件边缘及液体磨料适配性都会影响去除。边缘修形应验证斑形和超行程。出现未预期残痕时核对清洗前后外观、料液颗粒或团聚及夹具接触，并检查原始面形和工作轮记录。</p>
        <p><span class="origin confirm">需确认</span> 料液与材质、工作间隙、循环维护、去除斑校准、可修正误差频段、清洗和验收条件。</p>
        <p><a href="#equipment-mrf">磁流变设备与液路</a> · <a href="#issue-mrf">磁流变异常排查</a></p>
      `),
      entry("principle-ibf", "离子束修形（IBF）", "用非接触溅射修正已有光学表面的形状", "离子束 IBF 真空 物理溅射 束流 去除斑 驻留 空间频率 误差图", `
        <h4>在真空里怎样去除材料</h4>
        <p>有能量的离子到达工件表面并向近表层传递动量，使一部分原子逸出。溅射形成局部去除斑，不需要实体磨头施加机械载荷。去除分布取决于离子束的空间分布、工件材料、工作距离和局部入射方向。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/ibf.svg" alt="真空腔内离子源以束斑轰击工件，表面溅出粒子并随相对扫描移动加工位置" loading="lazy" width="640" height="300"><figcaption>局部溅射和相对扫描。示意粒子方向用于区分入射束与逸出材料。</figcaption></figure>
        <h4>数据闭环和可修正范围</h4>
        <p>测量原表面并校准代表性束斑。保持束流及几何条件稳定时，可用标定去除斑与驻留图预测误差修正。曲面入射角明显变化时要验证不同位置的去除函数。计算只允许去除材料，需要结合剩余厚度和可用去除余量。对尺度明显小于束斑的误差，修正幅度通常受限。</p>
        <h4>为什么要复测多种量</h4>
        <p>把复测和预测去除统一到工件坐标，查束斑标定、局部法线、边界和重复测量是否一致。面形改善后按要求确认局部纹理、表面状态和洁净度。离子束修形与离子束溅射镀膜分别用于去除工件表层与在工件表面沉积膜层。</p>
        <p><span class="origin confirm">需确认</span> 束斑和材料的适配性、工件装夹、可用去除余量与可修正误差范围、坐标配准和终点计量。</p>
        <p><a href="#equipment-polishing">离子束设备</a> · <a href="#inspection-figure">面形复测</a></p>
      `),
      entry("principle-coating", "真空光学镀膜", "以膜层厚度和折射率控制反射、透射与偏振", "增透膜 高反膜 分光膜 薄膜干涉 光学厚度 IBS IAD 光谱 膜应力 见证片", `
        <h4>每一层为什么会影响光谱</h4>
        <p>入射光在不同折射率层的界面部分反射、部分透过。多条反射分量之间的相位差取决于各层的折射率、厚度、传播角与波长，叠加后可在目标波段增强或减弱反射。斜入射时，p、s 偏振的界面反射不同，测量角度和偏振应与工作条件匹配。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/coating.svg" alt="一束斜入射光在高低折射率膜层间产生多路反射，并形成透射光" loading="lazy" width="640" height="300"><figcaption>不同界面反射分量叠加。层厚和光路角度已作示意，膜层数量依设计确定。</figcaption></figure>
        <h4>从基片到成膜</h4>
        <p>蒸发、离子辅助沉积和溅射等方法用于在真空中将材料沉积到基片。用选定夹具和遮蔽保护指定区域。膜厚可用石英晶体监控或光学监控管理。清洗和装夹状态影响颗粒与附着。膜层应力可能改变薄基片面形，需用一致的支撑和口径做膜前后比较。</p>
        <h4>光谱异常从哪里查</h4>
        <p>先复查光斑实际位置、入射角、偏振、基线和光谱仪动态范围。确认实际偏移后查夹具方位、膜厚及分布。见证片与工件的对应可记录同炉批次、位置、基片和测试条件，并按合同约定判断它能代表哪些指标。</p>
        <p><span class="origin confirm">需确认</span> 设计膜系、待镀面和遮蔽、光谱范围与取点、环境耐久、试样规则、膜应力及适用的激光损伤验证。</p>
        <p><a href="#inspection-coating">膜层光谱检测</a> · <a href="#inspection-lidt">激光损伤报告</a></p>
      `),
      entry("principle-metrology", "清洗、复检与包装", "在可比较的测量条件下定位异常，保留交付证据", "膜前清洗 磁流变残液 颗粒 包装 复测 零位 基准 OPD WFE 不确定度", `
        <h4>按污染和表面状态清洁</h4>
        <p>游离颗粒、抛光残液、指纹和水痕需要匹配的清洗方法。选择已验证的材料和膜层相容方案，先处理可能造成二次划伤的颗粒，再清除附着残留，按规范漂洗、干燥并用指定照明复查。精抛面和镀膜面仅在规范允许的位置夹持或擦拭。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/metrology.svg" alt="清洁干燥、同条件复测、放行包装以及异常回溯复验流程" loading="lazy" width="640" height="300"><figcaption>清洁状态、测试条件和最终证据都需要和工件对应。</figcaption></figure>
        <h4>复测结果为什么可能不同</h4>
        <p>干涉仪比较测试光与参考光的相位，通常换算成光程差。单次近法向反射的简单光路中，表面沿法向的微小高度变化对光程差贡献约为其两倍。斜入射、多次反射、补偿光路或透射元件使用对应光路模型。对比工序前后要复现支撑、口径、波长和去项，确认报告的是表面高度还是波前误差。</p>
        <h4>把结果带到交付</h4>
        <p>量具核查、环境和重复性影响接近限值的判定。按规定的决策规则保存原始图、测量程序、点位、基准和追溯编号。包装在批准的接触面固定和限位，保护光学面，保持环境洁净，并关联外协记录和最终放行结果。</p>
        <p><span class="origin confirm">需确认</span> 清洗和干燥方法、检测光路及报告量、复验频次、允许的测量不确定度、包装材料和交接责任。</p>
        <p><a href="#inspection-cleanliness">清洗后复验</a> · <a href="#inspection-release">测量能力与放行记录</a></p>
      `)
    ],
    symbols: [
      entry("symbol-size", "尺寸、上下偏差、倒角与参考尺寸", "⌀、±、C、R 与括号", "D H 外径 厚度 角度 C倒角 参考值", `
        <dl>
          <dt>⌀ / Ø</dt><dd>直径。D 常是工序表的直径简称，H 或 T 常见于厚度或高度，实际定义需看图例。</dd>
          <dt>± 与上下偏差</dt><dd>上下限由标称值加上规定的上、下偏差得到。单有标称值时，查通用公差、图样说明和引用文件。</dd>
          <dt>C 与 R</dt><dd>C 常用于倒角。R 可表示圆弧半径或光学面曲率半径，含义由箭头和所在栏目确定。观察倒角的部位、长度定义与角度。</dd>
          <dt>括号</dt><dd>括号内尺寸在常见图样体系中可表示参考信息，判定用途以制图规则为准。</dd>
        </dl>`),
      entry("symbol-geometric", "形位公差框与几何基准", "平面度、平行度、垂直度、圆度、圆柱度", "GPS GD&T 基准 ⊥ ∥ ▱ ⌭ 位置度 跳动 A B", `
        <dl>
          <dt>平面度（斜四边形）</dt><dd>被控表面处于相距公差值的两平行平面间。按约定取样提取表面，并采用适用标准规定的评定方法。</dd>
          <dt>平行度（∥）与垂直度（⊥）</dt><dd>约束表面或轴线相对于基准的方向。公差带形式取决于被控要素和标注。</dd>
          <dt>圆度（圆形）与圆柱度（圆及相邻平行线）</dt><dd>前者评估单截面的圆形状，后者评估整个圆柱表面，需要覆盖周向与轴向。</dd>
          <dt>基准字母与公差框</dt><dd>从框中读取特征、数值、修饰符和基准顺序。字母通过引线关联指定基准要素。面号也可能使用字母，需按标注结构理解。</dd>
        </dl>
        <p><a href="#source-gps">几何公差与基准参考</a></p>`),
      entry("symbol-optical", "光学处方、面形与有效口径", "R、K、CA、EFL、PV、RMS 与 λ", "矢高 曲率 非球面 常数 有效区 CA 焦距 波前", `
        <dl>
          <dt>R、K 与 CA</dt><dd>R 常指处方曲率半径，K 常为圆锥常数，CA 指有效光学口径或评价区域。确认 CA 所在平面、边界与中心。</dd>
          <dt>EFL 与 BFL</dt><dd>EFL 常指有效焦距，BFL 常指后焦距。对于离轴件，应核对设计所采用的光轴、参考面与焦距定义。</dd>
          <dt>PV 与 RMS</dt><dd>PV 等于区域内残差最大值减最小值。RMS 为残差的均方根。两项均受参考形状、口径、去项与滤波影响。</dd>
          <dt>λ 与波前</dt><dd>λ 表示规定波长。换算长度前先确认结果是表面高度差还是光程差，并核对光路与单位。</dd>
          <dt>N 与 ΔN</dt><dd>在常见样板检验记法中，N 表示光圈数，ΔN 表示局部光圈偏差。具体定义、允许值及计数口径随图样约定。读数示意见<a href="#inspection-fringes">样板条纹</a>。</dd>
        </dl>
        <p><a href="#source-optical-quality">面形标注资料</a></p>`),
      entry("symbol-texture", "纹理、疵病与观察倍率", "Ra、Rq、Sa、Sq、Scratch–Dig 与物镜倍率", "粗糙度 光洁度 划伤 麻点 疵病 轮廓参数 面参数 目视", `
        <dl>
          <dt>Ra、Rq</dt><dd>轮廓算术平均偏差与轮廓均方根偏差，需给出测向、滤波和评价长度。</dd>
          <dt>Sa、Sq</dt><dd>面高度的算术平均偏差与均方根偏差，需给出区域定义、去形和滤波条件。</dd>
          <dt>Scratch–Dig 及两组标号</dt><dd>光洁度可按划伤和麻点成组表示。目视比较体系与几何量化体系对照方式不同，按引用规范选择光源、样板、缺陷累积和边缘规则。</dd>
          <dt>物镜倍率</dt><dd>倍率说明成像配置的一部分。入射光、视场、采样间距、可测斜率与仪器传递能力同样影响判断。</dd>
        </dl>`),
      entry("symbol-coating", "膜层、光学材料与激光指标", "Rp / Rs、T、LIDT、GDD、折射率与阿贝数", "光谱 反射率 透射率 偏振 p s J/cm² fs 阿贝数 波长", `
        <dl>
          <dt>R<sub>p</sub> / R<sub>s</sub> 与 T</dt><dd>分别是 p 偏振、s 偏振反射率与透射率。p 电场在入射面内，s 电场垂直入射面。按设计指定的波段、工作角和偏振评价。</dd>
          <dt>LIDT 与能量面密度</dt><dd>LIDT 为激光诱导损伤阈值。脉冲条件常用能量面密度表达，与脉宽、波长、光斑、重复频率、脉冲次数及损伤判据相关。</dd>
          <dt>GDD</dt><dd>群延迟色散，是超短脉冲应用中可能规定的膜层或部件指标。</dd>
          <dt>n<sub>d</sub> / V<sub>d</sub></dt><dd>常指 d 谱线折射率与对应阿贝数。均匀性、条纹、应力双折射、气泡或内含物可另设等级。</dd>
        </dl>`)
    ],
    inspections: [
      entry("inspection-index", "交接时，你会依据哪项测量放行？", "三个现场判断，展开题目可核对思路", "自测 练习 窗口片 平行度 球面半径 去焦度 镀膜 光谱 异常 交接 放行 检验清单", `
        <details class="check-question"><summary>窗口片两个面的平面度都合格，可以签平行度吗？</summary>
          <p>两个面各自可以很平，同时构成楔角。按图样建立基准面，评价另一面的方向关系。多点厚度趋势可帮助寻找楔差方向，正式结论取决于规定的平行度测法。<a href="#inspection-geometry">查几何公差检测</a></p></details>
        <details class="check-question"><summary>球面抛光后，去掉焦度项的残差很小，可以签半径吗？</summary>
          <p>去焦度后的结果主要回答剩余形状偏差有多大。实际球面可能很规则，半径却偏离设计。核查未去焦度的数据，并以经过验证的半径测量单独判定 R。<a href="#inspection-radius">查球径仪与矢高</a></p></details>
        <details class="check-question"><summary>镀膜见证片的正入射谱线合格，能放行斜入射使用的工件吗？</summary>
          <p>先查规定的工作角和偏振，再核对见证片与实件的对应及代表性。只有验收文件认可的测量条件和证据满足要求，才能签发膜层性能结论。<a href="#inspection-coating">查膜层光谱检测</a></p></details>
      `),
      entry("inspection-material", "基片牌号、完整性与内部缺陷", "核对批次、证书、缺陷分布及适用的材料性能", "材质证明 气泡 内含物 裂纹 均匀性 条纹 双折射 折射率", `
        <dl>
          <dt>目的</dt><dd>确保材质和初始质量支持预定加工及光学应用，识别后续难以去除的缺陷。</dd>
          <dt>方法和设备</dt><dd>查料号、批次、验收证书和外观。经批准可用反射/透射检验台、偏光应力仪、显微镜或适当的均匀性测试系统。透射筛查受可见性、材料吸收和表面状态制约。</dd>
          <dt>基准与记录</dt><dd>记录检验方向、位置、有效区和缺陷性质，附比例尺照片、证书编号和批次对应。本批需要的检验项目和灵敏度以采购技术要求为准。</dd>
        </dl>`),
      entry("inspection-dimensions", "外径、中心厚与指定位置厚度", "确定空间位置、测量方向和接触条件", "尺寸公差 边厚 卡尺 千分尺 三坐标 CMM 间距", `
        <dl>
          <dt>目的</dt><dd>核查加工余量、机械配合和光学设计所需厚度。区分口径、机械外径、顶点厚度、边厚和局部厚度。</dd>
          <dt>设备与测点</dt><dd>选相符量程的外径千分尺、低测力测厚装置、经标定的非接触装置或三坐标。按图样取外径高度和多个方向，避开倒角。曲面厚度按指定轴、位置与测头形状测量。</dd>
          <dt>基准、精度与记录</dt><dd>按批准的定位支撑、测力和温度条件执行，校核零点与标准件。记录姿态、截面、方向、各实测值、仪器编号和单位。评估整套方法的不确定度与适用公差。</dd>
        </dl>`),
      entry("inspection-geometry", "平面度、平行度、垂直度与圆柱度", "选择合适的几何基准、采点和评定算法", "形位 端面 外圆 三坐标 圆柱度仪 平台 千分表", `
        <dl>
          <dt>目的与设备</dt><dd>验证端面自身形状、各面或要素方向、外圆形状。可用三坐标建立基准并扫描或采点。适用场景可用平台及比较测头。圆柱度选形状测量设备或经验证的三坐标程序覆盖多个截面与轴向。</dd>
          <dt>几何基准</dt><dd>检查图样的引线、基准顺序和修饰符，清洁基准面与支撑，控制夹紧，采用约定拟合方法。薄件须规定方向、支撑位置和测力。</dd>
          <dt>记录</dt><dd>保存采样分布、拟合与滤波、基准实现、软件程序版本和超差位置。用标准器或相关方法验证量具和程序。</dd>
        </dl>`),
      entry("inspection-edge", "倒角、外形、缺口与崩边", "确认功能区域边界及装配接口", "边缘 轮廓投影 影像仪 崩口 方位 机械接口 倒角", `
        <dl>
          <dt>目的与设备</dt><dd>核查装配轮廓、防崩保护、缺口方位及边缘完整性。用影像仪、轮廓投影仪或已验证的专用量规量尺寸角度，辅以照明和显微观察。</dd>
          <dt>执行与记录</dt><dd>在规定的边缘截面和多个方位测量，注意区分倒角尺寸的测量方向与投影方向。记录崩口范围、所在面/角度、与有效口径的距离和照片。</dd>
          <dt><span class="origin confirm">需确认</span></dt><dd>倒角标准、非工作面容许边缘损伤、最大缺陷和累积规则。</dd>
        </dl>`),
      entry("inspection-radius", "曲率半径、矢高与光学定心", "从一圈支承上的矢高，读到整件的轴线关系", "R K 偏心 倾斜 楔角 光轴 曲率 母面坐标 定心 球径仪 球面曲率计 球径规 矢高 环规", `
        <dl>
          <dt>球径仪测到什么</dt><dd>在参考平面上定零后，用已标定的支承环测球面中心相对环平面的矢高。对理想圆环，设有效支承半径为 a、矢高绝对值为 h，可由球几何求出半径大小 |R| = (a² + h²) / (2h)。实测按仪器的环常数、接触修正及凹凸约定换算。记录环号和原始读数，浅球面的 h 很小，零位变化尤其值得复核。</dd>
          <dt>非球面或离轴件</dt><dd>一个口径上的矢高只给出一个几何约束。按处方与方位采集多点或多条轮廓，与理论面配准，检查顶点位置、规定截线与有效区残差。若独立要求中心厚或定向，还要分别测量。</dd>
          <dt>偏心与定向</dt><dd>以图样定义的机械轴或基准轴旋转工件，使用定心仪或经验证的反射、透射测法评价相应偏移或倾斜。记录定位面、转台轴、观察面及方位，复装检查夹具偏摆是否混入结果。</dd>
        </dl>`),
      entry("inspection-fringes", "样板条纹与光圈怎么读", "辨认空气楔、整体曲率差和局部条纹弯曲", "平晶 样板 光圈 N ΔN 局部光圈 牛顿环 条纹 空气楔 曲率差 球面 光学平板", `
        <p>抛亮表面与经校准的平面或球面样板之间形成薄空气层。单色光照明时，两表面反射的光叠加成等厚条纹。先核对样板面型、参考精度、波长和有效口径，确认工件表面允许靠近或接触样板。</p>
        <figure class="technical-figure"><img src="./assets/diagrams/fringe-reading.svg" alt="两个平面反射条纹示例，左侧等距直条纹，右侧同一条纹在局部偏离直线基准" loading="lazy" width="640" height="300"><figcaption>右图中，虚线连接同一条纹的两端。将条纹偏离虚线的距离与邻近两条亮纹或两条暗纹的间距比较。</figcaption></figure>
        <dl>
          <dt>平面读弯曲，球面还要读整体曲率差</dt><dd>空气楔的倾斜可以产生多条平行直纹。平面局部偏差看条纹偏离参考直线多少。匹配球面样板时，整体曲率差可产生规则的环纹，环纹局部扭曲提示还应检查不规则偏差。凹凸符号、判读截线及允许总光圈与局部光圈按图样确定。</dd>
          <dt>一个换算例</dt><dd>单色、近正入射、反射式空气隙条件下，相邻两条亮纹（或两条暗纹）对应的间隙厚度差约为 λ/2。若一根条纹相对直线弯曲了四分之一个条纹间距，该处的相对间隙变化约为 λ/8。把它归于工件前，还需计入样板自身误差。</dd>
          <dt>交接留证</dt><dd>保存条纹图、样板标识、工件方位、光源波长、判读区域和所用规则。散射过强读不出稳定条纹时，研磨工序可按规定改用轮廓或接触式几何测量。</dd>
        </dl>`),
      entry("inspection-figure", "面形、反射/透射波前与有效口径", "粗形轮廓到全口径精密复测", "PV RMS CA WFE 干涉 CGH 面型 面形 波前 去项 遮罩", `
        <dl>
          <dt>粗检什么时候换成光学测量</dt><dd>粗磨面散射较强时，可用经验证的三坐标或轮廓仪检查矢高与余量。抛光后能够稳定接收反射或透射光，才适合用相应干涉光路评价面形或波前。工序用截面扫描时，应在报告中写明实际覆盖范围。</dd>
          <dt>平面和球面</dt><dd>单面反射检验分别选择参考平面或与被测面孔径、曲率匹配的参考球面波。要评价窗口的透射波前，则需让测试光穿过工件。两面形状、相对姿态及材料均匀性都可能影响结果。</dd>
          <dt>抛物面、椭球面和双曲面</dt><dd>按共轭关系设计检验光路。抛物面可利用焦点与平行光束的关系，某些凹椭球面可利用两个焦点。双曲面的实、虚共轭及工件可达性影响配置。几何定位困难或存在遮挡时，可选经验证的补偿光路，并核对可评价口径。</dd>
          <dt>高次非球面</dt><dd>参考波前需匹配完整处方。计算全息元件（CGH）能经衍射产生设计测试波前，使用时要核对版本、方向和对准。也可采用经验证的轮廓扫描或子孔径拼接方案。</dd>
          <dt>精度与环境</dt><dd>确定量程、信号有效性、边缘采样、空间带宽、参考件偏差和重复性。稳定温度，控制气流、振动和支撑变形。明确有效口径的坐标、尺度、遮罩和有效点比例。</dd>
          <dt>记录与需确认</dt><dd>保存测试波长、表面/波前量、光路系数、工件姿态、去项、滤波、原始测量图和报告。当比较膜前、膜后或不同设备时使用一致的评价协议。</dd>
        </dl>
        <p><a href="#equipment-figure">面形检测设备</a> · <a href="#source-optical-quality">光学面形参考</a></p>`),
      entry("inspection-roughness", "粗糙度、中频纹理与空间频率", "从整面起伏到局部微观形貌，按特征尺度选仪器", "Ra Rq Sa Sq PSD AFM 原子力显微镜 白光干涉 共焦 显微轮廓仪 高频 中频 功率谱密度", `
        <dl>
          <dt>先问纹理的间距</dt><dd>空间频率等于周期的倒数。例如，沿给定方向每 2 mm 重复一次的刀路纹，对应 0.5 周期/mm。要辨认这种纹理，视场须容纳足够多的周期，采样间距也须足以分辨每个周期。低、中、高频的分界按产品规范确认。</dd>
          <dt>看哪个尺度，用什么数据</dt><dd>全口径干涉图适合看较长尺度的面形。中频波纹可用带宽合适的面形或轮廓数据分析。白光干涉显微镜、共焦轮廓仪可测局部纹理。更细小区域可按要求用原子力显微镜（AFM）。单个小视场测得的 Sq 仅代表该区域和有效带宽。</dd>
          <dt>什么时候看功率谱密度（PSD）</dt><dd>PSD 描述不同空间频率上的起伏强度，谱峰可提示周期性加工纹。比较两份报告前，核对一维或二维定义、方向、单位、面积、去形、加窗及频带。仅有分析软件无法补回仪器未采集的尺度。</dd>
          <dt>记录与复测</dt><dd>保存原始形貌、测点位置、采样间距、仪器和物镜或探针、滤波与参数名。控制振动、污染和支承。跨设备比较时先检查重叠频带以及测量的重复性。</dd>
        </dl>
        <p><a href="#equipment-texture-look">纹理与外观设备</a></p>`),
      entry("inspection-cosmetics", "光洁度、划伤麻点与膜面疵病", "固定观察条件并保留位置和图像", "划伤 麻点 气泡 砂眼 崩边 scratch dig 强光灯 疵病", `
        <dl>
          <dt>目的与设备</dt><dd>记录可见瑕疵、功能面损伤或影响使用的局部散射。按批准方法选反射或透射检验、规定照明和背景、校准观察或成像系统及比较样板。</dd>
          <dt>操作和记录</dt><dd>设置照度、距离、角度、倍率和检查区域，区分基片缺陷、膜层缺陷、颗粒与残留。记录所在面、有效区内外、方位、尺寸或对照等级和缺陷分布。</dd>
          <dt><span class="origin confirm">需确认</span></dt><dd>限度样板和标准版次、允许缺陷类型、累计规则及检验环境。</dd>
        </dl>`),
      entry("inspection-cleanliness", "工序清洁与清洗后复验", "确认残液、颗粒、油膜与水痕", "MRF 磁流变残留 抛光液 洁净度 水印 磨粒 油斑 清洗", `
        <dl>
          <dt>目的</dt><dd>识别加工残留，减少污染引起的误测、后续划伤、膜斑和散射。</dd>
          <dt>检查和设备</dt><dd>使用受控照明、暗背景和放大观察检查颗粒、水痕与雾状残留。需要定量时由工艺定义颗粒计数、残留物、表面清洁等级或代表性见证片测量，按规定设置采样区。</dd>
          <dt>记录与需确认</dt><dd>记录清洗方法、批次、返洗次数、保护状态及复验位置。磁流变抛光后核查轮迹边缘或夹具附近残液，清洗后复测产品规定的面形、纹理及疵病。</dd>
        </dl>`),
      entry("inspection-coating", "膜层光谱、反射与透射", "按波长、工作角、偏振和取样区域评价", "Rp Rs 光谱 分光光度计 膜厚 耐久性 反射率 透射率", `
        <dl>
          <dt>目的与设备</dt><dd>验证工作条件下的膜层功能。用带可控入射角与偏振附件的光谱测量装置，配匹配量程的参考件。可按合同要求增加膜厚、耐久性或分光等专用测试。</dd>
          <dt>基准、精度与记录</dt><dd>明确局部法线、光斑及所覆盖区域，验证入射角、波长、偏振、基线和杂散光对结果的影响。保存谱线、单位、标准件、带内最不利值或合同判读量、实件与见证片关联。</dd>
          <dt><span class="origin confirm">需确认</span></dt><dd>设计波段、反射或透射指标、检测位置、见证片代表性和膜前/膜后条件。</dd>
        </dl>`),
      entry("inspection-lidt", "激光诱导损伤阈值（LIDT）", "审核试验条件、证据链和阈值定义", "脉宽 见证片 激光损伤 波长 光斑 能量面密度 ISO 21254", `
        <dl>
          <dt>目的与设备</dt><dd>确认光学表面、膜层或材料在指定照射工况下的耐受能力。适用时由有能力的实验室使用受控激光、对应能量与光斑计量以及损伤检测设备。</dd>
          <dt>报告要素</dt><dd>记录波长、脉冲或连续模式、脉宽、光斑定义、角度和偏振、样点数、单点照射次数、统计方法、损伤判据、不确定度及试样追溯。</dd>
          <dt><span class="origin confirm">需确认</span></dt><dd>试验规范和版本、合同条件、样件代表性、合格判定及测试授权。该试验可留下损伤，交付实件应按照批准方案确定是否参与。</dd>
        </dl>`),
      entry("inspection-release", "测量能力、原始记录与放行", "核对校准、量具能力、报告与包装", "校准 MSA 不确定度 计量溯源 首件 巡检 抽检 AQL 终检", `
        <dl>
          <dt>测量能力</dt><dd>核查仪器和标准件、校准状态、环境、重复性及操作员和支撑变化。分辨力、最大允许误差和任务不确定度是不同量。限值附近使用与合同和程序一致的合格判定规则。</dd>
          <dt>可追溯记录</dt><dd>关联实物编号或批次、图样和程序版本、检验步骤、测点、基准、环境、仪器、原始数据、结论与人员。报告中的面形、外观、膜层及其他数据应能定位到相应测量条件。</dd>
          <dt>放行和包装</dt><dd>核对受控记录、偏离批准、相关外协报告、洁净、限位、光学面保护和标识。首件、巡检、抽检、全检、复校及归档周期依适用文件。</dd>
        </dl>`)
    ],
    equipment: [
      entry("equipment-grinding", "光学 CNC、环磨环抛与定位工装", "曲面生成、精磨、边缘加工及表面防护", "Satisloh OptiPro 砂轮 金刚石 环磨 环抛 连续行星抛光 研磨盘 载具 真空夹具 修盘 定位 随形托", `
        <dl>
        <dt>数控光学磨削机与金刚石磨具</dt>
        <dd>按程序生成球面、非球面或自由曲面，也可在适用配置上磨边、倒角。先核对工件尺寸和曲面斜率、运动与干涉空间、磨具轮廓及冷却排屑能力。对刀、主轴状态、磨具磨耗和坐标补偿直接影响余量与面形。</dd>
        <dt>环磨、连续抛光和双面设备</dt>
        <dd>平面类工件可按任务选择研磨盘、连续行星抛光盘或上下盘相对运动的双面机。研磨与抛光分别使用相适应的盘面、磨料和供液系统。检查盘面平整、修盘状态、载具运动及过滤，避免盘面偏磨或粗粒串级。</dd>
        <dt>定位、支承和表面防护</dt>
        <dd>随形托、定位块、载具及经验证的真空夹具用于保持方向和减小变形。核对接触区域、夹紧后刚度和脱夹回弹。外形加工前确认已加工表面的保护方式和装夹遮挡。</dd>
        </dl>
        <div class="product-gallery">
        <figure class="product-figure">
        <img src="./assets/equipment/satisloh-spm-200.png" width="630" height="473" loading="lazy" decoding="async" alt="Satisloh SPM-200 精密光学 CNC 磨削机">
        <figcaption>厂商产品示例 · Satisloh SPM-200 · 精密光学 CNC 磨削机。<a href="https://www.satisloh.com/precision-optics/products/grinding/spm-200" target="_blank" rel="noopener noreferrer">厂商产品页</a></figcaption>
        </figure>

        <figure class="product-figure">
        <img src="./assets/equipment/optipro-glassmaster-520.jpg" width="448" height="252" loading="lazy" decoding="async" alt="OptiPro Glassmaster 520 平面光学件连续行星抛光机">
        <figcaption>厂商产品示例 · OptiPro Glassmaster 520 · 平面光学件连续行星抛光机。<a href="https://www.optipro.com/optical-manufacturing/planetary-polishing/glassmaster-520/" target="_blank" rel="noopener noreferrer">厂商产品页</a></figcaption>
        </figure>
        </div>
        <p><a href="#principle-cnc">CNC 光学铣磨原理</a> · <a href="#principle-ring">环磨与环抛原理</a></p>
      `),
      entry("equipment-polishing", "机械臂磨抛工作站与离子束设备", "接触式子孔径磨抛和真空非接触修形", "SAG-Tek RPC scia Finish 1500 机械臂 抛光头 力传感器 磨液 离子源 IBF 真空腔", `
        <dl>
        <dt>机器人磨抛工作站</dt>
        <dd>机械臂负责姿态与轨迹，抛光头、载荷感知或柔顺机构决定接触条件，工位还可配置浆料供回液。按材料和曲面选末端与磨料，核对机器人可达性、工件姿态、接触斑和重复性。精修前用试样或经批准的方法标定去除函数。</dd>
        <dt>离子束修形设备（IBF）</dt>
        <dd>真空腔内的离子源与运动台使离子束按计划扫描光学表面。典型用途为已抛光工件的微量面形修正。关注真空兼容工装、工件可达范围、束斑标定和去除率稳定性，并核对测量图与设备坐标的配准。</dd>
        <dt>工序记录</dt>
        <dd>同时保留加工前后面形、遮罩、工件取向和工具或束斑的标定版本。用一致测量条件区分真实修正与坐标、测量或装夹变化。</dd>
        </dl>
        <div class="product-gallery">
        <figure class="product-figure">
        <img src="./assets/equipment/sag-tek-rpc.webp" width="1920" height="1455" loading="lazy" decoding="async" alt="SAG-Tek RPC 机器人抛光工作站">
        <figcaption>厂商产品示例 · SAG-Tek RPC · 机器人抛光工作站。<a href="https://sag-tek.co.uk/products/rpc" target="_blank" rel="noopener noreferrer">厂商产品页</a></figcaption>
        </figure>

        <figure class="product-figure">
        <img src="./assets/equipment/scia-finish-1500.jpg" width="900" height="600" loading="lazy" decoding="async" alt="scia Systems scia Finish 1500 光学件离子束修形设备">
        <figcaption>厂商产品示例 · scia Systems scia Finish 1500 · 光学件离子束修形设备。<a href="https://www.scia-systems.com/products/ion-beam-trimming/scia-finish-1500" target="_blank" rel="noopener noreferrer">厂商产品页</a></figcaption>
        </figure>
        </div>
        <p><a href="#principle-robot">机器人研磨与抛光</a> · <a href="#principle-ibf">离子束修形原理</a></p>
      `),
      entry("equipment-mrf", "磁流变抛光设备与液路", "工作轮、磁场、循环供液及去除斑校准", "QED Q-flex MRF 磁流变抛光机 磁路 液带 喷嘴 回流 过滤 抛光轮 清洗", `
        <dl>
        <dt>工作轮、磁场与运动单元</dt>
        <dd>磁场在工作区约束磁流变液带，工件与液带相对运动形成局部去除。设备需能在目标曲面与边界保持规定的间隙、姿态和可达性，按任务核对轮径、面形斜率和驻留时间与运动控制方式。</dd>
        <dt>供液、回流和设备检查</dt>
        <dd>常见配置含储液循环、供液喷嘴、回收和监测单元。按批准条件检查流体状态、温度、液带形态及沉积。材料、流体和去除斑需匹配，换液、调整工作轮或关键条件后按规定核验。</dd>
        <dt>标定、清洗和复测配套</dt>
        <dd>用代表性试样和轮廓或面形仪测定去除斑，核对位置、方向、单位和去除量。加工后按材料和膜层相容性清除残液，再用洁净照明、面形计量与显微形貌检测按需复验。</dd>
        </dl>
        <div class="product-gallery">
        <figure class="product-figure">
        <img src="./assets/equipment/qed-q-flex-mrf-300.png" width="900" height="900" loading="lazy" decoding="async" alt="QED Technologies Q-flex MRF-300 磁流变抛光设备">
        <figcaption>厂商产品示例 · QED Technologies Q-flex MRF-300 · 磁流变抛光设备。<a href="https://qedtech.com/products/q-flex-mrf-300/" target="_blank" rel="noopener noreferrer">厂商产品页</a></figcaption>
        </figure>
        </div>
        <p><a href="#principle-mrf">磁流变抛光原理</a> · <a href="#inspection-cleanliness">清洗后复验</a></p>
      `),
      entry("equipment-dimensions", "卡尺、千分尺、三坐标与形状仪", "尺寸、基准方向关系和圆柱形状", "Mitutoyo CRYSTA-Apex CMM 三次元 量块 外径千分尺 指示表 平板 圆度仪 影像仪", `
        <dl>
        <dt>卡尺、千分尺与低力测厚</dt>
        <dd>用于直径、厚度和工序筛查。薄件或已抛光面需核查测力及允许接触区域。按量程、分辨率、经验证的不确定度和定位条件选择量具，按作业规范用适用标准件核查零位与示值。</dd>
        <dt>三坐标测量机（CMM）</dt>
        <dd>配触发或扫描测头，在零件坐标下采集平面、孔、外圆和轮廓，评价尺寸及几何关系。测前校验测头，按图样建立基准并选采样、拟合与评定策略。存在坡度、探针半径或接触风险时确认适用性。</dd>
        <dt>专用形状仪、平台比较与影像系统</dt>
        <dd>圆度或圆柱度仪适合需要高密度周向或轴向扫描的形状项目。平板和指示表适合经验证的比较测量。影像仪可查倒角、外轮廓或边缘缺口，反光和透明边界需验证照明及寻边表现。</dd>
        </dl>
        <div class="product-gallery">
        <figure class="product-figure">
        <img src="./assets/equipment/mitutoyo-crysta-apex-v-544.png" width="576" height="610" loading="lazy" decoding="async" alt="Mitutoyo CRYSTA-Apex V 544 桥式三坐标测量机">
        <figcaption>厂商产品示例 · Mitutoyo CRYSTA-Apex V 544 · 桥式三坐标测量机。<a href="https://www.mitutoyo.com/crysta-av/?ppinv=1" target="_blank" rel="noopener noreferrer">厂商产品页</a></figcaption>
        </figure>
        </div>
        <p><a href="#inspection-dimensions">尺寸检测</a> · <a href="#inspection-geometry">几何检测</a></p>
      `),
      entry("equipment-figure", "轮廓测量系统与激光干涉光路", "曲面拟合、参考件、CGH 与波前测量", "ZYGO Verifire 轮廓仪 菲索 Fizeau 干涉仪 计算全息 CGH 定心 透射球 波前", `
        <dl>
        <dt>轮廓和点云测量</dt>
        <dd>适用于粗磨或适合扫描的光滑表面和曲面几何拟合。匹配可测坡度、探针或光斑大小、空间覆盖和采样间距，按需要验证拼接和校准。测前洁净支承并核对坐标及基准。</dd>
        <dt>激光干涉仪与参考／补偿光路</dt>
        <dd>干涉仪比较测试光和参考光的相位。平面常用合适的参考平晶，球面常配透射球，复杂非球面可使用经设计的 CGH 或其他补偿、拼接方法。照片所示为仪器测量头，实际测量还配置适用参考件、工件夹具与防振条件。</dd>
        <dt>球径仪与光圈样板</dt>
        <dd>球径仪配参考平面和标定支承环，用于球面生成及细磨中的半径检查。平晶或匹配球面样板用于适合干涉比较的表面。两者的读数分别见<a href="#inspection-radius">矢高换算</a>与<a href="#inspection-fringes">样板条纹判读</a>。</dd>
        <dt>定心及复测边界</dt>
        <dd>按透射、反射或旋转测量方法建立光学与机械参考，评估偏心、倾斜或楔角。报告明确波长、有效口径、参考姿态、去项和表面／波前输出，以支持复测及跨设备比较。</dd>
        </dl>
        <div class="product-gallery">
        <figure class="product-figure">
        <img src="./assets/equipment/zygo-verifire-atz.jpg" width="800" height="600" loading="lazy" decoding="async" alt="ZYGO Verifire ATZ 激光干涉仪测量头">
        <figcaption>厂商产品示例 · ZYGO Verifire ATZ · 激光干涉仪测量头。<a href="https://store.zygo.com/4-verifire-atz/" target="_blank" rel="noopener noreferrer">厂商产品页</a></figcaption>
        </figure>
        </div>
        <p><a href="#inspection-radius">曲率、定向和偏心检测</a> · <a href="#inspection-figure">面形与波前检测</a></p>
      `),
      entry("equipment-texture-look", "表面轮廓仪、显微镜与检验照明", "粗糙度、疵病与内部缺陷观察", "KEYENCE VK-X3000 白光干涉 CSI 共焦 焦点变化 粗糙度 暗场 样板 显微镜", `
        <dl>
        <dt>白光干涉、共焦或焦点变化系统</dt>
        <dd>获取局部三维形貌，用于粗糙度、纹理或缺陷尺寸分析。按物镜、斜率、反射率、透明多界面、视场与空间带宽验证。报告保留参数、光学模式、方向和滤波设置。接触式轮廓方案需确认探针不会留下不可接受的接触印迹。</dd>
        <dt>原子力显微镜（AFM）</dt>
        <dd>以悬臂探针扫描微区形貌。探针尖端几何、扫描面积、扫描方向和振动都会影响结果。抽测多个有代表性的区域，并标明所在位置。<a href="#inspection-roughness">按特征尺度选择测法</a></dd>
        <dt>照明、显微镜与对照样板</dt>
        <dd>通过斜照、透照或暗场突出划伤、麻点、颗粒、崩边与膜面缺陷。根据适用规范做可见性比对或经标定成像测量，分别保持规定观察条件和比较方式。</dd>
        <dt>内部缺陷观察</dt>
        <dd>透射观察台可辅助定位气泡或夹杂。应力双折射及折射率均匀性等项目使用适当的偏光测量或干涉光路，并核对检测方向和覆盖区域。</dd>
        </dl>
        <div class="product-gallery">
        <figure class="product-figure">
        <img src="./assets/equipment/keyence-vk-x3000.png" width="859" height="794" loading="lazy" decoding="async" alt="KEYENCE VK-X3000 系列 三维光学表面轮廓仪">
        <figcaption>厂商产品示例 · KEYENCE VK-X3000 系列 · 三维光学表面轮廓仪。<a href="https://www.keyence.com/ss/products/microscope/lp_vk-x3000_02/" target="_blank" rel="noopener noreferrer">厂商产品页</a></figcaption>
        </figure>
        </div>
        <p><a href="#inspection-roughness">粗糙度检测</a> · <a href="#inspection-cosmetics">表面疵病</a></p>
      `),
      entry("equipment-coating", "真空镀膜与光学性能测量设备", "工件夹持、膜厚监控及功能检验", "OPTORUN OTFC IAD IBS 蒸发 溅射 膜厚 反射标准 分光光度计 偏振 激光阈值", `
        <dl>
        <dt>真空沉积设备与膜厚监控</dt>
        <dd>常见方法包括蒸发、离子辅助沉积或溅射，设备按基片材质、期望膜层和均匀性选择。通过旋转夹具、遮挡件与过程监控管理膜厚分布。石英晶体监控和光学监控分别提供与沉积厚度和光学响应有关的过程信息。</dd>
        <dt>可控角度和偏振的光谱仪</dt>
        <dd>测量被镀工件或规定见证片的反射、透射随波长变化。按工作波段、入射角、偏振、动态范围和曲面取样条件验证测试配置。高反、低透等情况特别核对杂散光、基线和参考标准。</dd>
        <dt>专项检测与记录</dt>
        <dd>按技术文件配置膜层附着、环境或适用的激光损伤试验。核对实际工件、见证片与批次关系及条件一致性，保留测试报告和规定的膜前后面形结果。</dd>
        </dl>
        <div class="product-gallery">
        <figure class="product-figure">
        <img src="./assets/equipment/optorun-otfc.png" width="1000" height="745" loading="lazy" decoding="async" alt="OPTORUN OTFC-1100 离子辅助真空蒸镀设备">
        <figcaption>厂商产品示例 · OPTORUN OTFC-1100 · 离子辅助真空蒸镀设备。<a href="https://www.optorun.co.jp/en/products/optical_thin_film_coater/otfc.html" target="_blank" rel="noopener noreferrer">厂商产品页</a></figcaption>
        </figure>
        </div>
        <p><a href="#inspection-coating">膜层光谱检测</a> · <a href="#inspection-lidt">激光损伤试验</a></p>
      `),
      entry("equipment-cleanliness", "光学清洗、干燥与洁净包装设备", "清洁工作台、清洗槽、专用载具和保护耗材", "Elma Elmasystem 清洗台 去离子水 漂洗 超声 洁净气源 无尘 包装 夹具", `
        <dl>
        <dt>清洗台、手工方案或超声清洗线</dt>
        <dd>按基片、镀膜、胶合界面和残留类型选择经验证的擦洗、喷淋、浸洗或超声。超声适用性需按零件结构、膜层和清洁效果确认。专用载具分隔工件并限制接触，避免清洗中碰边或污液残留。</dd>
        <dt>漂洗、干燥与清洁复查</dt>
        <dd>依工艺配受控水质的漂洗和批准的干燥设备，检查滤芯、槽液、载具和气源状态。用规定的照明或检验方法区分颗粒、膜状残留、水痕以及擦拭造成的表面损伤。</dd>
        <dt>洁净包装</dt>
        <dd>低析出且与表面相容的材料、非关键面承托件、限位与缓冲能降低搬运中的污染、摩擦和局部受压。按包装规范核对允许接触面、方向标签、工件身份和随附记录。</dd>
        </dl>
        <div class="product-gallery">
        <figure class="product-figure">
        <img src="./assets/equipment/elma-elmasystem-neo.png" width="1200" height="630" loading="lazy" decoding="async" alt="Elma Elmasystem Neo 自动化超声清洗产线">
        <figcaption>厂商产品示例 · Elma Elmasystem Neo · 自动化超声清洗产线。<a href="https://www.elma-ultrasonic.com/en/elmasystem-neo" target="_blank" rel="noopener noreferrer">厂商产品页</a></figcaption>
        </figure>
        </div>
        <p><a href="#principle-metrology">清洗与包装原理</a> · <a href="#inspection-cleanliness">清洁度复验</a></p>
      `)
    ],
    issues: [
      entry("issue-material", "来料发白、裂纹或证书缺项", "核对材料内部缺陷与表面状态", "白点 气泡 裂缝 批号 材质证明 追溯", `
        <p>可能原因包括夹杂、材料缺陷、表面污染、搬运划伤或批次标识丢失。通过多个观察方向和适用的反射、透射照明定位，核对批号与证书、收料照片和允许的验收方法。疑似裂纹或牌号不明时先隔离待判。</p>
        <p><a href="#inspection-material">毛坯检验</a></p>`),
      entry("issue-dimensions", "厚度、外径或几何测量不一致", "核对位置、测向、基准与支撑", "平行度 外径 过薄 装夹 尺寸差异 温度 不确定度", `
        <p>先核对测量特征、方向、高度、仪器零位及量具状态，排除端面脏污、意外接触倒角和测力差异。装夹和卸夹后结果不一致时，排查支撑、夹紧力、盘形和温度，并用受控方法复测。尺寸偏薄时查剩余余量。</p>
        <p><a href="#inspection-dimensions">厚度与外径</a> · <a href="#inspection-geometry">几何公差</a></p>`),
      entry("issue-chips", "崩边、刀纹、砂眼或划伤", "定位发生工段与缺陷方向", "亚表面损伤 SSD 崩口 麻点 划伤 磨粒 砂轮", `
        <p>常见因素有磨具钝化、冷却排屑不足、成形出口受力、粗颗粒串级、残余亚表面裂纹和转运碰撞。根据工序交接照片定位首次发现时间，检查边缘支撑、刀路过渡、磨具、液路过滤和加工余量。</p>
        <p><a href="#inspection-edge">边缘与倒角</a> · <a href="#inspection-cosmetics">表面疵病</a></p>`),
      entry("issue-figure", "面形不收敛、边缘滚降或光路漂移", "把测量变化与真实加工变化分开检查", "PV RMS CGH 边缘滚降 中频 光路 干涉 振动 气流 配准", `
        <p>先复查同一姿态下的重复测量，确认光路对准、振动气流、有效口径、去项、支撑和波前定义。确认稳定存在的偏差后，查看工具影响函数、路径覆盖、夹具变形、坐标配准和修形边界条件。镀膜前后对比采用同一评价条件。</p>
        <p><a href="#inspection-figure">面形复测和记录</a></p>`),
      entry("issue-roughness", "粗糙度读数波动或出现周期纹", "检查测量条件、污染与轨迹", "粗糙度 中频 Ra Sa 物镜 滤波 周期性 砂轮磨损", `
        <p>比对参数名、单位、视场、取样方向、截止条件和去形设置。用标准样件核查仪器，然后重复同一区域的测量。若纹路与刀路频率一致，再查磨具磨损、运行振动、接触压力或抛光液状态。</p>
        <p><a href="#inspection-roughness">粗糙度与中频纹理</a></p>`),
      entry("issue-mrf", "磁流变去除不稳、局部残痕或边缘误差", "检查去除斑、工作液、配准与清洗验证", "MRF 磁流变 颗粒 液带 残液 去除率 边缘滚降 水痕", `
        <dl>
          <dt>去除量与预测不符</dt><dd>核查去除斑标定和重复性、供液与液带状态、工件面坐标和运行姿态。检查试样与实际工件的代表性。</dd>
          <dt>边缘滚降或局部过修</dt><dd>复核边缘轮廓、口径遮罩、液带覆盖与驻留分布。将实际误差图与预测去除图按同一坐标对齐。</dd>
          <dt>残痕或疑似新划伤</dt><dd>对比清洗前后照片，检查残液、颗粒团聚、工装和清洁耗材。按验证方案复查洁净、面形和粗糙度后判定。</dd>
        </dl>`),
      entry("issue-coating", "镀膜光谱偏移、膜斑或性能报告异常", "检查测量角度、偏振和外协对应关系", "薄膜 波段 偏振 脱膜 膜厚 膜应力 见证片", `
        <p>核对入射角、偏振、波长校准、基准件、光斑区域和试样对应。查膜厚和沉积分布、垫片/遮蔽位置、清洗残留和镀前外观。若面形恶化，从同条件膜前和膜后结果排查应力变化。阈值报告另检查试验能量与脉冲条件。</p>
        <p><a href="#inspection-coating">光谱检测</a> · <a href="#inspection-lidt">激光损伤试验</a></p>`),
      entry("issue-release", "记录缺失或包装后出现新增缺陷", "按实体标识复原交接与包装状态", "包装 污染 压痕 运输 口径 擦伤 放行 复查 隔离", `
        <p>按零件编号、批次和时间串联检验记录与照片，核对清洗和包装耗材、工件限位、保护层接触、外箱冲击痕迹。发现异常时保留原始记录并隔离待评估，补做经批准的复验并按授权处理。</p>
        <p><a href="#inspection-release">放行与包装</a></p>`)
    ],
    sources: [
      entry("source-gps", "几何公差、尺寸与基准", "尺寸及几何标注标准与曲率测量说明", "GB/T 1182 GB/T 38762.1 ISO 1101 ISO 5459 ISO 14405-1 GPS 尺寸公差 形位", `
        <ul>
          <li>形状、方向、位置与跳动公差的标注。<a href="https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=C87A687A21B36E2F2D3A09BDF03DCA01">GB/T 1182-2018</a> · <a href="https://www.iso.org/standard/66777.html">ISO 1101:2017</a></li>
          <li>基准与基准体系的表示和理解。<a href="https://www.iso.org/standard/87855.html">ISO 5459:2024</a></li>
          <li>线性尺寸的标注与定义，按图样引用版本查阅。<a href="https://std.samr.gov.cn/gb/search/gbDetailed?id=A47A713B766D14ABE05397BE0A0ABB25">GB/T 38762.1-2020</a> · <a href="https://www.iso.org/standard/14405-1">ISO 14405-1:2025</a></li>
          <li>球径仪由支承环和矢高求球面半径。<a href="https://www.trioptics.com/applications/alignment-and-testing-of-optical-components/radius-measurement">TRIOPTICS 测量原理</a></li>
        </ul>`),
      entry("source-optical-quality", "光学面形、表面疵病", "光学图样标准与面形测量延伸阅读", "ISO 10110-5 ISO 10110-7 面型 PV RMS 光学 疵病", `
        <ul>
          <li>光学表面面形偏差及波长标注。<a href="https://www.iso.org/standard/86355.html">ISO 10110-5:2026</a></li>
          <li>光学表面疵病及适用评价范围。<a href="https://www.iso.org/standard/65444.html">ISO 10110-7:2017</a></li>
          <li>读设计面与参考样板。<a href="https://www.edmundoptics.com/knowledge-center/application-notes/optics/all-about-aspheric-lenses/">非球面处方</a> · <a href="https://www.edmundoptics.com/knowledge-center/application-notes/optics/optical-flats/">平晶条纹说明</a></li>
          <li>按面型构造测试波前。<a href="https://wp.optics.arizona.edu/jcwyant/wp-content/uploads/sites/13/2016/08/09-Aspheric-Testing.pptx.pdf">亚利桑那大学光学测试课程</a></li>
          <li>不同测法的有效空间频带与重叠范围。<a href="https://www.nist.gov/publications/power-spectral-densities-multiple-technique-study-different-si-wafer-surfaces">NIST 多方法 PSD 比较研究</a></li>
        </ul>`)
    ]
  };
})();
