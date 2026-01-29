import React, { useEffect, useState } from "react";
import { getDataFaq } from "../../Request/Faq/getDataFaq.request";
import { getDataListFaq } from "../../Request/Faq/getDataListFaq.request";
import "./Faq.css";

const Faq = () => {
  const [faqData, setDataFaq] = useState(null);
  const [faqList, setFaqList] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataFaq();
        setDataFaq(result.data[0]);

        const result2 = await getDataListFaq();
        setFaqList(result2.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, []);

  // if (!faqData || !faqList.length) {
  //   return <Loading />;
  // }

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div id="faq" className="faq-container">
      <h2 className="super-title-faq">{faqData?.title}</h2>
      <p className="child-super-title-faq">{faqData?.description}</p>

      {faqList?.map((list, index) => (
        <div className="accordion-item" key={index}>
          <div
            className="accordion-header"
            onClick={() => toggleAccordion(index)}>
            <h3 className="title-faq">{list?.question}</h3>
            <span className="accordion-icon">
              {activeIndex === index ? "-" : "+"}
            </span>
          </div>
          <div
            className={`accordion-body ${activeIndex === index ? "open" : ""}`}>
            <p className="jawaban-faq">{list?.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Faq;
