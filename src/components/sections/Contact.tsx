"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { resumeData } from "@/data/resume";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: <Phone size={16} />,
      label: "电话",
      value: resumeData.personalInfo.phone,
      href: `tel:${resumeData.personalInfo.phone}`,
    },
    {
      icon: <Mail size={16} />,
      label: "邮箱",
      value: resumeData.personalInfo.email,
      href: `mailto:${resumeData.personalInfo.email}`,
    },
    {
      icon: <MapPin size={16} />,
      label: "期望城市",
      value: resumeData.personalInfo.intentCity,
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      className="relative"
      style={{ background: "#f8fafc" }}
    >
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <div className="eyebrow mb-3">联系方式</div>
          <h2 className="section-heading">
            让我们 <span className="italic font-light">聊聊</span>
          </h2>
          <div className="divider" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-3xl">
          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="card p-7">
              <h4
                className="text-[10px] uppercase tracking-[0.15em] mb-5"
                style={{ color: "#94a3b8" }}
              >
                联系信息
              </h4>
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: "#eff6ff", color: "#2563eb" }}
                    >
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div
                        className="text-[10px] uppercase tracking-wider mb-0.5"
                        style={{ color: "#94a3b8" }}
                      >
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm truncate block"
                          style={{ color: "#475569" }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-sm" style={{ color: "#475569" }}>
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gitee */}
            <div className="card p-7">
              <h4
                className="text-[10px] uppercase tracking-[0.15em] mb-5"
                style={{ color: "#94a3b8" }}
              >
                开源作品
              </h4>
              <a
                href="https://gitee.com/ellison_lzy"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "#eff6ff", color: "#2563eb" }}
                >
                  <GithubIcon size={16} />
                </div>
                <div>
                  <div
                    className="text-[10px] uppercase tracking-wider"
                    style={{ color: "#94a3b8" }}
                  >
                    Gitee
                  </div>
                  <div
                    className="text-sm transition-colors group-hover:text-blue-600"
                    style={{ color: "#475569" }}
                  >
                    gitee.com/ellison_lzy
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <div className="card p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle2 size={40} style={{ color: "#2563eb" }} className="mb-4" />
                  <h3 className="text-xl font-display font-light text-[#0f172a] mb-2">
                    消息已发送
                  </h3>
                  <p className="text-sm mb-6" style={{ color: "#94a3b8" }}>
                    感谢你的留言，我会尽快回复
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline text-xs"
                  >
                    继续留言
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-sm font-semibold text-[#0f172a] mb-6">
                    发送消息
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[11px] mb-2" style={{ color: "#94a3b8" }}>
                          姓名 *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          required
                          placeholder="你的姓名"
                          className="w-full px-4 py-3 text-sm rounded-xl border transition-colors focus:outline-none focus:border-blue-400"
                          style={{
                            background: "#f8fafc",
                            border: "1px solid rgba(148,163,184,0.25)",
                            color: "#0f172a",
                            fontFamily: "var(--font-sans)",
                          }}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] mb-2" style={{ color: "#94a3b8" }}>
                          邮箱 *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formState.email}
                          onChange={handleChange}
                          required
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 text-sm rounded-xl border transition-colors focus:outline-none focus:border-blue-400"
                          style={{
                            background: "#f8fafc",
                            border: "1px solid rgba(148,163,184,0.25)",
                            color: "#0f172a",
                            fontFamily: "var(--font-sans)",
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] mb-2" style={{ color: "#94a3b8" }}>
                        主题
                      </label>
                      <select
                        name="subject"
                        value={formState.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 text-sm rounded-xl border transition-colors focus:outline-none focus:border-blue-400 appearance-none cursor-pointer"
                        style={{
                          background: "#f8fafc",
                          border: "1px solid rgba(148,163,184,0.25)",
                          color: formState.subject ? "#0f172a" : "#94a3b8",
                          fontFamily: "var(--font-sans)",
                        }}
                      >
                        <option value="" disabled hidden>选择主题</option>
                        <option value="job">职业机会</option>
                        <option value="project">项目合作</option>
                        <option value="consulting">技术咨询</option>
                        <option value="other">其他</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] mb-2" style={{ color: "#94a3b8" }}>
                        留言内容 *
                      </label>
                      <textarea
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="写下你想说的话..."
                        className="w-full px-4 py-3 text-sm rounded-xl border transition-colors focus:outline-none focus:border-blue-400 resize-none leading-relaxed"
                        style={{
                          background: "#f8fafc",
                          border: "1px solid rgba(148,163,184,0.25)",
                          color: "#0f172a",
                          fontFamily: "var(--font-sans)",
                        }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            className="inline-block w-4 h-4 border border-white/40 border-t-white rounded-full"
                          />
                          发送中...
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          发送消息
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
