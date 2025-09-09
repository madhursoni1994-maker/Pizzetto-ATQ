export default function Tabs({ tabs, active, onChange }){
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map(t => (
        <button key={t.key} onClick={()=>onChange(t.key)} className={`tab ${active===t.key ? 'tab-active' : ''}`}>
          {t.label}
        </button>
      ))}
    </div>
  )
}
