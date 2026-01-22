import Layout from "@/components/Layout";
import FileUploader from "@/components/FileUploader";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

export default function StorageDemo() {
  const { language } = useLanguage();
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleUploadSuccess = (url: string) => {
    setUploadedImages(prev => [...prev, url]);
  };

  return (
    <Layout>
      <div className="container max-w-4xl py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {language === 'zh' ? '文件存储演示' : 'File Storage Demo'}
          </h1>
          <p className="text-muted-foreground">
            {language === 'zh' 
              ? '演示如何使用 S3 文件存储功能上传和管理文件' 
              : 'Demonstrate how to use S3 file storage to upload and manage files'}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <FileUploader 
              onUploadSuccess={handleUploadSuccess}
              acceptedTypes="image/*"
              maxSizeMB={5}
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">
              {language === 'zh' ? '已上传的图片' : 'Uploaded Images'}
            </h2>
            {uploadedImages.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {language === 'zh' ? '暂无上传的图片' : 'No images uploaded yet'}
              </p>
            ) : (
              <div className="grid gap-4">
                {uploadedImages.map((url, index) => (
                  <div key={index} className="rounded-lg border overflow-hidden">
                    <img 
                      src={url} 
                      alt={`Uploaded ${index + 1}`}
                      className="w-full h-auto"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 rounded-lg border bg-muted/50 p-6">
          <h3 className="text-lg font-semibold mb-3">
            {language === 'zh' ? '使用说明' : 'Usage Guide'}
          </h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              {language === 'zh' 
                ? '1. 点击"选择文件"按钮，从本地选择要上传的文件' 
                : '1. Click "Choose File" to select a file from your device'}
            </p>
            <p>
              {language === 'zh' 
                ? '2. 确认文件大小不超过限制后，点击"上传文件"按钮' 
                : '2. Ensure the file size is within the limit, then click "Upload File"'}
            </p>
            <p>
              {language === 'zh' 
                ? '3. 上传成功后，文件将被存储在 S3 中，并返回公开访问的 URL' 
                : '3. After successful upload, the file will be stored in S3 and a public URL will be returned'}
            </p>
            <p>
              {language === 'zh' 
                ? '4. 您可以将返回的 URL 用于任何需要引用该文件的地方' 
                : '4. You can use the returned URL anywhere you need to reference the file'}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
