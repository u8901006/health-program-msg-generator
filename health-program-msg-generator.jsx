import { useState, useCallback } from "react";

const LOCATIONS = {
  sanmin: { name: "三民路診所", address: "台北市松山區三民路84號", phone: "02-27620086", hours: "平日9:00-21:00。週六9:00-17:00" },
  health: { name: "健康路診所", address: "台北市松山區健康路345號", phone: "02-27473339", hours: "平日14:00-21:00" },
  minsheng: { name: "民生路診所", address: "臺北市松山區民生東路五段192號二樓之3", phone: "02-27678112", hours: "平日14:00-21:00、週六9:00-17:00" },
};

const THERAPISTS = ["舒晴", "玉菁", "顏禎瑩", "周欣儀", "陳萱", "寶雯", "兆菱", "怡安", "詠婕"];

const STEPS = [
  { id: "1_inquiry", label: "1. 初次詢問（收集資料）", icon: "📋" },
  { id: "2_no_record", label: "2. 無使用紀錄→填量表", icon: "📝" },
  { id: "3_clinic_eval", label: "3. 需門診評估", icon: "🏥" },
  { id: "3b_not_accept", label: "3b. 不進案（分數過高）", icon: "⚠️" },
  { id: "4_accept", label: "4. 可進案→收集詳細資料", icon: "✅" },
  { id: "5_booked", label: "5. 預約完成通知", icon: "📅" },
  { id: "6_remind_client", label: "6. 前一天提醒個案", icon: "🔔" },
  { id: "7_remind_therapist", label: "7. 前一天提醒心理師", icon: "👩‍⚕️" },
  { id: "9_session2", label: "8. 第二次諮商→填量表", icon: "2️⃣" },
  { id: "10_session3", label: "9. 第三次諮商→填量表+滿意度", icon: "3️⃣" },
  { id: "11_score_to_therapist", label: "10. 傳分數給心理師", icon: "📊" },
  { id: "12_cancel", label: "11. 改時間不進案", icon: "❌" },
  { id: "13_fee_explain", label: "12. 說明$600掛號費", icon: "💰" },
];

function generateMessage(stepId, fields) {
  const f = fields;
  switch (stepId) {
    case "1_inquiry":
      return `您好，歡迎您詢問15-45歲(70-100年次，虛歲滿45歲不可以使用)年輕族群心理健康支持方案，本方案是個別諮商(限一人進入諮商室)，依政府規定請提供資料，方便查詢使用紀錄：

姓名:
身分證字號:
民國出生年月日:
目前幾歲:

＊提醒您
1.使用心理健康支持方案期間，每次諮商會收取600元行政掛號費。(總共三次)
2.三次方案皆不可更改時間，除非有颱風假或依人事行政局公布停班停課否則不接受更改，若要改約或取消之後方案諮商時間，建議您之後至其他機構使用此方案。

(請注意第一次使用健康方案需為虛歲45歲實歲44歲，若虛歲年齡為46歲實歲45歲則不進方案)`;

    case "2_no_record":
      return `您好，經查詢後，您目前沒有在其他地方使用此方案

依政府規定，請先填寫量表，做風險評估

15-45歲年輕族群心理健康支持方案量表
https://docs.google.com/forms/d/e/1FAIpQLSeUUpoGEoOI-ey8Hnz68E7CpSbltCLMPrqC35Vg63nvB2LrFA/viewform`;

    case "3_clinic_eval":
      return `您好，這邊有收到您的量表，評估後需請您先來看李政洋醫師門診看診，確認可以進政府方案後，即可幫您預約15-45歲年輕族群心理健康支持方案。李政洋醫師門診表請參考網站，初診記得帶雙證件(含健保卡)~初診掛號費$600、複診需帶健保卡，複診掛號費$300，謝謝您

請問您何時方便來李醫師門診呢?

櫃台會先將您的需求同步給李醫師`;

    case "3b_not_accept":
      return `您好，有收到您的量表，因分數較高，建議您至馬偕醫院就診，不使用診所的青壯年方案

謝謝您`;

    case "4_accept":
      return `您好，請提供以下資料:

◆ 姓名：
◆ 目前幾歲:
◆ 生理性別：
◆ 電話：
◆ Email：
◆ 諮商主題：
◆ 困擾您的議題為時多久:
◆ 是否曾經接受輔導或諮商，為時多久：
◆ 最近一個月是否有自殺意念：
◆ 是否曾有過自殺或是自傷的行為(若有請告知大概時間及是否有通報)：
◆ 最近一個月服用的藥物：
◆ 偏好時段(請註明星期跟時間):請給每個禮拜可以預約時間(儘量多一點):
◆ 請問是否願意讓診所的杜秀娟實習心理師於結束三次諮商後做後續關懷呢?: 願意/不願意

注意事項:
1.因政府方案每個禮拜有人數限制(診所最多15人、每位心理師最多6人)，因此剛開始就會先約三次諮商時間，除非有颱風假或依人事行政局公布停班停課否則不接受更改，經衛生局規定兩次聯絡不到，會失去本所方案資格。三次方案皆不可更改時間，除非有颱風假或依人事行政局公布停班停課否則不接受更改，若要改約或取消之後方案諮商時間，建議您之後至其他機構使用此方案。
2.依政府規定的預約時程限制，頻率會安排於7-14天一次。
3.採不指定心理師，但會盡量依照您的需求，安排適合您的心理師。
4.使用心理健康支持方案期間，每次諮商會收取600元行政掛號費。(總共三次)
5.本方案內容屬短期心理諮商架構，重點在鼓勵求助、風險轉介，及超過本方案補助次數後可延續之方式為轉自費諮商、診所亦有其他由醫師轉介的方案(如:實習心理師、政府酒癮方案)可參考、或至台北市衛生局心理衛生網站看是否有其他相關補助。
6.本方案須簽署同意書，由本所紀錄留存。若以通訊方式(需心理師評估是否可以通訊諮商)為之者，得以電子截圖方式代之。
7.本方案須核實本人的身分，須提供雙證件作為影印，並簽署雙證件影印同意書，影印用途僅供內部核對身分留存(會影印在服務明細背面)
8.前一天提醒方式統一用line提醒
9.依規定衛生局諮商時間是40分鐘
10.簽名一定要請親筆簽名(不可以蓋章或電腦打字)，未成年需本人親簽及法定代理人簽名
11.三次簽名請筆跡要相同，字跡請清晰工整(政府規定)
12.預約當天如果遲到，時間若可以補到40分鐘就補足；如果補不足40分鐘，當次諮商就改為自費方式，並再預約一次方案的諮商`;

    case "5_booked": {
      const loc = f.location ? LOCATIONS[f.location] : null;
      const locStr = loc ? `地點:${loc.name}（${loc.address}）。${loc.phone}` : "地點:（請選擇地點）";
      return `已幫您預約以下方案時間：

第一次：${f.session1 || "___"}
第二次：${f.session2 || "___"}
第三次：${f.session3 || "___"}

與${f.therapist || "___"}心理師約諮商，

每次掛號行政費用：600 元，時間：40分鐘

${locStr}

＊＊＊＊提醒您 本診所的健康方案約好三次時間確認後就不能更改囉

除非有颱風假或依人事行政局公布停班停課否則不接受更改，若要改約或取消之後方案諮商時間，建議您之後至其他機構使用此方案。

提醒您注意事項
1.前一天會LINE提醒您，當天取消2次，政府規定會取消您使用本所方案資格。
2.盡量不要晚到，因晚到時間無法延後
3.初談建議提早10分鐘前來填寫基本資料，記得攜帶雙證件
4.費用當天現場付款即可

營業時間
星期一~五 09:00-21:00
星期六 09:00-17:00

以下是第一次諮商當天會需您簽立之方案同意書，先給您過目`;
    }

    case "6_remind_client": {
      const loc = f.location ? LOCATIONS[f.location] : null;
      const locStr = loc ? `地點:${loc.name}（${loc.address}）。${loc.phone}` : "地點:（請選擇）";
      return `${f.date || "__/__"} ${f.time || "__:00-__:00"} 與${f.therapist || "___"}心理師約諮商，

${locStr}

＊初談請攜帶雙證件 建議提早10分鐘前來填寫基本資料`;
    }

    case "7_remind_therapist":
      return `提醒您${f.date || "幾月幾號"}---${f.time || "幾點"}---在${f.locationName || "哪一個地點"}---方案個案${f.clientName || "名字"}---諮商第${f.sessionNum || "？"}次

這次個案 分數量表如下：
BSRS-5: ${f.bsrs || "___"}分
附加題: ${f.extra || "___"}分
WHO-5: ${f.who5 || "___"}分`;

    case "9_session2":
      return `第二次諮商完需填量表-15-45歲年輕族群心理健康支持方案量表(二)

https://docs.google.com/forms/d/e/1FAIpQLScGY0NGPkqGjw5KcJQUqdPPAC-FaaOsNyAdJCyrIpvW7Jx0EA/viewform

再麻煩您今日諮商完填完量表再離開診所，謝謝您`;

    case "10_session3":
      return `第三次諮商完需填量表-15-45歲年輕族群心理健康支持方案量表(三)

再麻煩您填完量表及滿意度調查表再離開診所，謝謝您

https://docs.google.com/forms/d/e/1FAIpQLSdnd8nqMKNO3hL3NRvm6cI7EX0VXBSiNu4HoKdnajJfnHouoQ/viewform

及匿名填答本方案滿意度調查表。

https://sps.mohw.gov.tw/mhs/Account/SatisfactionSurvey`;

    case "11_score_to_therapist":
      return `這次個案分數量表如下：

姓名: ${f.clientName || "___"}
BSRS-5: ${f.bsrs || "___"}分
附加題: ${f.extra || "___"}分
WHO-5: ${f.who5 || "___"}分

這個要填單紀錄裡面。`;

    case "12_cancel": {
      const used = f.usedCount || "___";
      const remaining = f.remainingCount || "___";
      const cancelDate = f.cancelDate || "幾月幾日";
      return `依診所先前與您說明的規定，除非有颱風假或依人事行政局公布停班停課否則不接受更改，若要改約或取消之後的方案諮商時間，建議您可至其他機構使用此方案。

提醒您目前已使用${used}次，剩下${remaining}次可在其他機構使用，${cancelDate}確定不來，故已結案。`;
    }

    case "13_fee_explain":
      return `您好 本診所的行政掛號費

是已報備衛服部 所知情的診所規費掛號費用

診所如實公告 是以既有之行政費用

民眾決定預約前 可自行決定是否預約

也可以決定是否改至其他 無行政掛號費之醫療機構使用方案服務

此600元掛號費 並非您所指的 非既有收取之行政規費`;

    default:
      return "";
  }
}

function FieldInput({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
      />
    </div>
  );
}

function LocationSelect({ value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">地點</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
      >
        <option value="">-- 請選擇 --</option>
        {Object.entries(LOCATIONS).map(([k, v]) => (
          <option key={k} value={k}>{v.name}</option>
        ))}
      </select>
    </div>
  );
}

function TherapistSelect({ value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">心理師</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
      >
        <option value="">-- 請選擇 --</option>
        {THERAPISTS.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
    </div>
  );
}

function FieldsForStep({ stepId, fields, setField }) {
  switch (stepId) {
    case "5_booked":
      return (
        <div className="grid grid-cols-1 gap-3">
          <TherapistSelect value={fields.therapist || ""} onChange={(v) => setField("therapist", v)} />
          <LocationSelect value={fields.location || ""} onChange={(v) => setField("location", v)} />
          <FieldInput label="第一次時間" value={fields.session1 || ""} onChange={(v) => setField("session1", v)} placeholder="例: 3/5(三) 14:00-14:40" />
          <FieldInput label="第二次時間" value={fields.session2 || ""} onChange={(v) => setField("session2", v)} placeholder="例: 3/12(三) 14:00-14:40" />
          <FieldInput label="第三次時間" value={fields.session3 || ""} onChange={(v) => setField("session3", v)} placeholder="例: 3/19(三) 14:00-14:40" />
        </div>
      );
    case "6_remind_client":
      return (
        <div className="grid grid-cols-1 gap-3">
          <FieldInput label="日期" value={fields.date || ""} onChange={(v) => setField("date", v)} placeholder="例: 3/5(三)" />
          <FieldInput label="時間" value={fields.time || ""} onChange={(v) => setField("time", v)} placeholder="例: 14:00-14:40" />
          <TherapistSelect value={fields.therapist || ""} onChange={(v) => setField("therapist", v)} />
          <LocationSelect value={fields.location || ""} onChange={(v) => setField("location", v)} />
        </div>
      );
    case "7_remind_therapist":
      return (
        <div className="grid grid-cols-1 gap-3">
          <FieldInput label="個案姓名" value={fields.clientName || ""} onChange={(v) => setField("clientName", v)} placeholder="個案姓名" />
          <FieldInput label="日期" value={fields.date || ""} onChange={(v) => setField("date", v)} placeholder="例: 3/5(三)" />
          <FieldInput label="時間" value={fields.time || ""} onChange={(v) => setField("time", v)} placeholder="例: 14:00" />
          <FieldInput label="地點" value={fields.locationName || ""} onChange={(v) => setField("locationName", v)} placeholder="例: 三民路" />
          <FieldInput label="第幾次" value={fields.sessionNum || ""} onChange={(v) => setField("sessionNum", v)} placeholder="1 / 2 / 3" />
          <FieldInput label="BSRS-5 分數" value={fields.bsrs || ""} onChange={(v) => setField("bsrs", v)} placeholder="" />
          <FieldInput label="附加題分數" value={fields.extra || ""} onChange={(v) => setField("extra", v)} placeholder="" />
          <FieldInput label="WHO-5 分數" value={fields.who5 || ""} onChange={(v) => setField("who5", v)} placeholder="" />
        </div>
      );
    case "11_score_to_therapist":
      return (
        <div className="grid grid-cols-1 gap-3">
          <FieldInput label="個案姓名" value={fields.clientName || ""} onChange={(v) => setField("clientName", v)} placeholder="" />
          <FieldInput label="BSRS-5 分數" value={fields.bsrs || ""} onChange={(v) => setField("bsrs", v)} placeholder="" />
          <FieldInput label="附加題分數" value={fields.extra || ""} onChange={(v) => setField("extra", v)} placeholder="" />
          <FieldInput label="WHO-5 分數" value={fields.who5 || ""} onChange={(v) => setField("who5", v)} placeholder="" />
        </div>
      );
    case "12_cancel":
      return (
        <div className="grid grid-cols-1 gap-3">
          <FieldInput label="已使用次數" value={fields.usedCount || ""} onChange={(v) => setField("usedCount", v)} placeholder="1 / 2" />
          <FieldInput label="剩餘次數" value={fields.remainingCount || ""} onChange={(v) => setField("remainingCount", v)} placeholder="1 / 2" />
          <FieldInput label="確定不來日期" value={fields.cancelDate || ""} onChange={(v) => setField("cancelDate", v)} placeholder="例: 3/5" />
        </div>
      );
    default:
      return null;
  }
}

const STEP_NEEDS_FIELDS = ["5_booked", "6_remind_client", "7_remind_therapist", "11_score_to_therapist", "12_cancel"];

export default function App() {
  const [activeStep, setActiveStep] = useState(null);
  const [fields, setFields] = useState({});
  const [copied, setCopied] = useState(false);

  const setField = useCallback((key, value) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleStepClick = (stepId) => {
    setActiveStep(stepId);
    setFields({});
    setCopied(false);
  };

  const message = activeStep ? generateMessage(activeStep, fields) : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = message;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-full text-lg font-bold shadow-lg">
            <span>💬</span>
            <span>健康方案 LINE 訊息產生器</span>
          </div>
          <p className="text-gray-500 text-sm mt-2">選擇流程步驟 → 填入資料 → 一鍵複製</p>
        </div>

        {/* Step Selector */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">選擇流程步驟</h2>
          <div className="grid grid-cols-1 gap-1.5">
            {STEPS.map((step) => (
              <button
                key={step.id}
                onClick={() => handleStepClick(step.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-left transition-all text-sm ${
                  activeStep === step.id
                    ? "bg-green-100 text-green-800 ring-2 ring-green-400 font-semibold"
                    : "bg-gray-50 text-gray-700 hover:bg-green-50 hover:text-green-700"
                }`}
              >
                <span className="text-base">{step.icon}</span>
                <span>{step.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Fields + Output */}
        {activeStep && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 space-y-4">
            {/* Dynamic fields */}
            {STEP_NEEDS_FIELDS.includes(activeStep) && (
              <div className="bg-blue-50 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-blue-700 mb-3">📝 填入資料</h3>
                <FieldsForStep stepId={activeStep} fields={fields} setField={setField} />
              </div>
            )}

            {/* Generated message */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-600">生成訊息</h3>
                <button
                  onClick={handleCopy}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    copied
                      ? "bg-green-500 text-white"
                      : "bg-green-600 text-white hover:bg-green-700 active:scale-95"
                  }`}
                >
                  {copied ? "✅ 已複製！" : "📋 複製訊息"}
                </button>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-sm leading-relaxed whitespace-pre-wrap text-gray-800 max-h-96 overflow-y-auto border border-gray-200 font-mono">
                {message}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-6">
          李政洋身心診所 · 15-45歲年輕族群心理健康支持方案
        </p>
      </div>
    </div>
  );
}
