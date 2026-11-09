import { Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";

import { getDataFaq } from "../../Request/Faq/getDataFaq.request";
import { getDataListFaq } from "../../Request/Faq/getDataListFaq.request";

import "./Faq.css";

const Faq = () => {
  const [faqData, setDataFaq] = useState(null);
  const [faqList, setFaqList] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const [result, result2] = await Promise.all([
          getDataFaq(),
          getDataListFaq(),
        ]);

        if (!isMounted) return;

        setDataFaq(result?.data?.[0] || null);
        setFaqList(Array.isArray(result2?.data) ? result2.data : []);
      } catch (error) {
        console.error("❌ Gagal mengambil data FAQ:", error);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleAccordion = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="faq-container">
      <div className="faq-inner">
        {/* HEADER */}
        <div className="faq-heading-wrapper">
          <span className="faq-eyebrow">FREQUENTLY ASKED QUESTIONS</span>

          <h2 className="super-title-faq">
            {faqData?.title || "Pertanyaan yang Sering Diajukan"}
          </h2>

          <p className="child-super-title-faq">
            {faqData?.description ||
              "Temukan jawaban seputar program dan layanan belajar Alfa Privat."}
          </p>
        </div>

        {/* ACCORDION */}
        <div className="faq-accordion-list">
          {faqList.map((item, index) => {
            const isOpen = activeIndex === index;
            const panelId = `faq-panel-${index}`;
            const triggerId = `faq-trigger-${index}`;

            return (
              <div
                key={item.id || index}
                className={`accordion-item ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  id={triggerId}
                  className="accordion-header"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleAccordion(index)}>
                  <h3 className="title-faq">{item.question}</h3>

                  <span className="accordion-icon">
                    {isOpen ? (
                      <Minus size={18} strokeWidth={1.8} />
                    ) : (
                      <Plus size={18} strokeWidth={1.8} />
                    )}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`accordion-body ${isOpen ? "open" : ""}`}
                  inert={!isOpen}>
                  <div className="accordion-body-inner">
                    <div className="accordion-divider" />

                    <p className="jawaban-faq">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
