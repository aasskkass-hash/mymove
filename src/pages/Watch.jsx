import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getContentDetails } from "../services/api";

// ✅ استخراج JSON من رد PHP
const extractJsonFromResponse = (data) => {
  try {
    if (Array.isArray(data)) return data;
    if (data && typeof data === "object") return data;

    if (typeof data === "string") {
      const start = data.indexOf("{");
      const end = data.lastIndexOf("}");

      if (start !== -1 && end !== -1) {
        const jsonString = data.substring(start, end + 1);
        return JSON.parse(jsonString);
      }
    }

    return null;
  } catch (error) {ش
    console.error("JSON parse error:", error);
    return null;
  }
};

// ✅ تحويل أي شكل (object أو array) إلى array
const normalizeArray = (input) => {
  if (Array.isArray(input)) return input;
  if (typeof input === "object" && input !== null) {
    return Object.values(input);
  }
  return [];
};

const Watch = () => {
  const { link } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const decodedLink = decodeURIComponent(link);

        console.log("LINK:", decodedLink);

        const result = await getContentDetails(decodedLink);
        console.log("RAW DETAILS:", result);

        const parsedData = extractJsonFromResponse(result);
        console.log("PARSED DETAILS:", parsedData);

        setData(parsedData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [link]);

  if (loading) return <p>جاري التحميل...</p>;
  if (!data) return <p>لا توجد بيانات</p>;

  // ✅ بيانات عامة
  const title = data?.title || "بدون عنوان";
  const image = data?.image || "";
  const story = data?.story || data?.extra_story || "";

  // ✅ فلترة السيرفرات - إظهار Forafile فقط
  const allServers = normalizeArray(
    data?.servers || data?.watch || data?.player
  );

  const servers = allServers.filter(s => {
    const name = (s.name || '').toLowerCase();
    const link = s.link || '';
    return name.includes('fora') || link.includes('forafile');
  });

  const downloads = normalizeArray(
    data?.downloads || data?.download || data?.links
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>{title}</h1>

      {image && (
        <img
          src={image}
          alt={title}
          style={{ maxWidth: "300px", borderRadius: "8px" }}
        />
      )}

      {story && (
        <div style={{ margin: "20px 0" }}>
          <h3>القصة:</h3>
          <p>{story}</p>
        </div>
      )}

      {/* 🎬 مشغل Forafile الرئيسي */}
      {servers.length > 0 ? (
        <div style={{ marginBottom: '30px' }}>
          <h2 style={{ marginBottom: '15px' }}>مشاهدة الفيلم</h2>
          
          <div style={{ 
            position: 'relative', 
            width: '100%',
            borderRadius: '8px',
            overflow: 'hidden',
            background: '#000'
          }}>
            <iframe
              src={servers[0].link}
              width="100%"
              height="600px"
              style={{ border: "none", display: 'block' }}
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          </div>

          {/* زر الفتح في نافذة جديدة */}
          <div style={{ marginTop: '15px', textAlign: 'center' }}>
            <button
              onClick={() => {
                window.open(servers[0].link, '_blank', 'width=1200,height=700,scrollbars=yes');
              }}
              style={{
                padding: '10px 25px',
                background: '#e50914',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '15px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              🚀 فتح في نافذة جديدة
            </button>
          </div>
        </div>
      ) : (
        <div style={{ margin: '30px 0' }}>
          <h2>روابط المشاهدة</h2>
          <p>لا توجد روابط مشاهدة</p>
        </div>
      )}

      {/* ⬇️ روابط التحميل */}
      <h2>روابط التحميل ({downloads.length})</h2>
      {downloads.length > 0 ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {downloads.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                const link = item.link || item;
                if (link) {
                  window.open(link, '_blank');
                } else {
                  alert('رابط التحميل غير متوفر');
                }
              }}
              style={{
                padding: "10px 20px",
                background: "#333",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              ⬇️ {item.quality || "تحميل"} {item.name || `رابط ${index + 1}`}
            </button>
          ))}
        </div>
      ) : (
        <p>لا توجد روابط تحميل</p>
      )}
    </div>
  );
};

export default Watch;