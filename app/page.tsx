"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Calendar, Github, Download } from "lucide-react";
import { translations } from "@/lib/translations";

export default function CVPage() {
  const [language, setLanguage] = useState<"en" | "vi">("en");
  const t = translations[language];

  const handlePrintPDF = () => {
    window.print();
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString(
      language === "vi" ? "vi-VN" : "en-US",
      {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  return (
    <div className="cv-container min-h-screen bg-gray-100 py-4">
      {/* Controls - Fixed position for both pages */}
      <div className="controls-container fixed flex flex-col top-4 right-4 z-[9999] gap-2">
        <div>
          <button
            onClick={handlePrintPDF}
            className="bg-red-600 hover:bg-red-700 text-white h-8 px-4.5 flex items-center rounded-full text-xs shadow-lg print:hidden cursor-pointer"
            title={language === "en" ? "Export to PDF" : "Xuất PDF"}
          >
            <Download className="w-3 h-3 mr-1" />
            {language === "en" ? "PDF" : "PDF"}
          </button>
        </div>

        {/* Language Switch */}
        <div className="language-switch print:hidden">
          <div className="flex items-center bg-white rounded-full shadow-lg overflow-hidden print:hidden">
            <button
              onClick={() => setLanguage("en")}
              className={`text-xs h-8 px-3 border-0 transition-colors cursor-pointer print:hidden ${language === "en"
                ? "bg-gray-900 text-white hover:bg-gray-800"
                : "bg-transparent text-gray-700 hover:bg-gray-100 hover:"
                }`}
            >
              EN
            </button>
            <div className="w-px h-4 bg-gray-200 print:hidden" />
            <button
              onClick={() => setLanguage("vi")}
              className={`text-xs h-8 px-3 border-0 transition-colors cursor-pointer print:hidden ${language === "vi"
                ? "bg-gray-900 text-white hover:bg-gray-800"
                : "bg-transparent text-gray-700 hover:bg-gray-100 hover:"
                }`}
            >
              VI
            </button>
          </div>
        </div>
      </div>

      {/* Page 1 */}
      <div className="cv-page mx-auto bg-white shadow-2xl border border-gray-300 mb-8 relative">
        <div className="pt-[60px] pb-[95px] pl-[60px] pr-[60px]">
          <div className="print-info hidden print-date">
            {language === "vi" ? "Xuất lúc: " : "Exported: "}
            {getCurrentDate()}
          </div>
          <div className="print-info hidden print-domain">
            Cv.tavanvung.com
          </div>
          <div className="text-center">
            <h1 className="text-4xl tracking-wide font-semibold">{t.name}</h1>
            <div className="w-full h-px mb-2"></div>
            <h2 className="text-lg font-semibold tracking-wide">{t.title}</h2>
            <div className="w-full h-px mt-2 mb-6"></div>
          </div>
          <div
            className="grid grid-cols-5 gap-0"
            style={{ height: "calc(297mm - 120px)" }}
          >
            <div className="col-span-2 space-y-6 pr-5">
              <div>
                <h3 className="text-lg font-bold mb-4 border-b border-black pb-1">
                  {t.details}
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Phone className="w-4 h-4 mt-0.5 " />
                    <a
                      href={`tel:${t.phone}`}
                      className=" underline hover:text-gray-700 transition-colors"
                    >
                      {t.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <Mail className="w-4 h-4 mt-0.5 " />
                    <a
                      href={`mailto:${t.email}`}
                      className="break-all underline hover:text-gray-700 transition-colors"
                    >
                      {t.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 " />
                    <span>{t.address}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 mt-0.5 " />
                    <span>{t.birthDate}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Github className="w-4 h-4 mt-0.5 " />
                    <a
                      href={t.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className=" underline"
                    >
                      github.com/vungco
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-4 border-b border-black pb-1">
                  {t.skills}
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p>{t.frontendSkills}</p>
                  </div>
                  <div>
                    <p>{t.backendSkills}</p>
                  </div>
                  <div>
                    <p>{t.devopsToolsSkills}</p>
                  </div>

                  <div>
                    <p>{t.languageSkills}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-4 border-b border-black pb-1">
                  {t.summary}
                </h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="mb-3 leading-relaxed ">{t.careerObjective}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-4 border-b border-black pb-1">
                  {t.education}
                </h3>
                <div className="space-y-2 text-sm">
                  <p className="font-bold ">{t.educationTitle}</p>
                  <p>{t.educationMajor}</p>
                  <p>{t.educationGPA}</p>
                </div>
              </div>
            </div>
            <div className="col-span-3 pl-5">
              <div>
                <h3 className="text-lg font-bold mb-4 border-b border-black pb-1">
                  {t.experience}
                </h3>
                <div className="space-y-6">
                  {/* Chỉ hiển thị 2 dự án đầu tiên trong trang 1 */}
                  {t.experiences.slice(0, 2).map((exp: any, index: number) => (
                    <div key={index} className="space-y-3">
                      <div>
                        <h4 className="font-bold text-base">{exp.title}</h4>
                        <p className="font-medium text-sm">{exp.period}</p>
                        <p>
                          <span className="font-medium text-sm">
                            {language === "en" ? "Role" : "Vai trò" }: {exp.role}
                          </span>
                        </p>
                      </div>
                      <p className="text-sm">{exp.techStack}</p>

                      {exp.features && (
                        <div>
                          <p className="text-sm font-medium mb-1">Features:</p>
                          <ul className="text-sm space-y-1 ml-4">
                            {exp.features.map(
                              (feature: string, idx: number) => {
                                // Parse markdown-style links: [text](url)
                                const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
                                const parts: any[] = [];
                                let lastIndex = 0;
                                let match;

                                while ((match = linkRegex.exec(feature)) !== null) {
                                  // Add text before the link
                                  if (match.index > lastIndex) {
                                    parts.push(feature.substring(lastIndex, match.index));
                                  }
                                  // Add the link
                                  parts.push(
                                    <a
                                      key={match.index}
                                      href={match[2]}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="underline hover:text-gray-700 transition-colors"
                                    >
                                      {match[1]}
                                    </a>
                                  );
                                  lastIndex = linkRegex.lastIndex;
                                }

                                // Add remaining text after the last link
                                if (lastIndex < feature.length) {
                                  parts.push(feature.substring(lastIndex));
                                }

                                return (
                                  <li key={idx} className="list-disc ">
                                    {parts.length > 0 ? parts : feature}
                                  </li>
                                );
                              }
                            )}
                          </ul>
                        </div>
                      )}

                      {exp.frontendFeatures && (
                        <div>
                          <p className="text-sm font-medium mb-1">
                            Frontend Features:
                          </p>
                          <ul className="text-sm space-y-1 ml-4">
                            {exp.frontendFeatures.map(
                              (feature: string, idx: number) => (
                                <li key={idx} className="list-disc">
                                  {feature}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      )}

                      {exp.backendFeatures && (
                        <div>
                          <p className="text-sm font-medium mb-1">
                            Backend/Admin Features:
                          </p>
                          <ul className="text-sm space-y-1 ml-4">
                            {exp.backendFeatures.map(
                              (feature: string, idx: number) => (
                                <li key={idx} className="list-disc">
                                  {feature}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      )}

                      {exp.results && (
                        <p className="text-sm">
                          {exp.results.includes("1,000+") ? (
                            <>
                              {language === "en" ? "Results: " : "Kết quả: "}
                              <strong className="italic">
                                1,000+{" "}
                                {language === "en" ? "customers" : "khách hàng"}
                              </strong>
                              {", "}
                              <strong className="italic">
                                12,000+{" "}
                                {language === "en"
                                  ? "collaborators"
                                  : "cộng tác viên"}
                              </strong>
                              {"."}
                            </>
                          ) : (
                            exp.results
                          )}
                        </p>
                      )}
                      {exp.link && (
                        <p className="text-sm">
                          {exp.link.includes("Project link:") ||
                            exp.link.includes("Link dự án:") ? (
                            <>
                              {language === "en"
                                ? "Project link: "
                                : "Link dự án: "}
                              <a
                                href={exp.link.split(": ")[1]}
                                target="_blank"
                                rel="noopener noreferrer"
                                className=" underline hover:text-gray-700 transition-colors"
                              >
                                Dichvumap.com.vn
                              </a>
                            </>
                          ) : exp.link.includes("Live Demo:") ||
                            exp.link.includes("Demo trực tiếp:") ? (
                            <>
                              {language === "en"
                                ? "Live Demo: "
                                : "Demo trực tiếp: "}
                              <a
                                href={exp.link.split(": ")[1]}
                                target="_blank"
                                rel="noopener noreferrer"
                                className=" underline hover:text-gray-700 transition-colors"
                              >
                                Elavia.tahoanghiep.com
                              </a>
                            </>
                          ) : (
                            exp.link
                          )}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="text-right text-xs absolute bottom-10 right-15 text-[#666]">
            {language === "en" ? "Page 1 of 2" : "Trang 1/2"}
          </div>
        </div>
      </div>

      {/* Page 2 */}
      <div className="cv-page mx-auto bg-white shadow-2xl border border-gray-300 relative">
        <div className="pt-[60px] pb-[95px] pl-[60px] pr-[60px]">
          <div className="print-info hidden print-domain">
            Cv.tavanvung.com
          </div>
          <div>
            <div>
              <h3 className="text-lg font-bold mb-6 border-b border-black pb-1">
                {t.experience} ({language === "en" ? "Continued" : "Tiếp theo"})
              </h3>
              <div className="space-y-6">
                {/* Hiển thị kinh nghiệm thực tập trong trang 2 */}
                {t.experiences.slice(2).map((exp: any, index: number) => (
                  <div key={index + 2} className="space-y-3">
                    <div>
                      <h4 className="font-bold text-base">
                        {exp.company} - {exp.role}
                      </h4>
                      <p className="font-medium text-sm">{exp.period}</p>
                    </div>
                    <p className="text-sm ">{exp.techStack}</p>

                    {exp.features && (
                      <div>
                        <p className="text-sm font-medium mb-1">
                          {language === "en"
                            ? "Key Activities:"
                            : "Hoạt động chính:"}
                        </p>
                        <ul className="text-sm space-y-1 ml-4">
                          {exp.features.map((feature: string, idx: number) => (
                            <li key={idx} className="list-disc">
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-2 text-sm font-medium">{exp.link}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="text-right text-xs absolute bottom-10 right-15 text-[#666]">
            {language === "en" ? "Page 2 of 2" : "Trang 2/2"}
          </div>
        </div>
      </div>
    </div>
  );
}
