import { Image as ImageIcon, Video } from "lucide-react";
import UploadBox from "../components/upload-box";

export default function Documents({ photoFiles, setPhotoFiles, videoFiles, setVideoFiles }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <UploadBox
        title="آپلود تصاویر دستگاه"
        subtitle="از زوایای مختلف، بدنه، سریال و محل خرابی عکس بارگذاری کنید."
        accept="image/*"
        icon={ImageIcon}
        files={photoFiles}
        setFiles={setPhotoFiles}
        multiple
      />

      <UploadBox
        title="آپلود ویدیو تست اولیه"
        subtitle="در صورت نیاز، ویدیوی عملکرد یا ایراد اولیه دستگاه را اضافه کنید."
        accept="video/*"
        icon={Video}
        files={videoFiles}
        setFiles={setVideoFiles}
        multiple
      />
    </div>
  );
}
