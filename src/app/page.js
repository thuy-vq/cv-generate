"use client";
import React, { useState, useRef, useEffect } from "react";
import {
  Upload,
  Download,
  Printer,
  Plus,
  Trash2,
  User,
  Briefcase,
  GraduationCap,
  Code,
  Phone,
  Mail,
  MapPin,
  Globe,
  Camera,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Palette,
  Folder,
  Loader2,
  Edit3,
  FileText,
} from "lucide-react";

// --- DATA MẶC ĐỊNH ---
const defaultCVData = {
  personal: {
    fullName: "Nguyễn Văn A",
    title: "Senior Software Engineer",
    email: "nguyenvana@email.com",
    phone: "0901 234 567",
    address: "Quận 1, TP. Hồ Chí Minh",
    website: "github.com/nguyenvana",
    summary:
      "Lập trình viên với hơn 5 năm kinh nghiệm trong việc phát triển ứng dụng web. Đam mê xây dựng các sản phẩm mang lại giá trị cao cho người dùng, tối ưu hóa hiệu suất và kiến trúc hệ thống.",
    avatar: "", // Base64 string
  },
  experience: [
    {
      id: "1",
      company: "Công ty Công nghệ ABC",
      role: "Senior Frontend Developer",
      startDate: "2021-01",
      endDate: "",
      isCurrent: true,
      description:
        "- Dẫn dắt đội ngũ 5 lập trình viên frontend.\n- Chuyển đổi hệ thống legacy sang ReactJS, cải thiện 40% hiệu suất.\n- Tích hợp CI/CD giảm thiểu thời gian deploy.",
    },
    {
      id: "2",
      company: "Startup XYZ",
      role: "Web Developer",
      startDate: "2018-06",
      endDate: "2020-12",
      isCurrent: false,
      description:
        "- Phát triển tính năng cho ứng dụng quản lý nhân sự.\n- Làm việc chặt chẽ với UI/UX Designer để đảm bảo chất lượng giao diện.\n- Tối ưu hóa database query giúp tăng tốc độ tải trang.",
    },
  ],
  education: [
    {
      id: "1",
      school: "Đại học Khoa học Tự nhiên",
      degree: "Cử nhân Công nghệ Thông tin",
      startDate: "2014-09",
      endDate: "2018-06",
      isCurrent: false,
      description:
        "Tốt nghiệp loại Giỏi.\nĐồ án: Ứng dụng AI trong nhận dạng hình ảnh.",
    },
  ],
  projects: [
    {
      id: "1",
      name: "Hệ thống Quản lý Bán hàng",
      role: "Fullstack Developer",
      startDate: "2020-01",
      endDate: "2020-06",
      isCurrent: false,
      description:
        "- Xây dựng từ đầu với React và Node.js.\n- Tích hợp thanh toán VNPay phục vụ 10,000+ giao dịch/tháng.",
    },
  ],
  skills:
    "JavaScript (ES6+), ReactJS, NodeJS, TypeScript, Tailwind CSS, MongoDB, Git, Docker",
  settings: {
    themeColor: "#1e293b", // Màu mặc định slate-800
    layout: {
      left: ["contact", "skills"],
      right: ["experience", "education", "projects"],
    },
    visibility: {
      contact: true,
      skills: true,
      experience: true,
      education: true,
      projects: true,
    },
  },
};

const sectionNames = {
  contact: "Liên Hệ",
  skills: "Kỹ Năng",
  experience: "Kinh Nghiệm",
  education: "Học Vấn",
  projects: "Dự Án",
};

export default function App() {
  const [cvData, setCvData] = useState(defaultCVData);
  const fileInputRef = useRef(null);
  const avatarInputRef = useRef(null);

  // States cho UI controls
  const [isExporting, setIsExporting] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(true);
  const [isPreviewOpen, setIsPreviewOpen] = useState(true);

  // --- CÁC HÀM XỬ LÝ UI PANEL ---
  const toggleEditor = () => {
    if (isEditorOpen && !isPreviewOpen) setIsPreviewOpen(true);
    setIsEditorOpen(!isEditorOpen);
  };

  const togglePreview = () => {
    if (!isEditorOpen && isPreviewOpen) setIsEditorOpen(true);
    setIsPreviewOpen(!isPreviewOpen);
  };

  // --- CÁC HÀM XỬ LÝ DỮ LIỆU ---
  const updatePersonal = (field, value) => {
    setCvData((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  const updateSettings = (field, value) => {
    setCvData((prev) => ({
      ...prev,
      settings: { ...prev.settings, [field]: value },
    }));
  };

  const updateArrayItem = (collection, id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      [collection]: prev[collection].map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const addArrayItem = (collection) => {
    let newItem = { id: Date.now().toString() };
    if (collection === "experience") {
      newItem = {
        ...newItem,
        company: "",
        role: "",
        startDate: "",
        endDate: "",
        isCurrent: false,
        description: "",
      };
    } else if (collection === "education") {
      newItem = {
        ...newItem,
        school: "",
        degree: "",
        startDate: "",
        endDate: "",
        isCurrent: false,
        description: "",
      };
    } else if (collection === "projects") {
      newItem = {
        ...newItem,
        name: "",
        role: "",
        startDate: "",
        endDate: "",
        isCurrent: false,
        description: "",
      };
    }

    setCvData((prev) => ({
      ...prev,
      [collection]: [newItem, ...prev[collection]],
    }));
  };

  const removeArrayItem = (collection, id) => {
    setCvData((prev) => ({
      ...prev,
      [collection]: prev[collection].filter((item) => item.id !== id),
    }));
  };

  // --- HÀM TÙY CHỈNH BỐ CỤC ---
  const toggleVisibility = (id) => {
    setCvData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        visibility: {
          ...prev.settings.visibility,
          [id]: !prev.settings.visibility[id],
        },
      },
    }));
  };

  const moveBlock = (column, index, direction) => {
    setCvData((prev) => {
      const newCol = [...prev.settings.layout[column]];
      if (direction === "up" && index > 0) {
        [newCol[index - 1], newCol[index]] = [newCol[index], newCol[index - 1]];
      } else if (direction === "down" && index < newCol.length - 1) {
        [newCol[index + 1], newCol[index]] = [newCol[index], newCol[index + 1]];
      }
      return {
        ...prev,
        settings: {
          ...prev.settings,
          layout: { ...prev.settings.layout, [column]: newCol },
        },
      };
    });
  };

  const renderSectionControl = (id, column, index, arrLength) => {
    const isVisible = cvData.settings.visibility[id];
    return (
      <div
        key={id}
        className="flex items-center justify-between p-2 mb-2 bg-gray-50 border border-gray-100 rounded"
      >
        <div className="flex items-center space-x-3">
          <button
            onClick={() => toggleVisibility(id)}
            className={
              isVisible ? "text-blue-600" : "text-gray-400 hover:text-blue-400"
            }
          >
            {isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
          <span
            className={`text-sm font-semibold ${isVisible ? "text-gray-700" : "text-gray-400 line-through"}`}
          >
            {sectionNames[id]}
          </span>
        </div>
        <div className="flex space-x-1">
          <button
            onClick={() => moveBlock(column, index, "up")}
            disabled={index === 0}
            className="p-1 text-gray-400 hover:text-gray-800 disabled:opacity-20"
          >
            <ArrowUp size={14} />
          </button>
          <button
            onClick={() => moveBlock(column, index, "down")}
            disabled={index === arrLength - 1}
            className="p-1 text-gray-400 hover:text-gray-800 disabled:opacity-20"
          >
            <ArrowDown size={14} />
          </button>
        </div>
      </div>
    );
  };

  // --- HIỂN THỊ DỮ LIỆU ĐẸP ---
  const formatDisplayDate = (dateStr, isCurrent) => {
    if (isCurrent) return "Hiện tại";
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length === 2) return `${parts[1]}/${parts[0]}`; // Chuyển YYYY-MM thành MM/YYYY
    return dateStr;
  };

  // --- NHẬP/XUẤT FILE ---
  const handleExportJSON = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(cvData, null, 2));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute(
      "download",
      `CV_${cvData.personal.fullName.replace(/\s+/g, "_")}.json`,
    );
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImportJSON = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.personal) setCvData(parsed);
        else alert("File JSON không đúng định dạng CV!");
      } catch (err) {
        alert("Lỗi khi đọc file JSON!");
      }
    };
    reader.readAsText(file);
    e.target.value = null;
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      updatePersonal("avatar", event.target.result);
    };
    reader.readAsDataURL(file);
  };

const handleExportPDF = async () => {
    setIsExporting(true);
    const element = document.getElementById('cv-preview-paper');

    try {
      // Dùng import() động bên trong hàm. Cách này đảm bảo code chỉ chạy ở Client.
      const html2pdfModule = await import('html2pdf.js');
      const html2pdf = html2pdfModule.default ? html2pdfModule.default : html2pdfModule;

      const opt = {
        margin:       0,
        filename:     `CV_${cvData.personal.fullName.replace(/\s+/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 1 },
        html2canvas:  { scale: 2, useCORS: true, logging: false },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error("Lỗi khi load thư viện xuất PDF:", err);
      alert("Đang sử dụng hệ thống in dự phòng.");
      window.print(); 
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans text-gray-800">
      {/* STYLE CHO IN ẤN DỰ PHÒNG VÀ SCROLLBAR */}
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body { margin: 0; background-color: white !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          main { overflow: visible !important; display: block !important; }
          .preview-area { padding: 0 !important; background-color: white !important; overflow: visible !important; display: block !important; }
          #cv-preview-paper { 
            width: 210mm !important; 
            height: 297mm !important;
            min-height: 297mm !important; 
            margin: 0 !important; 
            box-shadow: none !important; 
            page-break-after: always;
          }
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
      `}</style>

      {/* HEADER BAR */}
      <header className="bg-white shadow-sm border-b px-4 md:px-6 py-4 flex justify-between items-center sticky top-0 z-20 no-print">
        <div className="flex items-center space-x-4 md:space-x-6">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <User size={20} />
            </div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight hidden lg:block">
              ProCV
            </h1>
          </div>

          {/* CỤM NÚT COLLAPSE/EXPAND (2 BÊN) */}
          <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-md border border-gray-200">
            <button
              onClick={toggleEditor}
              className={`px-3 py-1.5 text-xs md:text-sm font-medium rounded-md flex items-center transition-colors ${isEditorOpen ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700 hover:bg-gray-200"}`}
            >
              <Edit3 size={14} className="md:mr-1.5" />{" "}
              <span className="hidden md:inline">Soạn thảo</span>
            </button>
            <button
              onClick={togglePreview}
              className={`px-3 py-1.5 text-xs md:text-sm font-medium rounded-md flex items-center transition-colors ${isPreviewOpen ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700 hover:bg-gray-200"}`}
            >
              <FileText size={14} className="md:mr-1.5" />{" "}
              <span className="hidden md:inline">Xem trước</span>
            </button>
          </div>
        </div>

        <div className="flex space-x-2 md:space-x-3">
          <input
            type="file"
            accept=".json"
            ref={fileInputRef}
            onChange={handleImportJSON}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current.click()}
            className="flex items-center space-x-1 md:space-x-2 px-3 md:px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition font-medium text-xs md:text-sm"
          >
            <Upload size={16} />{" "}
            <span className="hidden md:inline">Nhập JSON</span>
          </button>

          <button
            onClick={handleExportJSON}
            className="flex items-center space-x-1 md:space-x-2 px-3 md:px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition font-medium text-xs md:text-sm"
          >
            <Download size={16} />{" "}
            <span className="hidden md:inline">Xuất JSON</span>
          </button>

          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="flex items-center space-x-1 md:space-x-2 px-4 md:px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-md transition font-medium text-xs md:text-sm shadow-sm"
          >
            {isExporting ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Printer size={16} />
            )}
            <span>{isExporting ? "Đang tạo..." : "Lưu PDF"}</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex overflow-hidden">
        {/* EDITOR SIDEBAR (PANEL TRÁI) */}
        {isEditorOpen && (
          <div
            className={`bg-white overflow-y-auto border-r border-gray-200 shadow-xl z-10 flex flex-col relative no-print transition-all duration-300 ${!isPreviewOpen ? "w-full" : "w-full md:w-[450px] lg:w-[500px] shrink-0"}`}
          >
            <div
              className={`p-6 space-y-8 pb-20 ${!isPreviewOpen ? "max-w-3xl mx-auto w-full" : ""}`}
            >
              {/* TÙY CHỈNH GIAO DIỆN & BỐ CỤC */}
              <section className="bg-gray-50 -mx-6 -mt-6 p-6 border-b">
                <h2 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4 flex items-center">
                  <Palette size={18} className="mr-2 text-blue-600" /> Tùy Chỉnh
                  Giao Diện
                </h2>
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-2">
                      Màu chủ đạo
                    </label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={cvData.settings.themeColor}
                        onChange={(e) =>
                          updateSettings("themeColor", e.target.value)
                        }
                        className="w-10 h-10 p-0 border-0 rounded cursor-pointer shadow-sm"
                      />
                      <span className="text-sm font-medium bg-white px-3 py-1.5 border rounded">
                        {cvData.settings.themeColor.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-2 mt-4">
                      Bố cục & Hiển thị khối
                    </label>
                    <div className="space-y-4">
                      <div className="bg-white p-3 rounded border">
                        <div className="mb-2 text-xs font-bold text-gray-400">
                          CỘT TRÁI (THÔNG TIN)
                        </div>
                        {cvData.settings.layout.left.map((id, index) =>
                          renderSectionControl(
                            id,
                            "left",
                            index,
                            cvData.settings.layout.left.length,
                          ),
                        )}
                      </div>
                      <div className="bg-white p-3 rounded border">
                        <div className="mb-2 text-xs font-bold text-gray-400">
                          CỘT PHẢI (CHI TIẾT)
                        </div>
                        {cvData.settings.layout.right.map((id, index) =>
                          renderSectionControl(
                            id,
                            "right",
                            index,
                            cvData.settings.layout.right.length,
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* THÔNG TIN CÁ NHÂN */}
              <section>
                <h2 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4 flex items-center">
                  <User size={18} className="mr-2 text-blue-600" /> Thông Tin Cá
                  Nhân
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div
                      className="relative group cursor-pointer"
                      onClick={() => avatarInputRef.current.click()}
                    >
                      <div className="w-20 h-20 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden hover:border-blue-500 transition">
                        {cvData.personal.avatar ? (
                          <img
                            src={cvData.personal.avatar}
                            alt="Avatar"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Camera size={24} className="text-gray-400" />
                        )}
                      </div>
                      <div className="absolute inset-0 bg-black bg-opacity-40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera size={20} className="text-white" />
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        ref={avatarInputRef}
                        onChange={handleAvatarUpload}
                        className="hidden"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">Ảnh đại diện</p>
                      <button
                        onClick={() => updatePersonal("avatar", "")}
                        className="text-xs text-red-500 hover:underline"
                      >
                        Xóa ảnh
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
                      Họ và Tên
                    </label>
                    <input
                      type="text"
                      value={cvData.personal.fullName}
                      onChange={(e) =>
                        updatePersonal("fullName", e.target.value)
                      }
                      className="w-full px-3 py-2 border rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
                      Vị trí ứng tuyển
                    </label>
                    <input
                      type="text"
                      value={cvData.personal.title}
                      onChange={(e) => updatePersonal("title", e.target.value)}
                      className="w-full px-3 py-2 border rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        value={cvData.personal.email}
                        onChange={(e) =>
                          updatePersonal("email", e.target.value)
                        }
                        className="w-full px-3 py-2 border rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
                        Số điện thoại
                      </label>
                      <input
                        type="text"
                        value={cvData.personal.phone}
                        onChange={(e) =>
                          updatePersonal("phone", e.target.value)
                        }
                        className="w-full px-3 py-2 border rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
                      Địa chỉ
                    </label>
                    <input
                      type="text"
                      value={cvData.personal.address}
                      onChange={(e) =>
                        updatePersonal("address", e.target.value)
                      }
                      className="w-full px-3 py-2 border rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
                      Website / Link
                    </label>
                    <input
                      type="text"
                      value={cvData.personal.website}
                      onChange={(e) =>
                        updatePersonal("website", e.target.value)
                      }
                      className="w-full px-3 py-2 border rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
                      Giới thiệu bản thân
                    </label>
                    <textarea
                      rows="4"
                      value={cvData.personal.summary}
                      onChange={(e) =>
                        updatePersonal("summary", e.target.value)
                      }
                      className="w-full px-3 py-2 border rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none resize-y"
                    ></textarea>
                  </div>
                </div>
              </section>

              {/* KỸ NĂNG */}
              {cvData.settings.visibility.skills && (
                <section>
                  <h2 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4 flex items-center">
                    <Code size={18} className="mr-2 text-blue-600" /> Kỹ Năng
                  </h2>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
                      Danh sách kỹ năng (phẩy)
                    </label>
                    <textarea
                      rows="3"
                      value={cvData.skills}
                      onChange={(e) =>
                        setCvData({ ...cvData, skills: e.target.value })
                      }
                      className="w-full px-3 py-2 border rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none resize-y"
                    ></textarea>
                  </div>
                </section>
              )}

              {/* KINH NGHIỆM LÀM VIỆC */}
              {cvData.settings.visibility.experience && (
                <section>
                  <div className="flex justify-between items-center border-b pb-2 mb-4">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <Briefcase size={18} className="mr-2 text-blue-600" />{" "}
                      Kinh Nghiệm
                    </h2>
                    <button
                      onClick={() => addArrayItem("experience")}
                      className="text-blue-600 hover:text-blue-800 text-sm flex items-center bg-blue-50 px-2 py-1 rounded"
                    >
                      <Plus size={14} className="mr-1" /> Thêm
                    </button>
                  </div>

                  <div className="space-y-6">
                    {cvData.experience.map((exp) => (
                      <div
                        key={exp.id}
                        className="p-4 bg-gray-50 border border-gray-200 rounded-lg relative group"
                      >
                        <button
                          onClick={() => removeArrayItem("experience", exp.id)}
                          className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1 bg-white rounded shadow-sm opacity-0 group-hover:opacity-100 transition"
                        >
                          <Trash2 size={14} />
                        </button>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                              Công ty
                            </label>
                            <input
                              type="text"
                              value={exp.company}
                              onChange={(e) =>
                                updateArrayItem(
                                  "experience",
                                  exp.id,
                                  "company",
                                  e.target.value,
                                )
                              }
                              className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                              Vị trí
                            </label>
                            <input
                              type="text"
                              value={exp.role}
                              onChange={(e) =>
                                updateArrayItem(
                                  "experience",
                                  exp.id,
                                  "role",
                                  e.target.value,
                                )
                              }
                              className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                                Từ (Tháng/Năm)
                              </label>
                              <input
                                type="month"
                                value={exp.startDate}
                                onChange={(e) =>
                                  updateArrayItem(
                                    "experience",
                                    exp.id,
                                    "startDate",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                                Đến
                              </label>
                              <div className="flex items-center space-x-2">
                                <input
                                  type="month"
                                  disabled={exp.isCurrent}
                                  value={exp.endDate}
                                  onChange={(e) =>
                                    updateArrayItem(
                                      "experience",
                                      exp.id,
                                      "endDate",
                                      e.target.value,
                                    )
                                  }
                                  className="w-full px-3 py-1.5 text-sm border rounded disabled:bg-gray-100 disabled:text-gray-400 bg-white"
                                />
                                <label className="flex items-center text-xs cursor-pointer whitespace-nowrap">
                                  <input
                                    type="checkbox"
                                    checked={exp.isCurrent}
                                    onChange={(e) =>
                                      updateArrayItem(
                                        "experience",
                                        exp.id,
                                        "isCurrent",
                                        e.target.checked,
                                      )
                                    }
                                    className="mr-1"
                                  />
                                  Hiện tại
                                </label>
                              </div>
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                              Mô tả công việc
                            </label>
                            <textarea
                              rows="3"
                              value={exp.description}
                              onChange={(e) =>
                                updateArrayItem(
                                  "experience",
                                  exp.id,
                                  "description",
                                  e.target.value,
                                )
                              }
                              className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white resize-y"
                            ></textarea>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* HỌC VẤN */}
              {cvData.settings.visibility.education && (
                <section>
                  <div className="flex justify-between items-center border-b pb-2 mb-4">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <GraduationCap size={18} className="mr-2 text-blue-600" />{" "}
                      Học Vấn
                    </h2>
                    <button
                      onClick={() => addArrayItem("education")}
                      className="text-blue-600 hover:text-blue-800 text-sm flex items-center bg-blue-50 px-2 py-1 rounded"
                    >
                      <Plus size={14} className="mr-1" /> Thêm
                    </button>
                  </div>

                  <div className="space-y-6">
                    {cvData.education.map((edu) => (
                      <div
                        key={edu.id}
                        className="p-4 bg-gray-50 border border-gray-200 rounded-lg relative group"
                      >
                        <button
                          onClick={() => removeArrayItem("education", edu.id)}
                          className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1 bg-white rounded shadow-sm opacity-0 group-hover:opacity-100 transition"
                        >
                          <Trash2 size={14} />
                        </button>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                              Trường
                            </label>
                            <input
                              type="text"
                              value={edu.school}
                              onChange={(e) =>
                                updateArrayItem(
                                  "education",
                                  edu.id,
                                  "school",
                                  e.target.value,
                                )
                              }
                              className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                              Bằng cấp / Ngành
                            </label>
                            <input
                              type="text"
                              value={edu.degree}
                              onChange={(e) =>
                                updateArrayItem(
                                  "education",
                                  edu.id,
                                  "degree",
                                  e.target.value,
                                )
                              }
                              className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                                Từ
                              </label>
                              <input
                                type="month"
                                value={edu.startDate}
                                onChange={(e) =>
                                  updateArrayItem(
                                    "education",
                                    edu.id,
                                    "startDate",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                                Đến
                              </label>
                              <div className="flex items-center space-x-2">
                                <input
                                  type="month"
                                  disabled={edu.isCurrent}
                                  value={edu.endDate}
                                  onChange={(e) =>
                                    updateArrayItem(
                                      "education",
                                      edu.id,
                                      "endDate",
                                      e.target.value,
                                    )
                                  }
                                  className="w-full px-3 py-1.5 text-sm border rounded disabled:bg-gray-100 disabled:text-gray-400 bg-white"
                                />
                                <label className="flex items-center text-xs cursor-pointer whitespace-nowrap">
                                  <input
                                    type="checkbox"
                                    checked={edu.isCurrent}
                                    onChange={(e) =>
                                      updateArrayItem(
                                        "education",
                                        edu.id,
                                        "isCurrent",
                                        e.target.checked,
                                      )
                                    }
                                    className="mr-1"
                                  />
                                  Hiện tại
                                </label>
                              </div>
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                              Mô tả thêm
                            </label>
                            <textarea
                              rows="2"
                              value={edu.description}
                              onChange={(e) =>
                                updateArrayItem(
                                  "education",
                                  edu.id,
                                  "description",
                                  e.target.value,
                                )
                              }
                              className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white resize-y"
                            ></textarea>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* DỰ ÁN */}
              {cvData.settings.visibility.projects && (
                <section>
                  <div className="flex justify-between items-center border-b pb-2 mb-4">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <Folder size={18} className="mr-2 text-blue-600" /> Dự Án
                    </h2>
                    <button
                      onClick={() => addArrayItem("projects")}
                      className="text-blue-600 hover:text-blue-800 text-sm flex items-center bg-blue-50 px-2 py-1 rounded"
                    >
                      <Plus size={14} className="mr-1" /> Thêm
                    </button>
                  </div>

                  <div className="space-y-6">
                    {cvData.projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="p-4 bg-gray-50 border border-gray-200 rounded-lg relative group"
                      >
                        <button
                          onClick={() => removeArrayItem("projects", proj.id)}
                          className="absolute top-3 right-3 text-red-400 hover:text-red-600 p-1 bg-white rounded shadow-sm opacity-0 group-hover:opacity-100 transition"
                        >
                          <Trash2 size={14} />
                        </button>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                              Tên Dự Án
                            </label>
                            <input
                              type="text"
                              value={proj.name}
                              onChange={(e) =>
                                updateArrayItem(
                                  "projects",
                                  proj.id,
                                  "name",
                                  e.target.value,
                                )
                              }
                              className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                              Vị Trí / Vai Trò
                            </label>
                            <input
                              type="text"
                              value={proj.role}
                              onChange={(e) =>
                                updateArrayItem(
                                  "projects",
                                  proj.id,
                                  "role",
                                  e.target.value,
                                )
                              }
                              className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                                Từ
                              </label>
                              <input
                                type="month"
                                value={proj.startDate}
                                onChange={(e) =>
                                  updateArrayItem(
                                    "projects",
                                    proj.id,
                                    "startDate",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                                Đến
                              </label>
                              <div className="flex items-center space-x-2">
                                <input
                                  type="month"
                                  disabled={proj.isCurrent}
                                  value={proj.endDate}
                                  onChange={(e) =>
                                    updateArrayItem(
                                      "projects",
                                      proj.id,
                                      "endDate",
                                      e.target.value,
                                    )
                                  }
                                  className="w-full px-3 py-1.5 text-sm border rounded disabled:bg-gray-100 disabled:text-gray-400 bg-white"
                                />
                                <label className="flex items-center text-xs cursor-pointer whitespace-nowrap">
                                  <input
                                    type="checkbox"
                                    checked={proj.isCurrent}
                                    onChange={(e) =>
                                      updateArrayItem(
                                        "projects",
                                        proj.id,
                                        "isCurrent",
                                        e.target.checked,
                                      )
                                    }
                                    className="mr-1"
                                  />
                                  Hiện tại
                                </label>
                              </div>
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                              Mô tả dự án
                            </label>
                            <textarea
                              rows="3"
                              value={proj.description}
                              onChange={(e) =>
                                updateArrayItem(
                                  "projects",
                                  proj.id,
                                  "description",
                                  e.target.value,
                                )
                              }
                              className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white resize-y"
                            ></textarea>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        )}

        {/* PREVIEW AREA (PANEL PHẢI) */}
        {isPreviewOpen && (
          <div className="flex-1 bg-gray-300 overflow-y-auto p-4 md:p-8 flex justify-center preview-area relative">
            {/* THE A4 CV PAPER */}
            <div
              id="cv-preview-paper"
              className="bg-white shadow-2xl w-[210mm] min-h-[297mm] flex font-sans mx-auto shrink-0 relative overflow-hidden"
            >
              {/* CỘT TRÁI (Màu nền tùy chọn) */}
              <div
                className="w-[35%] p-8 flex flex-col pt-12 text-white pb-10"
                style={{ backgroundColor: cvData.settings.themeColor }}
              >
                {/* Avatar */}
                <div className="flex justify-center mb-8">
                  {cvData.personal.avatar ? (
                    <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-white/30 shadow-lg bg-white">
                      <img
                        src={cvData.personal.avatar}
                        alt="Avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-36 h-36 rounded-full bg-black/20 border-4 border-white/20 flex items-center justify-center text-white/50">
                      <User size={64} />
                    </div>
                  )}
                </div>

                {/* Lặp các khối Cột Trái theo thiết lập layout */}
                <div className="space-y-10">
                  {cvData.settings.layout.left.map((blockId) => {
                    if (!cvData.settings.visibility[blockId]) return null;

                    if (blockId === "contact")
                      return (
                        <div key="contact" className="space-y-4">
                          <h3 className="text-sm font-bold tracking-widest uppercase border-b border-white/20 pb-2 mb-4 text-white/90">
                            Liên Hệ
                          </h3>
                          {cvData.personal.phone && (
                            <div className="flex items-start break-all text-sm leading-tight text-white/90">
                              <Phone
                                size={16}
                                className="mr-3 mt-1 text-white/60 shrink-0"
                              />
                              <span>{cvData.personal.phone}</span>
                            </div>
                          )}
                          {cvData.personal.email && (
                            <div className="flex items-start break-all text-sm leading-tight text-white/90">
                              <Mail
                                size={16}
                                className="mr-3 mt-1 text-white/60 shrink-0"
                              />
                              <span>{cvData.personal.email}</span>
                            </div>
                          )}
                          {cvData.personal.website && (
                            <div className="flex items-start break-all text-sm leading-tight text-white/90">
                              <Globe
                                size={16}
                                className="mr-3 mt-1 text-white/60 shrink-0"
                              />
                              <span>{cvData.personal.website}</span>
                            </div>
                          )}
                          {cvData.personal.address && (
                            <div className="flex items-start break-all text-sm leading-tight text-white/90">
                              <MapPin
                                size={16}
                                className="mr-3 mt-1 text-white/60 shrink-0"
                              />
                              <span>{cvData.personal.address}</span>
                            </div>
                          )}
                        </div>
                      );

                    if (blockId === "skills" && cvData.skills)
                      return (
                        <div key="skills">
                          <h3 className="text-sm font-bold tracking-widest uppercase border-b border-white/20 pb-2 mb-4 text-white/90">
                            Kỹ Năng
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {cvData.skills.split(",").map(
                              (skill, i) =>
                                skill.trim() && (
                                  <span
                                    key={i}
                                    className="text-xs px-2.5 py-1 rounded border border-white/30 bg-black/10 text-white/90"
                                  >
                                    {skill.trim()}
                                  </span>
                                ),
                            )}
                          </div>
                        </div>
                      );

                    return null;
                  })}
                </div>
              </div>

              {/* CỘT PHẢI (Nội dung chính) */}
              <div className="w-[65%] p-10 pt-14 bg-white text-gray-800 pb-10">
                {/* Header Profile */}
                <div className="mb-10">
                  <h1 className="text-4xl font-black uppercase tracking-tight mb-2 text-gray-900">
                    {cvData.personal.fullName || "Tên Của Bạn"}
                  </h1>
                  <h2
                    className="text-xl font-medium tracking-wide"
                    style={{ color: cvData.settings.themeColor }}
                  >
                    {cvData.personal.title || "Vị Trí Ứng Tuyển"}
                  </h2>

                  {cvData.personal.summary && (
                    <div className="mt-6 text-sm leading-relaxed text-gray-600 text-justify">
                      {cvData.personal.summary}
                    </div>
                  )}
                </div>

                {/* Lặp các khối Cột Phải theo thiết lập layout */}
                <div className="space-y-10">
                  {cvData.settings.layout.right.map((blockId) => {
                    if (!cvData.settings.visibility[blockId]) return null;

                    if (
                      blockId === "experience" &&
                      cvData.experience.length > 0
                    )
                      return (
                        <div key="experience">
                          <div className="flex items-center mb-6">
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center mr-3 text-white"
                              style={{
                                backgroundColor: cvData.settings.themeColor,
                              }}
                            >
                              <Briefcase size={16} />
                            </div>
                            <h3
                              className="text-xl font-bold uppercase tracking-wider"
                              style={{ color: cvData.settings.themeColor }}
                            >
                              Kinh Nghiệm Làm Việc
                            </h3>
                          </div>
                          <div
                            className="border-l-2 ml-4 pl-6 space-y-8"
                            style={{
                              borderColor: `${cvData.settings.themeColor}40`,
                            }}
                          >
                            {cvData.experience.map((exp, i) => (
                              <div key={i} className="relative">
                                <div
                                  className="absolute w-3 h-3 rounded-full -left-[31px] top-1.5 ring-4 ring-white"
                                  style={{
                                    backgroundColor: cvData.settings.themeColor,
                                  }}
                                ></div>
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                                  <h4 className="text-base font-bold text-gray-800">
                                    {exp.role}
                                  </h4>
                                  <span
                                    className="text-xs font-semibold px-2 py-1 rounded-full mt-1 sm:mt-0"
                                    style={{
                                      color: cvData.settings.themeColor,
                                      backgroundColor: `${cvData.settings.themeColor}15`,
                                    }}
                                  >
                                    {formatDisplayDate(exp.startDate)} -{" "}
                                    {formatDisplayDate(
                                      exp.endDate,
                                      exp.isCurrent,
                                    )}
                                  </span>
                                </div>
                                <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                                  {exp.company}
                                </div>
                                <div className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
                                  {exp.description}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );

                    if (blockId === "education" && cvData.education.length > 0)
                      return (
                        <div key="education">
                          <div className="flex items-center mb-6">
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center mr-3 text-white"
                              style={{
                                backgroundColor: cvData.settings.themeColor,
                              }}
                            >
                              <GraduationCap size={16} />
                            </div>
                            <h3
                              className="text-xl font-bold uppercase tracking-wider"
                              style={{ color: cvData.settings.themeColor }}
                            >
                              Học Vấn
                            </h3>
                          </div>
                          <div
                            className="border-l-2 ml-4 pl-6 space-y-6"
                            style={{
                              borderColor: `${cvData.settings.themeColor}40`,
                            }}
                          >
                            {cvData.education.map((edu, i) => (
                              <div key={i} className="relative">
                                <div
                                  className="absolute w-3 h-3 rounded-full -left-[31px] top-1.5 ring-4 ring-white"
                                  style={{
                                    backgroundColor: cvData.settings.themeColor,
                                  }}
                                ></div>
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                                  <h4 className="text-base font-bold text-gray-800">
                                    {edu.degree}
                                  </h4>
                                  <span
                                    className="text-xs font-semibold px-2 py-1 rounded-full mt-1 sm:mt-0"
                                    style={{
                                      color: cvData.settings.themeColor,
                                      backgroundColor: `${cvData.settings.themeColor}15`,
                                    }}
                                  >
                                    {formatDisplayDate(edu.startDate)} -{" "}
                                    {formatDisplayDate(
                                      edu.endDate,
                                      edu.isCurrent,
                                    )}
                                  </span>
                                </div>
                                <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                                  {edu.school}
                                </div>
                                <div className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
                                  {edu.description}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );

                    if (blockId === "projects" && cvData.projects.length > 0)
                      return (
                        <div key="projects">
                          <div className="flex items-center mb-6">
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center mr-3 text-white"
                              style={{
                                backgroundColor: cvData.settings.themeColor,
                              }}
                            >
                              <Folder size={16} />
                            </div>
                            <h3
                              className="text-xl font-bold uppercase tracking-wider"
                              style={{ color: cvData.settings.themeColor }}
                            >
                              Dự Án Nổi Bật
                            </h3>
                          </div>
                          <div
                            className="border-l-2 ml-4 pl-6 space-y-8"
                            style={{
                              borderColor: `${cvData.settings.themeColor}40`,
                            }}
                          >
                            {cvData.projects.map((proj, i) => (
                              <div key={i} className="relative">
                                <div
                                  className="absolute w-3 h-3 rounded-full -left-[31px] top-1.5 ring-4 ring-white"
                                  style={{
                                    backgroundColor: cvData.settings.themeColor,
                                  }}
                                ></div>
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                                  <h4 className="text-base font-bold text-gray-800">
                                    {proj.name}
                                  </h4>
                                  <span
                                    className="text-xs font-semibold px-2 py-1 rounded-full mt-1 sm:mt-0"
                                    style={{
                                      color: cvData.settings.themeColor,
                                      backgroundColor: `${cvData.settings.themeColor}15`,
                                    }}
                                  >
                                    {formatDisplayDate(proj.startDate)} -{" "}
                                    {formatDisplayDate(
                                      proj.endDate,
                                      proj.isCurrent,
                                    )}
                                  </span>
                                </div>
                                <div className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                                  {proj.role}
                                </div>
                                <div className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
                                  {proj.description}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );

                    return null;
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
