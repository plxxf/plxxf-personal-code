import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Loader2, CheckCircle2, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface FileUploaderProps {
  onUploadSuccess?: (url: string) => void;
  acceptedTypes?: string;
  maxSizeMB?: number;
}

export default function FileUploader({ 
  onUploadSuccess, 
  acceptedTypes = "image/*,application/pdf,.doc,.docx",
  maxSizeMB = 10 
}: FileUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string>("");
  
  const uploadMutation = trpc.storage.uploadFile.useMutation({
    onSuccess: (data) => {
      setUploadedUrl(data.url);
      toast.success("文件上传成功！", {
        description: `文件已保存至: ${data.fileName}`,
      });
      onUploadSuccess?.(data.url);
    },
    onError: (error) => {
      toast.error("上传失败", {
        description: error.message,
      });
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size
    if (file.size > maxSizeMB * 1024 * 1024) {
      toast.error("文件过大", {
        description: `文件大小不能超过 ${maxSizeMB}MB`,
      });
      return;
    }

    setSelectedFile(file);
    setUploadedUrl("");
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error("请先选择文件");
      return;
    }

    // Convert file to base64
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      const base64Data = base64.split(',')[1]; // Remove data:image/png;base64, prefix

      uploadMutation.mutate({
        fileName: selectedFile.name,
        fileData: base64Data,
        mimeType: selectedFile.type,
      });
    };
    reader.readAsDataURL(selectedFile);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          文件上传
        </CardTitle>
        <CardDescription>
          支持上传图片、PDF 和文档，最大 {maxSizeMB}MB
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="file-upload">选择文件</Label>
          <Input
            id="file-upload"
            type="file"
            accept={acceptedTypes}
            onChange={handleFileChange}
            disabled={uploadMutation.isPending}
          />
        </div>

        {selectedFile && (
          <div className="text-sm text-muted-foreground">
            已选择: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
          </div>
        )}

        <Button
          onClick={handleUpload}
          disabled={!selectedFile || uploadMutation.isPending}
          className="w-full"
        >
          {uploadMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              上传中...
            </>
          ) : (
            <>
              <Upload className="mr-2 h-4 w-4" />
              上传文件
            </>
          )}
        </Button>

        {uploadMutation.isSuccess && uploadedUrl && (
          <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
              <div className="flex-1 space-y-2">
                <p className="text-sm font-medium text-green-600 dark:text-green-400">
                  上传成功
                </p>
                <div className="text-xs text-muted-foreground break-all">
                  <a 
                    href={uploadedUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {uploadedUrl}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {uploadMutation.isError && (
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4">
            <div className="flex items-start gap-3">
              <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-600 dark:text-red-400">
                  上传失败
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {uploadMutation.error.message}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
