import { useState, useRef } from "react";
import HeroSection from "../../components/HeroSection/page";
import SectionHeader from "../../components/SectionHeader/page";
import AlertBox from "../../components/AlertBox/page";

export default function Services() {
  const [originalSrc, setOriginalSrc] = useState("");
  const [resultSrc, setResultSrc] = useState("");
  const [uploadHint, setUploadHint] = useState(
    "or click to browse — JPG, PNG, WebP supported"
  );
  const [progress, setProgress] = useState(0);
  const [showProgress, setShowProgress] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showDownload, setShowDownload] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [alert, setAlert] = useState<{
    msg: string;
    type: "success" | "error" | "info";
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const showAlert = (msg: string, type: "success" | "error" | "info") => {
    setAlert({ msg, type });
    setTimeout(() => setAlert(null), 4000);
  };

  const loadImageFile = (file: File) => {
    if (!file.type.startsWith("image/"))
      return showAlert("⚠️ Invalid image.", "error");
    const reader = new FileReader();
    reader.onload = (e) => {
      setOriginalSrc(e.target?.result as string);
      setShowResult(true);
      setResultSrc("");
      setShowDownload(false);
      setUploadHint(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) loadImageFile(e.target.files[0]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files[0]) loadImageFile(e.dataTransfer.files[0]);
  };

  const handleProcess = () => {
    if (!originalSrc) return showAlert("⚠️ Upload image first.", "error");
    setShowProgress(true);
    setProcessing(true);
    setProgress(0);
    let width = 0;
    const interval = setInterval(() => {
      width += Math.random() * 15;
      if (width >= 100) {
        width = 100;
        clearInterval(interval);
        setTimeout(() => {
          setResultSrc(originalSrc);
          setShowProgress(false);
          setProcessing(false);
          setProgress(0);
          setShowDownload(true);
          showAlert("✅ Done!", "success");
        }, 400);
      }
      setProgress(width);
    }, 200);
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = resultSrc;
    link.download = "bg-removed.png";
    link.click();
  };

  return (
    <>
      <HeroSection
        tag="✨ AI Powered"
        title="Remove Background"
        subtitle="Upload your image below and let our AI do the work instantly."
        extraClassName="services-hero"
      />

      <section className="page services-page">
        {alert && <AlertBox message={alert.msg} type={alert.type} />}

        <div
          className={`upload-area ${dragOver ? "dragover" : ""}`}
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <img
            src="/images/icon-upload.png"
            alt="Upload"
            className="upload-icon"
            onError={(e) =>
              ((e.target as HTMLImageElement).style.display = "none")
            }
          />
          <h3>Drag & Drop Your Image Here</h3>
          <p>{uploadHint}</p>
          <button
            type="button"
            className="border-button"
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
          >
            Browse File
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden-input"
            onChange={handleFileChange}
          />
        </div>

        {showProgress && (
          <div className="progress-wrap visible">
            <p className="progress-text">Processing your image...</p>
            <div className="progress-bar-bg">
              <div
                className="progress-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="action-buttons">
          <button
            className="lg-button"
            onClick={handleProcess}
            disabled={processing}
          >
            {processing ? "Processing..." : "✨ Remove Background"}
          </button>
          {showDownload && (
            <button
              className="border-button lg-button"
              onClick={handleDownload}
            >
              ⬇️ Download PNG
            </button>
          )}
        </div>

        {showResult && (
          <div className="result-area visible">
            <div className="result-box">
              <h4>Original</h4>
              <img src={originalSrc} alt="Original" className="result-image" />
            </div>
            <div className="result-box">
              <h4>Background Removed</h4>
              <img
                src={resultSrc}
                alt="Result"
                className="result-image transparent-bg"
              />
            </div>
          </div>
        )}
      </section>

      <section className="page tips-page">
        <SectionHeader tag="Tips" title="Get Better Results" />
        <div className="card-container">
          <div className="card">
            <h3>🖼️ Clear Subject</h3>
            <p>Images with a clear, well-lit subject produce the cleanest results.</p>
          </div>
          <div className="card">
            <h3>🎨 Contrast Helps</h3>
            <p>High contrast between subject and background improves edge accuracy.</p>
          </div>
          <div className="card">
            <h3>📐 Higher Res</h3>
            <p>Uploading higher resolution images preserves more detail after processing.</p>
          </div>
        </div>
      </section>
    </>
  );
}