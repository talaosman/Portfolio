import React from "react";
import { motion } from "framer-motion";
import Page from "./shared/Page";
import { RowList } from "./shared/Rows";
import { stagger, fadeUp } from "./shared/motion";

const Education = () => (
  <Page id="education">
    <RowList variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      <motion.li className="row" variants={fadeUp}>
        <p className="meta">
          <span className="when">09/2022 – 07/2026</span>
          Baabda, Lebanon
        </p>
        <div>
          <h3>B.S. Computer Science</h3>
          <p className="org">Antonine University</p>
        </div>
      </motion.li>
    </RowList>
  </Page>
);

export default Education;
