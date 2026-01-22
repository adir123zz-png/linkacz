import React, { useState } from 'react';
import { Link, Download, Eye, Upload, X } from 'lucide-react';

export default function LinkPreviewGenerator() {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [useUpload, setUseUpload] = useState(true);
  const [generatedHtml, setGeneratedHtml] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('התמונה גדולה מדי! נסה תמונה עד 2MB');
        return;
      }
      
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview('');
  };

  const generateHtml = () => {
    const finalImageSrc = useUpload ? imagePreview : imageUrl;
    
    const html = `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <!-- Primary Meta Tags -->
    <title>${title || 'מעבר לדף...'}</title>
    <meta name="title" content="${title}">
    <meta name="description" content="${description}">
    
    <!-- Open Graph / Facebook / WhatsApp -->
    <meta property="og:type" content="website">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${finalImageSrc}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    
    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:url" content="${url}">
    <meta property="twitter:title" content="${title}">
    <meta property="twitter:description" content="${description}">
    <meta property="twitter:image" content="${finalImageSrc}">
    
    <!-- Auto Redirect -->
    <meta http-equiv="refresh" content="0; url=${url}">
    <script>window.location.href = "${url}";</script>
    
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: center;
        }
        .container {
            padding: 2rem;
        }
        h1 { margin-bottom: 1rem; }
        a {
            color: #fff;
            text-decoration: underline;
            font-size: 1.1rem;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>מעביר אותך לדף...</h1>
        <p>אם לא הועברת אוטומטית, <a href="${url}">לחץ כאן</a></p>
    </div>
</body>
</html>`;
    
    setGeneratedHtml(html);
  };

  const downloadHtml = () => {
    const blob = new Blob([generatedHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedHtml);
    alert('הקוד הועתק ללוח!');
  };

  const hasValidImage = useUpload ? imagePreview : imageUrl;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            <Link className="text-indigo-600" />
            מחולל קישורים עם תצוגה מותאמת
          </h1>
          <p className="text-gray-600 mb-8">
            צור דף שמפנה לאתר המקורי, אבל בווטסאפ יראו את התמונה והתיאור שלך
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                קישור מקורי (לאן להפנות)
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                כותרת (מה שיראו בווטסאפ)
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="למשל: מבצע מיוחד רק היום!"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                תיאור
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="תיאור קצר שיופיע מתחת לכותרת"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                תמונה
              </label>
              
              <div className="flex gap-4 mb-4">
                <button
                  onClick={() => setUseUpload(true)}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                    useUpload 
                      ? 'bg-indigo-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <Upload className="inline ml-2" size={18} />
                  העלאה מהמחשב
                </button>
                <button
                  onClick={() => setUseUpload(false)}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                    !useUpload 
                      ? 'bg-indigo-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <Link className="inline ml-2" size={18} />
                  קישור לתמונה
                </button>
              </div>

              {useUpload ? (
                <div>
                  {!imageFile ? (
                    <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <Upload className="text-gray-400 mb-2" size={40} />
                      <span className="text-sm text-gray-600">לחץ או גרור תמונה לכאן</span>
                      <span className="text-xs text-gray-400 mt-1">עד 2MB</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  ) : (
                    <div className="relative">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <button
                        onClick={removeImage}
                        className="absolute top-2 left-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                      >
                        <X size={20} />
                      </button>
                      <div className="mt-2 text-sm text-gray-600">
                        {imageFile.name} ({(imageFile.size / 1024).toFixed(0)} KB)
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              )}
            </div>

            <button
              onClick={generateHtml}
              disabled={!url || !title || !hasValidImage}
              className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              צור דף HTML
            </button>
          </div>
        </div>

        {generatedHtml && (
          <div className="bg-white rounded-lg shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">הקוד שלך מוכן! 🎉</h2>
            
            <div className="flex gap-3 mb-6">
              <button
                onClick={downloadHtml}
                className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <Download size={20} />
                הורד קובץ HTML
              </button>
              
              <button
                onClick={copyToClipboard}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                העתק קוד
              </button>
            </div>

            <div className="bg-yellow-50 border-r-4 border-yellow-400 p-4 rounded mb-6">
              <h3 className="font-bold text-yellow-800 mb-2">השלבים הבאים:</h3>
              <ol className="text-sm text-yellow-700 space-y-1 list-decimal list-inside">
                <li>לחץ על "הורד קובץ HTML" למעלה</li>
                <li>העלה את הקובץ ל-GitHub Pages (ראה הוראות למטה)</li>
                <li>קבל את הקישור לקובץ</li>
                <li>אם תרצה - קצר אותו ב-Bitly או TinyURL</li>
                <li>שלח בווטסאפ - יראו את התמונה והטקסט שלך!</li>
              </ol>
            </div>

            {hasValidImage && (
              <div className="bg-indigo-50 p-4 rounded-lg">
                <h3 className="font-bold text-indigo-800 mb-3 flex items-center gap-2">
                  <Eye size={20} />
                  תצוגה מקדימה (בערך כך זה יראה בווטסאפ):
                </h3>
                <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-sm">
                  <img 
                    src={useUpload ? imagePreview : imageUrl} 
                    alt="Preview" 
                    className="w-full h-48 object-cover" 
                  />
                  <div className="p-3">
                    <h4 className="font-bold text-gray-800">{title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{description}</p>
                    <p className="text-xs text-gray-400 mt-2">{url && new URL(url).hostname}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}