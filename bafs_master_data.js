/**
 * BAFS ASCEND — Master Data & Competency Engine
 * Canonical Data from 20261005_MKT Career_MC (Revised by MC_Oct 2026).xlsx
 * Sheet 3: 3. MKT_PR_Com
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BAFS_ASCEND = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {

  const CONFIG = {
    brandName: "BAFS ASCEND",
    descriptorTh: "แพลตฟอร์มเส้นทางอาชีพและการพัฒนาทักษะ บาฟส์ กรุ๊ป",
    descriptorEn: "Career & Capability Hub",
    tagline: "เห็นเส้นทาง รู้ทักษะ ก้าวสู่โอกาสใหม่",
    heroBackgroundPath: "Hero Pic Background.png"
  };

  const JOB_FAMILIES = [
    { id: "JF-01", no: 1, nameTh: "Executive & General Management", nameEn: "Executive & General Management", status: "pending" },
    { id: "JF-02", no: 2, nameTh: "Administrative & Corporate Support", nameEn: "Administrative & Corporate Support", status: "pending" },
    { id: "JF-03", no: 3, nameTh: "Human Resources (HR)", nameEn: "Human Resources (HR)", status: "pending" },
    { id: "JF-04", no: 4, nameTh: "Finance & Accounting", nameEn: "Finance & Accounting", status: "pending" },
    { id: "JF-05", no: 5, nameTh: "Legal / Corporate Governance & Compliance", nameEn: "Legal / Corporate Governance & Compliance", status: "pending" },
    { 
      id: "JF-06", 
      no: 6, 
      nameTh: "Marketing / PR / Communications", 
      nameEn: "Marketing / PR / Communications", 
      status: "published",
      subFamilies: [
        { id: "corp-relations", nameTh: "Corporate Relations", nameEn: "Corporate Relations", colMap: { manager: "F", foreman: "G", operator: "H" } },
        { id: "media-relations", nameTh: "Media Relations (PR)", nameEn: "Media Relations (PR)", colMap: { manager: "I", foreman: "J", operator: "K" } },
        { id: "corp-communications", nameTh: "Corporate Communications", nameEn: "Corporate Communications", colMap: { manager: "L", foreman: "M", operator: "N" } },
        { id: "corp-affair", nameTh: "Corporate Affair", nameEn: "Corporate Affair", colMap: { manager: "O", foreman: "P", operator: "Q" } },
        { id: "content-management", nameTh: "Content Management", nameEn: "Content Management", colMap: { manager: "R", foreman: "S", operator: "T" } }
      ]
    },
    { id: "JF-07", no: 7, nameTh: "Customer Service / CX / CRM", nameEn: "Customer Service / CX / CRM", status: "pending" },
    { id: "JF-08", no: 8, nameTh: "Business Development / Commercial / Sales", nameEn: "Business Development / Commercial / Sales", status: "pending" },
    { id: "JF-09", no: 9, nameTh: "Information Technology (IT) / Digital / Data", nameEn: "Information Technology (IT) / Digital / Data", status: "pending" },
    { id: "JF-10", no: 10, nameTh: "Research & Development (R&D)", nameEn: "Research & Development (R&D)", status: "pending" },
    { id: "JF-11", no: 11, nameTh: "HSE / Safety & Compliance", nameEn: "HSE / Safety & Compliance", status: "pending" },
    { id: "JF-12", no: 12, nameTh: "Quality Assurance (QA) & Quality Control (QC)", nameEn: "Quality Assurance (QA) & Quality Control (QC)", status: "pending" },
    { id: "JF-13", no: 13, nameTh: "Supply Chain / Procurement / Logistics / Planning", nameEn: "Supply Chain / Procurement / Logistics / Planning", status: "pending" },
    { id: "JF-14", no: 14, nameTh: "Engineering & Maintenance", nameEn: "Engineering & Maintenance", status: "pending" }
  ];

  // 67 Atomic Skills from Excel sheet 3
  const MKT_SKILLS_DATA = [{"id":"SK_8","row":8,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"1. Brand \u0026 Value Proposition Strategy (กลยุทธ์แบรนด์และการส่งมอบคุณค่า)","name":"1. Define brand positioning \u0026 narrative","levels":{"M":3,"E":4,"S":2,"J":2,"F":3,"I":3,"O":3,"P":2,"L":4,"G":2,"R":3}},{"id":"SK_9","row":9,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"1. Brand \u0026 Value Proposition Strategy (กลยุทธ์แบรนด์และการส่งมอบคุณค่า)","name":"2. Translate business strategy into brand strategy","levels":{"M":3,"E":4,"S":2,"J":2,"F":3,"I":3,"O":3,"P":2,"L":4,"G":2,"R":3}},{"id":"SK_10","row":10,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"1. Brand \u0026 Value Proposition Strategy (กลยุทธ์แบรนด์และการส่งมอบคุณค่า)","name":"3. Align brand promise across touchpoints","levels":{"M":3,"E":4,"S":2,"J":2,"F":3,"I":3,"O":3,"P":2,"L":4,"G":2,"R":3}},{"id":"SK_11","row":11,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"1. Brand \u0026 Value Proposition Strategy (กลยุทธ์แบรนด์และการส่งมอบคุณค่า)","name":"4. Manage brand architecture \u0026 portfolio","levels":{"M":3,"E":4,"S":2,"J":2,"F":3,"I":3,"O":3,"P":2,"L":4,"G":2,"R":3}},{"id":"SK_13","row":13,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"การเจาะลึกข้อมูลตลาดและลูกค้า","name":"1. Analyze customer \u0026 audience segments","levels":{"M":2,"E":4,"S":2,"J":1,"F":3,"I":2,"O":3,"P":2,"L":3,"G":2,"R":2}},{"id":"SK_14","row":14,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"การเจาะลึกข้อมูลตลาดและลูกค้า","name":"2. Interpret market \u0026 competitor intelligence","levels":{"M":2,"E":4,"S":2,"J":1,"F":3,"I":2,"O":3,"P":2,"L":3,"G":2,"R":2}},{"id":"SK_15","row":15,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"การเจาะลึกข้อมูลตลาดและลูกค้า","name":"3. Translate insights into messaging strategy","levels":{"M":2,"E":4,"S":2,"J":1,"F":3,"I":2,"O":3,"P":2,"L":3,"G":2,"R":2}},{"id":"SK_16","row":16,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"การเจาะลึกข้อมูลตลาดและลูกค้า","name":"4. Identify emerging trends \u0026 reputational signals","levels":{"M":2,"E":4,"S":2,"J":1,"F":3,"I":2,"O":3,"P":2,"L":3,"G":2,"R":2}},{"id":"SK_18","row":18,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"(การบริหารจัดการลูกค้าสัมพันธ์)","name":"1. Data Collection","levels":{"M":1,"E":3,"S":1,"J":1,"F":4,"I":2,"O":2,"P":1,"L":2,"G":2,"R":2}},{"id":"SK_19","row":19,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"(การบริหารจัดการลูกค้าสัมพันธ์)","name":"2. Data Preparation","levels":{"M":1,"E":3,"S":1,"J":1,"F":4,"I":2,"O":2,"P":1,"L":2,"G":2,"R":2}},{"id":"SK_20","row":20,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"(การบริหารจัดการลูกค้าสัมพันธ์)","name":"3. Behavioral Pattern Analysis","levels":{"M":1,"E":3,"S":1,"J":1,"F":4,"I":2,"O":2,"P":1,"L":2,"G":2,"R":2}},{"id":"SK_21","row":21,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"(การบริหารจัดการลูกค้าสัมพันธ์)","name":"4. Customer Profiling","levels":{"M":1,"E":3,"S":1,"J":1,"F":4,"I":2,"O":2,"P":1,"L":2,"G":2,"R":2}},{"id":"SK_22","row":22,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"(การบริหารจัดการลูกค้าสัมพันธ์)","name":"5. Trend Analysis","levels":{"M":1,"E":4,"S":1,"J":1,"F":4,"I":2,"O":2,"P":1,"L":2,"G":2,"R":2}},{"id":"SK_23","row":23,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"(การบริหารจัดการลูกค้าสัมพันธ์)","name":"6. Insight Generation","levels":{"M":1,"E":4,"S":1,"J":1,"F":4,"I":2,"O":2,"P":1,"L":2,"G":2,"R":2}},{"id":"SK_24","row":24,"category":"การสร้างข้อมูลเชิงลึกด้านแบรนด์ การตลาด และลูกค้า","domain":"(การบริหารจัดการลูกค้าสัมพันธ์)","name":"7. Business Recommendation","levels":{"M":1,"E":4,"S":1,"J":1,"F":4,"I":2,"O":2,"P":1,"L":2,"G":2,"R":2}},{"id":"SK_27","row":27,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"กลยุทธ์การสื่อสารองค์กร","name":"1. Communication Strategy \u0026 Planning","levels":{"M":3,"E":4,"S":2,"J":2,"F":3,"I":3,"O":3,"P":2,"L":4,"G":1,"R":3}},{"id":"SK_28","row":28,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"กลยุทธ์การสื่อสารองค์กร","name":"2. Corporate Positioning (Branding) \u0026 Messaging","levels":{"M":3,"E":4,"S":2,"J":2,"F":3,"I":3,"O":3,"P":2,"L":4,"G":1,"R":3}},{"id":"SK_29","row":29,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"กลยุทธ์การสื่อสารองค์กร","name":"3. Communication Campaign Management","levels":{"M":3,"E":4,"S":2,"J":2,"F":3,"I":3,"O":3,"P":2,"L":4,"G":1,"R":3}},{"id":"SK_31","row":31,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"การบริหารจัดการแคมเปญสื่อสารแบบบูรณาการ","name":"1. Design integrated marketing \u0026 communication campaigns","levels":{"M":2,"E":4,"S":2,"J":2,"F":2,"I":3,"O":2,"P":1,"L":3,"G":1,"R":3}},{"id":"SK_32","row":32,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"การบริหารจัดการแคมเปญสื่อสารแบบบูรณาการ","name":"2. Plan channel mix (paid / owned / earned)","levels":{"M":2,"E":4,"S":2,"J":2,"F":2,"I":3,"O":2,"P":1,"L":3,"G":1,"R":3}},{"id":"SK_33","row":33,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"การบริหารจัดการแคมเปญสื่อสารแบบบูรณาการ","name":"3. Coordinate internal \u0026 external stakeholders","levels":{"M":2,"E":3,"S":2,"J":2,"F":2,"I":3,"O":2,"P":1,"L":3,"G":1,"R":3}},{"id":"SK_34","row":34,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"การบริหารจัดการแคมเปญสื่อสารแบบบูรณาการ","name":"4. Manage timeline, budget \u0026 campaign performance","levels":{"M":2,"E":4,"S":2,"J":2,"F":2,"I":3,"O":2,"P":1,"L":3,"G":1,"R":3}},{"id":"SK_36","row":36,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"การออกแบบประสบการณ์ลูกค้าและผู้รับสาร","name":"1. Design end-to-end communication experience","levels":{"M":2,"E":4,"S":1,"J":2,"F":3,"I":3,"O":2,"P":1,"L":3,"G":1,"R":2}},{"id":"SK_37","row":37,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"การออกแบบประสบการณ์ลูกค้าและผู้รับสาร","name":"2. Map customer / audience journey","levels":{"M":2,"E":4,"S":1,"J":2,"F":3,"I":3,"O":2,"P":1,"L":3,"G":1,"R":2}},{"id":"SK_38","row":38,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"การออกแบบประสบการณ์ลูกค้าและผู้รับสาร","name":"3. Optimize engagement across touchpoints","levels":{"M":2,"E":4,"S":1,"J":2,"F":3,"I":3,"O":2,"P":1,"L":3,"G":1,"R":2}},{"id":"SK_39","row":39,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"การออกแบบประสบการณ์ลูกค้าและผู้รับสาร","name":"4. Integrate emotional \u0026 experiential elements","levels":{"M":2,"E":4,"S":1,"J":2,"F":3,"I":3,"O":2,"P":1,"L":3,"G":1,"R":2}},{"id":"SK_40","row":40,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"4. Media, Content \u0026 Digital Performance","name":"1. Event Strategy \u0026 Creative Concept","levels":{"M":2,"E":4,"S":1,"J":2,"F":3,"I":3,"O":2,"P":1,"L":3,"G":1,"R":2}},{"id":"SK_41","row":41,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"การสร้างสรรค์กิจกรรมเพื่อสร้างการรับรู้และการมีส่วนร่วม","name":"2. Event Planning, Production \u0026 Engagement","levels":{"M":2,"E":4,"S":1,"J":2,"F":3,"I":3,"O":2,"P":1,"L":3,"G":1,"R":2}},{"id":"SK_42","row":42,"category":"การวางกลยุทธ์การสื่อสาร แคมเปญ และกิจกรรม","domain":"การสร้างสรรค์กิจกรรมเพื่อสร้างการรับรู้และการมีส่วนร่วม","name":"3. Event Communication \u0026 Impact Measurement","levels":{"M":2,"E":4,"S":1,"J":2,"F":3,"I":3,"O":2,"P":1,"L":3,"G":1,"R":2}},{"id":"SK_45","row":45,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การบริหารเนื้อหาและการสื่อสารดิจิทัล","name":"1. Content Strategy \u0026 Management","levels":{"M":2,"E":3,"S":3,"J":1,"F":2,"I":2,"O":2,"P":1,"L":3,"G":1,"R":4}},{"id":"SK_46","row":46,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การบริหารเนื้อหาและการสื่อสารดิจิทัล","name":"2. Content Creation \u0026 Design (Storytelling skill)","levels":{"M":2,"E":3,"S":3,"J":1,"F":2,"I":2,"O":2,"P":1,"L":3,"G":1,"R":4}},{"id":"SK_47","row":47,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การบริหารเนื้อหาและการสื่อสารดิจิทัล","name":"3. Digital \u0026 Social Media Communication","levels":{"M":2,"E":3,"S":3,"J":1,"F":2,"I":2,"O":2,"P":1,"L":3,"G":1,"R":4}},{"id":"SK_48","row":48,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การบริหารเนื้อหาและการสื่อสารดิจิทัล","name":"4. Adapt content across multi-platforms \u0026 formats","levels":{"M":2,"E":3,"S":3,"J":1,"F":2,"I":2,"O":2,"P":1,"L":3,"G":1,"R":4}},{"id":"SK_50","row":50,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การประชาสัมพันธ์และบริหารความสัมพันธ์กับสื่อ","name":"1. Media Relations Management","levels":{"M":1,"E":4,"S":2,"J":3,"F":2,"I":4,"O":2,"P":1,"L":2,"G":1,"R":2}},{"id":"SK_51","row":51,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การประชาสัมพันธ์และบริหารความสัมพันธ์กับสื่อ","name":"2. PR \u0026 Media Engagement","levels":{"M":1,"E":4,"S":2,"J":3,"F":2,"I":4,"O":2,"P":1,"L":2,"G":1,"R":2}},{"id":"SK_52","row":52,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การประชาสัมพันธ์และบริหารความสัมพันธ์กับสื่อ","name":"3. Media Monitoring \u0026 Intelligence","levels":{"M":1,"E":3,"S":2,"J":3,"F":2,"I":4,"O":2,"P":1,"L":2,"G":1,"R":2}},{"id":"SK_54","row":54,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การวิเคราะห์และวัดผลสัมฤทธิ์ทางการตลาดและการสื่อสาร","name":"1. Track campaign \u0026 communication performance","levels":{"M":2,"E":3,"S":4,"J":3,"F":2,"I":4,"O":2,"P":1,"L":3,"G":1,"R":3}},{"id":"SK_55","row":55,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การวิเคราะห์และวัดผลสัมฤทธิ์ทางการตลาดและการสื่อสาร","name":"2. Interpret engagement, reach \u0026 conversion data","levels":{"M":2,"E":3,"S":4,"J":3,"F":2,"I":4,"O":2,"P":1,"L":3,"G":1,"R":3}},{"id":"SK_56","row":56,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การวิเคราะห์และวัดผลสัมฤทธิ์ทางการตลาดและการสื่อสาร","name":"3. Optimize strategy based on insights","levels":{"M":2,"E":3,"S":4,"J":3,"F":2,"I":4,"O":2,"P":1,"L":3,"G":1,"R":3}},{"id":"SK_57","row":57,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การวิเคราะห์และวัดผลสัมฤทธิ์ทางการตลาดและการสื่อสาร","name":"4. Communicate results to stakeholders","levels":{"M":2,"E":3,"S":4,"J":3,"F":2,"I":4,"O":2,"P":1,"L":3,"G":1,"R":3}},{"id":"SK_59","row":59,"category":"การบริหารสื่อ คอนเทนต์ และการขับเคลื่อนช่องทางดิจิทัล","domain":"การเพิ่มประสิทธิภาพเครื่องมือและกระบวนการสื่อสาร","name":"1. Leverage communication platforms for efficient publishing \u0026 engagement","levels":{"M":2,"E":3,"S":4,"J":3,"F":2,"I":3,"O":2,"P":1,"L":3,"G":1,"R":4}},{"id":"SK_62","row":62,"category":"การบริหารภาพลักษณ์ ชื่อเสียง และการจัดการภาวะวิกฤต","domain":"ภาพลักษณ์ ชื่อเสียง และการบริหารประเด็นองค์กร","name":"1. Corporate Image \u0026 Reputation Management","levels":{"M":2,"E":4,"S":2,"J":2,"F":3,"I":3,"O":4,"P":4,"L":3,"G":2,"R":3}},{"id":"SK_63","row":63,"category":"การบริหารภาพลักษณ์ ชื่อเสียง และการจัดการภาวะวิกฤต","domain":"ภาพลักษณ์ ชื่อเสียง และการบริหารประเด็นองค์กร","name":"2. Issues \u0026 Crisis Communication","levels":{"M":2,"E":4,"S":2,"J":2,"F":3,"I":3,"O":4,"P":4,"L":3,"G":2,"R":3}},{"id":"SK_64","row":64,"category":"การบริหารภาพลักษณ์ ชื่อเสียง และการจัดการภาวะวิกฤต","domain":"ภาพลักษณ์ ชื่อเสียง และการบริหารประเด็นองค์กร","name":"3. Communication Measurement \u0026 Impact","levels":{"M":2,"E":4,"S":2,"J":2,"F":3,"I":3,"O":4,"P":4,"L":3,"G":2,"R":3}},{"id":"SK_66","row":66,"category":"การบริหารภาพลักษณ์ ชื่อเสียง และการจัดการภาวะวิกฤต","domain":"การเตรียมความพร้อมรับมือวิกฤตและโฆษกองค์กร","name":"1. Anticipate reputational risks \u0026 scenario planning","levels":{"M":3,"E":4,"S":1,"J":2,"F":2,"I":3,"O":3,"P":2,"L":4,"G":1,"R":2}},{"id":"SK_67","row":67,"category":"การบริหารภาพลักษณ์ ชื่อเสียง และการจัดการภาวะวิกฤต","domain":"การเตรียมความพร้อมรับมือวิกฤตและโฆษกองค์กร","name":"2. Design PR crisis communication framework \u0026 dark sites","levels":{"M":3,"E":4,"S":1,"J":2,"F":2,"I":3,"O":3,"P":2,"L":4,"G":1,"R":2}},{"id":"SK_68","row":68,"category":"การบริหารภาพลักษณ์ ชื่อเสียง และการจัดการภาวะวิกฤต","domain":"การเตรียมความพร้อมรับมือวิกฤตและโฆษกองค์กร","name":"3. Handle media \u0026 public inquiries during crises with empathy","levels":{"M":3,"E":4,"S":1,"J":2,"F":2,"I":3,"O":3,"P":2,"L":4,"G":1,"R":2}},{"id":"SK_69","row":69,"category":"การบริหารภาพลักษณ์ ชื่อเสียง และการจัดการภาวะวิกฤต","domain":"การเตรียมความพร้อมรับมือวิกฤตและโฆษกองค์กร","name":"4. Prepare spokesperson briefs \u0026 hold Q\u0026A sessions","levels":{"M":3,"E":4,"S":1,"J":2,"F":2,"I":3,"O":3,"P":2,"L":4,"G":1,"R":2}},{"id":"SK_72","row":72,"category":"การกำกับดูแลมาตรฐานและการสื่อสารเพื่อการขับเคลื่อนองค์กร","domain":"การกำกับดูแลมาตรฐานการสื่อสารและคอนเทนต์","name":"1. Ensure brand, legal \u0026 ethical compliance in all content","levels":{"M":1,"E":4,"S":3,"J":1,"F":2,"I":2,"O":3,"P":2,"L":2,"G":1,"R":4}},{"id":"SK_73","row":73,"category":"การกำกับดูแลมาตรฐานและการสื่อสารเพื่อการขับเคลื่อนองค์กร","domain":"การกำกับดูแลมาตรฐานการสื่อสารและคอนเทนต์","name":"2. Apply editorial quality assurance \u0026 tone of voice guidelines","levels":{"M":1,"E":4,"S":3,"J":1,"F":2,"I":2,"O":3,"P":2,"L":2,"G":1,"R":4}},{"id":"SK_74","row":74,"category":"การกำกับดูแลมาตรฐานและการสื่อสารเพื่อการขับเคลื่อนองค์กร","domain":"การกำกับดูแลมาตรฐานการสื่อสารและคอนเทนต์","name":"3. Manage message clearance \u0026 approval workflows","levels":{"M":1,"E":4,"S":3,"J":1,"F":2,"I":2,"O":3,"P":2,"L":2,"G":1,"R":4}},{"id":"SK_76","row":76,"category":"การกำกับดูแลมาตรฐานและการสื่อสารเพื่อการขับเคลื่อนองค์กร","domain":"การสื่อสารฝั่งผู้บริหารและการสื่อสารภายในองค์กร","name":"1. Support leadership communication","levels":{"M":1,"E":4,"S":2,"J":1,"F":2,"I":2,"O":2,"P":1,"L":2,"G":1,"R":3}},{"id":"SK_77","row":77,"category":"การกำกับดูแลมาตรฐานและการสื่อสารเพื่อการขับเคลื่อนองค์กร","domain":"การสื่อสารฝั่งผู้บริหารและการสื่อสารภายในองค์กร","name":"2. Translate strategy into internal messaging","levels":{"M":1,"E":4,"S":2,"J":1,"F":2,"I":2,"O":2,"P":1,"L":2,"G":1,"R":3}},{"id":"SK_78","row":78,"category":"การกำกับดูแลมาตรฐานและการสื่อสารเพื่อการขับเคลื่อนองค์กร","domain":"การสื่อสารฝั่งผู้บริหารและการสื่อสารภายในองค์กร","name":"3. Align employees with purpose \u0026 direction","levels":{"M":1,"E":4,"S":2,"J":1,"F":2,"I":2,"O":2,"P":1,"L":2,"G":1,"R":3}},{"id":"SK_79","row":79,"category":"การกำกับดูแลมาตรฐานและการสื่อสารเพื่อการขับเคลื่อนองค์กร","domain":"การสื่อสารฝั่งผู้บริหารและการสื่อสารภายในองค์กร","name":"4. Drive culture through communication","levels":{"M":1,"E":4,"S":2,"J":1,"F":2,"I":2,"O":2,"P":1,"L":2,"G":1,"R":3}},{"id":"SK_82","row":82,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"กลยุทธ์กิจการองค์กรและการบริหารผู้มีส่วนได้ส่วนเสีย","name":"1. Corporate Affairs \u0026 Strategic Planning","levels":{"M":1,"E":4,"S":1,"J":1,"F":3,"I":2,"O":4,"P":4,"L":2,"G":1,"R":2}},{"id":"SK_83","row":83,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"กลยุทธ์กิจการองค์กรและการบริหารผู้มีส่วนได้ส่วนเสีย","name":"2. Stakeholder \u0026 Relationship Management","levels":{"M":1,"E":4,"S":1,"J":1,"F":3,"I":2,"O":4,"P":4,"L":2,"G":1,"R":2}},{"id":"SK_84","row":84,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"กลยุทธ์กิจการองค์กรและการบริหารผู้มีส่วนได้ส่วนเสีย","name":"3. Government \u0026 Strategic Partnership","levels":{"M":1,"E":4,"S":1,"J":1,"F":3,"I":2,"O":4,"P":4,"L":2,"G":1,"R":2}},{"id":"SK_86","row":86,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"การวิเคราะห์นโยบายสาธารณะ กฎระเบียบ และความเสี่ยง","name":"1. Public Policy \u0026 Regulatory Intelligence","levels":{"M":1,"E":4,"S":1,"J":1,"F":3,"I":2,"O":4,"P":3,"L":2,"G":1,"R":2}},{"id":"SK_87","row":87,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"การวิเคราะห์นโยบายสาธารณะ กฎระเบียบ และความเสี่ยง","name":"2. Public Policy Impact \u0026 Trend Analysis","levels":{"M":1,"E":4,"S":1,"J":1,"F":3,"I":2,"O":4,"P":3,"L":2,"G":1,"R":2}},{"id":"SK_88","row":88,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"การวิเคราะห์นโยบายสาธารณะ กฎระเบียบ และความเสี่ยง","name":"3. Risk, Scenario \u0026 Opportunity Analysis","levels":{"M":1,"E":4,"S":1,"J":1,"F":3,"I":2,"O":4,"P":3,"L":2,"G":1,"R":2}},{"id":"SK_90","row":90,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"การพัฒนาแนวทางแก้ไขเชิงนโยบาย การผลักดัน และการสื่อสารเชิงกลยุทธ์","name":"1. Public Policy Solution Design (Positioning)","levels":{"M":2,"E":4,"S":1,"J":1,"F":3,"I":2,"O":4,"P":3,"L":3,"G":1,"R":2}},{"id":"SK_91","row":91,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"การพัฒนาแนวทางแก้ไขเชิงนโยบาย การผลักดัน และการสื่อสารเชิงกลยุทธ์","name":"2. Public Policy Advocacy \u0026 Negotiation","levels":{"M":2,"E":4,"S":1,"J":1,"F":3,"I":2,"O":4,"P":3,"L":3,"G":1,"R":2}},{"id":"SK_92","row":92,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"การพัฒนาแนวทางแก้ไขเชิงนโยบาย การผลักดัน และการสื่อสารเชิงกลยุทธ์","name":"3. Strategic \u0026 Issues Communication","levels":{"M":2,"E":4,"S":1,"J":1,"F":3,"I":2,"O":4,"P":3,"L":3,"G":1,"R":2}},{"id":"SK_94","row":94,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"การสร้างคุณค่าต่อสาธารณะ ธรรมาภิบาล และผลกระทบทางสังคม","name":"1. Policy Governance \u0026 Compliance","levels":{"M":2,"E":4,"S":2,"J":2,"F":3,"I":3,"O":3,"P":2,"L":3,"G":2,"R":3}},{"id":"SK_95","row":95,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"การสร้างคุณค่าต่อสาธารณะ ธรรมาภิบาล และผลกระทบทางสังคม","name":"2. Public Value \u0026 Social Impact","levels":{"M":2,"E":4,"S":2,"J":2,"F":3,"I":3,"O":3,"P":2,"L":3,"G":2,"R":3}},{"id":"SK_96","row":96,"category":"การขับเคลื่อนเชิงนโยบายสาธารณะ กฎระเบียบ และการบริหารผู้มีส่วนได้ส่วนเสีย","domain":"การสร้างคุณค่าต่อสาธารณะ ธรรมาภิบาล และผลกระทบทางสังคม","name":"3. ESG, Sustainability \u0026 Shared Value","levels":{"M":2,"E":4,"S":2,"J":2,"F":3,"I":3,"O":3,"P":2,"L":3,"G":2,"R":3}}]
;

  // Personas
    const DEMO_PERSONAS = {
    // 1. นายเมธัส เกียรติสกุล (ผลประเมินตนเอง: ตรงตามเกณฑ์ 50% / มี Gap 50% เพื่อเติบโตสู่ระดับหัวหน้างาน)
    user_a: {
      id: "EMP-001",
      displayName: "นายเมธัส เกียรติสกุล",
      statusBadge: "ผลประเมิน: มีความพร้อม 50.7% (Gap 49.3% เพื่อเติบโต)",
      summaryHighlight: "ประเมินครบทั้ง 67 ทักษะแล้ว พบความพร้อม 50.7% (ตรงตามเกณฑ์ 34 ทักษะ, มี Gap 33 ทักษะ ขาดอีก 1 ระดับ) สำหรับตำแหน่งเป้าหมาย Foreman สื่อสารองค์กร พร้อมบันทึกแผนพัฒนา IDP 2 กิจกรรม",
      currentRole: "เจ้าหน้าที่สื่อสารองค์กร (Operator)",
      targetSubFamilyId: "corp-communications",
      targetTier: "foreman",
      assessment: {
        scores: {"SK_8":2,"SK_9":2,"SK_10":2,"SK_11":2,"SK_13":1,"SK_14":1,"SK_15":1,"SK_16":1,"SK_18":1,"SK_19":1,"SK_20":1,"SK_21":1,"SK_22":1,"SK_23":1,"SK_24":1,"SK_27":2,"SK_28":2,"SK_29":2,"SK_31":1,"SK_32":1,"SK_33":1,"SK_34":1,"SK_36":1,"SK_37":1,"SK_38":1,"SK_39":1,"SK_40":1,"SK_41":1,"SK_42":1,"SK_45":1,"SK_46":1,"SK_47":1,"SK_48":1,"SK_50":1,"SK_51":1,"SK_52":1,"SK_54":1,"SK_55":1,"SK_56":1,"SK_57":1,"SK_59":1,"SK_62":1,"SK_63":1,"SK_64":2,"SK_66":3,"SK_67":3,"SK_68":3,"SK_69":3,"SK_72":1,"SK_73":1,"SK_74":1,"SK_76":1,"SK_77":1,"SK_78":1,"SK_79":1,"SK_82":1,"SK_83":1,"SK_84":1,"SK_86":1,"SK_87":1,"SK_88":1,"SK_90":2,"SK_91":2,"SK_92":2,"SK_94":2,"SK_95":2,"SK_96":2}
      },
      developmentActions: [
        {
          id: "ACT_01",
          skillId: "SK_27",
          skillName: "1. Communication Strategy & Planning",
          title: "เรียนรู้การวางแผนกลยุทธ์การสื่อสารองค์กรร่วมกับผู้จัดการฝ่าย",
          type: "Coaching (คำปรึกษาจากพี่เลี้ยง)",
          dueDate: "2026-12-15",
          status: "กำลังดำเนินการ"
        },
        {
          id: "ACT_02",
          skillId: "SK_31",
          skillName: "1. Incident & Crisis Communication Protocol",
          title: "เข้าร่วมฝึกซ้อมแผนสื่อสารภาวะวิกฤต (Crisis Simulation Drill)",
          type: "Practice (ฝึกปฏิบัติงานจริง)",
          dueDate: "2027-01-20",
          status: "วางแผนไว้"
        }
      ]
    },

    // 2. น.ส.ศิริรัตน์ ก้องสมบูรณ์ (ผลประเมินตนเอง: ตรงตามเกณฑ์ 100% พร้อมข้ามสายงานสู่ Marketing / PR / Com)
    user_b: {
      id: "EMP-002",
      displayName: "น.ส.ศิริรัตน์ ก้องสมบูรณ์",
      statusBadge: "ผลประเมิน: ตรงตามเกณฑ์ 100% (พร้อมข้ามสายงานทันที)",
      summaryHighlight: "ประเมินครบทั้ง 67 ทักษะแล้ว ผลลัพธ์ตรงตามเกณฑ์ 100% (67 ทักษะครบถ้วน ไม่มี Gap) มีความพร้อมสมบูรณ์สำหรับการข้ามสายงานสู่ตำแหน่ง Foreman สื่อสารองค์กร",
      currentRole: "เจ้าหน้าที่สายงานบริหารทั่วไป (เตรียมข้ามสายงาน)",
      targetSubFamilyId: "corp-communications",
      targetTier: "foreman",
      assessment: {
        scores: {"SK_8":3,"SK_9":3,"SK_10":3,"SK_11":3,"SK_13":2,"SK_14":2,"SK_15":2,"SK_16":2,"SK_18":1,"SK_19":1,"SK_20":1,"SK_21":1,"SK_22":1,"SK_23":1,"SK_24":1,"SK_27":3,"SK_28":3,"SK_29":3,"SK_31":2,"SK_32":2,"SK_33":2,"SK_34":2,"SK_36":2,"SK_37":2,"SK_38":2,"SK_39":2,"SK_40":2,"SK_41":2,"SK_42":2,"SK_45":2,"SK_46":2,"SK_47":2,"SK_48":2,"SK_50":1,"SK_51":1,"SK_52":1,"SK_54":2,"SK_55":2,"SK_56":2,"SK_57":2,"SK_59":2,"SK_62":2,"SK_63":2,"SK_64":2,"SK_66":3,"SK_67":3,"SK_68":3,"SK_69":3,"SK_72":1,"SK_73":1,"SK_74":1,"SK_76":1,"SK_77":1,"SK_78":1,"SK_79":1,"SK_82":1,"SK_83":1,"SK_84":1,"SK_86":1,"SK_87":1,"SK_88":1,"SK_90":2,"SK_91":2,"SK_92":2,"SK_94":2,"SK_95":2,"SK_96":2}
      },
      developmentActions: [
        {
          id: "ACT_03",
          skillId: "SK_35",
          skillName: "1. Media Engagement & Press Relations",
          title: "เป็นพี่เลี้ยงถ่ายทอดความรู้ด้านการประสานงานสื่อมวลชนให้แก่ทีมงาน",
          type: "Mentoring (ถ่ายทอดประสบการณ์)",
          dueDate: "2026-12-30",
          status: "กำลังดำเนินการ"
        }
      ]
    }
  };

  // Helper functions
    function getExpectedLevel(skill, subFamilyId, tierKey) {
    const fam = JOB_FAMILIES.find(f => f.id === "JF-06");
    if (!fam || !fam.subFamilies) return null;
    const sf = fam.subFamilies.find(s => s.id === subFamilyId);
    if (!sf || !sf.colMap || !sf.colMap[tierKey]) return null;
    const colLetter = sf.colMap[tierKey];
    if (skill.levels && skill.levels[colLetter] !== undefined && skill.levels[colLetter] !== null) {
      return skill.levels[colLetter];
    }
    if (tierKey === "operator") {
      return 1;
    }
    return null;
  }

  function calculateGap(expectedLevel, currentLevel) {
    if (expectedLevel === null || expectedLevel === undefined) {
      return { gap: null, status: "none", label: "-", colorClass: "bg-slate-100 text-slate-400" };
    }
    if (currentLevel === null || currentLevel === undefined || currentLevel === "") {
      return { gap: null, status: "unassessed", label: "ยังไม่ประเมิน", colorClass: "bg-slate-100 text-slate-600" };
    }
    const exp = Number(expectedLevel);
    const cur = Number(currentLevel);
    const diff = Math.max(exp - cur, 0);

    if (cur < exp) {
      return {
        gap: diff,
        status: "need_development",
        label: "ควรพัฒนา (ขาดอีก " + diff + " ระดับ)",
        colorClass: "bg-amber-100 text-amber-800 font-bold border border-amber-300"
      };
    } else if (cur === exp) {
      return {
        gap: 0,
        status: "meets",
        label: "ตรงตามเกณฑ์",
        colorClass: "bg-emerald-100 text-emerald-800 font-bold border border-emerald-300"
      };
    } else {
      return {
        gap: 0,
        status: "exceeds",
        label: "สูงกว่าเกณฑ์ (+" + (cur - exp) + ")",
        colorClass: "bg-blue-100 text-blue-800 font-bold border border-blue-300"
      };
    }
  }

  // Local Storage Adapter
  const STORAGE_KEY = "BAFS_ASCEND_STATE_V4";

  class DataAdapter {
    constructor() {
      this.state = this._load();
    }

    _load() {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          const raw = window.localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.personas && parsed.personas.user_a && parsed.personas.user_b) {
              return parsed;
            }
          }
        }
      } catch (e) {
        console.warn(e);
      }
      return {
        activeUserKey: "user_a",
        personas: JSON.parse(JSON.stringify(DEMO_PERSONAS))
      };
    }

    _save() {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        }
      } catch (e) {
        console.warn(e);
      }
    }

    getCurrentUser() {
      if (this.state.activeUserKey === "guest") return null;
      return this.state.personas[this.state.activeUserKey] || null;
    }

    switchUser(key) {
      this.state.activeUserKey = key;
      this._save();
      return this.getCurrentUser();
    }

    updateUserSkill(skillId, level) {
      const user = this.getCurrentUser();
      if (!user) return;
      if (!user.assessment) user.assessment = { scores: {} };
      if (!user.assessment.scores) user.assessment.scores = {};
      user.assessment.scores[skillId] = Number(level);
      this._save();
    }

    addAction(action) {
      const user = this.getCurrentUser();
      if (!user) return;
      if (!user.developmentActions) user.developmentActions = [];
      user.developmentActions.unshift({
        id: "ACT_" + Date.now(),
        skillId: action.skillId,
        skillName: action.skillName || "",
        title: action.title,
        type: action.type || "Practice",
        dueDate: action.dueDate || "",
        status: action.status || "วางแผนไว้"
      });
      this._save();
    }

    removeAction(actionId) {
      const user = this.getCurrentUser();
      if (!user || !user.developmentActions) return;
      user.developmentActions = user.developmentActions.filter(a => a.id !== actionId);
      this._save();
    }
  }

  const adapter = new DataAdapter();

  return {
    CONFIG,
    JOB_FAMILIES,
    MKT_SKILLS_DATA,
    DEMO_PERSONAS,
    getExpectedLevel,
    calculateGap,
    adapter
  };

});
