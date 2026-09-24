export default function BulletList({ items = [] }) {
  const list = Array.isArray(items)
    ? items
    : typeof items === "string" && items.trim()
    ? items.split("\n").map((s) => s.trim()).filter(Boolean)
    : [];

  if (!list || list.length === 0) {
    return null;
  }

  const renderContent = (val) => {
    if (val === null || val === undefined) return "";
    if (typeof val === "string" || typeof val === "number") return String(val);
    if (typeof val === "object") return val.label || val.title || val.name || val.value || JSON.stringify(val);
    return String(val);
  };

  return (
    <ul className="space-y-1.5 text-sm text-gray-600">
      {list.map((line, index) => {
        const text = renderContent(line);
        if (/<[a-z][\s\S]*>/i.test(text)) {
          return (
            <li key={`bullet-${index}`} className="flex gap-2 items-start">
              <span className="text-gray-400 mt-0.5">•</span>
              <div
                className="flex-1 text-sm text-gray-600 [&_p]:inline [&_p]:m-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
                dangerouslySetInnerHTML={{ __html: text }}
              />
            </li>
          );
        }
        return (
          <li key={`${text}-${index}`} className="flex gap-2">
            <span className="text-gray-400 mt-1">•</span>
            <span>{text}</span>
          </li>
        );
      })}
    </ul>
  );
}
