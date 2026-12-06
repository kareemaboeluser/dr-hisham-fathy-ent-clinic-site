import React from 'react';

const services = [
  'الكشف بالعيادات',
  'الكشف المنزلي',
  'غسيل الأذن أو إزالة جسم غريب من الأذن',
  'علاج نزيف الأنف أو إزالة جسم غريب أو أخذ عينة',
  'علاج حساسية الأنف بالبوتكس',
  'علاج حساسية الأنف والشخير وتوقف التنفس الاختناقي بالليزر',
  'علاج طنين الأذن وضعف السمع بالليزر',
  'قياس السمع الإلكتروني',
  'قياس السمع لحديثي الولادة',
  'قياس ضغط الأذن',
  'جلسة تخاطب',
  'تجميل الوجه والأنف والذقن بالفيلر والبوتكس',
  'الجراحات التقليدية',
];

const tips = [
  'الدوار الحركي الحميد',
  'كسر الأنف والحاجز الأنفي',
  'فقدان حاسة الشم',
  'تغيير الصوت والبحّة الصوتية',
  'ارتجاع المريء',
  'التهاب مفصل الفك',
  'حساسية الأنف والجيوب الأنفية',
];

export function App() {
  return (
    <div className="page">
      <header className="masthead">
        <div className="inner">
          <div className="name">د. هشام فتحي</div>
          <div className="role">إستشاري الأنف والأذن والحنجرة</div>
          <div className="strip">
            <a className="lat" href="tel:+201275898139">0127 589 8139</a>
            <span className="dot">·</span>
            <a className="lat" href="mailto:heshamdarwich@yahoo.com">heshamdarwich@yahoo.com</a>
          </div>
        </div>
      </header>

      <section className="lead">
        <div className="inner">
          <p>
            نتشرف بتقديم خدمة طبية متميزة بجودة فائقة باستخدام أحدث الوسائل والتقنيات العالمية في الكشف
            وتشخيص أمراض الأنف والأذن والحنجرة، بالعدسات التشخيصية، وجميع خدمات التدخل الطبي والجراحي،
            سواء بالعيادات أو بالمنزل.
          </p>
        </div>
      </section>

      <section className="band svc">
        <div className="inner">
          <h2>الخدمات</h2>
          <ol className="grid">
            {services.map((s, i) => (
              <li key={s}>
                <span className="n lat">{String(i + 1).padStart(2, '0')}</span>
                <span className="t">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band places">
        <div className="inner">
          <h2>العيادات</h2>
          <div className="two">
            <div className="place">
              <h3>الرحاب</h3>
              <p>عيادة <span className="lat nowrap">108</span>، إيليت ميدكال سنتر، بوابة <span className="lat nowrap">6</span>.</p>
            </div>
            <div className="place">
              <h3>مدينتي</h3>
              <p>مركز طبي مدينتي أمام المترو، عيادات اسبتاليا هب ب <span className="lat nowrap">10</span>.</p>
            </div>
          </div>
          <ul className="also">
            <li>عيادة فيزيتا، مركز طبي <span className="lat nowrap">1</span>، مدينتي، يُحجز مسبقًا.</li>
            <li>عيادة الصفوة، مركز طبي <span className="lat nowrap">1</span>، يُحجز مسبقًا.</li>
            <li>المستشفى البريطاني، الإيست هب.</li>
          </ul>
        </div>
      </section>

      <section className="band fees">
        <div className="inner">
          <h2>الأسعار المنشورة</h2>
          <table>
            <tbody>
              <tr>
                <td>كشف في عيادة الرحاب</td>
                <td className="dur"><span className="lat nowrap">30</span> دقيقة</td>
                <td className="val"><span className="lat nowrap">400</span> جنيه</td>
              </tr>
              <tr>
                <td>كشف في عيادة مدينتي</td>
                <td className="dur"><span className="lat nowrap">30</span> دقيقة</td>
                <td className="val"><span className="lat nowrap">400</span> جنيه</td>
              </tr>
              <tr>
                <td>كشف منزلي</td>
                <td className="dur">ساعة</td>
                <td className="val"><span className="lat nowrap">1000</span> جنيه</td>
              </tr>
            </tbody>
          </table>
          <p className="note">
            هذه أسعار صفحة الحجز في موقع العيادة. المواعيد غير منشورة عليه، والحجز المسبق على الهاتف.
          </p>
        </div>
      </section>

      <section className="band tips">
        <div className="inner">
          <h2>تعليمات طبية</h2>
          <ul className="chips">
            {tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="ft">
        <div className="inner">
          <p>
            صفحة عرض غير رسمية لتصميم مقترح، وليست الموقع الرسمي. البيانات من موقع العيادة{' '}
            <span className="lat nowrap">heshamdarwich.wixsite.com</span>.
          </p>
          <p className="cr">demo build 20</p>
        </div>
      </footer>
    </div>
  );
}
