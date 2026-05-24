import { motion, useInView } from 'framer-motion';
import { useRef, useState, useCallback } from 'react';

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  progress: number;
}

export default function FileDrop() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const simulateUpload = useCallback((fileName: string, fileSize: number, fileType: string) => {
    const newFile: UploadedFile = {
      name: fileName,
      size: fileSize,
      type: fileType,
      progress: 0,
    };
    setFiles(prev => [...prev, newFile]);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
      }
      setFiles(prev =>
        prev.map(f => f.name === fileName ? { ...f, progress } : f)
      );
    }, 500);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    droppedFiles.forEach(file => {
      simulateUpload(file.name, file.size, file.type);
    });
  }, [simulateUpload]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    selectedFiles.forEach(file => {
      simulateUpload(file.name, file.size, file.type);
    });
  }, [simulateUpload]);

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFiles([]);
      setCustomerName('');
      setCustomerEmail('');
      setProjectDetails('');
    }, 3000);
  };

  return (
    <section id="upload" className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#FF6584]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#6C63FF]/5 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-[#FFD700] mb-4">
            File Upload
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold font-space mb-4">
            Drop Your <span className="gradient-text">Files</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Upload your design files, reference images, or project requirements. We accept all major file formats.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 space-y-6">
            {/* Customer Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Your Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#6C63FF] focus:ring-1 focus:ring-[#6C63FF] transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Your Email</label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#6C63FF] focus:ring-1 focus:ring-[#6C63FF] transition-all duration-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Project Details</label>
              <textarea
                value={projectDetails}
                onChange={(e) => setProjectDetails(e.target.value)}
                placeholder="Describe your project requirements..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#6C63FF] focus:ring-1 focus:ring-[#6C63FF] transition-all duration-300 resize-none"
              />
            </div>

            {/* Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300 ${
                isDragging
                  ? 'border-[#6C63FF] bg-[#6C63FF]/10'
                  : 'border-gray-600 hover:border-gray-400 bg-white/[0.02]'
              }`}
            >
              <input
                type="file"
                multiple
                onChange={handleFileInput}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept=".psd,.ai,.pdf,.png,.jpg,.jpeg,.svg,.eps,.cdr,.tiff,.bmp,.gif,.zip,.rar"
              />
              
              <motion.div
                animate={isDragging ? { scale: 1.05 } : { scale: 1 }}
                className="space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6C63FF]/20 to-[#00D2FF]/20 flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-[#6C63FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold text-lg">
                    {isDragging ? 'Drop your files here!' : 'Drag & Drop files here'}
                  </p>
                  <p className="text-gray-400 text-sm mt-1">or click to browse</p>
                </div>
                <p className="text-gray-500 text-xs">
                  Supports: PSD, AI, PDF, PNG, JPG, SVG, EPS, CDR, TIFF, ZIP, RAR (Max 50MB)
                </p>
              </motion.div>
            </div>

            {/* File List */}
            {files.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-3"
              >
                <h4 className="text-white font-semibold text-sm">Uploaded Files</h4>
                {files.map((file, i) => (
                  <motion.div
                    key={file.name + i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * i }}
                    className="flex items-center gap-4 p-3 rounded-xl bg-white/5"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#6C63FF]/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-[#6C63FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm truncate">{file.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${file.progress}%` }}
                            className="h-full bg-gradient-to-r from-[#6C63FF] to-[#00D2FF] rounded-full"
                          />
                        </div>
                        <span className="text-xs text-gray-400">{Math.round(file.progress)}%</span>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">{formatSize(file.size)}</span>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-[#6C63FF] to-[#00D2FF] rounded-xl text-white font-semibold text-lg shadow-xl hover:shadow-[#6C63FF]/25 transition-shadow duration-300"
            >
              {isSubmitted ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Submitted Successfully!
                </span>
              ) : (
                'Submit Project Request'
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
