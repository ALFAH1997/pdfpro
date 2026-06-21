import { useState, useRef, useCallback } from 'react';
import type { Language, Tool } from '../App';
import ToolIcon from './ToolIcon';
import AdBanner from './AdBanner';

interface ToolPageProps {
  tool: Tool;
  lang: Language;
  onBack: () => void;
}

type ProcessState = 'idle' | 'uploading' | 'processing' | 'done' | 'error';

interface FileItem {
  file: File;
  id: string;
}

const t = {
  en: {
    back: '← Back to All Tools',
    dragDrop: 'Drag & Drop your file here',
    orClick: 'or click to browse',
    formats: 'Supported formats: PDF, DOC, DOCX, JPG, PNG, PPT, XLS',
    maxSize: 'Maximum file size: 25 MB',
    addMore: '+ Add More Files',
    options: 'Processing Options',
    quality: 'Output Quality',
    qualityOpts: ['High Quality', 'Balanced', 'Smaller Size'],
    process: 'Process File',
    processing: 'Processing...',
    uploading: 'Uploading...',
    done: '✅ File Processed Successfully!',
    doneMsg: 'Your file is ready to download.',
    download: '⬇ Download Result',
    processAnother: 'Process Another File',
    error: '❌ Processing Failed',
    errorMsg: 'Please try again with a different file.',
    retry: 'Try Again',
    progress: 'Processing your file...',
    secure: '🔒 Your files are secure & deleted after 1 hour',
    faq: 'Frequently Asked Questions',
    relatedTitle: 'Related Tools',
  },
  ar: {
    back: '→ العودة لجميع الأدوات',
    dragDrop: 'اسحب وأفلت ملفك هنا',
    orClick: 'أو انقر للتصفح',
    formats: 'الصيغ المدعومة: PDF، DOC، DOCX، JPG، PNG، PPT، XLS',
    maxSize: 'الحجم الأقصى: 25 ميجابايت',
    addMore: '+ إضافة ملفات أخرى',
    options: 'خيارات المعالجة',
    quality: 'جودة المخرجات',
    qualityOpts: ['جودة عالية', 'متوازن', 'حجم أصغر'],
    process: 'معالجة الملف',
    processing: 'جاري المعالجة...',
    uploading: 'جاري الرفع...',
    done: '✅ تمت معالجة الملف بنجاح!',
    doneMsg: 'ملفك جاهز للتحميل.',
    download: '⬇ تحميل النتيجة',
    processAnother: 'معالجة ملف آخر',
    error: '❌ فشلت المعالجة',
    errorMsg: 'يرجى المحاولة مرة أخرى بملف مختلف.',
    retry: 'المحاولة مرة أخرى',
    progress: 'جاري معالجة ملفك...',
    secure: '🔒 ملفاتك آمنة وتُحذف بعد ساعة واحدة',
    faq: 'الأسئلة الشائعة',
    relatedTitle: 'أدوات ذات صلة',
  },
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

const faqs: Record<string, { en: Array<{ q: string; a: string }>; ar: Array<{ q: string; a: string }> }> = {
  default: {
    en: [
      { q: 'Is this tool completely free?', a: 'Yes! All our PDF tools are 100% free to use with no hidden costs or subscriptions required.' },
      { q: 'How secure are my files?', a: 'All files are transferred over SSL encryption. They are automatically deleted from our servers after 1 hour.' },
      { q: 'What is the maximum file size?', a: 'You can upload files up to 25 MB in size. For larger files, consider compressing first.' },
      { q: 'Do I need to install any software?', a: 'No! Everything works directly in your web browser. No downloads or installations needed.' },
    ],
    ar: [
      { q: 'هل هذه الأداة مجانية تماماً؟', a: 'نعم! جميع أدوات PDF لدينا مجانية بنسبة 100٪ بدون تكاليف خفية أو اشتراكات مطلوبة.' },
      { q: 'ما مدى أمان ملفاتي؟', a: 'يتم نقل جميع الملفات عبر تشفير SSL. يتم حذفها تلقائياً من خوادمنا بعد ساعة واحدة.' },
      { q: 'ما هو الحجم الأقصى للملف؟', a: 'يمكنك رفع ملفات بحجم يصل إلى 25 ميجابايت. للملفات الأكبر، فكر في الضغط أولاً.' },
      { q: 'هل أحتاج إلى تثبيت أي برنامج؟', a: 'لا! كل شيء يعمل مباشرة في متصفح الويب الخاص بك. لا حاجة لأي تنزيلات أو تثبيت.' },
    ],
  },
};

export default function ToolPage({ tool, lang, onBack }: ToolPageProps) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [state, setState] = useState<ProcessState>('idle');
  const [progress, setProgress] = useState(0);
  const [quality, setQuality] = useState('0');
  const [dragging, setDragging] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const tx = t[lang];

  const addFiles = useCallback((newFiles: File[]) => {
    const items = newFiles.map((f) => ({ file: f, id: Math.random().toString(36).slice(2) }));
    setFiles((prev) => [...prev, ...items]);
    setState('idle');
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = Array.from(e.dataTransfer.files);
    if (dropped.length) addFiles(dropped);
  }, [addFiles]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length) addFiles(selected);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    if (files.length <= 1) setState('idle');
  };

  const handleProcess = async () => {
    if (!files.length) return;
    setState('uploading');
    setProgress(0);

    // Simulate upload
    for (let i = 0; i <= 30; i += 5) {
      await new Promise((r) => setTimeout(r, 100));
      setProgress(i);
    }

    setState('processing');
    // Simulate processing
    for (let i = 30; i <= 95; i += 3) {
      await new Promise((r) => setTimeout(r, 80));
      setProgress(i);
    }
    await new Promise((r) => setTimeout(r, 400));
    setProgress(100);
    setState('done');
  };

  const handleReset = () => {
    setFiles([]);
    setState('idle');
    setProgress(0);
    if (inputRef.current) inputRef.current.value = '';
  };

  const faqData = faqs.default[lang];
  const toolName = lang === 'ar' ? tool.titleAr : tool.title;
  const toolDesc = lang === 'ar' ? tool.descriptionAr : tool.description;

  return (
    <div className="tool-page">
      {/* Tool Hero */}
      <div
        className="tool-page-hero"
        style={{ background: `linear-gradient(135deg, ${tool.color}ee 0%, ${tool.color}aa 100%)` }}
      >
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <button className="back-btn" onClick={onBack}>
            {tx.back}
          </button>
          <div style={{ marginBottom: '20px' }}>
            <ToolIcon icon={tool.icon} color="white" size={56} />
          </div>
          <h1 className="tool-page-title">{toolName}</h1>
          <p className="tool-page-desc">{toolDesc}</p>
          <p style={{ marginTop: '12px', fontSize: '0.82rem', opacity: 0.75 }}>{tx.secure}</p>
        </div>
      </div>

      {/* Upload Area */}
      <div className="upload-area">
        {state === 'done' ? (
          <div className="result-box">
            <div className="result-icon">✅</div>
            <h3 className="result-title">{tx.done}</h3>
            <p className="result-subtitle">{tx.doneMsg}</p>
            <div className="result-actions">
              <button
                className="btn btn-primary"
                onClick={() => {
                  // Simulate download
                  const a = document.createElement('a');
                  a.href = '#';
                  a.download = `processed-${files[0]?.file.name || 'file'}.pdf`;
                  a.click();
                }}
              >
                {tx.download}
              </button>
              <button className="btn btn-outline" onClick={handleReset}>
                {tx.processAnother}
              </button>
            </div>
          </div>
        ) : state === 'error' ? (
          <div className="result-box" style={{ borderColor: '#FFCDD2' }}>
            <div className="result-icon">❌</div>
            <h3 className="result-title" style={{ color: '#C62828' }}>{tx.error}</h3>
            <p className="result-subtitle">{tx.errorMsg}</p>
            <div className="result-actions">
              <button className="btn btn-secondary" onClick={handleReset}>{tx.retry}</button>
            </div>
          </div>
        ) : (
          <>
            {/* Drop Zone */}
            <div
              className={`drop-zone ${dragging ? 'dragging' : ''}`}
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onClick={() => inputRef.current?.click()}
            >
              <div className="drop-zone-icon">
                {dragging ? '📂' : '📁'}
              </div>
              <p className="drop-zone-title">{tx.dragDrop}</p>
              <p className="drop-zone-subtitle">{tx.orClick}</p>
              <button
                className="btn btn-primary"
                onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
                style={{ pointerEvents: 'none' }}
              >
                📎 {lang === 'ar' ? 'اختر ملفاً' : 'Choose File'}
              </button>
              <p className="drop-zone-formats">{tx.formats}<br />{tx.maxSize}</p>
              <input
                ref={inputRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.ppt,.pptx,.xls,.xlsx"
                onChange={handleFileInput}
                style={{ display: 'none' }}
              />
            </div>

            {/* File List */}
            {files.map((item) => (
              <div key={item.id} className="file-item">
                <span className="file-icon">
                  {item.file.type.includes('pdf') ? '📄' : item.file.type.includes('image') ? '🖼️' : '📃'}
                </span>
                <div className="file-info">
                  <div className="file-name">{item.file.name}</div>
                  <div className="file-size">{formatFileSize(item.file.size)}</div>
                </div>
                <button className="file-remove" onClick={() => removeFile(item.id)}>✕</button>
              </div>
            ))}

            {files.length > 0 && (
              <button
                style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: '8px 0 0 4px', fontSize: '0.85rem', color: '#1E88E5', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                onClick={() => inputRef.current?.click()}
              >
                {tx.addMore}
              </button>
            )}
          </>
        )}
      </div>

      {/* Processing Options + Action */}
      {files.length > 0 && state !== 'done' && state !== 'error' && (
        <div className="process-section">
          <div className="process-options">
            <h3>{tx.options}</h3>
            <div className="option-row">
              <span className="option-label">{tx.quality}</span>
              <select
                className="option-select"
                value={quality}
                onChange={(e) => setQuality(e.target.value)}
              >
                {tx.qualityOpts.map((opt, i) => (
                  <option key={i} value={i.toString()}>{opt}</option>
                ))}
              </select>
            </div>
            {(state === 'processing' || state === 'uploading') && (
              <>
                <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '16px', textAlign: 'center' }}>{tx.progress}</p>
                <div className="progress-bar-wrap">
                  <div className="progress-bar" style={{ width: `${progress}%` }} />
                </div>
                <p style={{ fontSize: '0.78rem', color: '#999', textAlign: 'center', marginTop: '6px' }}>{progress}%</p>
              </>
            )}
          </div>

          <button
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1rem', borderRadius: '12px' }}
            onClick={handleProcess}
            disabled={state === 'processing' || state === 'uploading'}
          >
            {state === 'processing' ? tx.processing : state === 'uploading' ? tx.uploading : tx.process}
          </button>
        </div>
      )}

      {/* Inline Ad */}
      <div className="container" style={{ marginTop: '48px' }}>
        {/* ================================================
            ADSENSE IN-CONTENT AD
            Replace below with your AdSense code
            ================================================ */}
        <AdBanner type="in-feed" />
      </div>

      {/* FAQ Section */}
      <div className="container" style={{ marginTop: '60px', maxWidth: '720px' }}>
        <h2 className="section-title" style={{ marginBottom: '32px' }}>{tx.faq}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqData.map((item, i) => (
            <div
              key={i}
              style={{
                background: 'white',
                borderRadius: '12px',
                border: '1px solid #e0e0e0',
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}
            >
              <button
                style={{
                  width: '100%',
                  padding: '18px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: '#333',
                  fontFamily: 'inherit',
                  textAlign: lang === 'ar' ? 'right' : 'left',
                  gap: '12px',
                }}
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
              >
                {item.q}
                <span style={{ flexShrink: 0, transition: 'transform 0.3s', transform: expandedFaq === i ? 'rotate(180deg)' : 'rotate(0)' }}>▼</span>
              </button>
              {expandedFaq === i && (
                <div style={{ padding: '0 20px 18px', fontSize: '0.88rem', color: '#555', lineHeight: 1.7, borderTop: '1px solid #f0f0f0', paddingTop: '14px' }}>
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
