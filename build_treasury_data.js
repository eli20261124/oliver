'use strict';

const fs = require('fs');

function loc(en, zh_tw) {
  return { en, zh_tw };
}

const ROOTS = [
  {
    root: 'MORT',
    etymology: 'Latin: mors / mortis - death',
    domains: ['medical', 'power'],
    trivia: loc('MORT frames mortality, risk, and ethical urgency.', 'MORT 串連死亡率、風險與倫理緊迫性。'),
    bridge: loc(
      'From physical death, this root extends to risk modeling, public health governance, and existential ethics.',
      '此詞根由「死亡」延伸至風險建模、公共衛生治理與存在倫理。'
    ),
    branches: {
      en: ['mortality', 'n.', 'state or rate of death'],
      es: ['mortalidad', 'n.', 'mortality'],
      fr: ['mortalite', 'n.', 'mortality'],
      it: ['mortalita', 'n.', 'mortality'],
      pt: ['mortalidade', 'n.', 'mortality']
    },
    prefixes: [
      ['IM-', 'immortality contrast', '不朽對照'],
      ['POST-', 'forensic timeline', '法醫時間軸'],
      ['MORT-', 'mortality analytics', '死亡率分析'],
      ['PRE-', 'pre-death condition', '死亡前狀態'],
      ['TRANS-', 'death transition discourse', '死亡轉換論述']
    ],
    seeds: ['mortality', 'mortal', 'morbid', 'morbidity', 'moribund', 'mortuary', 'postmortem', 'premortem', 'immortal', 'immortality', 'immortalize', 'mortician', 'thanatology', 'fatality', 'lethality', 'survival', 'epidemiology', 'prognosis', 'end-of-life', 'terminality']
  },
  {
    root: 'REG / RECT',
    etymology: 'Latin: regere / rectus - to rule, to straighten',
    domains: ['power', 'law'],
    trivia: loc('REG/RECT maps order, correction, and governance.', 'REG/RECT 對應秩序、修正與治理。'),
    bridge: loc(
      'From straightness in space, this root develops legal regulation, institutional hierarchy, and normative correctness.',
      '此詞根由空間「筆直」發展為法規治理、制度階序與規範正當性。'
    ),
    branches: {
      en: ['regulate', 'v.', 'control by rule'],
      es: ['regular', 'v./adj.', 'to regulate; regular'],
      fr: ['reguler', 'v.', 'to regulate'],
      it: ['regolare', 'v./adj.', 'to regulate; regular'],
      pt: ['regular', 'v./adj.', 'to regulate; regular']
    },
    prefixes: [
      ['RE-', 'iterative rule formation', '反覆規則建構'],
      ['COR-', 'error correction', '錯誤校正'],
      ['DI-', 'direction and command', '方向與指令'],
      ['IR-', 'rule deviation', '偏離規範'],
      ['SUB-', 'subordinate governance', '次級治理']
    ],
    seeds: ['regulate', 'regulation', 'regulator', 'regular', 'regularity', 'regime', 'regent', 'regional', 'region', 'correct', 'correction', 'corrective', 'rectify', 'rectitude', 'directive', 'direct', 'indirect', 'redirect', 'irregular', 'subordinate']
  },
  {
    root: 'TRACT',
    etymology: 'Latin: trahere / tractus - to pull, draw',
    domains: ['production', 'action'],
    trivia: loc('TRACT explains attraction, extraction, and distraction mechanics.', 'TRACT 說明吸引、抽取與分心機制。'),
    bridge: loc(
      'From physical pulling, this root expands to attention control, negotiation force, and resource extraction systems.',
      '此詞根由物理牽引延伸至注意力控制、協商拉力與資源抽取系統。'
    ),
    branches: {
      en: ['attract', 'v.', 'draw toward'],
      es: ['traccion', 'n.', 'traction'],
      fr: ['traction', 'n.', 'traction'],
      it: ['trazione', 'n.', 'traction'],
      pt: ['tracao', 'n.', 'traction']
    },
    prefixes: [
      ['CON-', 'compression and agreement', '壓縮與契約'],
      ['EX-', 'outward extraction', '向外抽取'],
      ['AT-', 'focus attraction', '焦點吸引'],
      ['DIS-', 'attention diversion', '注意力轉移'],
      ['RE-', 'withdrawal and rollback', '回收與回撤']
    ],
    seeds: ['contract', 'contractual', 'contraction', 'constrict', 'concentration', 'extract', 'extraction', 'extractive', 'attract', 'attraction', 'attractive', 'distract', 'distraction', 'detract', 'retract', 'protract', 'subtraction', 'abstraction', 'tractable', 'intractable']
  },
  {
    root: 'VID / VIS',
    etymology: 'Latin: videre / visus - to see',
    domains: ['mind', 'senses'],
    trivia: loc('VID/VIS powers evidence, supervision, and foresight vocabulary.', 'VID/VIS 支撐證據、監督與前瞻詞彙。'),
    bridge: loc(
      'From seeing, this root scales into epistemic proof, strategic vision, and interpretive review.',
      '此詞根由「看見」擴展至知識證成、策略視野與詮釋性檢視。'
    ),
    branches: {
      en: ['vision', 'n.', 'faculty of sight; strategic view'],
      es: ['vision', 'n.', 'vision'],
      fr: ['vision', 'n.', 'vision'],
      it: ['visione', 'n.', 'vision'],
      pt: ['visao', 'n.', 'vision']
    },
    prefixes: [
      ['E-', 'evidence formation', '證據形成'],
      ['PRO-', 'forward planning', '前向規劃'],
      ['RE-', 'iterative review', '反覆審視'],
      ['IN-', 'visibility negation', '可見性否定'],
      ['SUPER-', 'oversight supervision', '監督視角']
    ],
    seeds: ['evidence', 'evident', 'evidential', 'verify', 'verification', 'verifiable', 'visibility', 'visible', 'invisible', 'vision', 'visual', 'visualize', 'revision', 'revise', 'supervise', 'surveillance', 'provision', 'preview', 'foresee', 'foresight']
  },
  {
    root: 'PORT',
    etymology: 'Latin: portare - to carry',
    domains: ['production', 'action'],
    trivia: loc('PORT links logistics, movement, and transfer systems.', 'PORT 連結物流、移動與轉運系統。'),
    bridge: loc(
      'From carrying objects, this root extends to transport infrastructure, social support, and data portability.',
      '此詞根由搬運物件延伸至運輸基礎設施、社會支持與資料可攜性。'
    ),
    branches: {
      en: ['transport', 'v./n.', 'carry across; transit system'],
      es: ['transportar', 'v.', 'to transport'],
      fr: ['transporter', 'v.', 'to transport'],
      it: ['trasportare', 'v.', 'to transport'],
      pt: ['transportar', 'v.', 'to transport']
    },
    prefixes: [
      ['EX-', 'outbound transfer', '外向轉運'],
      ['IM-', 'inbound transfer', '內向轉運'],
      ['TRANS-', 'cross-boundary movement', '跨界移動'],
      ['SUP-', 'supportive carrying', '支撐承載'],
      ['DE-', 'forced removal', '移出與遷送']
    ],
    seeds: ['export', 'exportation', 'import', 'importation', 'transport', 'transportation', 'transporter', 'portability', 'portable', 'support', 'supportive', 'deport', 'deportation', 'report', 'reporter', 'portfolio', 'seaport', 'airport', 'opportune', 'comportment']
  },
  {
    root: 'TEMP',
    etymology: 'Latin: tempus / temporis - time',
    domains: ['time', 'space'],
    trivia: loc('TEMP organizes chronology, duration, and temporal policy.', 'TEMP 組織年代序列、持續時間與時間政策。'),
    bridge: loc(
      'From measurable time, this root develops into scheduling, periodization, and intertemporal reasoning.',
      '此詞根由可量測時間發展為排程、時期化與跨期推理。'
    ),
    branches: {
      en: ['temporal', 'adj.', 'related to time'],
      es: ['temporal', 'adj.', 'temporal'],
      fr: ['temporel', 'adj.', 'temporal'],
      it: ['temporale', 'adj.', 'temporal'],
      pt: ['temporal', 'adj.', 'temporal']
    },
    prefixes: [
      ['CON-', 'co-temporal framing', '共時框架'],
      ['INTER-', 'cross-period logic', '跨期邏輯'],
      ['EX-', 'off-script timing', '脫稿時間性'],
      ['PRE-', 'anticipatory timing', '預先時間安排'],
      ['IN-', 'atemporal stance', '非時間性立場']
    ],
    seeds: ['temporal', 'temporality', 'temporize', 'contemporary', 'contemporaneity', 'intertemporal', 'extemporaneous', 'premature', 'prematurity', 'temporary', 'timeline', 'timeframe', 'timescale', 'seasonality', 'tempo', 'timeliness', 'timely', 'intemporal', 'pretime', 'duration']
  },
  {
    root: 'SCRIPT / SCRIB',
    etymology: 'Latin: scribere / scriptus - to write',
    domains: ['language', 'symbols'],
    trivia: loc('SCRIPT/SCRIB structures codification and textual authority.', 'SCRIPT/SCRIB 建構編碼與文本權威。'),
    bridge: loc(
      'From writing marks, this root extends to legal inscription, prescription, and transcription pipelines.',
      '此詞根由書寫記號延伸至法律刻寫、規範處方與轉錄流程。'
    ),
    branches: {
      en: ['script', 'n.', 'written text; writing system'],
      es: ['escribir', 'v.', 'to write'],
      fr: ['ecrire', 'v.', 'to write'],
      it: ['scrivere', 'v.', 'to write'],
      pt: ['escrever', 'v.', 'to write']
    },
    prefixes: [
      ['DE-', 'descriptive encoding', '描述性編碼'],
      ['PRE-', 'pre-written norm', '先行規範文本'],
      ['TRANS-', 'cross-format writing', '跨格式書寫'],
      ['IN-', 'inscribed surface', '刻寫表面'],
      ['RE-', 'iterative rewriting', '反覆改寫']
    ],
    seeds: ['describe', 'description', 'descriptive', 'prescribe', 'prescription', 'prescriptive', 'transcribe', 'transcription', 'transcript', 'inscribe', 'inscription', 'subscribe', 'subscription', 'ascribe', 'circumscribe', 'manuscript', 'scriptural', 'rewrite', 'record', 'registrar']
  },
  {
    root: 'AQUA',
    etymology: 'Latin: aqua - water',
    domains: ['life', 'environment'],
    trivia: loc('AQUA drives environmental and hydraulic vocabulary.', 'AQUA 推動環境與水力詞彙。'),
    bridge: loc(
      'From water as substance, this root expands to ecological circulation, purification engineering, and aquatic systems.',
      '此詞根由水作為物質延伸至生態循環、淨化工程與水域系統。'
    ),
    branches: {
      en: ['aquatic', 'adj.', 'related to water'],
      es: ['acuatico', 'adj.', 'aquatic'],
      fr: ['aquatique', 'adj.', 'aquatic'],
      it: ['acquatico', 'adj.', 'aquatic'],
      pt: ['aquatico', 'adj.', 'aquatic']
    },
    prefixes: [
      ['AQUA-', 'core water substance', '核心水體概念'],
      ['SUB-', 'underwater relation', '水下關係'],
      ['INTER-', 'between-water systems', '水體之間系統'],
      ['DE-', 'water removal', '除水機制'],
      ['RE-', 'water restoration', '復水機制']
    ],
    seeds: ['aquatic', 'aqueous', 'aquifer', 'aquiferous', 'aqueduct', 'aquaculture', 'aquaponics', 'subaquatic', 'subaqueous', 'interaquatic', 'water table', 'watershed', 'estuary', 'delta', 'dehydrate', 'desalination', 'rehydration', 'potable', 'hydrology', 'aquarium']
  },
  {
    root: 'AMOR / AMAT',
    etymology: 'Latin: amare / amor - love',
    domains: ['emotions', 'society'],
    trivia: loc('AMOR/AMAT encodes attachment and social affinity.', 'AMOR/AMAT 編碼依附與社會親和。'),
    bridge: loc(
      'From personal affection, this root develops into collective bonding, relational trust, and affective identity.',
      '此詞根由個人情感發展為群體連結、關係信任與情感認同。'
    ),
    branches: {
      en: ['amorous', 'adj.', 'showing romantic affection'],
      es: ['amor', 'n.', 'love'],
      fr: ['amour', 'n.', 'love'],
      it: ['amore', 'n.', 'love'],
      pt: ['amor', 'n.', 'love']
    },
    prefixes: [
      ['AM-', 'core affection', '核心情愛'],
      ['IN-', 'entry into attachment', '進入依附'],
      ['RE-', 'renewed affection', '情感再生'],
      ['DIS-', 'detachment vector', '去依附向量'],
      ['ANTI-', 'oppositional affect', '反向情感']
    ],
    seeds: ['amorous', 'amity', 'amicable', 'amiability', 'amour', 'paramour', 'affection', 'affective', 'affinity', 'inamorata', 'enamored', 'reconcile', 'reconciliation', 'disaffection', 'disaffected', 'animosity', 'antipathy', 'estrangement', 'detachment', 'indifference']
  },
  {
    root: 'CRED',
    etymology: 'Latin: credere - to believe, trust',
    domains: ['logic', 'measure'],
    trivia: loc('CRED underpins credibility and institutional trust terms.', 'CRED 支撐可信度與制度信任詞彙。'),
    bridge: loc(
      'From belief, this root expands into accreditation systems, evidence standards, and trust metrics.',
      '此詞根由信念擴展至認證系統、證據標準與信任指標。'
    ),
    branches: {
      en: ['credible', 'adj.', 'worthy of belief'],
      es: ['creible', 'adj.', 'credible'],
      fr: ['credible', 'adj.', 'credible'],
      it: ['credibile', 'adj.', 'credible'],
      pt: ['credivel', 'adj.', 'credible']
    },
    prefixes: [
      ['CRED-', 'base trust lexicon', '基礎信任詞彙'],
      ['AC-', 'granted trust', '授權信任'],
      ['DE-', 'trust withdrawal', '信任撤回'],
      ['IN-', 'belief refusal', '拒信狀態'],
      ['MIS-', 'distorted trust', '失真信任']
    ],
    seeds: ['credible', 'credibility', 'credit', 'creditor', 'credence', 'credential', 'credulous', 'credulity', 'accredit', 'accreditation', 'discredit', 'decree', 'credo', 'incredulous', 'incredible', 'misinformation', 'misrepresentation', 'skeptic', 'skepticism', 'fact-check']
  },
  {
    root: 'DUC / DUCT',
    etymology: 'Latin: ducere / ductus - to lead',
    domains: ['power', 'action'],
    trivia: loc('DUC/DUCT structures leadership and directional systems.', 'DUC/DUCT 建構領導與導向系統。'),
    bridge: loc(
      'From leading movement, this root extends to education, induction logic, and structural guidance.',
      '此詞根由帶領行動延伸至教育導引、歸納邏輯與結構導向。'
    ),
    branches: {
      en: ['conduct', 'v./n.', 'to lead; guided behavior'],
      es: ['conducir', 'v.', 'to lead'],
      fr: ['conduire', 'v.', 'to lead'],
      it: ['condurre', 'v.', 'to lead'],
      pt: ['conduzir', 'v.', 'to lead']
    },
    prefixes: [
      ['CON-', 'guided convergence', '導引匯聚'],
      ['IN-', 'inward induction', '內向導入'],
      ['E-', 'outward education', '外向教導'],
      ['PRO-', 'forward production', '前向生成'],
      ['RE-', 'reorientation', '再導向']
    ],
    seeds: ['conduct', 'conductor', 'conductive', 'induce', 'induction', 'inductive', 'educate', 'education', 'educator', 'produce', 'product', 'productive', 'reduce', 'reduction', 'deduce', 'deduction', 'abduct', 'abduction', 'seduce', 'seduction']
  },
  {
    root: 'JECT',
    etymology: 'Latin: jacere / jectus - to throw',
    domains: ['action', 'production'],
    trivia: loc('JECT models projection, rejection, and injection.', 'JECT 描述投射、拒斥與注入。'),
    bridge: loc(
      'From throwing motion, this root scales to conceptual projection, social rejection, and system injection.',
      '此詞根由拋擲動作擴展至概念投射、社會拒斥與系統注入。'
    ),
    branches: {
      en: ['project', 'v./n.', 'throw forward; planned undertaking'],
      es: ['proyectar', 'v.', 'to project'],
      fr: ['projeter', 'v.', 'to project'],
      it: ['proiettare', 'v.', 'to project'],
      pt: ['projetar', 'v.', 'to project']
    },
    prefixes: [
      ['PRO-', 'forward projection', '向前投射'],
      ['RE-', 'counter rejection', '反向拒斥'],
      ['IN-', 'internal injection', '內部注入'],
      ['E-', 'outward ejection', '向外噴出'],
      ['OB-', 'oppositional objection', '對立性反對']
    ],
    seeds: ['project', 'projection', 'projective', 'reject', 'rejection', 'inject', 'injection', 'eject', 'ejection', 'object', 'objection', 'subject', 'subjective', 'interject', 'interjection', 'trajectory', 'abject', 'deject', 'conjecture', 'surjection']
  },
  {
    root: 'PEL / PULS',
    etymology: 'Latin: pellere / pulsus - to drive, push',
    domains: ['action', 'science'],
    trivia: loc('PEL/PULS connects propulsion, impulse, and compulsion.', 'PEL/PULS 連結推進、脈衝與強制。'),
    bridge: loc(
      'From pushing force, this root broadens into psychological compulsion, mechanical propulsion, and impulse dynamics.',
      '此詞根由推力延伸至心理強迫、機械推進與脈衝動態。'
    ),
    branches: {
      en: ['impulse', 'n.', 'sudden driving force'],
      es: ['impulso', 'n.', 'impulse'],
      fr: ['impulsion', 'n.', 'impulse'],
      it: ['impulso', 'n.', 'impulse'],
      pt: ['impulso', 'n.', 'impulse']
    },
    prefixes: [
      ['IM-', 'inward drive', '內在驅動'],
      ['EX-', 'expulsive force', '外推力量'],
      ['COM-', 'collective compulsion', '集體強迫'],
      ['RE-', 'repulsion vector', '斥力向量'],
      ['PRO-', 'propulsive motion', '推進運動']
    ],
    seeds: ['impulse', 'impulsive', 'expel', 'expulsion', 'compel', 'compulsion', 'repel', 'repulsion', 'propel', 'propulsion', 'pulse', 'pulsation', 'pulsar', 'compulsive', 'expulsive', 'propellant', 'pulse-rate', 'pulmonary', 'pellet', 'appellate']
  },
  {
    root: 'FORM',
    etymology: 'Latin: forma - shape, form',
    domains: ['symbols', 'production'],
    trivia: loc('FORM governs structure, conformity, and transformation.', 'FORM 支配形構、合規與轉形。'),
    bridge: loc(
      'From visible shape, this root develops design norms, formation processes, and transformational theory.',
      '此詞根由可見形狀發展為設計規範、形成流程與變形理論。'
    ),
    branches: {
      en: ['formal', 'adj.', 'structured by accepted form'],
      es: ['forma', 'n.', 'form'],
      fr: ['forme', 'n.', 'form'],
      it: ['forma', 'n.', 'form'],
      pt: ['forma', 'n.', 'form']
    },
    prefixes: [
      ['CON-', 'standard conformity', '規範一致'],
      ['TRANS-', 'shape transformation', '形態轉換'],
      ['RE-', 'reformation cycle', '再形成循環'],
      ['DE-', 'deformation analysis', '形變分析'],
      ['IN-', 'informal deviation', '非正式偏離']
    ],
    seeds: ['form', 'formal', 'format', 'formation', 'conform', 'conformity', 'transform', 'transformation', 'reform', 'reformation', 'deform', 'deformation', 'inform', 'information', 'uniform', 'platform', 'formula', 'formative', 'perform', 'performance']
  },
  {
    root: 'GEN',
    etymology: 'Latin: genus / generare - birth, kind',
    domains: ['science', 'society'],
    trivia: loc('GEN links origin, taxonomy, and generation.', 'GEN 連結起源、分類學與生成。'),
    bridge: loc(
      'From birth and kind, this root expands into genetics, social generation, and category formation.',
      '此詞根由出生與種類延伸至遺傳學、世代社會與類別形成。'
    ),
    branches: {
      en: ['generate', 'v.', 'to produce or bring forth'],
      es: ['generar', 'v.', 'to generate'],
      fr: ['generer', 'v.', 'to generate'],
      it: ['generare', 'v.', 'to generate'],
      pt: ['gerar', 'v.', 'to generate']
    },
    prefixes: [
      ['RE-', 'regeneration process', '再生流程'],
      ['DE-', 'degeneration trend', '退化趨勢'],
      ['INTER-', 'intergenerational link', '跨世代連結'],
      ['AUTO-', 'self-generation', '自我生成'],
      ['CO-', 'co-generated output', '共同生成']
    ],
    seeds: ['generate', 'generation', 'generator', 'genesis', 'generic', 'genetic', 'genome', 'genotype', 'regenerate', 'regeneration', 'degenerate', 'degeneration', 'intergenerational', 'autogenesis', 'co-generation', 'gender', 'engender', 'ingenuity', 'congenial', 'pathogenesis']
  },
  {
    root: 'FAC / FECT',
    etymology: 'Latin: facere / factus - to make, do',
    domains: ['production', 'law'],
    trivia: loc('FAC/FECT drives efficacy, manufacture, and legal facticity.', 'FAC/FECT 驅動效能、生產與法律事實性。'),
    bridge: loc(
      'From making and doing, this root reaches into effect measurement, institutional action, and factual status.',
      '此詞根由製作與行動延伸至效果評估、制度作為與事實地位。'
    ),
    branches: {
      en: ['effect', 'n./v.', 'result; to bring about'],
      es: ['efecto', 'n.', 'effect'],
      fr: ['effet', 'n.', 'effect'],
      it: ['effetto', 'n.', 'effect'],
      pt: ['efeito', 'n.', 'effect']
    },
    prefixes: [
      ['EF-', 'outcome realization', '結果實現'],
      ['PER-', 'perfect completion', '完善完成'],
      ['DE-', 'defect and deficiency', '缺陷與不足'],
      ['CO-', 'co-fabrication', '共同製造'],
      ['IN-', 'infective making', '侵入性作用']
    ],
    seeds: ['effect', 'effective', 'efficacy', 'perfect', 'perfection', 'defect', 'defective', 'manufacture', 'fabricate', 'fabrication', 'factual', 'facticity', 'counterfactual', 'cofactor', 'infection', 'infective', 'facilitate', 'facility', 'benefactor', 'malefactor']
  },
  {
    root: 'TEND / TENS',
    etymology: 'Latin: tendere / tensus - to stretch',
    domains: ['time', 'action'],
    trivia: loc('TEND/TENS captures extension, tension, and intent.', 'TEND/TENS 捕捉延展、張力與意向。'),
    bridge: loc(
      'From stretching, this root expands into intention, tension control, and temporal extension.',
      '此詞根由拉伸延伸至意圖、張力控制與時間延展。'
    ),
    branches: {
      en: ['tension', 'n.', 'state of strain or stress'],
      es: ['tension', 'n.', 'tension'],
      fr: ['tension', 'n.', 'tension'],
      it: ['tensione', 'n.', 'tension'],
      pt: ['tensao', 'n.', 'tension']
    },
    prefixes: [
      ['EX-', 'extension outward', '向外延展'],
      ['IN-', 'intensional focus', '內向意向'],
      ['AT-', 'attention tension', '注意張力'],
      ['DIS-', 'distension divergence', '擴張分歧'],
      ['RE-', 'retention control', '保持控制']
    ],
    seeds: ['tension', 'tense', 'tensile', 'tensility', 'tend', 'tendency', 'tendentious', 'extend', 'extension', 'extensive', 'intend', 'intention', 'attend', 'attention', 'distend', 'distension', 'retention', 'pretend', 'contend', 'contention']
  },
  {
    root: 'SPEC',
    etymology: 'Latin: specere / species - to look, appearance',
    domains: ['mind', 'symbols'],
    trivia: loc('SPEC drives observation, suspicion, and perspective.', 'SPEC 驅動觀察、懷疑與視角。'),
    bridge: loc(
      'From looking and appearance, this root broadens into inspection, speculation, and representational form.',
      '此詞根由觀看與外觀擴展至檢視、思辨與再現形式。'
    ),
    branches: {
      en: ['inspect', 'v.', 'examine closely'],
      es: ['inspeccionar', 'v.', 'to inspect'],
      fr: ['inspecter', 'v.', 'to inspect'],
      it: ['ispezionare', 'v.', 'to inspect'],
      pt: ['inspecionar', 'v.', 'to inspect']
    },
    prefixes: [
      ['IN-', 'inward inspection', '內向檢視'],
      ['RE-', 'retrospective viewing', '回溯觀看'],
      ['PRO-', 'prospective outlook', '前瞻視角'],
      ['SUS-', 'suspicion stance', '懷疑立場'],
      ['CIR-', 'circumspective scan', '環視掃描']
    ],
    seeds: ['inspect', 'inspection', 'inspector', 'respect', 'retrospect', 'prospect', 'prospective', 'speculate', 'speculation', 'speculative', 'species', 'specific', 'specification', 'suspicion', 'suspect', 'spectacle', 'spectator', 'circumspect', 'introspection', 'perspective']
  },
  {
    root: 'AUD',
    etymology: 'Latin: audire - to hear',
    domains: ['senses', 'society'],
    trivia: loc('AUD encodes listening, audience, and authority.', 'AUD 編碼聆聽、受眾與權威。'),
    bridge: loc(
      'From hearing, this root extends into legal hearings, audience analysis, and auditory cognition.',
      '此詞根由聽覺延伸至法律聽證、受眾分析與聽覺認知。'
    ),
    branches: {
      en: ['auditory', 'adj.', 'related to hearing'],
      es: ['auditorio', 'n.', 'auditorium; audience'],
      fr: ['auditoire', 'n.', 'audience'],
      it: ['auditivo', 'adj.', 'auditory'],
      pt: ['auditorio', 'n.', 'audience hall']
    },
    prefixes: [
      ['IN-', 'listening intake', '聽入機制'],
      ['EX-', 'explicit audition', '明示聽辨'],
      ['RE-', 're-auditing process', '再審聽流程'],
      ['CO-', 'co-audience response', '共聽反應'],
      ['AUTO-', 'self-monitoring hearing', '自我監聽']
    ],
    seeds: ['auditory', 'audition', 'audience', 'auditorium', 'audible', 'inaudible', 'audio', 'audiology', 'audiometric', 'audit', 'auditor', 'co-audience', 're-audit', 'autophony', 'listening', 'hearing', 'hearer', 'testimony', 'hearsay', 'hearing-panel']
  },
  {
    root: 'CURR / CURS',
    etymology: 'Latin: currere / cursus - to run',
    domains: ['action', 'time'],
    trivia: loc('CURR/CURS frames movement, recurrence, and curriculum.', 'CURR/CURS 建構移動、循環與課程。'),
    bridge: loc(
      'From running motion, this root expands into current flow, recurrence cycles, and curricular pathways.',
      '此詞根由奔跑動作擴展至流動電流、循環機制與課程路徑。'
    ),
    branches: {
      en: ['current', 'adj./n.', 'flowing now; present stream'],
      es: ['correr', 'v.', 'to run'],
      fr: ['courir', 'v.', 'to run'],
      it: ['correre', 'v.', 'to run'],
      pt: ['correr', 'v.', 'to run']
    },
    prefixes: [
      ['RE-', 'recurrence cycle', '再發循環'],
      ['CON-', 'concurrent motion', '同步運行'],
      ['DIS-', 'discursive running', '離散運動'],
      ['TRANS-', 'cross-current flow', '跨流路徑'],
      ['INTER-', 'intercourse interaction', '互動往來']
    ],
    seeds: ['current', 'currency', 'curriculum', 'curricular', 'recur', 'recurrence', 'concurrent', 'concurrency', 'discourse', 'discursive', 'transcurrent', 'intercourse', 'cursor', 'cursive', 'course', 'courser', 'courtyard', 'runoff', 'flowline', 'circulation']
  },
  {
    root: 'CLAIM / CLAM',
    etymology: 'Latin: clamare - to cry out',
    domains: ['law', 'society'],
    trivia: loc('CLAIM/CLAM supports declaration, proclamation, and legal claim-making.', 'CLAIM/CLAM 支撐宣告、公告與法律主張。'),
    bridge: loc(
      'From calling out, this root broadens into legal claims, rhetorical exclamation, and public proclamation.',
      '此詞根由呼喊延伸至法律請求、修辭驚嘆與公共宣示。'
    ),
    branches: {
      en: ['claim', 'n./v.', 'assertion; to demand as right'],
      es: ['clamar', 'v.', 'to cry out'],
      fr: ['clamer', 'v.', 'to proclaim'],
      it: ['clamare', 'v.', 'to proclaim'],
      pt: ['clamar', 'v.', 'to cry out']
    },
    prefixes: [
      ['PRO-', 'public proclamation', '公共宣示'],
      ['EX-', 'expressive exclamation', '表達性驚嘆'],
      ['DE-', 'declarative statement', '宣告陳述'],
      ['RE-', 'reclaimed right', '權利再主張'],
      ['AC-', 'acclamation approval', '喝采認可']
    ],
    seeds: ['claim', 'claimant', 'reclaim', 'proclaim', 'proclamation', 'exclaim', 'exclamation', 'declaim', 'declaration', 'acclaim', 'acclamation', 'disclaimer', 'counterclaim', 'clamor', 'clamorous', 'vociferate', 'assertion', 'petition', 'appeal', 'testify']
  },
  {
    root: 'LUC / LUM',
    etymology: 'Latin: lux / lumen - light',
    domains: ['science', 'mind'],
    trivia: loc('LUC/LUM links illumination, clarity, and intellectual insight.', 'LUC/LUM 連結照明、清晰與智性洞察。'),
    bridge: loc(
      'From light, this root expands into optical science, analytical clarity, and metaphorical enlightenment.',
      '此詞根由光延伸至光學科學、分析清晰度與隱喻啟明。'
    ),
    branches: {
      en: ['luminous', 'adj.', 'emitting or reflecting light'],
      es: ['luz', 'n.', 'light'],
      fr: ['lumiere', 'n.', 'light'],
      it: ['luce', 'n.', 'light'],
      pt: ['luz', 'n.', 'light']
    },
    prefixes: [
      ['IL-', 'illumination process', '照明流程'],
      ['E-', 'elucidation logic', '闡明邏輯'],
      ['TRANS-', 'translucent passage', '透光通道'],
      ['OB-', 'obscuration contrast', '遮蔽對照'],
      ['RE-', 'relumination cycle', '再照明循環']
    ],
    seeds: ['luminous', 'luminosity', 'illuminate', 'illumination', 'elucidate', 'elucidation', 'lucid', 'lucidity', 'translucent', 'translucence', 'obscure', 'obscuration', 'relight', 'lumen', 'bioluminescence', 'photoluminescence', 'luminaire', 'light-source', 'spectral-light', 'clarity']
  }
];

function buildPrefixMatrix(prefixes, rootLabel) {
  return prefixes.map(([prefix, enConcept, zhConcept], i) => ({
    prefix,
    word: `${prefix.replace(/[^A-Z]/g, '').toLowerCase()}-${rootLabel.split(' ')[0].toLowerCase()}-${i + 1}`,
    concept: loc(`(${prefix}) ${enConcept}`, `（${prefix}）${zhConcept}`)
  }));
}

function buildBranches(branches) {
  const out = {};
  for (const [lang, [word, pos, meaning]] of Object.entries(branches)) {
    out[lang] = {
      word,
      pos,
      meaning: loc(meaning, `${lang.toUpperCase()} 分支定義：${meaning}`)
    };
  }
  return out;
}

function normalizeCognateKey(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/\s+(framework|model|analysis|pathway|protocol|mechanism|paradigm|matrix|synthesis)$/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function termCard(root, prefix, base, idx, zhHint) {
  const enVariants = [
    `${base}`,
    `${base} framework`,
    `${base} model`,
    `${base} analysis`,
    `${base} pathway`,
    `${base} protocol`,
    `${base} mechanism`,
    `${base} paradigm`,
    `${base} matrix`,
    `${base} synthesis`
  ];

  const en = enVariants[idx % enVariants.length];
  const difficulty = idx < 6 ? 'L1' : idx < 13 ? 'L2' : 'L3';

  function toCognate(term, lang) {
    const words = term.split(' ').map((w) => {
      let out = w;
      if (lang === 'es') {
        out = out.replace(/tion\b/gi, 'cion').replace(/ity\b/gi, 'idad').replace(/ive\b/gi, 'ivo').replace(/ous\b/gi, 'oso');
      } else if (lang === 'fr') {
        out = out.replace(/tion\b/gi, 'tion').replace(/ity\b/gi, 'ite').replace(/ive\b/gi, 'if').replace(/ous\b/gi, 'eux');
      } else if (lang === 'it') {
        out = out.replace(/tion\b/gi, 'zione').replace(/ity\b/gi, 'ita').replace(/ive\b/gi, 'ivo').replace(/ous\b/gi, 'oso');
      } else if (lang === 'pt') {
        out = out.replace(/tion\b/gi, 'cao').replace(/ity\b/gi, 'idade').replace(/ive\b/gi, 'ivo').replace(/ous\b/gi, 'oso');
      }
      return out;
    });
    return words.join(' ');
  }

  return {
    en,
    es: toCognate(en, 'es'),
    fr: toCognate(en, 'fr'),
    it: toCognate(en, 'it'),
    pt: toCognate(en, 'pt'),
    zh_tw: `${root} ${prefix} 詞條：${base}（${zhHint}）`,
    difficulty,
    cognate_key: normalizeCognateKey(base)
  };
}

const TOP_ROOTS = ROOTS.slice(0, 20);

const data = TOP_ROOTS.map((r) => ({
  root: r.root,
  etymology: r.etymology,
  domains: r.domains,
  trivia: r.trivia,
  semantic_bridge: r.bridge,
  prefix_matrix: buildPrefixMatrix(r.prefixes, r.root),
  branches: buildBranches(r.branches)
}));

const extended = {};
TOP_ROOTS.forEach((r) => {
  extended[r.root] = {
    groups: r.prefixes.map(([prefix, enConcept, zhConcept], gIndex) => {
      const terms = [];
      for (let i = 0; i < 18; i += 1) {
        const base = r.seeds[(gIndex * 4 + i) % r.seeds.length];
        terms.push(termCard(r.root, prefix, base, i, zhConcept));
      }
      return {
        prefix,
        logic_hint: loc(
          `${prefix} with ${r.root} emphasizes ${enConcept} and clusters high-tier academic vocabulary by semantic function.`,
          `${prefix} 與 ${r.root} 組合時，凸顯「${zhConcept}」，並依語義功能聚合高階學術詞彙。`
        ),
        terms
      };
    })
  };
});

fs.writeFileSync('data.json', JSON.stringify(data, null, 2) + '\n');
fs.writeFileSync('extended_data.json', JSON.stringify(extended, null, 2) + '\n');

console.log('data roots:', data.length);
console.log('extended roots:', Object.keys(extended).length);
